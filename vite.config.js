import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Относительные пути обязательны для публикации на GitHub Pages
// независимо от названия репозитория.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    // Разрешаем превью-хосты песочницы, чтобы приложение открывалось по ссылке.
    allowedHosts: ['.e2b.app', '.arena.ai', 'localhost'],
  },
  preview: {
    host: '0.0.0.0',
    allowedHosts: ['.e2b.app', '.arena.ai', 'localhost'],
  },
})
