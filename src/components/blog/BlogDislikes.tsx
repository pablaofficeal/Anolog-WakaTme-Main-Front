import { useState } from 'react'
import { getBackendUrl } from '../../lib/useApi'
import type { BlogPostData } from '../../types'

function BlogDislikes({ post }: { post: BlogPostData }) {
    const [dislikes, setDislikes] = useState(post.dislikes)
//    /v8/api/v1/api/start/dislike/  маршут для диз-лайков
    const handleLike = async () => {
        try {
            const response = await fetch(`${getBackendUrl()}/v8/api/v1/api/start/dislike/${post.id}`, {
                method: 'POST',
                credentials: 'include',
            })

            if (!response.ok) {
                throw new Error('Failed to like the post')
            }

            setDislikes(dislikes + 1)
        }
        catch (err) {
            console.error(err)
        }
    }

    return (
        <button className="blog-like-button" onClick={handleLike}>
            Dislike ({dislikes})
        </button>
    )
}

export default BlogDislikes
