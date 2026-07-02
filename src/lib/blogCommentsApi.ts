import { getBackendUrl, getCookie, readJsonCookie } from './useApi'
import type { BlogComment, BlogPostData } from './types/types'

type CommentPayload = {
  authorAvatar?: string
  authorName?: string
  content: string
  parentId?: number | null
  postId: number
}

type CommentsResponse = {
  comments: BlogComment[]
  count: number
}

type JsonRecord = Record<string, unknown>

const GET_COMMENTS_ENDPOINT = '/v8/api/v1/api/get/blogs/post/{postId}/comments'
const CREATE_COMMENT_ENDPOINT = '/v8/api/v1/api/create/comment/{postId}'

const normalizeEndpointTemplate = (value: string, postId: number) =>
  value
    .trim()
    .replace('{postId}', String(postId))
    .replace(':postId', String(postId))

const asRecord = (value: unknown): JsonRecord | null =>
  value && typeof value === 'object' && !Array.isArray(value)
    ? (value as JsonRecord)
    : null

const getString = (...values: unknown[]) => {
  for (const value of values) {
    if (typeof value === 'string' && value.trim()) {
      return value.trim()
    }
  }

  return ''
}

const getNumber = (...values: unknown[]) => {
  for (const value of values) {
    if (typeof value === 'number' && Number.isFinite(value)) {
      return value
    }

    if (typeof value === 'string' && value.trim()) {
      const parsed = Number(value)

      if (Number.isFinite(parsed)) {
        return parsed
      }
    }
  }

  return null
}

const extractErrorMessage = (payload: unknown, fallback: string) => {
  const record = asRecord(payload)

  return getString(record?.message, record?.error) || fallback
}

const normalizeAvatarUrl = (value: unknown) => {
  const rawAvatar = getString(value)

  if (!rawAvatar) {
    return null
  }

  if (rawAvatar.startsWith('http://') || rawAvatar.startsWith('https://')) {
    return rawAvatar
  }

  return `${getBackendUrl()}${rawAvatar.startsWith('/') ? rawAvatar : `/${rawAvatar}`}`
}

const normalizeCommentNode = (value: unknown): BlogComment | null => {
  const record = asRecord(value)

  if (!record) {
    return null
  }

  const id = getNumber(record.id, record.comment_id, record.commentId)
  const content = getString(record.content, record.text, record.body, record.message)

  if (id == null || !content) {
    return null
  }

  const rawReplies = Array.isArray(record.replies)
    ? record.replies
    : Array.isArray(record.children)
      ? record.children
      : []

  return {
    id,
    post_id: getNumber(record.post_id, record.postId) ?? undefined,
    parent_id: getNumber(record.parent_id, record.parentId),
    user_id: getNumber(record.user_id, record.userId),
    author_name: getString(record.author_name, record.authorName, record.name) || 'Anonymous',
    author_avatar: normalizeAvatarUrl(record.author_avatar ?? record.authorAvatar ?? record.avatar),
    content,
    created_at:
      getString(record.created_at, record.createdAt, record.date, record.timestamp) ||
      new Date().toISOString(),
    updated_at: getString(record.updated_at, record.updatedAt) || null,
    replies: rawReplies
      .map((reply) => normalizeCommentNode(reply))
      .filter((reply): reply is BlogComment => reply !== null),
  }
}

const countComments = (comments: BlogComment[]): number =>
  comments.reduce((total, comment) => total + 1 + countComments(comment.replies), 0)

const getRequestHeaders = (
  includeJsonContentType = false,
  includeAuthHeaders = false,
) => {
  const headers = new Headers()

  if (includeJsonContentType) {
    headers.set('Content-Type', 'application/json')
  }

  if (includeAuthHeaders) {
    const token = getCookie('auth_token')
    const user = readJsonCookie<Record<string, unknown>>('user')
    const userId = user?.id

    if (token) {
      headers.set('Authorization', `Bearer ${token}`)
    }

    if (userId != null) {
      headers.set('id', String(userId))
    }
  }

  return headers
}

const requestJson = async <T>(
  endpoint: string,
  options: RequestInit,
  fallbackMessage: string,
) => {
  const response = await fetch(`${getBackendUrl()}${endpoint}`, {
    ...options,
    credentials: 'include',
  })
  const payload = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(extractErrorMessage(payload, fallbackMessage))
  }

  return payload as T
}

export const getPostApiId = (post: BlogPostData) => post.post_id ?? post.id

export const fetchPostComments = async (post: BlogPostData): Promise<CommentsResponse> => {
  const payload = await requestJson<unknown>(
    normalizeEndpointTemplate(GET_COMMENTS_ENDPOINT, getPostApiId(post)),
    {
      method: 'GET',
      headers: getRequestHeaders(false, false),
    },
    'Failed to load comments',
  )
  const record = asRecord(payload)
  const commentsSource = Array.isArray(record?.comments) ? record.comments : []
  const comments = commentsSource
    .map((comment) => normalizeCommentNode(comment))
    .filter((comment): comment is BlogComment => comment !== null)
  const count = getNumber(record?.count, record?.comments_count, record?.comment_count)

  return {
    comments,
    count: count ?? countComments(comments),
  }
}

export const createPostComment = async ({
  authorAvatar,
  authorName,
  content,
  parentId,
  postId,
}: CommentPayload): Promise<void> => {
  await requestJson(
    normalizeEndpointTemplate(CREATE_COMMENT_ENDPOINT, postId),
    {
      method: 'POST',
      headers: getRequestHeaders(true, true),
      body: JSON.stringify({
        authorAvatar,
        authorName,
        author_avatar: authorAvatar,
        author_name: authorName,
        content,
        parentId,
        parent_id: parentId,
        postId,
        post_id: postId,
      }),
    },
    'Failed to send comment',
  )
}
