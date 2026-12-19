// @ts-check
import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
  site: 'https://tehrankidneyacademy.ir',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  build: {
    format: 'directory'
  },
  integrations: [sitemap({ filter: (p) => !p.includes('/404') })],
  vite: {
    plugins: [tailwindcss()]
  }
})