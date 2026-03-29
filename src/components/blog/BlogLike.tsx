import { useState } from 'react'
import { getBackendUrl } from '../../lib/useApi'
import type { BlogPostData } from '../../types'
import iconlike from '../../assets/icon/icon-like.png'

function BlogLike({ post }: { post: BlogPostData }) {
    const [likes, setLikes] = useState(post.likes)
//    /v8/api/v1/api/start/like/ маршут только для лайков, дислайков нет
    const handleLike = async () => {
        try {
            const response = await fetch(`${getBackendUrl()}/v8/api/v1/api/start/like/${post.id}`, {
                method: 'POST',
                credentials: 'include',
            })

            if (!response.ok) {
                throw new Error('Failed to like the post')
            }

            setLikes(likes + 1)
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
