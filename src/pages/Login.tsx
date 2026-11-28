import { Link } from "react-router-dom";
import Button from "../components/Button";
import InputText from "../components/InputText";
import { useForm } from "react-hook-form";
import type { UserLogin } from "../types/user";
import { useLogin } from "../hooks/useUsers";

export default function Login() {

    const {
        register,
        handleSubmit,
        reset
    } = useForm<UserLogin>();

    const { mutation } = useLogin();

    function onSubmit(data: UserLogin) {
        mutation.mutate(data, {
            onSuccess: () => reset()
        })
    }

    return (
        <div className="flex justify-center">
            <form className="text-texto max-w-115 w-full" onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <h1 className="font-display text-[2.2rem]">Entrar</h1>
                    <p className="text-texto-sec">
                        Novo por aqui? <Link to={"/register"} className="text-destaque underline">Crie uma conta.</Link>
                    </p>
                </div>
                <div className="mt-5">
                    <div className="flex flex-col mb-5">
                        <label className="mb-1">E-mail</label>
                        <InputText
                            type="email"
                            {...register('email', { required: "E-mail é obrigatório" })}
                        />
                    </div>
                    <div className="flex flex-col mb-5">
                        <label className="mb-1">Senha</label>
                        <InputText
                            type="password"
                            {...register('password', { required: "Senha é obrigatória" })}
                        />
                    </div>
                    <Button text="Entrar" className="bg-destaque text-destaque-suave rounded-4xl p-2 w-full font-semibold" />
                </div>
            </form>
        </div>
    )
}