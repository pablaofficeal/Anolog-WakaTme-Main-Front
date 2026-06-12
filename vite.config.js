import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { createCssClassObfuscatorPlugin } from './build/css-class-obfuscator.ts'
import { createCssVarObfuscatorPlugin } from './build/css-var-obfuscator.ts'
import { createHash, randomBytes } from 'crypto'
import { vitePrerenderPlugin } from 'vite-prerender-plugin'

const ALLOWED_HOSTS = ['analogwakatime.com']

const getBaseSeed = () => {
  const buildTime = new Date().toISOString().split('T')[0]
  return `analog-wakatime:${buildTime}:${Math.random().toString(36).slice(2, 8)}`
}

const generateDynamicSeed = () => {
  const timestamp = Date.now().toString(36)
  const random = randomBytes(8).toString('hex')
  return `${timestamp}-${random}`
}

const createHashedFileName = (originalName, seed) => {
  if (originalName.endsWith('.html')) {
    return originalName
  }

  const hash = createHash('sha256')
    .update(`${seed}:${originalName}`)
    .digest('hex')
    .slice(0, 16)

  const hashedName = hash
    .split('')
    .map((char, i) => {
      const charCode = parseInt(char, 16)
      if (i % 2 === 0) {
        return String.fromCharCode(97 + (charCode % 26))
      } else {
        return String.fromCharCode(65 + (charCode % 26))
      }
    })
    .join('')

  return hashedName
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiUrl = env.VITE_API_URL || 'https://testingmyproject.space'
  const obfuscationSeed = env.CSS_OBFUSCATION_SEED || getBaseSeed()
  const obfuscationEnabled = env.DISABLE_CSS_OBFUSCATION !== '1'
  
  const dynamicFileSeed = obfuscationEnabled ? `${obfuscationSeed}:${generateDynamicSeed()}` : ''

  console.log('[Build] CSS Obfuscation Seed:', obfuscationSeed)
  console.log('[Build] File Name Obfuscation Seed:', dynamicFileSeed)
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
          ]
        : []),
      ...vitePrerenderPlugin({
        additionalPrerenderRoutes: [
          '/login',
          '/register',
          '/reset-password',
          '/privacy-policy',
          '/terms-of-service',
          '/faq',
          '/blog',
        ],
      }),
      {
        name: 'force-exit',
        closeBundle() {
            setTimeout(() => {
                console.log('\n[Build] Force exiting process...');
                process.exit(0);
            }, 1000);
        }
      }
    ],
    build: {
      sourcemap: false,
      outDir: 'dist',
      assetsDir: 'analogwakatime/static/assets',
      rollupOptions: {
        output: {
          entryFileNames: (chunkInfo) => {
            const baseName = chunkInfo.name || 'entry'
            const hashedName = obfuscationEnabled ? createHashedFileName(baseName, dynamicFileSeed) : baseName
            return `analogwakatime/static/js/${hashedName}.js`
          },
          chunkFileNames: (chunkInfo) => {
            const baseName = chunkInfo.name || 'chunk'
            const hashedName = obfuscationEnabled ? createHashedFileName(baseName, dynamicFileSeed) : baseName
            return `analogwakatime/static/js/${hashedName}.js`
          },
          assetFileNames: (assetInfo) => {
            const assetName =
              assetInfo.name ||
              (Array.isArray(assetInfo.names) ? assetInfo.names.find((name) => typeof name === 'string' && name.length > 0) : '') ||
              (Array.isArray(assetInfo.originalFileNames)
                ? assetInfo.originalFileNames.find((name) => typeof name === 'string' && name.length > 0)
                : '') ||
              'asset'

            const info = assetName.split('.')
            const ext = info[info.length - 1]
            const baseName = info.slice(0, -1).join('.')
            const hashedName = obfuscationEnabled ? createHashedFileName(baseName, dynamicFileSeed) : baseName
            
            if (['css'].includes(ext)) {
              return `analogwakatime/static/css/${hashedName}.${ext}`
            } else if (['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'ico'].includes(ext)) {
              return `analogwakatime/static/media/${hashedName}.${ext}`
            } else if (['woff', 'woff2', 'ttf', 'otf', 'eot'].includes(ext)) {
              return `analogwakatime/static/fonts/${hashedName}.${ext}`
            } else if (['json', 'xml'].includes(ext)) {
              return `analogwakatime/static/data/${hashedName}.${ext}`
            } else if (['html'].includes(ext)) {
              return `${assetName}`
            }
            return `analogwakatime/static/${hashedName}.${ext}`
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