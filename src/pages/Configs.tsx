import { useForm } from "react-hook-form";
import InputText from "../components/InputText";
import Button from "../components/Button";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";
import { useEditUser } from "../hooks/useUsers";
import { profileSettingsSchema, type ProfileSettingsFormData } from "../schemas/profile";
import { zodResolver } from "@hookform/resolvers/zod";

export default function Configs() {

    const clearAuth = useAuthStore((state) => state.clearAuth);
    const user = useAuthStore((state) => state.user);
    const navigate = useNavigate();
    const { mutation } = useEditUser();

    const { register, handleSubmit, reset, formState: { errors } } = useForm<ProfileSettingsFormData>({
        resolver: zodResolver(profileSettingsSchema),
        defaultValues: {
            bio: user?.bio ?? "",
            email: user?.email ?? "",
            image: user?.image ?? "",
            username: user?.username ?? "",
            password: ""
        }
    });

    function logout() {
        clearAuth();
        navigate("/");
    }

    function saveUser(data: ProfileSettingsFormData) {
        const { password, ...profile } = data;
        const payload = password ? { ...profile, password } : profile;

        mutation.mutate(payload, {
            onSuccess: () => reset()
        })
    }

    return (
        <div className="flex justify-center">
            <form className="text-texto w-full max-w-md" noValidate onSubmit={handleSubmit(saveUser)}>
                <div className="flex items-center justify-between">
                    <h1 className="font-display text-[2.2rem]">Configurações</h1>
                    <Button
                        className="text-perigo rounded-4xl px-2 py-1 font-semibold border border-perigo"
                        text="Sair"
                        fn={logout}
                        type="button"
                    />
                </div>
                <div className="mt-5">
                    <div className="flex flex-col mb-5">
                        <label className="mb-1" htmlFor="profile-image">Foto de perfil (URL)</label>
                        <InputText
                            id="profile-image"
                            type="text"
                            aria-invalid={Boolean(errors.image)}
                            aria-describedby={errors.image ? "profile-image-error" : undefined}
                            {...register('image')}
                        />
                        {errors.image && <span id="profile-image-error" role="alert" className="mt-1 text-sm text-perigo">{errors.image.message}</span>}
                    </div>
                    <div className="flex flex-col mb-5">
                        <label className="mb-1" htmlFor="profile-username">Nome</label>
                        <InputText
                            id="profile-username"
                            type="text"
                            required
                            aria-invalid={Boolean(errors.username)}
                            aria-describedby={errors.username ? "profile-username-error" : undefined}
                            {...register('username')}
                        />
                        {errors.username && <span id="profile-username-error" role="alert" className="mt-1 text-sm text-perigo">{errors.username.message}</span>}
                    </div>
                    <div className="flex flex-col mb-5">
                        <label className="mb-1" htmlFor="profile-bio">Bio</label>
                        <textarea
                            id="profile-bio"
                            className="bg-superficie border-[0.5px] border-borda-campo p-3 rounded-2xl"
                            {...register("bio")}
                        />
                    </div>
                    <div className="flex flex-col mb-5">
                        <label className="mb-1" htmlFor="profile-email">E-mail</label>
                        <InputText
                            id="profile-email"
                            type="email"
                            required
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? "profile-email-error" : undefined}
                            {...register('email')}
                        />
                        {errors.email && <span id="profile-email-error" role="alert" className="mt-1 text-sm text-perigo">{errors.email.message}</span>}
                    </div>
                    <div className="flex flex-col mb-5">
                        <label className="mb-1" htmlFor="profile-password">Nova senha (opcional)</label>
                        <InputText
                            id="profile-password"
                            type="password"
                            aria-invalid={Boolean(errors.password)}
                            aria-describedby={errors.password
                                ? "profile-password-hint profile-password-error"
                                : "profile-password-hint"}
                            {...register('password')}
                        />
                        <p id="profile-password-hint" className="mt-1 text-sm text-texto-sec">Deixe em branco para manter a senha atual.</p>
                        {errors.password && (
                            <p id="profile-password-error" role="alert" className="mt-1 text-sm text-perigo">{errors.password.message}</p>
                        )}
                    </div>
                    <Button
                        text={mutation.isPending ? "Salvando..." : "Salvar alterações"}
                        className="bg-destaque text-destaque-suave rounded-4xl p-2 w-full font-semibold disabled:cursor-not-allowed disabled:opacity-60"
                        disabled={mutation.isPending}
                    />
                </div>
            </form>
        </div>
    )
}