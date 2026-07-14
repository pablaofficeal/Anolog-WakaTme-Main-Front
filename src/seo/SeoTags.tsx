import { Helmet } from 'react-helmet-async'
import type { SeoPage } from './seo'
import { webApplicationSchema } from './schemas'

function getPageSchema(page: SeoPage, canonical: string) {
    if (page.schema) {
        return page.schema(canonical)
    }

    return {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        url: canonical,
        name: page.title,
        description: page.description ?? '',
        publisher: {
            '@type': 'Organization',
            name: 'Analog WakaTime',
            url: 'https://analogwakatime.com',
            logo: 'https://analogwakatime.com/icon-flash.png',
            sameAs: [
                'https://t.me/analogwakatime',
                'https://gitea.com/Analog-Code-Monitor',
                'https://analogwakatime.com/blog',
                'https://analogwakatime.com/faq',
                'https://analogwakatime.com/privacy-policy',
                'https://analogwakatime.com/terms-of-service',
                'https://analogwakatime.com/cookie-policy'
            ]
        }
    }
}

export function buildSeoJsonLd(page: SeoPage, canonical: string) {
    const pageSchema = getPageSchema(page, canonical)
    return JSON.stringify([webApplicationSchema(), pageSchema], null, 2)
}

type SeoTagsProps = {
    page: SeoPage
    canonical: string
    imageUrl: string
}

export function SeoTags({ page, canonical, imageUrl }: SeoTagsProps) {
    return (
        <Helmet
            script={[
                {
                    type: 'application/ld+json',
                    innerHTML: buildSeoJsonLd(page, canonical)
                }
            ]}
        >
            <title>{page.title}</title>
            <meta name="description" content={page.description ?? ''} />
            <meta name="robots" content={page.robots ?? 'index,follow'} />
            <link rel="canonical" href={canonical} />
            <meta property="og:title" content={page.title} />
            <meta property="og:description" content={page.description ?? ''} />
            <meta property="og:type" content={page.type ?? 'website'} />
            <meta property="og:url" content={canonical} />
            <meta property="og:image" content={imageUrl} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={page.title} />
            <meta name="twitter:description" content={page.description ?? ''} />
            <meta name="twitter:image" content={imageUrl} />
            <meta name="twitter:site" content="@analogwakatime" />
            <meta name="telegram:channel" content="https://t.me/analogwakatime" />
        </Helmet>
    )
}
