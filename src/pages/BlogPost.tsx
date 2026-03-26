import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Menu from '../components/Menu'
import Footer from '../components/Footer'
import BlogPostContent from '../components/blog/BlogPostContent'

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()

  const handleError = (error: string) => {
    if (error === 'Post not found') {
      navigate('/blog')
    }
  }

  return (
    <>
      <Menu />
      <div className="blog-container">
        {slug ? (
          <BlogPostContent slug={slug} onError={handleError} />
        ) : (
          <div className="blog-post-error">
            <h2>Error</h2>
            <p>Post not found</p>
            <button onClick={() => navigate('/blog')} className="blog-back-button">
              ← Back to Blog
            </button>
          </div>
        )}
        <button onClick={() => navigate('/blog')} className="blog-back-button">
          ← Back to Blog
        </button>
      </div>
      <Footer />
    </>
  )
}

export default BlogPost
