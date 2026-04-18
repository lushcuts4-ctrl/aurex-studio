import { a as createLucideIcon, d as useQuery, b as useMutation, u as useActor$1, c as createActor } from "./proxy-CaE__vzk.js";
import { d as useQueryClient } from "./index-ZBUK4wVs.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", __iconNode);
function useActor() {
  return useActor$1(
    createActor
  );
}
function useProjects() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.listProjects();
      return result ?? [];
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4
  });
}
function useCreateProject() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminCreateProject(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects"] })
  });
}
function useUpdateProject() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminUpdateProject(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects"] })
  });
}
function useDeleteProject() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminDeleteProject(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects"] })
  });
}
export {
  X,
  useCreateProject as a,
  useUpdateProject as b,
  useDeleteProject as c,
  useProjects as u
};
