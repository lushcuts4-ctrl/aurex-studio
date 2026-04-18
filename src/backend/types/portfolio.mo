import Common "common";

module {
  public type ProjectId = Common.ProjectId;
  public type TestimonialId = Common.TestimonialId;
  public type Timestamp = Common.Timestamp;

  public type VideoType = { #youtube; #vimeo };

  public type Project = {
    id : ProjectId;
    title : Text;
    category : Text;
    videoUrl : Text;
    videoType : VideoType;
    description : Text;
    createdAt : Timestamp;
    updatedAt : Timestamp;
  };

  public type CreateProjectInput = {
    title : Text;
    category : Text;
    videoUrl : Text;
    videoType : VideoType;
    description : Text;
  };

  public type UpdateProjectInput = {
    id : ProjectId;
    title : Text;
    category : Text;
    videoUrl : Text;
    videoType : VideoType;
    description : Text;
  };

  public type Testimonial = {
    id : TestimonialId;
    clientName : Text;
    review : Text;
    rating : Nat;
    createdAt : Timestamp;
  };

  public type CreateTestimonialInput = {
    clientName : Text;
    review : Text;
    rating : Nat;
  };
};
