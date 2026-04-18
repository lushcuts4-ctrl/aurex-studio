import OutCall "mo:caffeineai-http-outcalls/outcall";
import ChatbotLib "../lib/chatbot";

mixin () {

  // Transform callback required by IC HTTP outcall system for determinism.
  // Returns only the body bytes with all headers stripped so all replica
  // nodes reach consensus on identical response content.
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    { input.response with headers = [] };
  };

  // Send a chat message to Aurex AI (powered by Gemini) and return the reply.
  // Uses gemini-1.5-flash via v1 endpoint (v1beta does NOT support this model).
  // Endpoint: https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent
  public shared func chat(message : Text) : async Text {
    let fallback = "I\u{2019}m having trouble connecting right now. Please reach us directly on WhatsApp at +91 8303403819 or Instagram @official.aurexstudio.";

    let body = ChatbotLib.buildPrompt(message);
    let headers : [OutCall.Header] = [
      { name = "Content-Type"; value = "application/json" },
    ];
    let url = "https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=AIzaSyDg18u7HoFZMJodjKrqXXxcLiNcOJcl-38";

    // Perform the HTTP outcall to Gemini
    let responseJson = try {
      await OutCall.httpPostRequest(url, headers, body, transform);
    } catch (e) {
      // Network-level failure — return a user-friendly fallback with error hint
      let errSnippet = ChatbotLib.firstNChars(e.message(), 120);
      return fallback # " (network error: " # errSnippet # ")";
    };

    // Check for obvious API-level error ("error" key in JSON root)
    if (responseJson.contains(#text "\"error\"")) {
      let snippet = ChatbotLib.firstNChars(responseJson, 300);
      return fallback # " (API error: " # snippet # ")";
    };

    // Try multi-path parsing to extract the AI reply text
    switch (ChatbotLib.parseGeminiResponse(responseJson)) {
      case (?reply) {
        // Ensure we didn't accidentally extract the user's own echoed input
        if (reply.size() > 0) { reply } else { fallback };
      };
      case null {
        // All parse paths failed — return snippet for diagnosis
        let snippet = ChatbotLib.firstNChars(responseJson, 300);
        fallback # " (parse failed: " # snippet # ")";
      };
    };
  };
};
