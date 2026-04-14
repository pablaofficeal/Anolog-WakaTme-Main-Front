import { useEffect, useState } from 'react'
import { readJsonCookie } from '../../lib/useApi'
import type { BlogComment, BlogPostData } from '../../types'
import BlogCommentForm from './BlogCommentForm'
import BlogCommentItem from './BlogCommentItem'
import {
  createPostComment,
  fetchPostComments,
  getPostApiId,
} '../../lib/blogCommentsApi'


type BlogCommentsProps = {
  onCountChange?: (count: number) => void
  post: BlogPostData
}

type CurrentUser = {
  avatar: string
  name: string
}

const getStringField = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

const getCurrentUser = (): CurrentUser | null => {
  const user = readJsonCookie<Record<string, unknown>>('user')

  if (!user) {
    return null
  }

  const name = getStringField(user.name)

  return {
    avatar: getStringField(user.avatar),
    name,
  }
}

const BlogComments = ({ onCountChange, post }: BlogCommentsProps) => {
  const postApiId = getPostApiId(post)
  const [comments, setComments] = useState<BlogComment[]>([])
  const [count, setCount] = useState(post.comments)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isSubmittingRoot, setIsSubmittingRoot] = useState(false)
  const [replyingToId, setReplyingToId] = useState<number | null>(null)
  const [isSubmittingReply, setIsSubmittingReply] = useState(false)
  const currentUser = getCurrentUser()
  const canUseProfileIdentity = Boolean(currentUser?.name)

  useEffect(() => {
    let isMounted = true

    const loadComments = async () => {
      try {
        setLoading(true)
        const result = await fetchPostComments(post)

        if (!isMounted) {
          return
        }

        setComments(result.comments)
        setCount(result.count)
        onCountChange?.(result.count)
        setError('')
      } catch (loadError) {
        if (!isMounted) {
          return
        }

        setComments([])
        setCount(post.comments)
        setError(loadError instanceof Error ? loadError.message : 'Failed to load comments')
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadComments()

    return () => {
      isMounted = false
    }
  }, [onCountChange, post.id, post.post_id, post.comments])

  const reloadComments = async () => {
    const result = await fetchPostComments(post)
    setComments(result.comments)
    setCount(result.count)
    onCountChange?.(result.count)
    setError('')
  }

  const submitComment = async (
    payload: { authorName?: string; content: string },
    parentId?: number | null,
  ) => {
    const authorName = payload.authorName || currentUser?.name
    const authorAvatar = currentUser?.avatar

    await createPostComment({
      authorAvatar,
      authorName,
      content: payload.content,
      parentId,
      postId: postApiId,
    })

    await reloadComments()
  }

  const handleRootSubmit = async (payload: { authorName?: string; content: string }) => {
    try {
      setIsSubmittingRoot(true)
      await submitComment(payload, null)
    } finally {
      setIsSubmittingRoot(false)
    }
  }

  const handleReplySubmit = async (
    comment: BlogComment,
    payload: { authorName?: string; content: string },
  ) => {
    try {
      setIsSubmittingReply(true)
      await submitComment(payload, comment.id)
    } finally {
      setIsSubmittingReply(false)
    }
  }

  return (
    <section className="blog-comments-section">
      <div className="blog-comments-heading">
        <div>
          <p className="blog-comments-eyebrow">Discussion</p>
          <h2 className="blog-comments-title">{count} comments</h2>
        </div>
        <span className="blog-comments-post-id">Post #{postApiId}</span>
      </div>

      {canUseProfileIdentity && currentUser?.name ? (
        <p className="blog-comment-identity">Commenting as {currentUser.name}</p>
      ) : (
        <p className="blog-comment-identity">You can comment without login, just enter your name.</p>
      )}

      <BlogCommentForm
        canUseProfileIdentity={canUseProfileIdentity}
        initialName={currentUser?.name}
        isSubmitting={isSubmittingRoot}
        onSubmit={handleRootSubmit}
        placeholder="Share your thoughts about this post"
        submitLabel="Post comment"
      />

      {loading ? <div className="blog-loading">Loading comments...</div> : null}

      {!loading && error ? <div className="blog-error"><p>{error}</p></div> : null}

      {!loading && !error && comments.length === 0 ? (
        <div className="blog-comments-empty">
          <p>No comments yet. Start the thread.</p>
        </div>
      ) : null}

      {!loading && !error && comments.length > 0 ? (
        <div className="blog-comments-tree">
          {comments.map((comment) => (
            <BlogCommentItem
              canUseProfileIdentity={canUseProfileIdentity}
              comment={comment}
              currentAuthorAvatar={currentUser?.avatar}
              currentAuthorName={currentUser?.name}
              key={comment.id}
              isSubmittingReply={isSubmittingReply}
              onReply={handleReplySubmit}
              replyingToId={replyingToId}
              setReplyingToId={setReplyingToId}
            />
          ))}
        </div>
      ) : null}
    </section>
  )
}

export default BlogComments
