import { useState } from 'react'
import { getBackendUrl } from '../../lib/useApi'
import type { BlogPostData } from '../../lib/types/types'
import iconthumbdown from '../../assets/icon/icon-thumb-down.png'
import { getPostApiId } from '../../lib/blogCommentsApi'

function BlogDislikes({ post }: { post: BlogPostData }) {
    const [dislikes, setDislikes] = useState(post.dislikes)
    //    /v8/api/v1/api/start/dislike/  маршут для диз-лайков
    const handleLike = async () => {
        try {
            const response = await fetch(`${getBackendUrl()}/v8/api/v1/api/start/dislike/${getPostApiId(post)}`, {
                method: 'POST',
                credentials: 'include',
            })

            if (!response.ok) {
                throw new Error('Failed to like the post')
            }

            const data = await response.json().catch(() => null)
            setDislikes((currentDislikes) => (
                typeof data?.dislikes === 'number' ? data.dislikes : currentDislikes + 1
            ))
        }
        catch (err) {
            console.error(err)
        }
    }

    return (
        <button className="blog-like-button" onClick={handleLike}>
            <img className='icon-dislike-images' src={iconthumbdown} alt="Dislike" />
            ({dislikes})
        </button>
    )
}

export default BlogDislikes
