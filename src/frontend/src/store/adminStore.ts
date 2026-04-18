import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AdminState {
  token: string | null;
  isAdmin: boolean;
  setToken: (token: string) => void;
  clearToken: () => void;
}

export const useAdminStore = create<AdminState>()(
  persist(
    (set) => ({
      token: null,
      isAdmin: false,
      setToken: (token: string) => set({ token, isAdmin: true }),
      clearToken: () => set({ token: null, isAdmin: false }),
    }),
    {
      name: "aurex-admin-session",
    },
  ),
);
