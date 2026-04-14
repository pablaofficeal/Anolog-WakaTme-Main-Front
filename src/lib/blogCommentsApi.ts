import {
  getBackendUrl,
  getCookie,
  readJsonCookie,
} from './useApi'
import type { BlogComment, BlogPostData } from '../types'

type CommentPayload = {
  authorAvatar?: string
  authorName?: string
  content: string
  parentId?: number | null
  postId: number
}

type JsonRecord = Record<string, unknown>
type CommentApiConfig = {
  createEndpoint: string
  getEndpoint: string
}

type ImportMetaEnvWithComments = ImportMeta['env'] & {
  readonly VITE_BLOG_COMMENTS_CREATE_ENDPOINT?: string
  readonly VITE_BLOG_COMMENTS_GET_ENDPOINT?: string
}

const asRecord = (value: unknown): JsonRecord | null =>
  value && typeof value === 'object' && !Array.isArray(value)
    ? (value as JsonRecord)
    : null

const DEFAULT_GET_COMMENTS_ENDPOINT = '/v8/api/v1/api/get/blogs/post/{postId}/comments'
const DEFAULT_CREATE_COMMENT_ENDPOINT = '/v8/api/v1/api/create/comment/{postId}'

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

const extractErrorMessage = (payload: unknown, fallback: string) => {
  const record = asRecord(payload)

  return getString(record?.message, record?.error) || fallback
}

const normalizeEndpointTemplate = (value: string, postId: number) =>
  value
    .trim()
    .replace('{postId}', String(postId))
    .replace(':postId', String(postId))

const getCommentsConfig = (postId: number): CommentApiConfig | null => {
  const env = import.meta.env as ImportMetaEnvWithComments
  const getEndpoint =
    getString(env.VITE_BLOG_COMMENTS_GET_ENDPOINT) || DEFAULT_GET_COMMENTS_ENDPOINT
  const createEndpoint =
    getString(env.VITE_BLOG_COMMENTS_CREATE_ENDPOINT) || DEFAULT_CREATE_COMMENT_ENDPOINT

  return {
    createEndpoint: normalizeEndpointTemplate(createEndpoint, postId),
    getEndpoint: normalizeEndpointTemplate(getEndpoint, postId),
  }
}

const getRequestHeaders = (includeJsonContentType = false, includeAuthHeaders = false) => {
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

const collectRawComments = (payload: unknown): unknown[] => {
  if (Array.isArray(payload)) {
    return payload
  }

  const record = asRecord(payload)
  const candidate = record?.comments ?? record?.data ?? record?.items ?? record?.results

  return Array.isArray(candidate) ? candidate : []
}

const normalizeCommentNode = (value: unknown): BlogComment | null => {
  const record = asRecord(value)

  if (!record) {
    return null
  }

  const id = getNumber(record.id, record.comment_id, record.commentId)
  const content = getString(record.content, record.text, record.message, record.body)

  if (id == null || !content) {
    return null
  }

  const repliesSource = Array.isArray(record.replies)
    ? record.replies
    : Array.isArray(record.children)
      ? record.children
      : []

  return {
    id,
    post_id: getNumber(record.post_id, record.postId) ?? undefined,
    parent_id: getNumber(record.parent_id, record.parentId),
    user_id: getNumber(record.user_id, record.userId),
    author_name: getString(
      record.author_name,
      record.authorName,
      record.user_name,
      record.username,
      record.name,
    ) || 'Anonymous',
    author_avatar: normalizeAvatarUrl(
      record.author_avatar ?? record.authorAvatar ?? record.avatar ?? record.photo_url,
    ),
    content,
    created_at:
      getString(record.created_at, record.createdAt, record.date, record.timestamp) ||
      new Date().toISOString(),
    updated_at: getString(record.updated_at, record.updatedAt) || null,
    replies: repliesSource
      .map((reply) => normalizeCommentNode(reply))
      .filter((reply): reply is BlogComment => reply !== null),
  }
}

const buildCommentTree = (comments: BlogComment[]) => {
  const nodes = new Map<number, BlogComment>()
  const roots: BlogComment[] = []

  comments.forEach((comment) => {
    nodes.set(comment.id, { ...comment, replies: [] })
  })

  comments.forEach((comment) => {
    const node = nodes.get(comment.id)

    if (!node) {
      return
    }

    if (comment.parent_id != null) {
      const parent = nodes.get(comment.parent_id)

      if (parent) {
        parent.replies.push(node)
        return
      }
    }

    roots.push(node)
  })

  return roots
}

const normalizeComments = (payload: unknown) => {
  const rawComments = collectRawComments(payload)
  const comments = rawComments
    .map((comment) => normalizeCommentNode(comment))
    .filter((comment): comment is BlogComment => comment !== null)

  if (comments.some((comment) => comment.replies.length > 0)) {
    return comments
  }

  return buildCommentTree(comments)
}

const countComments = (comments: BlogComment[]): number =>
  comments.reduce((total, comment) => total + 1 + countComments(comment.replies), 0)

const extractCommentCount = (payload: unknown, comments: BlogComment[]) => {
  const record = asRecord(payload)
  const explicitCount = getNumber(
    record?.count,
    record?.total,
    record?.comments_count,
    record?.comment_count,
  )

  return explicitCount ?? countComments(comments)
}

export const getPostApiId = (post: BlogPostData) => post.post_id ?? post.id

export const fetchPostComments = async (post: BlogPostData) => {
  const config = getCommentsConfig(getPostApiId(post))

  const payload = await requestJson<unknown>(
    config!.getEndpoint,
    {
      method: 'GET',
      headers: getRequestHeaders(false, false),
    },
    'Failed to load comments',
  )

  const comments = normalizeComments(payload)

  return {
    comments,
    count: extractCommentCount(payload, comments),
  }
}

export const createPostComment = async ({
  authorAvatar,
  authorName,
  content,
  parentId,
  postId,
}: CommentPayload) => {
  const config = getCommentsConfig(postId)

  await requestJson(
    config!.createEndpoint,
    {
      method: 'POST',
      headers: getRequestHeaders(true, true),
      body: JSON.stringify({
        authorAvatar,
        authorName,
        author_avatar: authorAvatar,
        author_name: authorName,
        body: content,
        content,
        message: content,
        parentId,
        parent_id: parentId,
        postId,
        post_id: postId,
        text: content,
      }),
    },
    'Failed to send comment',
  )
}
