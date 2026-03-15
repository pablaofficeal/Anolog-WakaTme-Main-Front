import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { createCssClassObfuscatorPlugin } from './build/css-class-obfuscator.ts'
import { createCssVarObfuscatorPlugin } from './build/css-var-obfuscator.ts'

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
  }
})