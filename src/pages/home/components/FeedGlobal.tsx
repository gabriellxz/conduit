import PaginatedArticleList from "../../../components/PaginatedArticleList";

interface FeedGlobalProps {
    tag?: string
}

export default function FeedGlobal({ tag }: FeedGlobalProps) {
    return (
        <PaginatedArticleList
            tag={tag}
            emptyState={{
                text: "Nenhum artigo encontrado.",
                textSec: "Ainda não há artigos para exibir."
            }}
        />
    );
}