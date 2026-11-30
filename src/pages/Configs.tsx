import { useForm } from "react-hook-form";
import InputText from "../components/InputText";
import Button from "../components/Button";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";
import type { UpdateUserPayload } from "../types/user";
import { useEditUser } from "../hooks/useUsers";

export default function Configs() {

    const clearAuth = useAuthStore((state) => state.clearAuth);
    const user = useAuthStore((state) => state.user);
    const navigate = useNavigate();
    const { mutation } = useEditUser();

    const { register, handleSubmit, reset, formState: { errors } } = useForm<UpdateUserPayload>({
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

    function saveUser(data: UpdateUserPayload) {
        const { password, ...profile } = data;
        const payload = password ? { ...profile, password } : profile;

        mutation.mutate(payload, {
            onSuccess: () => reset()
        })
    }

    return (
        <div className="flex justify-center">
            <form className="text-texto w-full max-w-md" onSubmit={handleSubmit(saveUser)}>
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
                        <label className="mb-1">Foto de perfil (URL)</label>
                        <InputText
                            type="text"
                            {...register('image')}
                        />
                    </div>
                    <div className="flex flex-col mb-5">
                        <label className="mb-1">Nome</label>
                        <InputText
                            type="text"
                            {...register('username')}
                        />
                    </div>
                    <div className="flex flex-col mb-5">
                        <label className="mb-1">Bio</label>
                        <textarea
                            className="bg-superficie border-[0.5px] border-borda-campo p-3 rounded-2xl"
                            {...register("bio")}
                        />
                    </div>
                    <div className="flex flex-col mb-5">
                        <label className="mb-1">E-mail</label>
                        <InputText
                            type="email"
                            {...register('email')}
                        />
                    </div>
                    <div className="flex flex-col mb-5">
                        <label className="mb-1">Nova senha (opcional)</label>
                        <InputText
                            type="password"
                            {...register('password', {
                                validate: value =>
                                    !value || (value.length >= 8 && value.length <= 128) ||
                                    "A senha deve ter entre 8 e 128 caracteres."
                            })}
                        />
                        <p className="mt-1 text-sm text-texto-sec">Deixe em branco para manter a senha atual.</p>
                        {errors.password && (
                            <p role="alert" className="mt-1 text-sm text-perigo">{errors.password.message}</p>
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