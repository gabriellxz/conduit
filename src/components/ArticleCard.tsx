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
        <div className="bg-superficie p-4 rounded-[18px] mb-4 border-[0.5px] border-texto-sec/20">
            <div className="flex justify-between items-center">
                <div className="flex gap-3 items-center">
                    {data?.author.image ? (
                        <img src={data.author.image} alt={data.author.username} className="w-8 h-8 rounded-full" />
                    ) : (
                        <FaRegUserCircle className="w-8 h-8" />
                    )}
                    <div>
                        <Link to={`/profile/${encodeURIComponent(data.author.username)}`} className="hover:text-destaque">
                            {data.author.username}
                        </Link>
                        <p className="text-sm text-texto-sec">{formatDate(data.createdAt)}</p>
                    </div>
                </div>
                <FavoriteButton article={data} />
            </div>

            <div className="mt-3">
                <Link to={`/article/${data.slug}`} className="font-display text-2xl">
                    {data.title}
                </Link>
                <p className="mt-2 text-sm text-texto-sec">
                    {data.description}
                </p>
            </div>

            <div className="flex gap-2 flex-wrap text-texto-sec text-sm mt-3">
                {
                    data.tagList.map((tag: string, index: number) => (
                        <BadgeTag tags={tag} key={index} />
                    ))
                }
            </div>
        </div>
    )
}