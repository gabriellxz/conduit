import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { usersServices } from "../services/users.service";
import { toast } from "react-toastify";
import { useAuthStore } from "../store/authStore";
import { useLocation, useNavigate } from "react-router-dom";
import type { AuthUser, PublicProfile } from "../types/user";

function getRedirectPath(state: unknown): string {
    if (!state || typeof state !== "object" || !("from" in state)) return "/";

    const from = state.from;
    if (!from || typeof from !== "object" || !("pathname" in from) || typeof from.pathname !== "string") {
        return "/";
    }

    const pathname = from.pathname;
    if (!pathname.startsWith("/") || pathname.startsWith("//")) return "/";

    const search = "search" in from && typeof from.search === "string" ? from.search : "";
    const hash = "hash" in from && typeof from.hash === "string" ? from.hash : "";
    return `${pathname}${search}${hash}`;
}

export function useCreateUser() {
    const navigate = useNavigate();
    const location = useLocation();
    const setToken = useAuthStore((state) => state.setToken);
    const setUser = useAuthStore((state) => state.setUser);

    const mutation = useMutation({
        mutationFn: usersServices.userRegister,
        onSuccess: data => {
            toast.success("Usuário criado com sucesso");
            setToken(data.data.user.token);
            setUser(data.data.user);
            navigate(getRedirectPath(location.state), { replace: true });
        },
        onError: () => {
            toast.error("Erro ao criar usuário.")
        }
    })

    return { mutation }
}

export function useLogin() {
    const navigate = useNavigate();
    const location = useLocation();
    const setToken = useAuthStore((state) => state.setToken);
    const setUser = useAuthStore((state) => state.setUser);

    const mutation = useMutation({
        mutationFn: usersServices.login,
        onSuccess: data => {
            toast.success(`Bem-vindo, ${data.data.user.username}`);
            setToken(data.data.user.token);
            setUser(data.data.user);
            navigate(getRedirectPath(location.state), { replace: true });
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

export function useGetPublicProfile(username: string) {
    return useQuery<PublicProfile>({
        queryKey: ["profile", username],
        queryFn: () => usersServices.getProfileByUsername(username),
        enabled: Boolean(username)
    })
}

interface FollowProfileVariables {
    username: string;
    following: boolean;
}

interface FollowProfileContext {
    previousProfile?: PublicProfile;
}

export function useToggleFollowProfile() {
    const queryClient = useQueryClient();

    const mutation = useMutation<PublicProfile, Error, FollowProfileVariables, FollowProfileContext>({
        mutationFn: ({ username, following }) =>
            following
                ? usersServices.followProfile(username)
                : usersServices.unfollowProfile(username),
        onMutate: async ({ username, following }) => {
            const queryKey = ["profile", username];
            await queryClient.cancelQueries({ queryKey });
            const previousProfile = queryClient.getQueryData<PublicProfile>(queryKey);

            if (previousProfile) {
                queryClient.setQueryData<PublicProfile>(queryKey, {
                    ...previousProfile,
                    following
                });
            }

            return { previousProfile };
        },
        onError: (_error, { username }, context) => {
            if (context?.previousProfile) {
                queryClient.setQueryData(["profile", username], context.previousProfile);
            }
            toast.error("Não foi possível atualizar o seguimento. Tente novamente.");
        },
        onSuccess: (profile) => {
            queryClient.setQueryData(["profile", profile.username], profile);
            toast.success(profile.following
                ? `Você está seguindo ${profile.username}.`
                : `Você deixou de seguir ${profile.username}.`);
        },
        onSettled: (_profile, _error, { username }) => {
            void queryClient.invalidateQueries({ queryKey: ["profile", username] });
        }
    });

    return { mutation };
}