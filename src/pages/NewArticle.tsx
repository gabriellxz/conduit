import InputText from "../components/InputText";
import Button from "../components/Button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateArticle } from "../hooks/useArticles";
import { newArticleSchema, type NewArticleFormData } from "../schemas/article";

export default function NewArticle() {
    const { mutation } = useCreateArticle();
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<NewArticleFormData>({
        resolver: zodResolver(newArticleSchema),
        defaultValues: {
            title: "",
            description: "",
            body: "",
            tags: ""
        }
    });

    function submit(data: NewArticleFormData) {
        const tagList = data.tags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean);

        mutation.mutate(
            {
                title: data.title,
                description: data.description,
                body: data.body,
                tagList
            },
            { onSuccess: () => reset() }
        );
    }

    return (
        <div className="flex justify-center">
            <form className="text-texto max-w-115 w-full" onSubmit={handleSubmit(submit)}>
                <div>
                    <h1 className="font-display text-[2.2rem]">Novo artigo</h1>
                </div>
                <div className="mt-5">
                    <div className="flex flex-col mb-5">
                        <label className="mb-1">Título</label>
                        <InputText type="text" {...register("title")} />
                        {errors.title && <span role="alert" className="mt-1 text-sm text-perigo">{errors.title.message}</span>}
                    </div>
                    <div className="flex flex-col mb-5">
                        <label className="mb-1">Sobre o que trata esse artigo?</label>
                        <InputText type="text" {...register("description")} />
                        {errors.description && <span role="alert" className="mt-1 text-sm text-perigo">{errors.description.message}</span>}
                    </div>
                    <div className="flex flex-col mb-5">
                        <label className="mb-1">Escreva seu artigo (em Markdown)</label>
                        <textarea
                            className="bg-superficie border-[0.5px] border-borda-campo p-3 rounded-2xl"
                            {...register("body")}
                        />
                        {errors.body && <span role="alert" className="mt-1 text-sm text-perigo">{errors.body.message}</span>}
                    </div>
                    <div className="flex flex-col mb-5">
                        <label className="mb-1">Tags (separadas por vírgula)</label>
                        <InputText type="text" {...register("tags")} />
                    </div>
                    <Button
                        text={mutation.isPending ? "Publicando..." : "Publicar artigo"}
                        className="bg-destaque text-destaque-suave rounded-4xl p-2 w-full font-semibold disabled:cursor-not-allowed disabled:opacity-60"
                        disabled={mutation.isPending}
                    />
                </div>
            </form>
        </div>
    )
}