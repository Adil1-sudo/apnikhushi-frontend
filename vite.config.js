import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'https://api/apnikhushi.com',
      '/sitemap.xml': {
        target: 'http://api/apnikhushi.com',
        rewrite: () => '/api/venues/sitemap.xml'
      }
    }
  }
})
