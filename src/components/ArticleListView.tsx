import { Skeleton } from "@mui/material";
import ArticlePagination from "./ArticlePagination";
import ArticleCard from "./ArticleCard";
import Button from "./Button";
import CardMessage from "./CardMessage";
import type { Article } from "../types/article";

interface ArticleListViewProps {
    articles?: Article[];
    isLoading: boolean;
    isFetching: boolean;
    hasError: boolean;
    onRetry: () => void;
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    emptyState?: {
        text: string;
        textSec: string;
        className?: string;
    };
    errorClassName?: string;
}

export default function ArticleListView({
    articles,
    isLoading,
    isFetching,
    hasError,
    onRetry,
    currentPage,
    totalPages,
    onPageChange,
    emptyState,
    errorClassName = "flex justify-center border-2 border-dashed border-line border-perigo p-4 rounded-card"
}: ArticleListViewProps) {
    return (
        <>
            {isLoading ? (
                Array.from({ length: 3 }, (_, index) => (
                    <Skeleton
                        key={index}
                        variant="rectangular"
                        height={184}
                        style={{
                            backgroundColor: "var(--superficie)",
                            width: "100%",
                            borderRadius: "var(--raio-card)",
                            marginBottom: "1rem"
                        }}
                    />
                ))
            ) : (
                articles?.map((article) => (
                    <ArticleCard data={article} key={article.slug} />
                ))
            )}

            {hasError && (
                <CardMessage text="Algo deu errado. Verifique sua conexão." className={errorClassName}>
                    <Button
                        fn={onRetry}
                        className="bg-destaque text-destaque-suave rounded-4xl p-2 font-semibold mt-5 disabled:cursor-not-allowed disabled:opacity-60"
                        text={isFetching ? "Tentando novamente..." : "Tentar novamente"}
                        disabled={isFetching}
                    />
                </CardMessage>
            )}

            <ArticlePagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={onPageChange}
            />

            {!hasError && articles?.length === 0 && emptyState && (
                <CardMessage
                    text={emptyState.text}
                    textSec={emptyState.textSec}
                    className={emptyState.className ?? "flex justify-center border-2 border-dashed border-line border-borda-campo p-4 rounded-card mb-4"}
                />
            )}
        </>
    );
}
