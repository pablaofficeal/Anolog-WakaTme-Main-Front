import type { BlogPostData } from '../../types'
function BlogWiver({ post }: { post: BlogPostData }) {
    return (
            <div className="blog-post-engagement">
          <span className="blog-engagement-item">👍 {post.likes} likes</span>
          <span className="blog-engagement-item">👎 {post.dislikes} dislikes</span>
          <span className="blog-engagement-item">💬 {post.comments} comments</span>
        </div>
    )
}

export default BlogWiver
