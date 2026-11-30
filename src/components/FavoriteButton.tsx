import { FaHeart, FaRegHeart } from "react-icons/fa"
import { useLocation, useNavigate } from "react-router-dom"
import { useToggleFavoriteArticle } from "../hooks/useArticles"
import { useAuthStore } from "../store/authStore"
import type { Article } from "../types/article"

interface FavoriteButtonProps {
    article: Article
}

export default function FavoriteButton({ article }: FavoriteButtonProps) {
    const token = useAuthStore((state) => state.token)
    const location = useLocation()
    const navigate = useNavigate()
    const { mutation } = useToggleFavoriteArticle()

    function toggleFavorite() {
        if (!token) {
            navigate("/login", { state: { from: location } })
            return
        }

        mutation.mutate({
            slug: article.slug,
            favorited: !article.favorited
        })
    }

    return (
        <button
            type="button"
            onClick={toggleFavorite}
            disabled={mutation.isPending}
            aria-label={article.favorited ? `Desfavoritar ${article.title}` : `Favoritar ${article.title}`}
            aria-pressed={article.favorited}
            className={`inline-flex items-center gap-2 rounded-3xl border border-destaque px-2 py-1 disabled:cursor-not-allowed disabled:opacity-60 ${article.favorited ? "bg-destaque text-destaque-suave" : "text-destaque hover:bg-destaque/10"}`}
        >
            {article.favorited ? <FaHeart aria-hidden="true" /> : <FaRegHeart aria-hidden="true" />}
            <span>{article.favoritesCount}</span>
        </button>
    )
}
