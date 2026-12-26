import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Link previews need a full image URL. Vercel provides the site's domain at build time.
const socialImage = () => ({
  name: 'social-image',
  transformIndexHtml() {
    const domain = globalThis.process?.env.VERCEL_PROJECT_PRODUCTION_URL
    if (!domain) return []
    return [
      {
        tag: 'meta',
        attrs: { property: 'og:image', content: `https://${domain}/sherry.png` },
        injectTo: 'head',
      },
    ]
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), socialImage()],
})
