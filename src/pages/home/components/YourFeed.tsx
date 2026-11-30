import { Skeleton } from "@mui/material";
import ArticleCard from "../../../components/ArticleCard";
import type { Article } from "../../../types/article";
import { useArticlesFeed } from "../../../hooks/useArticles";
import CardMessage from "../../../components/CardMessage";
import Button from "../../../components/Button";

export default function YourFeed() {

    const { isLoading, isFetching, data, error, refetch } = useArticlesFeed({limit: 10, offset: 0});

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
                data?.articles.map((art: Article, index: number) => (
                    <ArticleCard data={art} key={index} />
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