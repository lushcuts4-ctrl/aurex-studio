import { createActor } from "@/backend";
import type { CreateProjectInput, Project, UpdateProjectInput } from "@/types";
import { useActor as useActorBase } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

type CA = typeof createActor;

function useActor() {
  return useActorBase<ReturnType<CA>>(
    createActor as Parameters<typeof useActorBase<ReturnType<CA>>>[0],
  );
}

function isSome<T>(option: { __kind__: string; value?: T }): option is {
  __kind__: "Some";
  value: T;
} {
  return option.__kind__ === "Some";
}

export function useProjects() {
  const { actor, isFetching } = useActor();
  return useQuery<Project[]>({
    queryKey: ["projects"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await (
        actor as unknown as { listProjects: () => Promise<Project[]> }
      ).listProjects();
      return result ?? [];
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useProject(id: bigint) {
  const { actor, isFetching } = useActor();
  return useQuery<Project | null>({
    queryKey: ["project", id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      const result = await (
        actor as unknown as {
          getProject: (
            id: bigint,
          ) => Promise<{ __kind__: string; value?: Project }>;
        }
      ).getProject(id);
      return isSome(result) ? result.value : null;
    },
    enabled: !!actor && !isFetching && id !== undefined,
  });
}

export function useCreateProject() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreateProjectInput) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          adminCreateProject: (input: CreateProjectInput) => Promise<Project>;
        }
      ).adminCreateProject(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects"] }),
  });
}

export function useUpdateProject() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: UpdateProjectInput) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          adminUpdateProject: (input: UpdateProjectInput) => Promise<boolean>;
        }
      ).adminUpdateProject(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects"] }),
  });
}

export function useDeleteProject() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return (
        actor as unknown as {
          adminDeleteProject: (id: bigint) => Promise<boolean>;
        }
      ).adminDeleteProject(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects"] }),
  });
}

export function useTestimonials() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["testimonials"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await (
        actor as unknown as { listTestimonials: () => Promise<unknown[]> }
      ).listTestimonials();
      return result ?? [];
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}
