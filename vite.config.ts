import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    
  },
  server: {
    port: 3000,
    host: '0.0.0.0',
    allowedHosts: ['frontend', 'localhost', '0.0.0.0'],
    proxy: {
      '/api': {
        target: 'http://localhost:5156',
        changeOrigin: true,
      }
    }
  }
})
