import { FaRegUserCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import type { Author } from "../types/article";
import { formatDate } from "../utils/formatDate";

interface AuthorBylineProps {
    author: Author;
    createdAt: string;
}

export default function AuthorByline({ author, createdAt }: AuthorBylineProps) {
    return (
        <>
            {author.image ? (
                <img
                    src={author.image}
                    alt={author.username}
                    className="h-8 w-8 shrink-0 rounded-full"
                />
            ) : (
                <FaRegUserCircle className="h-8 w-8 shrink-0" />
            )}
            <div className="min-w-0">
                <Link to={`/profile/${encodeURIComponent(author.username)}`} className="hover:text-destaque">
                    {author.username}
                </Link>
                <p className="text-sm text-texto-sec">{formatDate(createdAt)}</p>
            </div>
        </>
    );
}
