import { http } from "../lib/http"
import type { AuthUser, AuthUserResponse, PublicProfile, PublicProfileResponse, UpdateUserPayload, User, UserLogin } from "../types/user";

export const usersServices = {
    userRegister: async (data: User) => {
        const response = await http.post<AuthUserResponse>("/users", { user: data })
        return response;
    },

    login: async (data: UserLogin) => {
        const response = await http.post<AuthUserResponse>("/users/login", {user: data})
        return response;
    },

    editUser: async (data: UpdateUserPayload) => {
        const response = await http.put<AuthUserResponse>("/user", {user: data})
        return response;
    },

    getProfile: async (): Promise<AuthUser> => {
        const { data } = await http.get<AuthUserResponse>("/user")
        return data.user;
    },

    getProfileByUsername: async (username: string): Promise<PublicProfile> => {
        const { data } = await http.get<PublicProfileResponse>(`/profiles/${encodeURIComponent(username)}`)
        return data.profile;
    },

    followProfile: async (username: string): Promise<PublicProfile> => {
        const { data } = await http.post<PublicProfileResponse>(`/profiles/${encodeURIComponent(username)}/follow`)
        return data.profile;
    },

    unfollowProfile: async (username: string): Promise<PublicProfile> => {
        const { data } = await http.delete<PublicProfileResponse>(`/profiles/${encodeURIComponent(username)}/follow`)
        return data.profile;
    }
}