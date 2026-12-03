import InputText from "../components/InputText";
import Button from "../components/Button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, Navigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import { useAuthStore } from "../store/authStore";
import { useCreateArticle, useArticleDetail, useUpdateArticle } from "../hooks/useArticles";
import { useGetProfile } from "../hooks/useUsers";
import { newArticleSchema, type NewArticleFormData } from "../schemas/article";

export default function NewArticle() {
    const { slug } = useParams();
    const isEditing = Boolean(slug);
    const storedUser = useAuthStore((state) => state.user);
    const { data: profile, isLoading: isProfileLoading } = useGetProfile();
    const user = profile ?? storedUser;
    const { data: article, isLoading: isArticleLoading, error: articleError } = useArticleDetail(slug ?? "");
    const { mutation: createMutation } = useCreateArticle();
    const { mutation: updateMutation } = useUpdateArticle(slug ?? "");
    const isSubmitting = isEditing ? updateMutation.isPending : createMutation.isPending;
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, dirtyFields }
    } = useForm<NewArticleFormData>({
        resolver: zodResolver(newArticleSchema),
        defaultValues: {
            title: "",
            description: "",
            body: "",
            tags: ""
        }
    });

    useEffect(() => {
        if (!article) return;
        reset({
            title: article.title,
            description: article.description,
            body: article.body,
            tags: article.tagList.join(", ")
        }, { keepDirtyValues: true });
    }, [article, dirtyFields, reset]);

    function submit(data: NewArticleFormData) {
        const tagList = data.tags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean);

        const payload = {
            title: data.title,
            description: data.description,
            body: data.body,
            tagList
        };

        if (isEditing) {
            updateMutation.mutate(payload, { onSuccess: () => reset() });
        } else {
            createMutation.mutate(payload, { onSuccess: () => reset() });
        }
    }

    if (isEditing && (isArticleLoading || (!user && isProfileLoading))) {
        return <p role="status" className="text-center text-texto-sec">Carregando artigo...</p>;
    }

    if (isEditing && articleError) {
        return (
            <div className="text-center text-texto">
                <p>Não foi possível carregar o artigo para edição.</p>
                <Link to="/" className="mt-3 inline-block text-destaque underline">Voltar ao início</Link>
            </div>
        );
    }

    if (isEditing && article && (!user || article.author.username !== user.username)) {
        return <Navigate to={`/article/${article.slug}`} replace />;
    }

    return (
        <main className="mx-auto w-full max-w-3xl px-5 py-8">
            <form className="text-texto w-full" noValidate onSubmit={handleSubmit(submit)}>
                <div>
                    <h1 className="font-display text-[2.2rem]">{isEditing ? "Editar artigo" : "Novo artigo"}</h1>
                </div>
                <div className="mt-5">
                    <div className="flex flex-col mb-5">
                        <label className="mb-1" htmlFor="article-title">Título</label>
                        <InputText
                            id="article-title"
                            type="text"
                            required
                            aria-invalid={Boolean(errors.title)}
                            aria-describedby={errors.title ? "article-title-error" : undefined}
                            {...register("title")}
                        />
                        {errors.title && <span id="article-title-error" role="alert" className="mt-1 text-sm text-perigo">{errors.title.message}</span>}
                    </div>
                    <div className="flex flex-col mb-5">
                        <label className="mb-1" htmlFor="article-description">Sobre o que trata esse artigo?</label>
                        <InputText
                            id="article-description"
                            type="text"
                            required
                            aria-invalid={Boolean(errors.description)}
                            aria-describedby={errors.description ? "article-description-error" : undefined}
                            {...register("description")}
                        />
                        {errors.description && <span id="article-description-error" role="alert" className="mt-1 text-sm text-perigo">{errors.description.message}</span>}
                    </div>
                    <div className="flex flex-col mb-5">
                        <label className="mb-1" htmlFor="article-body">Escreva seu artigo (em Markdown)</label>
                        <textarea
                            id="article-body"
                            className="bg-superficie min-h-96 resize-y border-[0.5px] border-borda-campo p-3 rounded-2xl"
                            required
                            aria-invalid={Boolean(errors.body)}
                            aria-describedby={errors.body ? "article-body-error" : undefined}
                            {...register("body")}
                        />
                        {errors.body && <span id="article-body-error" role="alert" className="mt-1 text-sm text-perigo">{errors.body.message}</span>}
                    </div>
                    <div className="flex flex-col mb-5">
                        <label className="mb-1" htmlFor="article-tags">Tags (separadas por vírgula)</label>
                        <InputText id="article-tags" type="text" {...register("tags")} />
                    </div>
                    <Button
                        text={isSubmitting
                            ? (isEditing ? "Salvando..." : "Publicando...")
                            : (isEditing ? "Salvar alterações" : "Publicar artigo")}
                        className="bg-destaque text-destaque-suave rounded-4xl p-2 w-full font-semibold disabled:cursor-not-allowed disabled:opacity-60"
                        disabled={isSubmitting}
                    />
                </div>
            </form>
        </main>
    )
}