import { useForm } from "react-hook-form";
import InputText from "../components/InputText";
import Button from "../components/Button";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";
import type { AuthUser } from "../types/user";

export default function Configs() {

    const rmToken = useAuthStore((state) => state.clearToken);
    const user = useAuthStore((state) => state.user);
    const navigate = useNavigate();

    const { register } = useForm<AuthUser>({
        defaultValues:{
            bio: user?.bio,
            email: user?.email,
            image: user?.image,
            username: user?.username
        }
    });

    function logout() {
        rmToken();
        navigate("/");
    }

    return (
        <div className="flex justify-center">
            <form className="text-texto max-w-115 w-full" onSubmit={(event) => event.preventDefault()}>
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
                        <label className="mb-1">Nova senha</label>
                        <InputText
                            type="password"
                            {...register('password')}
                        />
                    </div>
                    <Button text="Salvar alterações" className="bg-destaque text-destaque-suave rounded-4xl p-2 w-full font-semibold" />
                </div>
            </form>
        </div>
    )
}