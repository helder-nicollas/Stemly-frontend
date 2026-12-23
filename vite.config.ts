import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // O navegador só conversa com o Vite, que repassa /api para o FastAPI. Como
      // tudo vem do mesmo endereço, o cookie de login funciona sem configurar CORS.
      '/api': {
        target: 'http://127.0.0.1:8000',
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
