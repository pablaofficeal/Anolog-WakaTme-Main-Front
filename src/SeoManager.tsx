import { useLocation } from "react-router-dom"
import { seoPages } from "./seo/seo"
import { resolveSeoPage, getCanonicalUrl } from "./seo/seo-utils"
import { SeoTags } from "./seo/SeoTags"

const DEFAULT_IMAGE = "https://analogwakatime.com/icon-flash.png"

function SeoManager() {
    const { pathname } = useLocation()
    const canonical = getCanonicalUrl(pathname)
    const page = resolveSeoPage(pathname, seoPages)

    return <SeoTags page={page} canonical={canonical} imageUrl={DEFAULT_IMAGE} />
}
export default SeoManager