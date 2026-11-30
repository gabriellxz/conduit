import { Link, useParams } from "react-router-dom"
import { useArticleDetail, useCreateComment, useDeleteArticle } from "../../hooks/useArticles";
import { FaRegUserCircle } from "react-icons/fa";
import { useAuthStore } from "../../store/authStore";
import { formatDate } from "../../utils/formatDate";
import BadgeTag from "../../components/BadgeTag";
import Markdown from "react-markdown";
import Button from "../../components/Button";
import ConfirmationDialog from "../../components/ConfirmationDialog";
import LoadingArticle from "./components/LoadingArticle";
import ListComments from "./components/ListComments";
import FavoriteButton from "../../components/FavoriteButton";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { Comment } from "../../types/article";
import axios from "axios";

export default function ArticleDetails() {

    const [commentsCount, setCommentsCount] = useState(0);
    const [isDeleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const token = useAuthStore((state) => state.token);
    const user = useAuthStore((state) => state.user);
    const { slug = "" } = useParams();

    const { data, isLoading, isFetching, error, refetch } = useArticleDetail(slug);
    const { mutation } = useCreateComment(slug);
    const { mutation: deleteMutation } = useDeleteArticle(slug);

    const { handleSubmit, register, reset } = useForm<Comment>();
    const isArticleNotFound = axios.isAxiosError(error) && error.response?.status === 404;
    const isNetworkError = axios.isAxiosError(error) && !error.response;

    function createComment(data: Comment) {
        mutation.mutate(data, {
            onSuccess: () => reset()
        })
    }

    return (
        <div className='xl:flex xl:justify-center'>
            <div className="min-w-0 w-full">
                <div className="text-texto mx-auto w-full max-w-3xl px-5 py-8 border-b-[0.5px] border-texto-sec/20">
                    {isLoading ? (
                        <LoadingArticle />
                    ) : error ? (
                        <div className="w-full rounded-card border border-texto-sec/20 bg-superficie p-5 text-center">
                            <h1 className="font-display text-2xl">
                                {isArticleNotFound ? "Artigo não encontrado" : "Não foi possível carregar o artigo"}
                            </h1>
                            <p role="alert" className="mt-2 text-texto-sec">
                                {isArticleNotFound
                                    ? "O artigo pode ter sido removido ou o endereço está incorreto."
                                    : isNetworkError
                                        ? "Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente."
                                        : "Ocorreu um erro ao carregar o artigo. Tente novamente."}
                            </p>
                            {isArticleNotFound ? (
                                <Link
                                    to="/"
                                    className="mt-5 inline-block rounded-4xl bg-destaque p-2 font-semibold text-destaque-suave"
                                >
                                    Voltar aos artigos
                                </Link>
                            ) : (
                                <Button
                                    fn={refetch}
                                    className="mt-5 rounded-4xl bg-destaque p-2 font-semibold text-destaque-suave disabled:cursor-not-allowed disabled:opacity-60"
                                    text={isFetching ? "Tentando novamente..." : "Tentar novamente"}
                                    disabled={isFetching}
                                />
                            )}
                        </div>
                    ) : data ? (
                        <>
                            <div>
                                <h1 className="font-display text-4xl">{data.title}</h1>
                                <div className="mt-3">
                                    <div className="flex items-center gap-2">
                                        {user?.image ? (
                                            <img src={user.image} alt={user.username} className="w-8 h-8 rounded-full" />
                                        ) : (
                                            <FaRegUserCircle className="w-8 h-8" />
                                        )}
                                        <div>
                                            <Link to={`/profile/${encodeURIComponent(data.author.username)}`} className="hover:text-destaque">
                                                {data.author.username}
                                            </Link>
                                            <p className="text-sm text-texto-sec">{formatDate(data.createdAt)}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-4 flex flex-wrap gap-3">
                                    <FavoriteButton article={data} />
                                    {token && user?.username === data.author.username && (
                                        <>
                                            <Link
                                                to={`/article/${data.slug}/edit`}
                                                className="rounded-4xl border border-destaque px-4 py-2 font-semibold text-destaque"
                                            >
                                                Editar artigo
                                            </Link>
                                            <Button
                                                type="button"
                                                fn={() => setDeleteDialogOpen(true)}
                                                text={deleteMutation.isPending ? "Excluindo..." : "Excluir artigo"}
                                                className="rounded-4xl border border-perigo px-4 py-2 font-semibold text-perigo disabled:cursor-not-allowed disabled:opacity-60"
                                                disabled={deleteMutation.isPending}
                                            />
                                        </>
                                    )}
                                </div>
                                <div className="mt-8 min-w-0 max-w-full overflow-x-auto whitespace-pre-wrap break-words leading-relaxed">
                                    <Markdown>{data.body}</Markdown>
                                </div>
                                <div className="mt-5 text-texto-sec flex gap-3 flex-wrap">
                                    {data.tagList.map((tag: string, index: number) => (
                                        <BadgeTag tags={tag} key={index} />
                                    ))}
                                </div>
                            </div>

                            <div className="mt-3">
                                <div>
                                    <h1 className="font-display text-2xl">Comentários ({commentsCount})</h1>
                                </div>

                                <div className="mt-3">
                                    {
                                        !token ? (
                                            <p>
                                                <Link to="/login" className="text-destaque underline">Entre</Link> ou <Link to="/register" className="text-destaque underline">crie uma conta</Link> para comentar.
                                            </p>
                                        ) : (
                                            <form onSubmit={handleSubmit(createComment)}>
                                                <textarea
                                                {...register('body')}
                                                    className="bg-superficie w-full border-[0.5px] border-borda-campo p-3 rounded-2xl"
                                                />
                                                <Button
                                                    text={mutation.isPending ? "Publicando..." : "Publicar comentário"}
                                                    className="bg-destaque text-destaque-suave rounded-4xl p-3 font-semibold disabled:cursor-not-allowed disabled:opacity-60"
                                                    disabled={mutation.isPending}
                                                />
                                            </form>
                                        )
                                    }
                                </div>
                            </div>

                            <div className="mt-5">
                                <ListComments user={user} onCountChange={setCommentsCount} />
                            </div>
                        </>
                    ) : null}
                </div>
            </div>
            <ConfirmationDialog
                open={isDeleteDialogOpen}
                title="Excluir artigo?"
                description="Esta ação não pode ser desfeita. O artigo será removido permanentemente."
                confirmText="Excluir artigo"
                pendingText="Excluindo..."
                isPending={deleteMutation.isPending}
                onCancel={() => setDeleteDialogOpen(false)}
                onConfirm={() => deleteMutation.mutate()}
            />
        </div>
    )
}