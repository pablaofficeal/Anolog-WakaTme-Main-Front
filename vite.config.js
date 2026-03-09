import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const API_URL = "https://testingmyproject.space"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: API_URL,
        changeOrigin: true,
        secure: false,
      },
    },
  },
  preview: {
    allowedHosts: ['deb3-78-82-232-52.ngrok-free.app']
  }

})
