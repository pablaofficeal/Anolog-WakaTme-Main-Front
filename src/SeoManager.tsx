import { Helmet } from "react-helmet-async"
import { useLocation } from "react-router-dom"
import { seoPages } from "./seo/seo"

const DEFAULT_IMAGE = "https://analogwakatime.com/icon-flash.png"

function SeoManager() {
    const { pathname } = useLocation();

    const page = seoPages[pathname] ?? seoPages["/"];

    const canonical = `https://analogwakatime.com${pathname}`;

    return (
        <Helmet>

            <title>{page.title}</title>

            <meta
                name="description"
                content={page.description}
            />

            <meta
                name="robots"
                content={page.robots ?? "index,follow"}
            />

            <link
                rel="canonical"
                href={canonical}
            />

            <meta property="og:title" content={page.title} />
            <meta property="og:description" content={page.description} />
            <meta property="og:type" content={page.type ?? "website"} />
            <meta property="og:url" content={canonical} />
            <meta property="og:image" content={DEFAULT_IMAGE} />

            <meta
                name="twitter:card"
                content="summary_large_image"
            />

            <meta
                name="twitter:title"
                content={page.title}
            />

            <meta
                name="twitter:description"
                content={page.description}
            />

            <meta
                name="twitter:image"
                content={DEFAULT_IMAGE}
            />

        </Helmet>
    );
}
export default SeoManager