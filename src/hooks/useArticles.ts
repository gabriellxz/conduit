import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { articlesService, type ArticlesResponse, type TagsResponse } from '../services/articles.service'
import type { Article, NewArticlePayload, UpdateArticlePayload } from '../types/article'
import { toast } from 'react-toastify'

export function useGetArticles(params?: { tag?: string, author?: string, favorited?: string, limit: number, offset: number }) {
  return useQuery<ArticlesResponse>({
    queryKey: ['articles', params],
    queryFn: () => articlesService.listArticles(params),
  })
}

export function useArticlesFeed(params?: { limit: number, offset: number }) {
  return useQuery<ArticlesResponse>({
    queryKey: ['articlesFeed', params],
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
    retry: (failureCount, error) => {
      if (axios.isAxiosError(error) && error.response?.status === 404) return false
      return failureCount < 3
    }
  })
}

export function useCreateArticle() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: (article: NewArticlePayload) => articlesService.createArticle(article),
    onSuccess: (article) => {
      queryClient.invalidateQueries({ queryKey: ['articles'] })
      queryClient.invalidateQueries({ queryKey: ['articlesFeed'] })
      toast.success("Artigo publicado com sucesso!")
      navigate(`/article/${article.slug}`)
    },
    onError: () => {
      toast.error("Não foi possível publicar o artigo. Tente novamente.")
    }
  })

  return { mutation }
}

export function useUpdateArticle(slug: string) {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: (article: UpdateArticlePayload) => articlesService.updateArticle(slug, article),
    onSuccess: (article) => {
      queryClient.removeQueries({ queryKey: ["articleDetail", slug] })
      queryClient.setQueryData(["articleDetail", article.slug], article)
      queryClient.invalidateQueries({ queryKey: ['articles'] })
      queryClient.invalidateQueries({ queryKey: ['articlesFeed'] })
      toast.success("Artigo atualizado com sucesso!")
      navigate(`/article/${article.slug}`)
    },
    onError: () => {
      toast.error("Não foi possível atualizar o artigo. Tente novamente.")
    }
  })

  return { mutation }
}

export function useDeleteArticle(slug: string) {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: () => articlesService.deleteArticle(slug),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: ["articleDetail", slug] })
      queryClient.invalidateQueries({ queryKey: ['articles'] })
      queryClient.invalidateQueries({ queryKey: ['articlesFeed'] })
      toast.success("Artigo excluído com sucesso!")
      navigate("/")
    },
    onError: () => {
      toast.error("Não foi possível excluir o artigo. Tente novamente.")
    }
  })

  return { mutation }
}

interface ToggleFavoriteVariables {
  slug: string
  favorited: boolean
}

export function useToggleFavoriteArticle() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: ({ slug, favorited }: ToggleFavoriteVariables) =>
      favorited
        ? articlesService.favoriteArticle(slug)
        : articlesService.unfavoriteArticle(slug),
    onSuccess: (article) => {
      queryClient.setQueryData(['articleDetail', article.slug], article)
      void queryClient.invalidateQueries({ queryKey: ['articles'] })
      void queryClient.invalidateQueries({ queryKey: ['articlesFeed'] })
      toast.success(article.favorited
        ? "Artigo adicionado aos favoritos!"
        : "Artigo removido dos favoritos.")
    },
    onError: () => {
      toast.error("Não foi possível atualizar os favoritos. Tente novamente.")
    }
  })

  return { mutation }
}
