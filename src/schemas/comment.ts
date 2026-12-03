import z from "zod";

export const commentSchema = z.object({
    body: z.string().trim().min(1, "Escreva um comentário.")
})

export type CommentFormData = z.infer<typeof commentSchema>