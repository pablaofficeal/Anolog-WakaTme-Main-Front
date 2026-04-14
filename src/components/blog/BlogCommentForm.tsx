import { useState, type FormEvent } from 'react'

type BlogCommentFormProps = {
  canUseProfileIdentity: boolean
  initialName?: string
  isSubmitting: boolean
  onSubmit: (payload: { authorName?: string; content: string }) => Promise<void>
  placeholder: string
  submitLabel: string
}

const BlogCommentForm = ({
  canUseProfileIdentity,
  initialName = '',
  isSubmitting,
  onSubmit,
  placeholder,
  submitLabel,
}: BlogCommentFormProps) => {
  const [content, setContent] = useState('')
  const [authorName, setAuthorName] = useState(initialName)
  const [error, setError] = useState('')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedContent = content.trim()
    const trimmedName = authorName.trim()

    if (!trimmedContent) {
      setError('Comment cannot be empty')
      return
    }

    if (!canUseProfileIdentity && !trimmedName) {
      setError('Enter your name before sending the comment')
      return
    }

    setError('')

    try {
      await onSubmit({
        authorName: canUseProfileIdentity ? undefined : trimmedName,
        content: trimmedContent,
      })
      setContent('')
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Failed to send comment')
    }
  }

  return (
    <form className="blog-comment-form" onSubmit={handleSubmit}>
      {!canUseProfileIdentity && (
        <input
          className="blog-comment-name-input"
          onChange={(event) => setAuthorName(event.target.value)}
          placeholder="Your name"
          type="text"
          value={authorName}
        />
      )}
      <textarea
        className="blog-comment-textarea"
        onChange={(event) => setContent(event.target.value)}
        placeholder={placeholder}
        rows={4}
        value={content}
      />
      <div className="blog-comment-form-footer">
        {error ? <p className="blog-comment-form-error">{error}</p> : <span />}
        <button className="blog-comment-submit-button" disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Sending...' : submitLabel}
        </button>
      </div>
    </form>
  )
}

export default BlogCommentForm
