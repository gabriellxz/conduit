import { useEffect, useState } from "react";
import { useArticlesFeed } from "../../../hooks/useArticles";
import ArticleFeedView from "./ArticleFeedView";

export default function YourFeed() {
    const articlesPerPage = 5;
    const [page, setPage] = useState(1);

    const { isLoading, isFetching, data, error, refetch } = useArticlesFeed({
        limit: articlesPerPage,
        offset: (page - 1) * articlesPerPage
    });
    const totalPages = Math.ceil((data?.articlesCount ?? 0) / articlesPerPage);

    useEffect(() => {
        if (totalPages > 0 && page > totalPages) setPage(totalPages);
    }, [page, totalPages]);

    return (
        <ArticleFeedView
            articles={data?.articles}
            isLoading={isLoading}
            isFetching={isFetching}
            hasError={Boolean(error)}
            onRetry={refetch}
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
            emptyState={{
                text: "Seu feed está vazio.",
                textSec: "Siga autores nas páginas dos artigos para ver o que eles publicam aqui."
            }}
            errorClassName="flex justify-center border-2 border-dashed border-line border-perigo p-4 rounded-card mb-4"
        />
    );
}