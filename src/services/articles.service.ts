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

export const articlesService = {
    listArticles: async (params?: { tag?: string, author?: string, favorited?: string, limit: number, offset: number }): Promise<ArticlesResponse> => {
        const { data } = await http.get<ArticlesResponse>("/articles", { params })
        return data;
    },

    listArticlesFeed: async (params?: { tag?: string, author?: string, limit: number, offset: number }): Promise<ArticlesResponse> => {
        const { data } = await http.get<ArticlesResponse>('/articles/feed', { params })
        return data;
    },

    listTags: async (): Promise<TagsResponse> => {
        const { data } = await http.get<TagsResponse>('/tags')
        return data;
    },

    getArticle: async (slug: string): Promise<Article> => {
        const { data } = await http.get<ArticleResponse>(`/articles/${slug}`)
        return data.article
    },

    createArticle: async (article: NewArticlePayload): Promise<Article> => {
        const { data } = await http.post<ArticleResponse>("/articles", { article })
        return data.article
    },

    updateArticle: async (slug: string, article: UpdateArticlePayload): Promise<Article> => {
        const { data } = await http.put<ArticleResponse>(`/articles/${slug}`, { article })
        return data.article
    },

    deleteArticle: async (slug: string): Promise<void> => {
        await http.delete(`/articles/${slug}`)
    },

    favoriteArticle: async (slug: string): Promise<Article> => {
        const { data } = await http.post<ArticleResponse>(`/articles/${encodeURIComponent(slug)}/favorite`)
        return data.article
    },

    unfavoriteArticle: async (slug: string): Promise<Article> => {
        const { data } = await http.delete<ArticleResponse>(`/articles/${encodeURIComponent(slug)}/favorite`)
        return data.article
    }
}
