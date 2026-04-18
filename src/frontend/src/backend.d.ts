import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Testimonial {
    id: TestimonialId;
    review: string;
    clientName: string;
    createdAt: Timestamp;
    rating: bigint;
}
export interface CreateTestimonialInput {
    review: string;
    clientName: string;
    rating: bigint;
}
export type Timestamp = bigint;
export interface UpdateProjectInput {
    id: ProjectId;
    title: string;
    description: string;
    videoType: VideoType;
    category: string;
    videoUrl: string;
}
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export type ProjectId = bigint;
export interface CreateProjectInput {
    title: string;
    description: string;
    videoType: VideoType;
    category: string;
    videoUrl: string;
}
export interface Project {
    id: ProjectId;
    title: string;
    createdAt: Timestamp;
    description: string;
    videoType: VideoType;
    updatedAt: Timestamp;
    category: string;
    videoUrl: string;
}
export type TestimonialId = bigint;
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export enum VideoType {
    vimeo = "vimeo",
    youtube = "youtube"
}
export interface backendInterface {
    adminCreateProject(input: CreateProjectInput): Promise<Project>;
    adminCreateTestimonial(input: CreateTestimonialInput): Promise<Testimonial>;
    adminDeleteProject(id: ProjectId): Promise<boolean>;
    adminDeleteTestimonial(id: bigint): Promise<boolean>;
    adminLogin(username: string, password: string): Promise<string | null>;
    adminUpdateProject(input: UpdateProjectInput): Promise<boolean>;
    chat(message: string): Promise<string>;
    getProject(id: ProjectId): Promise<Project | null>;
    listProjects(): Promise<Array<Project>>;
    listTestimonials(): Promise<Array<Testimonial>>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    validateSession(token: string): Promise<boolean>;
}
