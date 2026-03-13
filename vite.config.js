import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { createCssClassObfuscatorPlugin } from './build/css-class-obfuscator.ts'
import { createCssVarObfuscatorPlugin } from './build/css-var-obfuscator.ts'

const ALLOWED_HOSTS = ['deb3-78-82-232-52.ngrok-free.app', 'analogwakatime.com']

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiUrl = env.VITE_API_URL || 'https://testingmyproject.space'
  const obfuscationSeed = env.CSS_OBFUSCATION_SEED || 'analog-v4-waka-time-front'
  const obfuscationEnabled = env.DISABLE_CSS_OBFUSCATION !== '1'

  return {
    plugins: [
      react(),
      ...(obfuscationEnabled
        ? [
            createCssClassObfuscatorPlugin({
              seed: obfuscationSeed,
              sourceDir: 'src',
            }),
            createCssVarObfuscatorPlugin({
              seed: obfuscationSeed,
              sourceDir: 'src',
            }),
          ]
        : []),
    ],
    server: {
      allowedHosts: ALLOWED_HOSTS,
      proxy: {
        '/api': {
          target: apiUrl,
          changeOrigin: true,
          secure: false,
        },
      },
    },
    preview: {
      allowedHosts: ALLOWED_HOSTS,
    },
    build: {
      cssCodeSplit: true,
      rollupOptions: {
        output: {
          entryFileNames: 'analogwakatime/static/js/[name]-[hash].js',
          chunkFileNames: 'analogwakatime/static/js/[name]-[hash].js',
          assetFileNames: assetInfo => {
            const ext = assetInfo.name?.split('.').pop()?.toLowerCase() ?? ''
            if (ext === 'css') return 'analogwakatime/static/css/[name]-[hash][extname]'
            if (['png', 'jpg', 'jpeg', 'gif', 'svg', 'webp', 'avif'].includes(ext)) {
              return 'analogwakatime/static/main-media/[name]-[hash][extname]'
            }
            if (['woff', 'woff2', 'ttf', 'otf', 'eot'].includes(ext)) {
              return 'analogwakatime/static/main-fonts/[name]-[hash][extname]'
            }
            return 'analogwakatime/static/main-assets/[name]-[hash][extname]'
          },
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('react-router')) return 'router'
              if (id.includes('react')) return 'react'
              if (id.includes('echarts')) return 'echarts'
              return 'vendor'
            }

            if (id.includes('/src/pages/')) {
              const match = id.split('/src/pages/')[1]?.split('/')[0]
              return match ? `page-${match.toLowerCase()}` : null
            }

            if (id.includes('/src/components/')) return 'components'
            if (id.includes('/src/lib/')) return 'lib'

            return null
          },
        },
      },
    },
  }
})
