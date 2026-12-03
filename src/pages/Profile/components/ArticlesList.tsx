import PaginatedArticleList from "../../../components/PaginatedArticleList";

interface ArticlesListProps {
    username: string
}

export default function ArticlesList({ username }: ArticlesListProps) {
    return (
        <PaginatedArticleList
            author={username}
            emptyState={{
                text: "Nenhum artigo publicado",
                textSec: "Quando houver publicações, elas aparecem aqui.",
                className: "flex justify-center border-2 border-dashed border-line border-borda-campo p-4 rounded-card"
            }}
        />
    );
}