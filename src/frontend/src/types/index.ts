export interface Project {
  id: bigint;
  title: string;
  category: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  clientName: string;
  featured: boolean;
  order: bigint;
  createdAt: bigint;
}

export interface CreateProjectInput {
  title: string;
  category: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  clientName: string;
  featured: boolean;
  order: bigint;
}

export interface UpdateProjectInput {
  id: bigint;
  title: string;
  category: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  clientName: string;
  featured: boolean;
  order: bigint;
}

export interface Testimonial {
  id: bigint;
  clientName: string;
  clientRole: string;
  content: string;
  rating: bigint;
  avatarUrl: string;
  createdAt: bigint;
}

export interface AdminSession {
  token: string;
  isAdmin: boolean;
}

export type ProjectCategory =
  | "Cinematic Reel"
  | "Advertisement"
  | "YouTube"
  | "Wedding"
  | "Brand Film"
  | "All";
