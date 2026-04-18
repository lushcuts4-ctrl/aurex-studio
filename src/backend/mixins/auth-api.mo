import AuthLib "../lib/auth";
import List "mo:core/List";

mixin (sessionTokens : List.List<(Text, Int)>) {

  // Returns a session token on valid credentials, null otherwise
  public shared func adminLogin(username : Text, password : Text) : async ?Text {
    if (not AuthLib.validateCredentials(username, password)) {
      return null;
    };
    let token = AuthLib.generateToken(username);
    let expiresAt = AuthLib.sessionExpiresAt();
    // Prune expired tokens before adding the new one
    let pruned = sessionTokens.filter(func((_, exp)) { not AuthLib.isTokenExpired(exp) });
    sessionTokens.clear();
    sessionTokens.append(pruned);
    sessionTokens.add((token, expiresAt));
    ?token;
  };

  // Validates a session token — true if token exists and has not expired
  public query func validateSession(token : Text) : async Bool {
    switch (sessionTokens.find(func((t, _)) { t == token })) {
      case (?(_, expiresAt)) { not AuthLib.isTokenExpired(expiresAt) };
      case null { false };
    };
  };
};
