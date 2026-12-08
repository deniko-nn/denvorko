import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// VITE_BASE задаёт подпапку сайта: «/denvorko/» на GitHub Pages или «/» на своём домене.
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
  resolve: { alias: { '@': new URL('./src', import.meta.url).pathname } }, // как в components.json: путь «@/…» ведёт в src
  build: { sourcemap: false }, // исходники в продакшене не публикуем
  ssgOptions: {
    dirStyle: 'nested',
    script: 'async',
  },
})
