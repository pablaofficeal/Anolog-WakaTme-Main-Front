import React, { useEffect, useState } from 'react'
import { getBackendUrl } from '../../lib/useApi'
import BlogImages from './BlogImages'

interface BlogPost {
  id: number
  title: string
  preview: string
  created_at: string
  updated_at: string
  slug: string
  likes: number
  comments: number
  dislikes: number
  content: string
  images_url?: string
}

interface BlogPostsGridProps {
  onPostClick: (slug: string) => void
}

const getPreviewImageUrl = (imageUrl?: string) => {
  if (!imageUrl) {
    return undefined
  }

  if (imageUrl.startsWith('http')) {
    return imageUrl
  }

  const normalizedPath = imageUrl
    .replace(/^\/+/, '')
    .replace(/^uploads\//, '')

  return `${getBackendUrl()}/v8/api/v1/api/uploads/${normalizedPath}`
}

const extractImagePathFromContent = (content?: string) => {
  if (!content) {
    return undefined
  }

  const match = content.match(/\[img:([^\]\n]+)\]/i)
  return match?.[1]?.trim()
}

const sanitizePreviewText = (preview?: string) => {
  if (!preview) {
    return ''
  }

  return preview
    .replace(/^\[imgs\]\s*/i, '')
    .replace(/\[img:[^\]\n]+\]\s*/gi, '')
    .trim()
}

const BlogPostsGrid: React.FC<BlogPostsGridProps> = ({ onPostClick }) => {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true)
        const response = await fetch(
          `${getBackendUrl()}/v8/api/v1/api/get/all/blogs/posts`,
          {
            credentials: 'include',
          }
        )

        if (!response.ok) {
          throw new Error('Failed to load posts')
        }

        const data = await response.json()
        const normalizedPosts = (data.posts || []).map((post: BlogPost) => ({
          ...post,
          images_url: getPreviewImageUrl(
            post.images_url || extractImagePathFromContent(post.content),
          ),
          preview: sanitizePreviewText(post.preview),
        }))
        const sortedPosts = normalizedPosts.sort((left, right) => {
          const leftTimestamp = new Date(
            left.updated_at || left.created_at || 0,
          ).getTime()
          const rightTimestamp = new Date(
            right.updated_at || right.created_at || 0,
          ).getTime()

          return rightTimestamp - leftTimestamp
        })

        setPosts(sortedPosts)
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load posts')
        setPosts([])
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  if (loading) {
    return <div className="blog-loading">Loading posts...</div>
  }

  if (error) {
    return (
      <div className="blog-error">
        <p>{error}</p>
      </div>
    )
  }

  if (posts.length === 0) {
    return (
      <div className="blog-empty">
        <p>No posts available yet</p>
      </div>
    )
  }

  return (
    <div className="blog-posts-grid">
      {posts.map((post) => (
        <article
          key={post.id}
          className="blog-post-card"
          onClick={() => onPostClick(post.slug)}
        >
          <div className="blog-post-content">
            <BlogImages post={post} />
            <h2 className="blog-post-title">{post.title}</h2>
            <p className="blog-post-preview">{post.preview}</p>

            <div className="blog-post-meta">
              <span className="blog-post-date">{formatDate(post.created_at)}</span>
              <div className="blog-post-stats">
                <span className="blog-stat">
                  <i className="icon">👍</i> {post.likes}
                </span>
                <span className="blog-stat">
                  <i className="icon">💬</i> {post.comments}
                </span>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

export default BlogPostsGrid
