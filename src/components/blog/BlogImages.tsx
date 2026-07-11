import { getBackendUrl } from "../../lib/useApi"
import type { BlogPostData } from "../../lib/types/types"

function BlogImages({ post }: { post: BlogPostData }) {
  if (!post.images_url) {
    return null
  }

  return (
    <div className="blog-hero-image">
      <img className='img-blogss'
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