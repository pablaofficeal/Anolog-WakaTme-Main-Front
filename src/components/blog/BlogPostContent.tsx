import React, { useEffect, useState } from 'react'
import { getBackendUrl } from '../../lib/useApi'
import BlogImages from './BlogImages'
import type { BlogPostData } from '../../lib/types/types'
import BlogLike from './BlogLike'
import BlogDislikes from './BlogDislikes'
import BlogWiver from './BlogWiver'

interface BlogPostContentProps {
  slug: string
  onError?: (error: string) => void
  onPostLoaded?: (post: BlogPostData | null) => void
}

const BlogPostContent: React.FC<BlogPostContentProps> = ({ slug, onError, onPostLoaded }) => {
  const [post, setPost] = useState<BlogPostData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [contentHtml, setContentHtml] = useState<string>('')

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true)
        const response = await fetch(
          `${getBackendUrl()}/v8/api/v1/api/get/blogs/post/slug/${slug}`,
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
        const postData = data.post || data
        setPost(postData)
        onPostLoaded?.(postData)

        let html = postData.display_html || ''
        html = html.replace(/src="\/uploads\//g, `src="${getBackendUrl()}/v8/api/v1/api/uploads/`)
        setContentHtml(html)
        setError(null)
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to load post'
        setError(errorMessage)
        onError?.(errorMessage)
        setPost(null)
        onPostLoaded?.(null)
      } finally {
        setLoading(false)
      }
    }

    if (slug) {
      fetchPost()
    }
  }, [slug, onError, onPostLoaded])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const getReadTime = (content: string): number => {
    const wordsPerMinute = 200
    const words = content.trim().split(/\s+/).length
    return Math.ceil(words / wordsPerMinute)
  }

  if (loading) {
    return <div className="blog-loading">Loading post...</div>
  }

  if (error) {
    return (
      <div className="blog-post-error-box">
        <h2>Error</h2>
        <p>{error}</p>
      </div>
    )
  }

  if (!post) {
    return null
  }

  const readTime = getReadTime(post.content)

  return (
    <>
      <article className="blog-post-article-shell">
        <BlogImages post={post} />
        <h1 className="blog-post-title">{post.title}</h1>
        <div className="blog-post-meta-info">
          <div className="blog-post-meta-primary">
            <span className="blog-post-date">{formatDate(post.created_at)}</span>
            <span className="blog-read-time">{readTime} min read</span>
            {post.updated_at !== post.created_at && (
              <>
                <span className="blog-post-separator">•</span>
                <span className="blog-post-updated">Updated {formatDate(post.updated_at)}</span>
              </>
            )}
          </div>
          <div className="blog-post-footer">
            <BlogWiver post={post} />
          </div>
        </div>

        <div
          className="blog-post-content"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />

        <div className="blog-post-reactions">
          <BlogLike post={post} />
          <BlogDislikes post={post} />
        </div>
      </article>
    </>
  )
}

export default BlogPostContent
