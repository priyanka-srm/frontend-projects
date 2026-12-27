import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  base: '/frontend-projects/renderlab-site/',
  build: {
    outDir: '../renderlab-site',
    emptyOutDir: true,
  },
})