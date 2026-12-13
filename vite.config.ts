import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// VITE_BASE задаёт подпапку сайта: «/denvorko/» на GitHub Pages или «/» на своём домене.
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react(), tailwindcss()],
  build: { sourcemap: false }, // исходники в продакшене не публикуем
  ssgOptions: {
    dirStyle: 'nested',
    script: 'async',
  },
})
