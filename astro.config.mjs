import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO(Phase 5): replace with the real workers.dev URL after the first deploy.
const SITE = 'https://epan-portfolio.workers.dev';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  build: {
    // Keep CSS in external files so the CSP can use style-src 'self' (no 'unsafe-inline').
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      // Never inline assets as data: URIs (CSP: font-src/img-src 'self' only).
      assetsInlineLimit: 0,
    },
  },
  server: { host: '127.0.0.1', port: 4321 },
});
