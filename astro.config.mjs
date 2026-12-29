import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
  site: 'https://rsansores.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
})
