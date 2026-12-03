import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import Button from "../../../components/Button";
import { useCreateComment, useGetComments } from "../../../hooks/useComments";
import type { AuthUser } from "../../../types/user";
import ListComments from "./ListComments";
import { commentSchema, type CommentFormData } from "../../../schemas/comment";
import { zodResolver } from "@hookform/resolvers/zod";

interface ArticleCommentsProps {
    slug: string;
    token: string | null;
    user: AuthUser | null;
}

export default function ArticleComments({ slug, token, user }: ArticleCommentsProps) {
    const { data } = useGetComments(slug);
    const { mutation } = useCreateComment(slug);
    const { handleSubmit, register, reset, formState: { errors } } = useForm<CommentFormData>({
        resolver: zodResolver(commentSchema)
    });
    const comments = data?.comments ?? [];

    function createComment(comment: CommentFormData) {
        mutation.mutate(comment, {
            onSuccess: () => reset()
        });
    }

    return (
        <section className="mt-3" aria-labelledby="article-comments-heading">
            <h2 id="article-comments-heading" className="font-display text-2xl">
                Comentários ({comments.length})
            </h2>

            <div className="mt-3">
                {!token ? (
                    <p>
                        <Link to="/login" className="text-destaque underline">Entre</Link> ou{" "}
                        <Link to="/register" className="text-destaque underline">crie uma conta</Link> para comentar.
                    </p>
                ) : (
                    <form noValidate onSubmit={handleSubmit(createComment)}>
                        <label className="sr-only" htmlFor="comment-body">Comentário</label>
                        <textarea
                            id="comment-body"
                            {...register("body")}
                            required
                            aria-invalid={Boolean(errors.body)}
                            aria-describedby={errors.body ? "comment-body-error" : undefined}
                            className="bg-superficie w-full border-[0.5px] border-borda-campo p-3 rounded-2xl"
                        />
                        {errors.body && (
                            <span id="comment-body-error" role="alert" className="text-perigo text-sm mt-1">
                                {errors.body.message}
                            </span>
                        )}
                        <Button
                            text={mutation.isPending ? "Publicando..." : "Publicar comentário"}
                            className="bg-destaque text-destaque-suave rounded-4xl p-3 font-semibold disabled:cursor-not-allowed disabled:opacity-60"
                            disabled={mutation.isPending}
                        />
                    </form>
                )}
            </div>

            <div className="mt-5">
                <ListComments comments={comments} slug={slug} user={user} />
            </div>
        </section>
    );
}
