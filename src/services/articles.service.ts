import { http } from '../lib/http'
import type { Article, NewArticlePayload, UpdateArticlePayload } from '../types/article'

export interface ArticlesResponse {
    articles: Article[];
    articlesCount: number;
}

export interface TagsResponse {
    tags: string[];
}

export interface ArticleResponse {
    article: Article;
}

function normalizeArticle(article: Article): Article {
    if (!article || typeof article !== "object") {
        throw new Error("Resposta inválida da API: artigo ausente.")
    }

    return {
        ...article,
        tagList: Array.isArray(article.tagList) ? article.tagList : []
    }
}

function normalizeArticlesResponse(response: ArticlesResponse): ArticlesResponse {
    if (!response || !Array.isArray(response.articles)) {
        throw new Error("Resposta inválida da API: artigos precisam ser uma lista.")
    }

    return {
        ...response,
        articles: response.articles.map(normalizeArticle)
    }
}

export const articlesService = {
    listArticles: async (params?: { tag?: string, author?: string, favorited?: string, limit: number, offset: number }): Promise<ArticlesResponse> => {
        const { data } = await http.get<ArticlesResponse>("/articles", { params })
        return normalizeArticlesResponse(data);
    },

    listArticlesFeed: async (params?: { tag?: string, author?: string, limit: number, offset: number }): Promise<ArticlesResponse> => {
        const { data } = await http.get<ArticlesResponse>('/articles/feed', { params })
        return normalizeArticlesResponse(data);
    },

    listTags: async (): Promise<TagsResponse> => {
        const { data } = await http.get<TagsResponse>('/tags')
        return data;
    },

    getArticle: async (slug: string): Promise<Article> => {
        const { data } = await http.get<ArticleResponse>(`/articles/${slug}`)
        return normalizeArticle(data.article)
    },

    createArticle: async (article: NewArticlePayload): Promise<Article> => {
        const { data } = await http.post<ArticleResponse>("/articles", { article })
        return normalizeArticle(data.article)
    },

    updateArticle: async (slug: string, article: UpdateArticlePayload): Promise<Article> => {
        const { data } = await http.put<ArticleResponse>(`/articles/${slug}`, { article })
        return normalizeArticle(data.article)
    },

    deleteArticle: async (slug: string): Promise<void> => {
        await http.delete(`/articles/${slug}`)
    },

    favoriteArticle: async (slug: string): Promise<Article> => {
        const { data } = await http.post<ArticleResponse>(`/articles/${encodeURIComponent(slug)}/favorite`)
        return normalizeArticle(data.article)
    },

    unfavoriteArticle: async (slug: string): Promise<Article> => {
        const { data } = await http.delete<ArticleResponse>(`/articles/${encodeURIComponent(slug)}/favorite`)
        return normalizeArticle(data.article)
    }
}
