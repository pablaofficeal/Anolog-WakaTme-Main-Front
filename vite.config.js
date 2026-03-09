import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const API_URL = "https://testingmyproject.space"
const ALLOWED_HOSTS = ['deb3-78-82-232-52.ngrok-free.app']

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ALLOWED_HOSTS,
    proxy: {
      '/api': {
        target: API_URL,
        changeOrigin: true,
        secure: false,
      },
    },
  },
  preview: {
    allowedHosts: ALLOWED_HOSTS
  }

})
