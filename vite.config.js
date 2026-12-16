import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

const page = name => fileURLToPath(new URL(`./${name}.html`, import.meta.url))

// Многостраничный сайт: каждая страница — отдельная точка входа
export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        index: page('index'),
        halls: page('halls'),
        booking: page('booking'),
        photographers: page('photographers'),
        about: page('about'),
        admin: page('admin')
      }
    }
  }
})
