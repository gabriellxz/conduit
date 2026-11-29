import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { AuthUser } from "../types/user";

interface AuthState {
    token: string | null;
    user: AuthUser | null;
    setToken: (token: string) => void;
    setUser: (user: AuthUser) => void;
    clearToken: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            token: null,
            user: null,
            setToken: (token) => set({ token }),
            clearToken: () => set({ token: null }),
            setUser: (user) => set({ user })
        }),
        {
            name: "@token"
        }
    )
);