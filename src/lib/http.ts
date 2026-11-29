import axios from "axios";
import { useAuthStore } from "../store/authStore";


export const http = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
})

http.interceptors.request.use((config) => {
    const token = useAuthStore.getState().token

    if (token) {
        config.headers.Authorization = `Token ${token}`
    }

    return config
})

http.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            useAuthStore.getState().clearAuth()
        }

        return Promise.reject(error)
    }
)