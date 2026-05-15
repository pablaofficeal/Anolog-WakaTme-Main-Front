export const downloadPagePaths = {
    vsCode: '/docs/download/plugins/my/ide/',
    jetBrains: '/docs/download/plugins/my/jetbrains/'
} as const

export const downloadMenuItems = [
    {
        href: downloadPagePaths.vsCode,
        label: 'Visual Studio Code'
    },
    {
        href: downloadPagePaths.jetBrains,
        label: 'JetBrains'
    }
] as const
