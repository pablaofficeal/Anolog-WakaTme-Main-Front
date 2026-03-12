import { useEffect } from 'react'

const TRACKER_SRC = 'https://mytracersuuus.space/tracker.js'
const WEBSITE_ID = 'cmjxm92gl0001i2nzpulevjzg'

export const useExternalTracker = () => {
  useEffect(() => {
    if (typeof document === 'undefined') return

    const existing = document.querySelector(
      `script[src="${TRACKER_SRC}"][data-website-id="${WEBSITE_ID}"]`,
    )
    if (existing) return

    const script = document.createElement('script')
    script.src = TRACKER_SRC
    script.async = true
    script.defer = true
    script.setAttribute('data-website-id', WEBSITE_ID)
    document.head.appendChild(script)
  }, [])
}

