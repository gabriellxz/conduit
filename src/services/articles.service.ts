import { http } from '../lib/http'
import type { Article, Comment, NewArticlePayload, UpdateArticlePayload } from '../types/article'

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

export interface CommentsResponse {
    comments: Comment[];
}

export interface CommentResponse {
    comment: Comment;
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
    },

    getComments: async (slug: string): Promise<CommentsResponse> => {
        const { data } = await http.get<CommentsResponse>(`/articles/${slug}/comments`)
        return data
    },

    createComment: async (slug: string, data: Comment): Promise<Comment> => {
        const { data: response } = await http.post<CommentResponse>(`/articles/${slug}/comments`, {comment: data})
        return response.comment
    },

    deleteComment: async (slug: string, id: number): Promise<void> => {
        await http.delete(`/articles/${slug}/comments/${id}`)
    }
}
