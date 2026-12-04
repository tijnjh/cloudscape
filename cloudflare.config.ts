import { defineConfig } from 'cf/config'

// static site: build with `pnpm run build`, deploy with `npx cf deploy ./dist`
export default defineConfig({
  worker: {
    name: 'cloudscape',
    compatibilityDate: '2026-12-04',
    domains: ['cloudscape.tijn.dev'],
    assets: { notFoundHandling: 'single-page-application' },
  },
})
