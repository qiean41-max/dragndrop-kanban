import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/drag-drop-kanban/',
  build: {
    outDir: 'docs'  // Setzt den Output-Ordner auf "docs" statt "dist"
  },
})
