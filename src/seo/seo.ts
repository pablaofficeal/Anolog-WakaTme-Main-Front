export type SeoPage = {
    title: string
    description?: string
    type?: string
    robots?: string
    schema?: (canonical: string) => unknown
}

export type SeoPages = Record<string, SeoPage>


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

    "/cookie-policy": {
        title: "Cookie Policy | Analog WakaTime",
        description:
            "Cookie policy of Analog WakaTime."
    },

    "/data-policy": {
        title: "Data Policy | Analog WakaTime",
        description: "Data policy of Analog WakaTime."
    },

    "/export-data-policy": {
        title: "Export Data Policy | Analog WakaTime",
        description: "Export data policy of Analog WakaTime."
    },

    "/login": {
        title: "Analog WakaTime Login",
        description: "Login to Analog WakaTime to track your coding activity.",
    },

    "/register": {
        title: "Analog WakaTime Register",
        description: "Register to Analog WakaTime to track your coding activity.",
    },

    "/dashboard": {
        title: "Analog WakaTime Dashboard",
        robots: "noindex,nofollow"
    },

    "/settings": {
        title: "Analog WakaTime Settings",
        robots: "noindex,nofollow"
    },

    "/notifications": {
        title: "Analog WakaTime Notifications",
        robots: "noindex,nofollow"
    }
}