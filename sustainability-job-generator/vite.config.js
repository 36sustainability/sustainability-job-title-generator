import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Netlify sets URL to the main address of the site. Link previews need absolute addresses.
const siteUrl = (globalThis.process.env.URL || 'http://localhost:4173').replace(/\/$/, '')

// https://vite.dev/config/
export default defineConfig({
  build: {
    rollupOptions: { input: ['index.html', 'begriffe/index.html', 'fotos/index.html'] },
  },
  plugins: [
    react(),
    {
      name: 'site-url',
      transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
    },
  ],
})
