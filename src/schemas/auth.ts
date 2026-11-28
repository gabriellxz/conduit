import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().min(1, "E-mail é obrigatório").pipe(z.email("E-mail inválido")),
  password: z.string().min(1, "Senha é obrigatória").min(8, "A senha deve ter pelo menos 8 caracteres"),
});

export const registerSchema = z.object({
  username: z.string().trim().min(1, "Nome do usuário é obrigatório").min(2, "O nome de usuário deve ter pelo menos 2 caracteres"),
  email: z.string().trim().min(1, "E-mail é obrigatório").pipe(z.email("E-mail inválido")),
  password: z.string().min(1, "Senha é obrigatória").min(8, "A senha deve ter pelo menos 8 caracteres"),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
