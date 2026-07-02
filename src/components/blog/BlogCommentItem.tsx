import { useState, type CSSProperties } from 'react'
import { getBackendUrl } from '../../lib/useApi'
import type { BlogComment } from '../../lib/types/types'
import BlogCommentForm from './BlogCommentForm'

type BlogCommentItemProps = {
  canUseProfileIdentity: boolean
  comment: BlogComment
  currentAuthorName?: string
  depth?: number
  isSubmittingReply: boolean
  onReply: (comment: BlogComment, payload: { authorName?: string; content: string }) => Promise<void>
  replyingToId: number | null
  setReplyingToId: (value: number | null) => void
  postAuthorName?: string
}

const MAX_INDENT_DEPTH = 4

const getAvatarUrl = (rawAvatar?: string | null) => {
  if (!rawAvatar) return ''
  if (rawAvatar.startsWith('http://') || rawAvatar.startsWith('https://')) return rawAvatar
  return `${getBackendUrl()}${rawAvatar.startsWith('/') ? rawAvatar : `/${rawAvatar}`}`
}

const getInitials = (name: string) => {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
  return parts[0]?.[0]?.toUpperCase() || '?'
}

const formatDate = (value: string) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Just now'
  return date.toLocaleString('en-US', {
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

const UpIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m18 15-6-6-6 6" />
  </svg>
)

const DownIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
)

const BlogCommentItem = ({
  canUseProfileIdentity,
  comment,
  currentAuthorName,
  depth = 0,
  isSubmittingReply,
  onReply,
  replyingToId,
  setReplyingToId,
  postAuthorName,
}: BlogCommentItemProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [votes, setVotes] = useState(0)
  const [voted, setVoted] = useState<'up' | 'down' | null>(null)

  const isReplying = replyingToId === comment.id
  const authorAvatar = getAvatarUrl(comment.author_avatar)
  const indentLevel = Math.min(depth, MAX_INDENT_DEPTH)
  const isOP = postAuthorName && comment.author_name === postAuthorName
  const hasReplies = comment.replies.length > 0

  const handleVote = (dir: 'up' | 'down') => {
    if (voted === dir) {
      setVoted(null)
      setVotes(v => dir === 'up' ? v - 1 : v + 1)
    } else {
      const delta = voted ? 2 : 1
      setVoted(dir)
      setVotes(v => dir === 'up' ? v + delta : v - delta)
    }
  }

  const handleReplySubmit = async (payload: { authorName?: string; content: string }) => {
    await onReply(comment, payload)
    setReplyingToId(null)
  }

  return (
    <article
      className="blog-comment-card"
      style={{ '--comment-depth': String(indentLevel) } as CSSProperties}
    >
      <div className="blog-comment-gutter">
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
        {hasReplies && (
          <div
            className="blog-comment-collapse-line"
            onClick={() => setIsCollapsed(c => !c)}
            title={isCollapsed ? 'Expand thread' : 'Collapse thread'}
          />
        )}
      </div>

      <div className="blog-comment-body">
        <header className="blog-comment-header">
          <strong className="blog-comment-author-name">{comment.author_name}</strong>
          {isOP && <span className="blog-comment-op-badge">OP</span>}
          <span className="blog-comment-timestamp">{formatDate(comment.created_at)}</span>
        </header>

        {isCollapsed ? (
          <button
            className="blog-comment-action-button"
            onClick={() => setIsCollapsed(false)}
            type="button"
          >
            Show {comment.replies.length} {comment.replies.length === 1 ? 'reply' : 'replies'}
          </button>
        ) : (
          <>
            <p className="blog-comment-content">{comment.content}</p>

            <div className="blog-comment-actions">
              <div className="blog-vote-group">
                <button
                  aria-label="Upvote"
                  className={`blog-vote-btn up${voted === 'up' ? ' active' : ''}`}
                  onClick={() => handleVote('up')}
                  type="button"
                >
                  <UpIcon />
                </button>
                <div className="blog-vote-divider" />
                <span className="blog-vote-count">{votes}</span>
                <div className="blog-vote-divider" />
                <button
                  aria-label="Downvote"
                  className={`blog-vote-btn down${voted === 'down' ? ' active' : ''}`}
                  onClick={() => handleVote('down')}
                  type="button"
                >
                  <DownIcon />
                </button>
              </div>

              {canUseProfileIdentity && (
                <button
                  className="blog-comment-action-button"
                  onClick={() => setReplyingToId(isReplying ? null : comment.id)}
                  type="button"
                >
                  {isReplying ? 'Cancel' : 'Reply'}
                </button>
              )}

              {hasReplies && (
                <button
                  className="blog-comment-action-button"
                  onClick={() => setIsCollapsed(true)}
                  type="button"
                >
                  Hide
                </button>
              )}
            </div>

            {canUseProfileIdentity && isReplying && (
              <div className="blog-comment-reply-form">
                {currentAuthorName && (
                  <p className="blog-comment-identity">
                    Replying as {currentAuthorName}
                  </p>
                )}
                <BlogCommentForm
                  isSubmitting={isSubmittingReply}
                  onSubmit={handleReplySubmit}
                  placeholder={`Reply to ${comment.author_name}…`}
                />
              </div>
            )}

            {hasReplies && (
              <div className="blog-comment-children">
                {comment.replies.map((reply) => (
                  <BlogCommentItem
                    canUseProfileIdentity={canUseProfileIdentity}
                    comment={reply}
                    currentAuthorName={currentAuthorName}
                    depth={depth + 1}
                    isSubmittingReply={isSubmittingReply}
                    key={reply.id}
                    onReply={onReply}
                    postAuthorName={postAuthorName}
                    replyingToId={replyingToId}
                    setReplyingToId={setReplyingToId}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </article>
  )
}

export default BlogCommentItem