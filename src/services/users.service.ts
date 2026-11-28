import { http } from "../lib/http"
import type { AuthUserResponse, User, UserLogin } from "../types/user";

export const usersServices = {
    userRegister: async (data: User) => {
        const response = await http.post<AuthUserResponse>("/users", { user: data })
        return response;
    },

    login: async (data: UserLogin) => {
        const response = await http.post<AuthUserResponse>("/users/login", {user: data})
        return response;
    }
}