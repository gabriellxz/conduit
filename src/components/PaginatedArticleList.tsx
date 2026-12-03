import { useState } from "react";
import { useGetArticles } from "../hooks/useArticles";
import ArticleListView from "./ArticleListView";

interface PaginatedArticleListProps {
    tag?: string;
    author?: string;
    favorited?: string;
    feed?: boolean;
    emptyState?: {
        text: string;
        textSec: string;
        className?: string;
    };
    errorClassName?: string;
}

export default function PaginatedArticleList({
    tag,
    author,
    favorited,
    feed = false,
    emptyState,
    errorClassName
}: PaginatedArticleListProps) {
    const articlesPerPage = 5;
    const [page, setPage] = useState(1);
    const { data, isLoading, isFetching, error, refetch } = useGetArticles({
        tag,
        author,
        favorited,
        feed,
        limit: articlesPerPage,
        offset: (page - 1) * articlesPerPage
    });
    const totalPages = Math.ceil((data?.articlesCount ?? 0) / articlesPerPage);
    const currentPage = Math.min(page, Math.max(totalPages, 1));

    return (
        <ArticleListView
            articles={data?.articles}
            isLoading={isLoading}
            isFetching={isFetching}
            hasError={Boolean(error)}
            onRetry={() => void refetch()}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setPage}
            emptyState={emptyState}
            errorClassName={errorClassName}
        />
    );
}
