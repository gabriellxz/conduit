import { useEffect, useState } from "react";
import { useGetArticles } from "../../../hooks/useArticles";
import ArticleFeedView from "./ArticleFeedView";

interface FeedGlobalProps {
    tag?: string
}

export default function FeedGlobal({ tag }: FeedGlobalProps) {
    const articlesPerPage = 5;
    const [page, setPage] = useState(1);
    const params = tag
        ? { tag, limit: articlesPerPage, offset: (page - 1) * articlesPerPage }
        : { limit: articlesPerPage, offset: (page - 1) * articlesPerPage };
    const { data, isLoading, isFetching, error, refetch } = useGetArticles(params);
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
        />
    );
}