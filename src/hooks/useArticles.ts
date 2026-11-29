import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { articlesService, type ArticlesResponse, type CommentsResponse, type TagsResponse } from '../services/articles.service'
import type { Article, Comment } from '../types/article'
import { toast } from 'react-toastify'

export function useGetArticles(params?: { tag?: string, author?: string, favorited?: string, limit: number, offset: number }) {
  return useQuery<ArticlesResponse>({
    queryKey: ['articles', params],
    queryFn: () => articlesService.listArticles(params),
  })
}

export function useArticlesFeed(params?: { limit: number, offset: number }) {
  return useQuery<ArticlesResponse>({
    queryKey: ['articlesFeed'],
    queryFn: () => articlesService.listArticlesFeed(params)
  })
}

export function useGetTags() {
  return useQuery<TagsResponse>({
    queryKey: ['tags'],
    queryFn: articlesService.listTags
  })
}

export function useArticleDetail(slug: string) {
  return useQuery<Article>({
    queryKey: ["articleDetail", slug],
    queryFn: () => articlesService.getArticle(slug),
    enabled: Boolean(slug),
  })
}

export function useGetComments(slug: string) {
  return useQuery<CommentsResponse>({
    queryKey: ["comment", slug],
    queryFn: () => articlesService.getComments(slug),
    enabled: Boolean(slug)
  })
}

export function useCreateComment(slug: string) {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: (data: Comment) => articlesService.createComment(slug, data),
    onSuccess: (comment) => {
      queryClient.setQueryData<CommentsResponse>(["comment", slug], (current) =>
        current
          ? { comments: [...current.comments, comment] }
          : { comments: [comment] }
      )
      queryClient.invalidateQueries({ queryKey: ["comment", slug] })
      toast.success("Comentário publicado com sucesso!");
    },
    onError: () => {
      toast.error("Ocorreu um erro ao publicar o seu comentário.")
    }
  })

  return { mutation }
}