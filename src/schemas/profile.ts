import { z } from "zod";

const imageUrlSchema = z.string().trim().refine((value) => {
    if (!value) return true;

    try {
        const url = new URL(value);
        return url.protocol === "http:" || url.protocol === "https:";
    } catch {
        return false;
    }
}, "Informe uma URL válida com http ou https.");

export const profileSettingsSchema = z.object({
    image: imageUrlSchema,
    username: z.string().trim().min(1, "O nome é obrigatório."),
    bio: z.string(),
    email: z.string().trim().min(1, "E-mail é obrigatório.").pipe(z.email("E-mail inválido.")),
    password: z.string().refine(
        (value) => !value || (value.length >= 8 && value.length <= 128),
        "A senha deve ter entre 8 e 128 caracteres."
    )
});

export type ProfileSettingsFormData = z.infer<typeof profileSettingsSchema>;
