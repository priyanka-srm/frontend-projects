import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/frontend-projects/task-tracker-app-site/',
  build: {
    outDir: '../../task-tracker-app-site',
    emptyOutDir: true,
  },
})