import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Menu from '../../components/Menu'
import Footer from '../../components/Footer'
import BlogPostContent from '../../components/blog/BlogPostContent'
import BlogComments from '../../components/blog/BlogComments'
import type { BlogPostData } from '../../lib/types/types'
import backIcon from '../../assets/icon/icon-left-arrow.png'

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const [post, setPost] = React.useState<BlogPostData | null>(null)

  const handleError = React.useCallback((error: string) => {
    if (error === 'Post not found') {
      navigate('/blog')
    }
  }, [navigate])

  const handleCommentsCountChange = React.useCallback((comments: number) => {
    setPost((currentPost) => {
      if (!currentPost || currentPost.comments === comments) {
        return currentPost
      }

      return {
        ...currentPost,
        comments,
      }
    })
  }, [])

  return (
    <>
      <Menu />
      <div className="blog-post-page">
        <div className="blog-post-container">
          <button onClick={() => navigate('/blog')} className="blog-back-link">
            <img src={backIcon} alt="Back" /> Back to Blog
          </button>
          {slug ? (
            <BlogPostContent slug={slug} onError={handleError} onPostLoaded={setPost} />
          ) : (
            <div className="blog-post-error-box">
              <h2>Error</h2>
              <p>Post not found</p>
            </div>
          )}
        </div>
        {post ? (
          <div className="blog-comments-container">
            <BlogComments onCountChange={handleCommentsCountChange} post={post} />
          </div>
        ) : null}
      </div>
      <Footer />
    </>
  )
}

export default BlogPost
