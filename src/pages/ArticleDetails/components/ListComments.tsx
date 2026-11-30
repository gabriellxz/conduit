import { useEffect, useState } from "react";
import { useDeleteComment, useGetComments } from "../../../hooks/useArticles"
import type { Comment } from "../../../types/article";
import type { AuthUser } from "../../../types/user";
import { formatDate } from "../../../utils/formatDate";
import { FaRegUserCircle } from "react-icons/fa";
import { Link, useParams } from "react-router-dom";
import Button from "../../../components/Button";
import ConfirmationDialog from "../../../components/ConfirmationDialog";

interface ListCommentsProps {
    user: AuthUser | null;
    onCountChange: (count: number) => void;
}

export default function ListComments({ user, onCountChange }: ListCommentsProps) {

    const { slug = "" } = useParams();
    const { data } = useGetComments(slug)
    const { mutation: deleteMutation } = useDeleteComment(slug);
    const [commentToDelete, setCommentToDelete] = useState<Comment | null>(null);
    const [page, setPage] = useState(1);

    const comments = data?.comments ?? [];
    const commentsPerPage = 5;
    const pageCount = Math.ceil(comments.length / commentsPerPage);
    const currentPage = Math.min(page, Math.max(pageCount, 1));
    const visibleComments = comments.slice(
        (currentPage - 1) * commentsPerPage,
        currentPage * commentsPerPage
    );

    useEffect(() => {
        onCountChange(comments.length);
    }, [comments.length, onCountChange])

    useEffect(() => {
        setPage(1);
    }, [slug]);

    function deleteComment() {
        if (!commentToDelete) return;
        deleteMutation.mutate(commentToDelete.id, {
            onSuccess: () => setCommentToDelete(null)
        });
    }

    return (
        <>
            {
                visibleComments.map((c: Comment) => (
                    <div className="mb-4 w-full min-w-0 rounded-card border-[0.5px] border-texto-sec/20 bg-superficie p-4" key={c.id}>
                        <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-2">
                                {user?.image ? (
                                    <img src={user.image} alt={user.username} className="w-8 h-8 rounded-full" />
                                ) : (
                                    <FaRegUserCircle className="w-8 h-8" />
                                )}
                                <div>
                                    <Link to={`/profile/${encodeURIComponent(c.author.username)}`} className="hover:text-destaque">
                                        {c.author.username}
                                    </Link>
                                    <p className="text-sm text-texto-sec">{formatDate(c.createdAt)}</p>
                                </div>
                            </div>
                            {user?.username === c.author.username && (
                                <Button
                                    type="button"
                                    fn={() => setCommentToDelete(c)}
                                    text={deleteMutation.isPending && deleteMutation.variables === c.id ? "Excluindo..." : "Excluir"}
                                    className="rounded-4xl border border-perigo px-3 py-1 text-sm font-semibold text-perigo disabled:cursor-not-allowed disabled:opacity-60"
                                    disabled={deleteMutation.isPending}
                                />
                            )}
                        </div>
                        <p className="mt-2">
                            {c.body}
                        </p>
                    </div>
                ))
            }
            {pageCount > 1 && (
                <nav aria-label="Paginação dos comentários" className="flex items-center justify-center gap-2">
                    <button
                        type="button"
                        onClick={() => setPage(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="rounded-full border border-texto-sec/20 px-3 py-1 disabled:opacity-50"
                    >
                        Anterior
                    </button>
                    {Array.from({ length: pageCount }, (_, index) => {
                        const pageNumber = index + 1;
                        return (
                            <button
                                type="button"
                                key={pageNumber}
                                onClick={() => setPage(pageNumber)}
                                aria-current={currentPage === pageNumber ? "page" : undefined}
                                className={`rounded-full px-3 py-1 ${currentPage === pageNumber ? "bg-destaque text-destaque-suave" : "border border-texto-sec/20"}`}
                            >
                                {pageNumber}
                            </button>
                        );
                    })}
                    <button
                        type="button"
                        onClick={() => setPage(currentPage + 1)}
                        disabled={currentPage === pageCount}
                        className="rounded-full border border-texto-sec/20 px-3 py-1 disabled:opacity-50"
                    >
                        Próxima
                    </button>
                </nav>
            )}
            <ConfirmationDialog
                open={Boolean(commentToDelete)}
                title="Excluir comentário?"
                description="Esta ação não pode ser desfeita. O comentário será removido permanentemente."
                confirmText="Excluir comentário"
                pendingText="Excluindo..."
                isPending={deleteMutation.isPending}
                onCancel={() => setCommentToDelete(null)}
                onConfirm={deleteComment}
            />
        </>
    )
}