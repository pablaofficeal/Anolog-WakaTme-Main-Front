import { useState, type CSSProperties } from 'react'
import { getBackendUrl } from '../../lib/useApi'
import type { BlogComment } from '../../types'
import BlogCommentForm from './BlogCommentForm'

type BlogCommentItemProps = {
  canUseProfileIdentity: boolean
  currentAuthorName?: string
  currentAuthorAvatar?: string
  depth?: number
  isSubmittingReply: boolean
  onReply: (comment: BlogComment, payload: { authorName?: string; content: string }) => Promise<void>
  replyingToId: number | null
  setReplyingToId: (value: number | null) => void
  comment: BlogComment
}

const MAX_INDENT_DEPTH = 6

const getAvatarUrl = (rawAvatar?: string | null) => {
  if (!rawAvatar) {
    return ''
  }

  if (rawAvatar.startsWith('http://') || rawAvatar.startsWith('https://')) {
    return rawAvatar
  }

  return `${getBackendUrl()}${rawAvatar.startsWith('/') ? rawAvatar : `/${rawAvatar}`}`
}

const getInitials = (name: string) => {
  const parts = name.trim().split(/\s+/).filter(Boolean)

  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
  }

  return parts[0]?.[0]?.toUpperCase() || '?'
}

const formatDate = (value: string) => {
  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return 'Just now'
  }

  return date.toLocaleString('en-US', {
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

const BlogCommentItem = ({
  canUseProfileIdentity,
  comment,
  currentAuthorAvatar,
  currentAuthorName,
  depth = 0,
  isSubmittingReply,
  onReply,
  replyingToId,
  setReplyingToId,
}: BlogCommentItemProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const isReplying = replyingToId === comment.id
  const authorAvatar = getAvatarUrl(comment.author_avatar)
  const indentLevel = Math.min(depth, MAX_INDENT_DEPTH)

  const handleReplySubmit = async (payload: { authorName?: string; content: string }) => {
    await onReply(comment, payload)
    setReplyingToId(null)
  }

  return (
    <article
      className="blog-comment-card"
      style={{ '--comment-depth': String(indentLevel) } as CSSProperties}
    >
      <div className="blog-comment-rail" aria-hidden="true" />
      <div className="blog-comment-body">
        <header className="blog-comment-header">
          <div className="blog-comment-author">
            {authorAvatar ? (
              <img
                alt={comment.author_name}
                className="blog-comment-avatar"
                loading="lazy"
                src={authorAvatar}
              />
            ) : (
              <div className="blog-comment-avatar-placeholder">
                {getInitials(comment.author_name)}
              </div>
            )}
            <div className="blog-comment-meta">
              <strong>{comment.author_name}</strong>
              <span>{formatDate(comment.created_at)}</span>
            </div>
          </div>
          <div className="blog-comment-actions">
            <button
              className="blog-comment-action-button"
              onClick={() => setReplyingToId(isReplying ? null : comment.id)}
              type="button"
            >
              Reply
            </button>
            {comment.replies.length > 0 && (
              <button
                className="blog-comment-action-button"
                onClick={() => setIsCollapsed((current) => !current)}
                type="button"
              >
                {isCollapsed ? `Show replies (${comment.replies.length})` : 'Hide replies'}
              </button>
            )}
          </div>
        </header>

        <p className="blog-comment-content">{comment.content}</p>

        {isReplying && (
          <div className="blog-comment-reply-form">
            {canUseProfileIdentity && currentAuthorName ? (
              <p className="blog-comment-identity">Replying as {currentAuthorName}</p>
            ) : null}
            <BlogCommentForm
              canUseProfileIdentity={canUseProfileIdentity}
              initialName={currentAuthorName}
              isSubmitting={isSubmittingReply}
              onSubmit={handleReplySubmit}
              placeholder={`Reply to ${comment.author_name}`}
              submitLabel="Send reply"
            />
          </div>
        )}

        {!isCollapsed && comment.replies.length > 0 && (
          <div className="blog-comment-children">
            {comment.replies.map((reply) => (
              <BlogCommentItem
                canUseProfileIdentity={canUseProfileIdentity}
                comment={reply}
                currentAuthorAvatar={currentAuthorAvatar}
                currentAuthorName={currentAuthorName}
                depth={depth + 1}
                isSubmittingReply={isSubmittingReply}
                key={reply.id}
                onReply={onReply}
                replyingToId={replyingToId}
                setReplyingToId={setReplyingToId}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

export default BlogCommentItem
