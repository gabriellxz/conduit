import ArticleCard from "../../../components/ArticleCard";
import Button from "../../../components/Button";
import CardMessage from "../../../components/CardMessage";
import { useGetArticles } from "../../../hooks/useArticles";
import { useAuthStore } from "../../../store/authStore";
import type { Article } from "../../../types/article";
import { Skeleton } from "@mui/material";

export default function FavoritedList() {

    const user = useAuthStore((state) => state.user);
    const { data, isLoading, isFetching, error, refetch } = useGetArticles({ favorited: user?.username, limit: 10, offset: 0 });

    return (
        <>
            {isLoading ? (
                //LOADING SKELETON
                <>
                    <Skeleton
                        variant='rectangular'
                        height={184}
                        style={{ backgroundColor: "var(--superficie)", width: "100%", borderRadius: "18px", marginBottom: "10px" }}
                    />
                    <Skeleton
                        variant='rectangular'
                        height={184}
                        style={{ backgroundColor: "var(--superficie)", width: "100%", borderRadius: "18px", marginBottom: "10px" }}
                    />
                    <Skeleton
                        variant='rectangular'
                        height={184}
                        style={{ backgroundColor: "var(--superficie)", width: "100%", borderRadius: "18px", marginBottom: "10px" }}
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
                    className="flex justify-center border-2 border-dashed border-line border-perigo p-4 rounded-[18px]"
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
                data?.articles?.length === 0 &&
                <CardMessage
                    text="Nenhum favorito ainda"
                    textSec="Artigos favoritados aparecem aqui."
                    className="flex justify-center border-2 border-dashed border-line border-borda-campo p-4 rounded-[18px]"
                />
            }
        </>
    )
}