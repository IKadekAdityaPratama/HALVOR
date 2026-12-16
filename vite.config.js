import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Using relative base ('./') so builds work cleanly on any GitHub Pages repository URL.
export default defineConfig({
  base: '/HALVOR/',
  plugins: [react()],
  server: {
    port: 5173,
  },
})
