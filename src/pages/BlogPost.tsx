import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Menu from '../components/Menu'
import Footer from '../components/Footer'
import BlogPostContent from '../components/blog/BlogPostContent'
import backIcon from '../assets/icon/icon-left-arrow.png'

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
      <div className="blog-post-container">
        <button onClick={() => navigate('/blog')} className="blog-back-link">
          <img src={backIcon} alt="Back" /> Back to Blog
        </button>
        {slug ? (
          <BlogPostContent slug={slug} onError={handleError} />
        ) : (
          <div className="blog-post-error-box">
            <h2>Error</h2>
            <p>Post not found</p>
          </div>
        )}
      </div>
      <Footer />
    </>
  )
}

export default BlogPost
