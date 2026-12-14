import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base path:
//   GitHub Pages  → '/portfolio/'
//   Vercel / Netlify / Cloudflare Pages → '/'
const base = process.env.VITE_BASE_PATH ?? '/'

export default defineConfig({
  plugins: [react()],
  base,
})
