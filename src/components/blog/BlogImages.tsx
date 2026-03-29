function BlogImages({ post }: { post: BlogPost }) {
  if (!post.images_url) {
    return null
  }

  return (
    <div className="blog-hero-image">
      <img
        src={post.images_url.startsWith('http') ? post.images_url : `${getBackendUrl()}/v8/api/v1/api/uploads/${post.images_url}`}
        alt={post.title}
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = 'none'
        }}
      />
    </div>
  )
}