import { useEffect } from "react";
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

    const comments = data?.comments ?? [];

    useEffect(() => {
        onCountChange(comments.length);
    }, [comments.length, onCountChange])

    return (
        <>
            {
                data?.comments.map((c: Comment, index: number) => (
                    <div className="bg-superficie p-4 rounded-[18px] mb-4 border-[0.5px] border-texto-sec/20" key={index}>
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
        </>
    )
}