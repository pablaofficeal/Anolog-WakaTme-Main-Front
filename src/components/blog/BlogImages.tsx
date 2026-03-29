import { getBackendUrl } from "../../lib/useApi"
import type { BlogPost } from "../../types" // Adjust the import path based on where BlogPost is defined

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
export default BlogImages