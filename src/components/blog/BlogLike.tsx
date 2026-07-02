import { useState } from 'react'
import { getBackendUrl } from '../../lib/useApi'
import { getPostApiId } from '../../lib/blogCommentsApi'
import type { BlogPostData } from '../../lib/types/types'
import iconlike from '../../assets/icon/icon-like.png'

function BlogLike({ post }: { post: BlogPostData }) {
    const [likes, setLikes] = useState(post.likes)
    //    /v8/api/v1/api/start/like/ маршут только для лайков, дислайков нет
    const handleLike = async () => {
        try {
            const response = await fetch(`${getBackendUrl()}/v8/api/v1/api/start/like/${getPostApiId(post)}`, {
                method: 'POST',
                credentials: 'include',
            })

            if (!response.ok) {
                throw new Error('Failed to like the post')
            }

            const data = await response.json().catch(() => null)
            setLikes((currentLikes) => (
                typeof data?.likes === 'number' ? data.likes : currentLikes + 1
            ))
        }
        catch (err) {
            console.error(err)
        }
    }

    return (
        <button className="blog-like-button" onClick={handleLike}>
            <img className='icon-dislike-images' src={iconlike} alt="Like" />
            ({likes})
        </button>
    )
}

export default BlogLike
