import { faq } from '../pages/Docs/data/faq'

export type SeoPage = {
    title: string
    description?: string
    type?: string
    robots?: string
    schema?: (canonical: string) => unknown
}

export type SeoPages = Record<string, SeoPage>

const faqSchema = (canonical: string) => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    url: canonical,
    mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer
        }
    }))
})

export const seoPages: SeoPages = {
    "/": {
        title: "Analog WakaTime — Developer Activity Tracker",
        description:
            "Track coding activity, analyze productivity, visualize projects and languages in real time.",
        type: "website"
    },

    "/faq": {
        title: "FAQ | Analog WakaTime",
        description:
            "Frequently asked questions about Analog WakaTime.",
        schema: faqSchema
    },

    "/blog": {
        title: "Developer Blog | Analog WakaTime",
        description:
            "Developer productivity articles and coding analytics."
    },

    "/privacy-policy": {
        title: "Privacy Policy | Analog WakaTime",
        description:
            "Learn how Analog WakaTime stores and protects your data."
    },

    "/terms-of-service": {
        title: "Terms of Service | Analog WakaTime",
        description:
            "Terms and conditions of using Analog WakaTime."
    },

    "/login": {
        title: "Login",
        robots: "noindex,nofollow"
    },

    "/register": {
        title: "Register",
        robots: "noindex,nofollow"
    },

    "/dashboard": {
        title: "Dashboard",
        robots: "noindex,nofollow"
    },

    "/settings": {
        title: "Settings",
        robots: "noindex,nofollow"
    },

    "/notifications": {
        title: "Notifications",
        robots: "noindex,nofollow"
    }
}