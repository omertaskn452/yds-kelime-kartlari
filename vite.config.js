import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative base: the build works on Vercel, Netlify and GitHub Pages alike.
  base: './',
  server: {
    port: 5174,
  },
})
