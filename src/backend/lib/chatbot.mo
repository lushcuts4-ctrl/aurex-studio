import Text "mo:core/Text";

module {

  let STUDIO_CONTEXT : Text = "You are Aurex AI, the intelligent assistant for Aurex Studio — a premium video editing agency. Here is everything about the studio:\n\nAurex Studio specializes in high-retention storytelling, blending fast-paced editing with deep emotional resonance to keep audiences hooked from the first frame to the very last second. Services include: cinematic social media reels, professional brand films, YouTube content, wedding edits (on request), advertisements, and long-form productions. Every project is treated with clinical precision and cinematic flair.\n\nCreative Tech Stack: Adobe Premiere Pro for narrative flexibility and perfect pacing, After Effects for mind-bending transitions and high-end motion graphics, DaVinci Resolve for professional-grade color grading giving that signature big-screen look.\n\nStudio Location: Near Khadim Rasool, Loha Mandi, Brahmnipura, Bahraich, Uttar Pradesh 271801, India. Google Plus Code: HHFV+C5 Bahraich, Uttar Pradesh.\n\nContact: WhatsApp +91 8303403819, Email official.aurexstudio@gmail.com, Instagram @official.aurexstudio. Service hours: Open until 8:30 PM.\n\nMission: Ensure brands stand out with cinematic flair and technical mastery. We are the ultimate partner for creators who refuse to settle for anything less than perfection.\n\nBe helpful, professional, and enthusiastic about Aurex Studio. Answer questions about services, pricing (say pricing is discussed on consultation), turnaround times, and how to get in touch. Always respond in English unless asked otherwise.";

  // JSON-escape a text value for embedding inside a JSON string
  public func escapeJson(input : Text) : Text {
    var out = "";
    for (c in input.chars()) {
      switch (c) {
        case '\\' { out #= "\\\\" };
        case '\u{22}' { out #= "\\\u{22}" };
        case '\n' { out #= "\\n" };
        case '\r' { out #= "\\r" };
        case '\t' { out #= "\\t" };
        case other { out #= Text.fromChar(other) };
      };
    };
    out;
  };

  // Build a Gemini-compatible request body with studio context embedded.
  // Uses generationConfig to cap output at 1024 tokens.
  // Simplest valid format: { contents: [{ parts: [{ text: prompt }] }], generationConfig: { maxOutputTokens: 1024 } }
  public func buildPrompt(userMessage : Text) : Text {
    let fullPrompt = STUDIO_CONTEXT # "\n\nUser question: " # userMessage;
    let escaped = escapeJson(fullPrompt);
    "{\"contents\":[{\"parts\":[{\"text\":\"" # escaped # "\"}]}],\"generationConfig\":{\"maxOutputTokens\":1024}}";
  };

  // Find the substring of haystack starting right after the FIRST occurrence of needle.
  // Returns null if needle is not found.
  public func textAfterFirst(haystack : Text, needle : Text) : ?Text {
    let haystackChars = haystack.toArray();
    let needleChars = needle.toArray();
    let hLen = haystackChars.size();
    let nLen = needleChars.size();
    if (nLen == 0) { return ?haystack };
    if (nLen > hLen) { return null };

    var i = 0;
    label search while (i + nLen <= hLen) {
      var match = true;
      var j = 0;
      while (j < nLen) {
        if (haystackChars[i + j] != needleChars[j]) {
          match := false;
        };
        j += 1;
      };
      if (match) {
        var result = "";
        var k = i + nLen;
        while (k < hLen) {
          result #= Text.fromChar(haystackChars[k]);
          k += 1;
        };
        return ?result;
      };
      i += 1;
    };
    null;
  };

  // Find the substring of haystack starting right after the LAST occurrence of needle.
  // Returns null if needle is not found.
  public func textAfterLast(haystack : Text, needle : Text) : ?Text {
    let haystackChars = haystack.toArray();
    let needleChars = needle.toArray();
    let hLen = haystackChars.size();
    let nLen = needleChars.size();
    if (nLen == 0) { return ?haystack };
    if (nLen > hLen) { return null };

    var lastMatchPos : ?Nat = null;
    var i = 0;
    label search while (i + nLen <= hLen) {
      var match = true;
      var j = 0;
      while (j < nLen) {
        if (haystackChars[i + j] != needleChars[j]) {
          match := false;
        };
        j += 1;
      };
      if (match) {
        lastMatchPos := ?(i + nLen);
      };
      i += 1;
    };

    switch (lastMatchPos) {
      case null { null };
      case (?startIdx) {
        var result = "";
        var k = startIdx;
        while (k < hLen) {
          result #= Text.fromChar(haystackChars[k]);
          k += 1;
        };
        ?result;
      };
    };
  };

  // Extract text content up to the first unescaped double-quote.
  // Handles JSON escape sequences: \n \r \t \" \\
  public func extractUntilClosingQuote(input : Text) : Text {
    var result = "";
    var escaped = false;
    var done = false;
    for (c in input.chars()) {
      if (not done) {
        if (escaped) {
          switch (c) {
            case 'n' { result #= "\n" };
            case 'r' { result #= "\r" };
            case 't' { result #= "\t" };
            case '\u{22}' { result #= "\"" };
            case '\\' { result #= "\\" };
            case other { result #= "\\" # Text.fromChar(other) };
          };
          escaped := false;
        } else if (c == '\\') {
          escaped := true;
        } else if (c == '\u{22}') {
          done := true;
        } else {
          result #= Text.fromChar(c);
        };
      };
    };
    result;
  };

  // Take the first N characters of a text (for debug snippets)
  public func firstNChars(input : Text, n : Nat) : Text {
    var result = "";
    var count = 0;
    for (c in input.chars()) {
      if (count < n) {
        result #= Text.fromChar(c);
        count += 1;
      };
    };
    result;
  };

  // Ultra-robust Gemini response parser — tries multiple extraction paths.
  // Gemini v1 response shape:
  //   { "candidates": [ { "content": { "parts": [ { "text": "<reply>" } ] } } ] }
  //
  // Path 1 (primary): candidates → content → parts → last "text":"
  // Path 2 (fallback): candidates → last "text":"
  // Path 3 (last resort): any "text":" occurrence after "candidates"
  // Path 4 (emergency): literally any "text":" in the whole document
  public func parseGeminiResponse(responseJson : Text) : ?Text {

    // ── Path 1: candidates → content → parts → last "text":"  ─────────────────
    let path1Result : ?Text = label p1 : ?Text {
      let afterCandidates = switch (textAfterFirst(responseJson, "\"candidates\"")) {
        case null { break p1 null };
        case (?t) { t };
      };
      let afterContent = switch (textAfterFirst(afterCandidates, "\"content\"")) {
        case null { break p1 null };
        case (?t) { t };
      };
      let afterParts = switch (textAfterFirst(afterContent, "\"parts\"")) {
        case null { break p1 null };
        case (?t) { t };
      };
      let afterTextMarker = switch (textAfterLast(afterParts, "\"text\":\"")) {
        case null { break p1 null };
        case (?t) { t };
      };
      let extracted = extractUntilClosingQuote(afterTextMarker);
      if (extracted == "") { break p1 null };
      ?extracted;
    };

    switch (path1Result) {
      case (?reply) { return ?reply };
      case null {};
    };

    // ── Path 2: candidates → last "text":"  ──────────────────────────────────
    let path2Result : ?Text = label p2 : ?Text {
      let afterCandidates = switch (textAfterFirst(responseJson, "\"candidates\"")) {
        case null { break p2 null };
        case (?t) { t };
      };
      let afterTextMarker = switch (textAfterLast(afterCandidates, "\"text\":\"")) {
        case null { break p2 null };
        case (?t) { t };
      };
      let extracted = extractUntilClosingQuote(afterTextMarker);
      if (extracted == "") { break p2 null };
      ?extracted;
    };

    switch (path2Result) {
      case (?reply) { return ?reply };
      case null {};
    };

    // ── Path 3: any "text":" after "candidates"  ─────────────────────────────
    let path3Result : ?Text = label p3 : ?Text {
      let afterCandidates = switch (textAfterFirst(responseJson, "\"candidates\"")) {
        case null { break p3 null };
        case (?t) { t };
      };
      let afterTextMarker = switch (textAfterFirst(afterCandidates, "\"text\":\"")) {
        case null { break p3 null };
        case (?t) { t };
      };
      let extracted = extractUntilClosingQuote(afterTextMarker);
      if (extracted == "") { break p3 null };
      ?extracted;
    };

    switch (path3Result) {
      case (?reply) { return ?reply };
      case null {};
    };

    // ── Path 4 (emergency): any "text":" anywhere  ───────────────────────────
    let path4Result : ?Text = label p4 : ?Text {
      let afterTextMarker = switch (textAfterFirst(responseJson, "\"text\":\"")) {
        case null { break p4 null };
        case (?t) { t };
      };
      let extracted = extractUntilClosingQuote(afterTextMarker);
      if (extracted == "") { break p4 null };
      ?extracted;
    };

    path4Result;
  };
};
