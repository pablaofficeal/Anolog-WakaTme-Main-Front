import React, { useEffect, useState } from 'react'
import { getBackendUrl } from '../../lib/useApi'

interface BlogPostData {
  id: number
  title: string
  content: string
  created_at: string
  updated_at: string
  likes: number
  dislikes: number
  comments: number
  images_url?: string
}

interface BlogPostContentProps {
  slug: string
  onError?: (error: string) => void
}

const BlogPostContent: React.FC<BlogPostContentProps> = ({ slug, onError }) => {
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
        
        // Parse content to handle image tags
        const parsed = parseContent(postData.content)
        setContentHtml(parsed)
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

  const parseContent = (content: string): string => {
    // Split content by image tags first to preserve them
    const imageRegex = /\[img:([^\]]+)\]/g
    const parts: (string | { type: 'img'; filename: string })[] = []
    let lastIndex = 0
    let match

    // Find all image positions
    while ((match = imageRegex.exec(content)) !== null) {
      // Add text before image
      if (match.index > lastIndex) {
        parts.push(content.substring(lastIndex, match.index))
      }
      // Add image
      parts.push({ type: 'img', filename: match[1] })
      lastIndex = match.index + match[0].length
    }

    // Add remaining text after last image
    if (lastIndex < content.length) {
      parts.push(content.substring(lastIndex))
    }

    // If no images found, just process the whole content
    if (parts.length === 0) {
      parts.push(content)
    }

    // Process each part
    return parts.map(part => {
      if (typeof part === 'object' && part.type === 'img') {
        return `<img src="${getBackendUrl()}/v8/api/v1/api/uploads/${part.filename}" alt="blog image" class="blog-content-image" />`
      }

      // Process text parts
      const text = part as string
      const paragraphs = text.split('\n\n').map(para => {
        if (!para.trim()) {
          return ''
        }
        // Escape HTML in paragraph
        const escaped = para.trim()
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
        
        return `<p>${escaped}</p>`
      })

      return paragraphs.filter(p => p).join('')
    }).join('')
  }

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
      {post.images_url && (
        <div className="blog-hero-image">
          <img 
            src={post.images_url.startsWith('http') ? post.images_url : `${getBackendUrl()}/v8/api/v1/api/uploads/${post.images_url}`} 
            alt={post.title}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none'
            }}
          />
        </div>
      )}

      <h1 className="blog-post-title">{post.title}</h1>

      <div className="blog-post-meta-info">
        <span className="blog-post-date">{formatDate(post.created_at)}</span>
        <span className="blog-post-separator">•</span>
        <span className="blog-read-time">{readTime} min read</span>
        {post.updated_at !== post.created_at && (
          <>
            <span className="blog-post-separator">•</span>
            <span className="blog-post-updated">Updated {formatDate(post.updated_at)}</span>
          </>
        )}
      </div>

      <div 
        className="blog-post-content"
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      />

      <div className="blog-post-footer">
        <div className="blog-post-engagement">
          <span className="blog-engagement-item">👍 {post.likes} likes</span>
          <span className="blog-engagement-item">👎 {post.dislikes} dislikes</span>
          <span className="blog-engagement-item">💬 {post.comments} comments</span>
        </div>
      </div>
    </>
  )
}

export default BlogPostContent
