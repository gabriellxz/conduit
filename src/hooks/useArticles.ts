import { useQuery } from '@tanstack/react-query'
import { articlesService, type ArticlesResponse, type TagsResponse } from '../services/articles.service'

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