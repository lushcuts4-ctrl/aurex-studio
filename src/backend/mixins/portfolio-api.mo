import Types "../types/portfolio";
import PortfolioLib "../lib/portfolio";
import List "mo:core/List";

mixin (
  projects : List.List<Types.Project>,
  testimonials : List.List<Types.Testimonial>,
) {
  var nextProjectId : Nat = 1;
  var nextTestimonialId : Nat = 1;

  // ── Public read endpoints ──────────────────────────────────────────────────

  public query func listProjects() : async [Types.Project] {
    PortfolioLib.listProjects(projects);
  };

  public query func getProject(id : Types.ProjectId) : async ?Types.Project {
    PortfolioLib.getProject(projects, id);
  };

  public query func listTestimonials() : async [Types.Testimonial] {
    PortfolioLib.listTestimonials(testimonials);
  };

  // ── Admin write endpoints ──────────────────────────────────────────────────

  public shared func adminCreateProject(input : Types.CreateProjectInput) : async Types.Project {
    let project = PortfolioLib.createProject(projects, nextProjectId, input);
    nextProjectId += 1;
    project;
  };

  public shared func adminUpdateProject(input : Types.UpdateProjectInput) : async Bool {
    PortfolioLib.updateProject(projects, input);
  };

  public shared func adminDeleteProject(id : Types.ProjectId) : async Bool {
    PortfolioLib.deleteProject(projects, id);
  };

  public shared func adminCreateTestimonial(input : Types.CreateTestimonialInput) : async Types.Testimonial {
    let testimonial = PortfolioLib.createTestimonial(testimonials, nextTestimonialId, input);
    nextTestimonialId += 1;
    testimonial;
  };

  public shared func adminDeleteTestimonial(id : Nat) : async Bool {
    PortfolioLib.deleteTestimonial(testimonials, id);
  };
};
