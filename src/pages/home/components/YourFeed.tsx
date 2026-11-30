import { useEffect, useState } from "react";
import { Skeleton } from "@mui/material";
import ArticleCard from "../../../components/ArticleCard";
import type { Article } from "../../../types/article";
import { useArticlesFeed } from "../../../hooks/useArticles";
import CardMessage from "../../../components/CardMessage";
import Button from "../../../components/Button";
import ArticlePagination from "../../../components/ArticlePagination";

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
                    className="flex justify-center border-2 border-dashed border-line border-perigo p-4 rounded-card mb-4"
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

            {
                !error && data?.articles?.length === 0 &&
                <CardMessage
                    text="Seu feed está vazio."
                    textSec="Siga autores nas páginas dos artigos para ver o que eles publicam aqui."
                    className="flex justify-center border-2 border-dashed border-line border-borda-campo p-4 rounded-card mb-4"
                />
            }
        </>
    )
}