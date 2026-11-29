import { useEffect, useState } from "react";
import { useGetComments } from "../../../hooks/useArticles"
import type { Comment } from "../../../types/article";
import type { AuthUser } from "../../../types/user";
import { formatDate } from "../../../utils/formatDate";
import { FaRegUserCircle } from "react-icons/fa";
import { useParams } from "react-router-dom";

interface ListCommentsProps {
    user: AuthUser | null;
    onCountChange: (count: number) => void;
}

export default function ListComments({ user, onCountChange }: ListCommentsProps) {

    const { slug = "" } = useParams();
    const { data } = useGetComments(slug)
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

    return (
        <>
            {
                visibleComments.map((c: Comment) => (
                    <div className="bg-superficie p-4 rounded-[18px] mb-4 border-[0.5px] border-texto-sec/20" key={c.id}>
                        <div className="flex items-center gap-2">
                            {user?.image ? (
                                <img src={user.image} alt={user.username} className="w-8 h-8 rounded-full" />
                            ) : (
                                <FaRegUserCircle className="w-8 h-8" />
                            )}
                            <div>
                                <p>{c.author.username}</p>
                                <p className="text-sm text-texto-sec">{formatDate(c.createdAt)}</p>
                            </div>
                        </div>
                        <p>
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
        </>
    )
}