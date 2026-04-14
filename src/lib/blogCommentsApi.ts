import { getBackendUrl } from './useApi'
import type { BlogComment, BlogPostData } from '../types'

type CommentPayload = {
  authorAvatar?: string
  authorName?: string
  content: string
  parentId?: number | null
  postId: number
}

type CreateCommentResult = {
  comments: BlogComment[]
  count: number
}

const COMMENT_STORAGE_PREFIX = 'blog-comments:'
const COMMENT_INCREMENT_ENDPOINT = '/v8/api/v1/api/start/comment/{postId}'

const normalizeEndpointTemplate = (value: string, postId: number) =>
  value
    .trim()
    .replace('{postId}', String(postId))
    .replace(':postId', String(postId))

const getStorageKey = (postId: number) => `${COMMENT_STORAGE_PREFIX}${postId}`

const isBrowser = () => typeof window !== 'undefined'

const countComments = (comments: BlogComment[]): number =>
  comments.reduce((total, comment) => total + 1 + countComments(comment.replies), 0)

const normalizeComment = (value: unknown): BlogComment | null => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return null
  }

  const record = value as Record<string, unknown>

  if (typeof record.id !== 'number' || typeof record.content !== 'string') {
    return null
  }

  return {
    id: record.id,
    post_id: typeof record.post_id === 'number' ? record.post_id : undefined,
    parent_id: typeof record.parent_id === 'number' ? record.parent_id : null,
    user_id: typeof record.user_id === 'number' ? record.user_id : null,
    author_name:
      typeof record.author_name === 'string' && record.author_name.trim()
        ? record.author_name.trim()
        : 'Anonymous',
    author_avatar:
      typeof record.author_avatar === 'string' && record.author_avatar.trim()
        ? record.author_avatar.trim()
        : null,
    content: record.content,
    created_at:
      typeof record.created_at === 'string' && record.created_at.trim()
        ? record.created_at
        : new Date().toISOString(),
    updated_at:
      typeof record.updated_at === 'string' && record.updated_at.trim()
        ? record.updated_at
        : null,
    replies: Array.isArray(record.replies)
      ? record.replies
          .map((reply) => normalizeComment(reply))
          .filter((reply): reply is BlogComment => reply !== null)
      : [],
  }
}

const readStoredComments = (postId: number): BlogComment[] => {
  if (!isBrowser()) {
    return []
  }

  try {
    const raw = window.localStorage.getItem(getStorageKey(postId))

    if (!raw) {
      return []
    }

    const parsed = JSON.parse(raw)

    if (!Array.isArray(parsed)) {
      return []
    }

    return parsed
      .map((comment) => normalizeComment(comment))
      .filter((comment): comment is BlogComment => comment !== null)
  } catch {
    return []
  }
}

const writeStoredComments = (postId: number, comments: BlogComment[]) => {
  if (!isBrowser()) {
    return
  }

  window.localStorage.setItem(getStorageKey(postId), JSON.stringify(comments))
}

const createClientComment = ({
  authorAvatar,
  authorName,
  content,
  parentId,
  postId,
}: CommentPayload): BlogComment => ({
  id: Date.now() + Math.floor(Math.random() * 10000),
  post_id: postId,
  parent_id: parentId ?? null,
  user_id: null,
  author_name: authorName?.trim() || 'Anonymous',
  author_avatar: authorAvatar?.trim() || null,
  content,
  created_at: new Date().toISOString(),
  updated_at: null,
  replies: [],
})

const insertReply = (
  comments: BlogComment[],
  parentId: number,
  newComment: BlogComment,
): BlogComment[] =>
  comments.map((comment) => {
    if (comment.id === parentId) {
      return {
        ...comment,
        replies: [...comment.replies, newComment],
      }
    }

    if (comment.replies.length === 0) {
      return comment
    }

    return {
      ...comment,
      replies: insertReply(comment.replies, parentId, newComment),
    }
  })

const appendStoredComment = (payload: CommentPayload) => {
  const currentComments = readStoredComments(payload.postId)
  const newComment = createClientComment(payload)
  const nextComments =
    payload.parentId == null
      ? [...currentComments, newComment]
      : insertReply(currentComments, payload.parentId, newComment)

  writeStoredComments(payload.postId, nextComments)

  return nextComments
}

const parseServerCount = (payload: unknown, fallbackCount: number) => {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return fallbackCount
  }

  const record = payload as Record<string, unknown>

  return typeof record.comments === 'number' ? record.comments : fallbackCount
}

const incrementServerCommentCount = async (postId: number, fallbackCount: number) => {
  const response = await fetch(
    `${getBackendUrl()}${normalizeEndpointTemplate(COMMENT_INCREMENT_ENDPOINT, postId)}`,
    {
      method: 'POST',
      credentials: 'include',
    },
  )
  const payload = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error('Failed to send comment')
  }

  return parseServerCount(payload, fallbackCount)
}

export const getPostApiId = (post: BlogPostData) => post.post_id ?? post.id

export const fetchPostComments = async (post: BlogPostData) => {
  const comments = readStoredComments(getPostApiId(post))

  return {
    comments,
    count: Math.max(post.comments, countComments(comments)),
  }
}

export const createPostComment = async (payload: CommentPayload): Promise<CreateCommentResult> => {
  const currentComments = readStoredComments(payload.postId)
  const optimisticLocalCount =
    countComments(currentComments) + 1
  const serverCount = await incrementServerCommentCount(payload.postId, optimisticLocalCount)
  const comments = appendStoredComment(payload)
  const localCount = countComments(comments)

  return {
    comments,
    count: Math.max(serverCount, localCount),
  }
}
