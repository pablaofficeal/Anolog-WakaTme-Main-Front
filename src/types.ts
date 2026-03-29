export interface BlogPost {
  id: number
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
