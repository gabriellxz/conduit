import { http } from '../lib/http'
import type { Article } from '../types/article'

export interface ArticlesResponse {
    articles: Article[];
    articlesCount: number;
}

export interface TagsResponse {
    tags: string[];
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
    }
}
