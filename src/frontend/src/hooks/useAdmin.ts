import { createActor } from "@/backend";
import { useAdminStore } from "@/store/adminStore";
import { useActor as useActorBase } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery } from "@tanstack/react-query";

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

export function useAdminLogin() {
  const { actor } = useActor();
  const setToken = useAdminStore((s) => s.setToken);

  return useMutation({
    mutationFn: async ({
      username,
      password,
    }: { username: string; password: string }) => {
      if (!actor) throw new Error("Not connected");
      const result = await (
        actor as unknown as {
          adminLogin: (
            u: string,
            p: string,
          ) => Promise<{ __kind__: string; value?: string }>;
        }
      ).adminLogin(username, password);
      if (isSome(result)) {
        return result.value;
      }
      throw new Error("Invalid credentials");
    },
    onSuccess: (token) => {
      if (token) setToken(token);
    },
  });
}

export function useValidateSession() {
  const { actor, isFetching } = useActor();
  const token = useAdminStore((s) => s.token);
  const clearToken = useAdminStore((s) => s.clearToken);

  return useQuery({
    queryKey: ["validateSession", token],
    queryFn: async () => {
      if (!actor || !token) return false;
      const valid = await (
        actor as unknown as {
          validateSession: (token: string) => Promise<boolean>;
        }
      ).validateSession(token);
      if (!valid) clearToken();
      return valid;
    },
    enabled: !!actor && !isFetching && !!token,
    staleTime: 5 * 60_000,
    retry: false,
  });
}
