import { useEffect, useState } from "react";
import type { Article } from "../../../types/article";
import { Skeleton } from "@mui/material";
import ArticleCard from "../../../components/ArticleCard";
import { useGetArticles } from "../../../hooks/useArticles";
import CardMessage from "../../../components/CardMessage";
import Button from "../../../components/Button";
import ArticlePagination from "../../../components/ArticlePagination";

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
        <>
            {isLoading ? (
                //LOADING SKELETON
                <>
                    <Skeleton
                        variant='rectangular'
                        height={184}
                        style={{ backgroundColor: "var(--superficie)", width: "100%", borderRadius: "var(--raio-card)", marginBottom: "1rem" }}
                    />
                    <Skeleton
                        variant='rectangular'
                        height={184}
                        style={{ backgroundColor: "var(--superficie)", width: "100%", borderRadius: "var(--raio-card)", marginBottom: "1rem" }}
                    />
                    <Skeleton
                        variant='rectangular'
                        height={184}
                        style={{ backgroundColor: "var(--superficie)", width: "100%", borderRadius: "var(--raio-card)", marginBottom: "1rem" }}
                    />
                </>
            ) : (
                data?.articles.map((art: Article) => (
                    <ArticleCard data={art} key={art.slug} />
                ))
            )}

            {
                error &&
                <CardMessage
                    text="Algo deu errado. Verifique sua conexão."
                    className="flex justify-center border-2 border-dashed border-line border-perigo p-4 rounded-card"
                >
                    <Button
                        fn={refetch}
                        className="bg-destaque text-destaque-suave rounded-4xl p-2 font-semibold mt-5 disabled:cursor-not-allowed disabled:opacity-60"
                        text={isFetching ? "Tentando novamente..." : "Tentar novamente"}
                        disabled={isFetching}
                    />
                </CardMessage>
            }

            <ArticlePagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
        </>
    )
}