import { useState, type FormEvent } from 'react'

type BlogCommentFormProps = {
  isSubmitting: boolean
  onSubmit: (payload: { authorName?: string; content: string }) => Promise<void>
  placeholder: string
}

const BlogCommentForm = ({
  isSubmitting,
  onSubmit,
  placeholder,
}: BlogCommentFormProps) => {
  const [content, setContent] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedContent = content.trim()

    if (!trimmedContent) {
      setError('Comment cannot be empty')
      return
    }

    setError('')

    try {
      await onSubmit({
        content: trimmedContent,
      })
      setContent('')
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Failed to send comment')
    }
  }

  return (
    <form className="blog-comment-composer" onSubmit={handleSubmit}>
      <div className="blog-comment-composer-shell">
        <textarea
          className="blog-comment-composer-input"
          onChange={(event) => setContent(event.target.value)}
          placeholder={placeholder}
          rows={1}
          value={content}
        />
        <button
          aria-label="Send comment"
          className="blog-comment-send-button"
          disabled={isSubmitting}
          type="submit"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path
              d="M3.4 20.4 21 12 3.4 3.6l2.4 6.8 8 1.6-8 1.6-2.4 6.8Z"
              fill="currentColor"
            />
          </svg>
        </button>
      </div>
      {error ? <p className="blog-comment-form-error">{error}</p> : null}
    </form>
  )
}

export default BlogCommentForm
