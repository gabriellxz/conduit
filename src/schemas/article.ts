import { z } from "zod";

export const newArticleSchema = z.object({
    title: z.string().trim().min(1, "O título é obrigatório."),
    description: z.string().trim().min(1, "A descrição é obrigatória."),
    body: z.string().trim().min(1, "O conteúdo é obrigatório."),
    tags: z.string()
});

export type NewArticleFormData = z.infer<typeof newArticleSchema>;
