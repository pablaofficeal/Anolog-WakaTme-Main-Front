import type { SeoPage, SeoPages } from './seo'

export function getCanonicalUrl(pathname: string) {
    return `https://analogwakatime.com${pathname}`
}

export function resolveSeoPage(pathname: string, pages: SeoPages): SeoPage {
    return pages[pathname] ?? pages['/']
}
 