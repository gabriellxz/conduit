import { Link } from "react-router-dom";
import InputText from "../components/InputText";
import Button from "../components/Button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateUser } from "../hooks/useUsers";
import { registerSchema, type RegisterFormData } from "../schemas/auth";

export default function Register() {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema)
    });

    const { mutation } = useCreateUser();

    function submit(data: RegisterFormData) {
        mutation.mutate(data, {
            onSuccess: () => reset()
        })
    }

    return (
        <div className="flex justify-center">
            <form className="text-texto max-w-115 w-full" onSubmit={handleSubmit(submit)}>
                <div>
                    <h1 className="font-display text-[2.2rem]">Criar conta</h1>
                    <p className="text-texto-sec">
                        Já tem uma conta? <Link to={"/login"} className="text-destaque underline">Entre aqui.</Link>
                    </p>
                </div>
                <div className="mt-5">
                    <div className="flex flex-col mb-5">
                        <label className="mb-1">Nome do usuário</label>
                        <InputText
                            {...register('username')}
                            type="text"
                        />
                        {errors.username && <span className="text-red-500 text-sm mt-1">{errors.username.message}</span>}
                    </div>
                    <div className="flex flex-col mb-5">
                        <label className="mb-1">E-mail</label>
                        <InputText {...register('email')} type="email" />
                        {errors.email && <span className="text-red-500 text-sm mt-1">{errors.email.message}</span>}
                    </div>
                    <div className="flex flex-col mb-5">
                        <label className="mb-1">Senha</label>
                        <InputText {...register('password')} type="password" />
                        {errors.password && <span className="text-red-500 text-sm mt-1">{errors.password.message}</span>}
                    </div>
                    <Button
                        text={mutation.isPending ? "Criando conta..." : "Criar conta"}
                        className="bg-destaque text-destaque-suave rounded-4xl p-2 w-full font-semibold disabled:cursor-not-allowed disabled:opacity-60"
                        disabled={mutation.isPending}
                    />
                </div>
            </form>
        </div>
    )
}