export interface Article {
  slug: string
  title: string
  description: string
  body: string
  tagList: string[]
  createdAt: string
  updatedAt: string
  favorited: boolean
  favoritesCount: number
  author: Author
} 

export interface NewArticlePayload {
  title: string
  description: string
  body: string
  tagList: string[]
}

export type UpdateArticlePayload = Partial<NewArticlePayload>

export interface Author {
  username: string
  bio: string
  image: string
  following: boolean
}

export interface Comment {
  id: number
  createdAt: string
  updatedAt: string
  body: string
  author: Author
}

export interface NewCommentPayload {
  body: string
}