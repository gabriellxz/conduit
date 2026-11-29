import { Link, useLocation } from "react-router-dom";
import Button from "../components/Button";
import InputText from "../components/InputText";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLogin } from "../hooks/useUsers";
import { loginSchema, type LoginFormData } from "../schemas/auth";

export default function Login() {
    const location = useLocation();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema)
    });

    const { mutation } = useLogin();

    function onSubmit(data: LoginFormData) {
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
                        Novo por aqui? <Link to={"/register"} state={location.state} className="text-destaque underline">Crie uma conta.</Link>
                    </p>
                </div>
                <div className="mt-5">
                    <div className="flex flex-col mb-5">
                        <label className="mb-1">E-mail</label>
                        <InputText
                            type="email"
                            {...register('email')}
                        />
                        {errors.email && <span className="text-red-500 text-sm mt-1">{errors.email.message}</span>}
                    </div>
                    <div className="flex flex-col mb-5">
                        <label className="mb-1">Senha</label>
                        <InputText
                            type="password"
                            {...register('password')}
                        />
                        {errors.password && <span className="text-red-500 text-sm mt-1">{errors.password.message}</span>}
                    </div>
                    <Button
                        text={mutation.isPending ? "Entrando..." : "Entrar"}
                        className="bg-destaque text-destaque-suave rounded-4xl p-2 w-full font-semibold disabled:cursor-not-allowed disabled:opacity-60"
                        disabled={mutation.isPending}
                    />
                </div>
            </form>
        </div>
    )
}