import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// const BASE_URL = import.meta.env.VITE_API_URL

// https://vite.dev/config/
export default defineConfig(({mode}) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
  plugins: [react()],
  server: {
    proxy: {
      // Forward any request starting with /api to your Express server
      '/api': {
        target: env.VITE_API_URL,
        changeOrigin: true,
      },
    },
  },
}
})
