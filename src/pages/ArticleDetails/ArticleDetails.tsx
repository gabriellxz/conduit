import { Link, useParams } from "react-router-dom"
import { useArticleDetail, useCreateComment, useDeleteArticle } from "../../hooks/useArticles";
import { FaRegUserCircle } from "react-icons/fa";
import { useAuthStore } from "../../store/authStore";
import { formatDate } from "../../utils/formatDate";
import BadgeTag from "../../components/BadgeTag";
import Markdown from "react-markdown";
import CardMessage from "../../components/CardMessage";
import Button from "../../components/Button";
import LoadingArticle from "./components/LoadingArticle";
import ListComments from "./components/ListComments";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { Comment } from "../../types/article";
import { Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";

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

    function createComment(data: Comment) {
        mutation.mutate(data, {
            onSuccess: () => reset()
        })
    }

    return (
        <div className='xl:flex xl:justify-center'>
            <div>
                <div className="text-texto max-w-3xl px-5 py-8 border-b-[0.5px] border-texto-sec/20">
                    {isLoading ? (
                        <LoadingArticle />
                    ) : error ? (
                        <CardMessage
                            text="Não foi possível carregar o artigo. Verifique sua conexão."
                            className="flex justify-center border-2 border-dashed border-line border-perigo p-4 rounded-[18px]"
                        >
                            <Button
                                fn={refetch}
                                className="bg-destaque text-destaque-suave rounded-4xl p-2 font-semibold mt-5 disabled:cursor-not-allowed disabled:opacity-60"
                                text={isFetching ? "Tentando novamente..." : "Tentar novamente"}
                                disabled={isFetching}
                            />
                        </CardMessage>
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
                                            <p>{data.author.username}</p>
                                            <p className="text-sm text-texto-sec">{formatDate(data.createdAt)}</p>
                                        </div>
                                    </div>
                                </div>
                                {token && user?.username === data.author.username && (
                                    <div className="mt-4 flex gap-3">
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
                                    </div>
                                )}
                                <div className="mt-8 whitespace-pre-wrap leading-relaxed">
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
            <Dialog
                open={isDeleteDialogOpen}
                onClose={() => {
                    if (!deleteMutation.isPending) setDeleteDialogOpen(false);
                }}
                aria-labelledby="delete-article-title"
                aria-describedby="delete-article-description"
                slotProps={{
                    paper: {
                        sx: {
                            backgroundColor: "var(--superficie)",
                            color: "var(--texto)",
                            border: "1px solid var(--linha)",
                            borderRadius: "18px"
                        }
                    }
                }}
            >
                <DialogTitle id="delete-article-title" className="font-display">
                    Excluir artigo?
                </DialogTitle>
                <DialogContent>
                    <p id="delete-article-description" className="text-texto-sec">
                        Esta ação não pode ser desfeita. O artigo será removido permanentemente.
                    </p>
                </DialogContent>
                <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
                    <Button
                        type="button"
                        fn={() => setDeleteDialogOpen(false)}
                        text="Cancelar"
                        className="rounded-4xl border border-texto-sec/30 px-4 py-2 font-semibold text-texto disabled:cursor-not-allowed disabled:opacity-60"
                        disabled={deleteMutation.isPending}
                    />
                    <Button
                        type="button"
                        fn={() => deleteMutation.mutate()}
                        text={deleteMutation.isPending ? "Excluindo..." : "Excluir artigo"}
                        className="rounded-4xl bg-perigo px-4 py-2 font-semibold text-fundo disabled:cursor-not-allowed disabled:opacity-60"
                        disabled={deleteMutation.isPending}
                    />
                </DialogActions>
            </Dialog>
        </div>
    )
}