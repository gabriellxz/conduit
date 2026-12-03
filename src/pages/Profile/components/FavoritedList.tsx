import PaginatedArticleList from "../../../components/PaginatedArticleList";

interface FavoritedListProps {
    username: string
}

export default function FavoritedList({ username }: FavoritedListProps) {
    return (
        <PaginatedArticleList
            favorited={username}
            emptyState={{
                text: "Nenhum favorito ainda",
                textSec: "Artigos favoritados aparecem aqui.",
                className: "flex justify-center border-2 border-dashed border-line border-borda-campo p-4 rounded-card"
            }}
        />
    );
}