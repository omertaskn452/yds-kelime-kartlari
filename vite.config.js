import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import mockGithub from './dev/mock-github.js'

export default defineConfig({
  // mockGithub only runs on the dev server (see dev/mock-github.js).
  plugins: [react(), mockGithub({ dir: 'src/data/collections' })],
  // Relative base: the build works on Vercel, Netlify and GitHub Pages alike.
  base: './',
  server: {
    port: 5174,
  },
})
