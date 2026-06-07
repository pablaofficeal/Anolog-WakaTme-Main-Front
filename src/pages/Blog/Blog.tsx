import React from 'react'
import { useNavigate } from 'react-router-dom'
import Menu from '../../components/Menu'
import Footer from '../../components/Footer'
import BlogHeader from '../../components/blog/BlogHeader'
import BlogPostsGrid from '../../components/blog/BlogPostsGrid'

const Blog: React.FC = () => {
  const navigate = useNavigate()

  const handlePostClick = (slug: string) => {
    navigate(`/blog/${slug}`)
  }

  return (
    <>
      <Menu />
      <div className="blog-container">
        <BlogHeader />
        <BlogPostsGrid onPostClick={handlePostClick} />
      </div>
      <Footer />
    </>
  )
}

export default Blog
