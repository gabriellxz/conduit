import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { commentsService, type CommentsResponse } from "../services/comments.service";
import type { NewCommentPayload } from "../types/article";

export function useGetComments(slug: string) {
    return useQuery<CommentsResponse>({
        queryKey: ["comment", slug],
        queryFn: () => commentsService.getComments(slug),
        enabled: Boolean(slug)
    });
}

export function useCreateComment(slug: string) {
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: (comment: NewCommentPayload) => commentsService.createComment(slug, comment),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ["comment", slug] });
            toast.success("Comentário publicado com sucesso!");
        },
        onError: () => {
            toast.error("Ocorreu um erro ao publicar o seu comentário.");
        }
    });

    return { mutation };
}

export function useDeleteComment(slug: string) {
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: (id: number) => commentsService.deleteComment(slug, id),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ["comment", slug] });
            toast.success("Comentário excluído com sucesso!");
        },
        onError: () => {
            toast.error("Não foi possível excluir o comentário. Tente novamente.");
        }
    });

    return { mutation };
}
