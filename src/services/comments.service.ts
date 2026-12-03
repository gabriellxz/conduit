import { http } from "../lib/http";
import type { Comment, NewCommentPayload } from "../types/article";

export interface CommentsResponse {
    comments: Comment[];
}

interface CommentResponse {
    comment: Comment;
}

export const commentsService = {
    getComments: async (slug: string): Promise<CommentsResponse> => {
        const { data } = await http.get<CommentsResponse>(`/articles/${slug}/comments`);
        return data;
    },

    createComment: async (slug: string, comment: NewCommentPayload): Promise<Comment> => {
        const { data } = await http.post<CommentResponse>(`/articles/${slug}/comments`, { comment });
        return data.comment;
    },

    deleteComment: async (slug: string, id: number): Promise<void> => {
        await http.delete(`/articles/${slug}/comments/${id}`);
    }
};
