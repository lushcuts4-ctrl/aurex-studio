import Time "mo:core/Time";

module {
  // Hardcoded admin credentials — single user, no account system
  let ADMIN_USERNAME : Text = "aurex-admin";
  let ADMIN_PASSWORD : Text = "aurex2024";

  // Session duration: 24 hours in nanoseconds (86400000000000)
  public let SESSION_DURATION_NS : Int = 86_400_000_000_000;

  public func validateCredentials(username : Text, password : Text) : Bool {
    username == ADMIN_USERNAME and password == ADMIN_PASSWORD;
  };

  // Generate a simple session token from timestamp + username hash
  public func generateToken(username : Text) : Text {
    let now = Time.now();
    "aurex-" # username # "-" # now.toText();
  };

  public func isTokenExpired(expiresAt : Int) : Bool {
    Time.now() > expiresAt;
  };

  public func sessionExpiresAt() : Int {
    Time.now() + SESSION_DURATION_NS;
  };
};
