import React from 'react'

interface BlogHeaderProps {
  title?: string
  subtitle?: string
}

const BlogHeader: React.FC<BlogHeaderProps> = ({
  title = 'Blog',
  subtitle = 'Latest updates and insights',
}) => {
  return (
    <div className="blog-header">
      <h1 className="blog-title">{title}</h1>
      <p className="blog-subtitle">{subtitle}</p>
    </div>
  )
}

export default BlogHeader
