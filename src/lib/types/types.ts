export interface BlogPost {
  id: number
  post_id?: number
  title: string
  preview: string
  created_at: string
  slug: string
  likes: number
  comments: number
  images_url?: string
}

export interface BlogPostData {
  id: number
  post_id?: number
  title: string
  content: string
  display_html?: string
  created_at: string
  updated_at: string
  likes: number
  dislikes: number
  comments: number
  images_url?: string
}

export interface BlogComment {
  id: number
  post_id?: number
  parent_id?: number | null
  user_id?: number | null
  author_name: string
  author_avatar?: string | null
  content: string
  created_at: string
  updated_at?: string | null
  replies: BlogComment[]
}
