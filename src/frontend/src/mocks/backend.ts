import type { backendInterface, Project, Testimonial, TransformationOutput, VideoType } from "../backend";

const now = BigInt(Date.now());

const mockProjects: Project[] = [
  {
    id: BigInt(1),
    title: "Cinematic Wedding Reel",
    description: "An emotionally resonant wedding highlight reel with stunning color grading and seamless transitions.",
    videoType: "youtube" as unknown as VideoType,
    category: "Wedding",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: BigInt(2),
    title: "Brand Identity Film",
    description: "High-energy brand film for a luxury fashion label, featuring dynamic motion graphics and cinematic color.",
    videoType: "vimeo" as unknown as VideoType,
    category: "Brand Film",
    videoUrl: "https://vimeo.com/76979871",
    createdAt: now,
    updatedAt: now,
  },
  {
    id: BigInt(3),
    title: "YouTube Channel Trailer",
    description: "Captivating channel trailer designed to convert viewers into loyal subscribers instantly.",
    videoType: "youtube" as unknown as VideoType,
    category: "YouTube",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    createdAt: now,
    updatedAt: now,
  },
];

const mockTestimonials: Testimonial[] = [
  {
    id: BigInt(1),
    clientName: "Riya Sharma",
    review: "Aurex Studio transformed our brand video into a cinematic masterpiece. The color grading and editing were absolutely world-class!",
    rating: BigInt(5),
    createdAt: now,
  },
  {
    id: BigInt(2),
    clientName: "Arjun Mehta",
    review: "Professional, creative, and incredibly talented. Our wedding reel was beyond what we imagined. Highly recommend!",
    rating: BigInt(5),
    createdAt: now,
  },
  {
    id: BigInt(3),
    clientName: "Priya Kapoor",
    review: "Best video editing studio in the region. Fast turnaround, premium quality, and exceptional attention to detail.",
    rating: BigInt(5),
    createdAt: now,
  },
];

const mockTransformOutput: TransformationOutput = {
  status: BigInt(200),
  body: new Uint8Array(),
  headers: [],
};

export const mockBackend: backendInterface = {
  adminCreateProject: async (input) => ({
    id: BigInt(Date.now()),
    ...input,
    createdAt: BigInt(Date.now()),
    updatedAt: BigInt(Date.now()),
  }),
  adminCreateTestimonial: async (input) => ({
    id: BigInt(Date.now()),
    ...input,
    createdAt: BigInt(Date.now()),
  }),
  adminDeleteProject: async (_id) => true,
  adminDeleteTestimonial: async (_id) => true,
  adminLogin: async (username, password) =>
    username === "aurex-admin" && password === "aurex2024" ? "mock-session-token" : null,
  adminUpdateProject: async (_input) => true,
  chat: async (_message) =>
    "Welcome to Aurex Studio! We specialize in cinematic reels, brand films, and premium video editing. Contact us on WhatsApp at +91 8303403819 or email official.aurexstudio@gmail.com. How can we help bring your vision to life?",
  getProject: async (_id) => mockProjects[0],
  listProjects: async () => mockProjects,
  listTestimonials: async () => mockTestimonials,
  transform: async (_input) => mockTransformOutput,
  validateSession: async (token) => token === "mock-session-token",
};
