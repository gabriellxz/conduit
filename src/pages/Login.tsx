import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Button from "../components/Button";
import InputText from "../components/InputText";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLogin } from "../hooks/useUsers";
import { loginSchema, type LoginFormData } from "../schemas/auth";
import { toast } from "react-toastify";

function isInvalidCredentialsError(error: unknown): boolean {
    if (typeof error !== "object" || error === null || !("response" in error)) return false;

    const response = error.response;
    if (
        typeof response !== "object"
        || response === null
        || !("status" in response)
        || response.status !== 401
        || !("data" in response)
    ) {
        return false;
    }

    const data = response.data;
    if (typeof data !== "object" || data === null || !("errors" in data)) return false;

    const apiErrors = data.errors;
    if (typeof apiErrors !== "object" || apiErrors === null || !("credentials" in apiErrors)) return false;

    return Array.isArray(apiErrors.credentials) && apiErrors.credentials.includes("invalid");
}

export default function Login() {
    const location = useLocation();
    const [invalidCredentials, setInvalidCredentials] = useState(false);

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
        setInvalidCredentials(false);
        mutation.mutate(data, {
            onSuccess: () => reset(),
            onError: (error) => {
                if (isInvalidCredentialsError(error)) {
                    setInvalidCredentials(true);
                    return;
                }

                toast.error("Erro ao fazer login.");
            }
        })
    }

    return (
        <div className="flex justify-center">
            <form
                className="text-texto w-full max-w-md"
                noValidate
                onChange={() => {
                    setInvalidCredentials(false);
                }}
                onSubmit={handleSubmit(onSubmit)}
            >
                <div>
                    <h1 className="font-display text-[2.2rem]">Entrar</h1>
                    <p className="text-texto-sec">
                        Novo por aqui? <Link to={"/register"} state={location.state} className="text-destaque underline">Crie uma conta.</Link>
                    </p>
                </div>
                <div className="mt-5">
                    {invalidCredentials && (
                        <p role="alert" className="mb-4 text-perigo">
                            E-mail ou senha incorretos
                        </p>
                    )}
                    <div className="flex flex-col mb-5">
                        <label className="mb-1" htmlFor="login-email">E-mail</label>
                        <InputText
                            id="login-email"
                            type="email"
                            required
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? "login-email-error" : undefined}
                            {...register('email')}
                        />
                        {errors.email && <span id="login-email-error" role="alert" className="text-perigo text-sm mt-1">{errors.email.message}</span>}
                    </div>
                    <div className="flex flex-col mb-5">
                        <label className="mb-1" htmlFor="login-password">Senha</label>
                        <InputText
                            id="login-password"
                            type="password"
                            required
                            aria-invalid={Boolean(errors.password)}
                            aria-describedby={errors.password ? "login-password-error" : undefined}
                            {...register('password')}
                        />
                        {errors.password && <span id="login-password-error" role="alert" className="text-perigo text-sm mt-1">{errors.password.message}</span>}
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