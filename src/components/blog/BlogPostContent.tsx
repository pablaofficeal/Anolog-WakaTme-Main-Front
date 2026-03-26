import React, { useEffect, useState } from 'react'
import { getBackendUrl } from '../../lib/useApi'

interface BlogPostData {
  id: number
  title: string
  content: string
  display_html: string
  created_at: string
  updated_at: string
  likes: number
  dislikes: number
  comments: number
}

interface BlogPostContentProps {
  slug: string
  onError?: (error: string) => void
}

const BlogPostContent: React.FC<BlogPostContentProps> = ({ slug, onError }) => {
  const [post, setPost] = useState<BlogPostData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true)
        const response = await fetch(
          `${getBackendUrl()}/v8/api/v1/get/blogs/post/${slug}`,
          {
            credentials: 'include',
          }
        )

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error('Post not found')
          }
          throw new Error('Failed to load post')
        }

        const data = await response.json()
        setPost(data.post || data)
        setError(null)
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to load post'
        setError(errorMessage)
        onError?.(errorMessage)
        setPost(null)
      } finally {
        setLoading(false)
      }
    }

    if (slug) {
      fetchPost()
    }
  }, [slug, onError])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  if (loading) {
    return <div className="blog-post-loading">Loading post...</div>
  }

  if (error) {
    return (
      <div className="blog-post-error">
        <h2>Error</h2>
        <p>{error}</p>
      </div>
    )
  }

  if (!post) {
    return null
  }

  return (
    <article className="blog-post-full">
      <header className="blog-post-header">
        <h1 className="blog-post-full-title">{post.title}</h1>
        <div className="blog-post-full-meta">
          <span className="blog-post-full-date">
            Published {formatDate(post.created_at)}
          </span>
          {post.updated_at !== post.created_at && (
            <span className="blog-post-full-updated">
              Updated {formatDate(post.updated_at)}
            </span>
          )}
        </div>
      </header>

      <div className="blog-post-full-content">
        {post.display_html ? (
          <div
            dangerouslySetInnerHTML={{ __html: post.display_html }}
            className="blog-content-html"
          />
        ) : (
          <div className="blog-content-text">{post.content}</div>
        )}
      </div>

      <footer className="blog-post-full-footer">
        <div className="blog-post-reactions">
          <button className="blog-reaction-btn">
            <span>👍</span> Like ({post.likes})
          </button>
          <button className="blog-reaction-btn">
            <span>👎</span> Dislike ({post.dislikes})
          </button>
          <button className="blog-reaction-btn">
            <span>💬</span> Comments ({post.comments})
          </button>
        </div>
      </footer>
    </article>
  )
}

export default BlogPostContent
