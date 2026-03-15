import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { createCssClassObfuscatorPlugin } from './build/css-class-obfuscator.ts'
import { createCssVarObfuscatorPlugin } from './build/css-var-obfuscator.ts'
import { createFileNameObfuscatorPlugin } from './build/file-name-obfuscator.ts'

const ALLOWED_HOSTS = ['deb3-78-82-232-52.ngrok-free.app', 'analogwakatime.com']

// Генерируем базовый seed который будет расширен динамическим при каждом билде
const getBaseSeed = () => {
  const buildTime = new Date().toISOString().split('T')[0]
  return `analog-v4-waka-time-front:${buildTime}:${Math.random().toString(36).slice(2, 8)}`
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiUrl = env.VITE_API_URL || 'https://testingmyproject.space'
  const obfuscationSeed = env.CSS_OBFUSCATION_SEED || getBaseSeed()
  const obfuscationEnabled = env.DISABLE_CSS_OBFUSCATION !== '1'

  console.log('[Build] CSS Obfuscation Seed:', obfuscationSeed)
  console.log('[Build] Obfuscation Enabled:', obfuscationEnabled)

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
            createFileNameObfuscatorPlugin({
              seed: obfuscationSeed,
            }),
          ]
        : []),
    ],
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      rollupOptions: {
        output: {
          entryFileNames: (chunkInfo) => {
            // Для основных JS файлов
            if (chunkInfo.isEntry) {
              return 'js/[name]-[hash].js'
            }
            // Для других JS/chunk файлов
            return 'js/[name]-[hash].js'
          },
          chunkFileNames: 'js/[name]-[hash].js',
          assetFileNames: (assetInfo) => {
            const info = assetInfo.name.split('.')
            const ext = info[info.length - 1]
            
            if (['css'].includes(ext)) {
              return `css/[name]-[hash][extname]`
            } else if (['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'ico'].includes(ext)) {
              return `media/[name]-[hash][extname]`
            } else if (['woff', 'woff2', 'ttf', 'otf', 'eot'].includes(ext)) {
              return `fonts/[name]-[hash][extname]`
            } else if (['json', 'xml'].includes(ext)) {
              return `data/[name]-[hash][extname]`
            }
            return `assets/[name]-[hash][extname]`
          },
        },
      },
    },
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
  }
})