import PaginatedArticleList from "../../../components/PaginatedArticleList";

export default function YourFeed() {
    return (
        <PaginatedArticleList
            feed
            emptyState={{
                text: "Seu feed está vazio.",
                textSec: "Siga autores nas páginas dos artigos para ver o que eles publicam aqui."
            }}
            errorClassName="flex justify-center border-2 border-dashed border-line border-perigo p-4 rounded-card mb-4"
        />
    );
}