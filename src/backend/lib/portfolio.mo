import Types "../types/portfolio";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public func listProjects(projects : List.List<Types.Project>) : [Types.Project] {
    projects.toArray();
  };

  public func getProject(projects : List.List<Types.Project>, id : Types.ProjectId) : ?Types.Project {
    projects.find(func(p) { p.id == id });
  };

  public func createProject(
    projects : List.List<Types.Project>,
    nextId : Nat,
    input : Types.CreateProjectInput,
  ) : Types.Project {
    let now = Time.now();
    let project : Types.Project = {
      id = nextId;
      title = input.title;
      category = input.category;
      videoUrl = input.videoUrl;
      videoType = input.videoType;
      description = input.description;
      createdAt = now;
      updatedAt = now;
    };
    projects.add(project);
    project;
  };

  public func updateProject(
    projects : List.List<Types.Project>,
    input : Types.UpdateProjectInput,
  ) : Bool {
    var found = false;
    projects.mapInPlace(func(p) {
      if (p.id == input.id) {
        found := true;
        {
          p with
          title = input.title;
          category = input.category;
          videoUrl = input.videoUrl;
          videoType = input.videoType;
          description = input.description;
          updatedAt = Time.now();
        };
      } else { p };
    });
    found;
  };

  public func deleteProject(projects : List.List<Types.Project>, id : Types.ProjectId) : Bool {
    let sizeBefore = projects.size();
    let filtered = projects.filter(func(p) { p.id != id });
    projects.clear();
    projects.append(filtered);
    projects.size() < sizeBefore;
  };

  public func listTestimonials(testimonials : List.List<Types.Testimonial>) : [Types.Testimonial] {
    testimonials.toArray();
  };

  public func createTestimonial(
    testimonials : List.List<Types.Testimonial>,
    nextId : Nat,
    input : Types.CreateTestimonialInput,
  ) : Types.Testimonial {
    let testimonial : Types.Testimonial = {
      id = nextId;
      clientName = input.clientName;
      review = input.review;
      rating = input.rating;
      createdAt = Time.now();
    };
    testimonials.add(testimonial);
    testimonial;
  };

  public func deleteTestimonial(testimonials : List.List<Types.Testimonial>, id : Nat) : Bool {
    let sizeBefore = testimonials.size();
    let filtered = testimonials.filter(func(t) { t.id != id });
    testimonials.clear();
    testimonials.append(filtered);
    testimonials.size() < sizeBefore;
  };
};
