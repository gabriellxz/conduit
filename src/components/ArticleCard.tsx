import { FaRegUserCircle } from "react-icons/fa";
import type { Article } from "../types/article";
import { formatDate } from "../utils/formatDate";
import BadgeTag from "../components/BadgeTag";
import { Link } from "react-router-dom";
import FavoriteButton from "./FavoriteButton";

interface ArticleProps {
    data: Article;
}

export default function ArticleCard({ data }: ArticleProps) {
    return (
        <article className="mb-4 w-full min-w-0 rounded-card border-[0.5px] border-texto-sec/20 bg-superficie p-4">
            <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                    {data?.author.image ? (
                        <img src={data.author.image} alt={data.author.username} className="h-8 w-8 shrink-0 rounded-full" />
                    ) : (
                        <FaRegUserCircle className="h-8 w-8 shrink-0" />
                    )}
                    <div className="min-w-0">
                        <Link to={`/profile/${encodeURIComponent(data.author.username)}`} className="hover:text-destaque">
                            {data.author.username}
                        </Link>
                        <p className="text-sm text-texto-sec">{formatDate(data.createdAt)}</p>
                    </div>
                </div>
                <div className="shrink-0">
                    <FavoriteButton article={data} />
                </div>
            </div>

            <div className="mt-4 min-w-0">
                <Link to={`/article/${data.slug}`} className="block break-words font-display text-2xl">
                    {data.title}
                </Link>
                <p className="mt-2 text-sm text-texto-sec">
                    {data.description}
                </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-sm text-texto-sec">
                {
                    data.tagList.map((tag: string, index: number) => (
                        <BadgeTag tags={tag} key={index} />
                    ))
                }
            </div>
        </article>
    )
}