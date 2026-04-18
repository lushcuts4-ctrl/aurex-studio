import Types "types/portfolio";
import List "mo:core/List";

import PortfolioApi "mixins/portfolio-api";
import AuthApi "mixins/auth-api";
import ChatbotApi "mixins/chatbot-api";

actor {
  // ── State ──────────────────────────────────────────────────────────────────
  let projects = List.empty<Types.Project>();
  let testimonials = List.empty<Types.Testimonial>();

  // Session tokens stored as mutable List of (token, expiresAt) pairs
  let sessionTokens = List.empty<(Text, Int)>();

  // ── Mixin includes ─────────────────────────────────────────────────────────
  include PortfolioApi(projects, testimonials);
  include AuthApi(sessionTokens);
  include ChatbotApi();
};
