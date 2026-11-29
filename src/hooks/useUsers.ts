import { useMutation, useQuery } from "@tanstack/react-query";
import { usersServices } from "../services/users.service";
import { toast } from "react-toastify";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";
import type { AuthUser } from "../types/user";

export function useCreateUser() {
    const navigate = useNavigate();
    const setToken = useAuthStore((state) => state.setToken);
    const setUser = useAuthStore((state) => state.setUser);

    const mutation = useMutation({
        mutationFn: usersServices.userRegister,
        onSuccess: data => {
            toast.success("Usuário criado com sucesso");
            setToken(data.data.user.token);
            setUser(data.data.user);
            navigate("/");
        },
        onError: () => {
            toast.error("Erro ao criar usuário.")
        }
    })

    return { mutation }
}

export function useLogin() {
    const navigate = useNavigate();
    const setToken = useAuthStore((state) => state.setToken);
    const setUser = useAuthStore((state) => state.setUser);

    const mutation = useMutation({
        mutationFn: usersServices.login,
        onSuccess: data => {
            toast.success(`Bem-vindo, ${data.data.user.username}`);
            setToken(data.data.user.token);
            setUser(data.data.user);
            navigate("/");
        },
        onError: () => {
            toast.error("Erro ao fazer login.")
        }
    })

    return { mutation }
}

export function useEditUser() {
    const navigate = useNavigate();
    const setToken = useAuthStore((state) => state.setToken);
    const setUser = useAuthStore((state) => state.setUser);

    const mutation = useMutation({
        mutationFn: usersServices.editUser,
        onSuccess: data => {
            toast.success("Usuário editado com sucesso!");
            setToken(data.data.user.token);
            setUser(data.data.user);
            navigate("/");
        },
        onError: () => {
            toast.error("Erro ao editar o usuário.")
        }
    })

    return { mutation }
}

export function useGetProfile() {
    const token = useAuthStore((state) => state.token);

    return useQuery<AuthUser>({
        queryKey: ['user'],
        queryFn: usersServices.getProfile,
        enabled: Boolean(token),
        retry: false
    })
}