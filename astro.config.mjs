import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://callumbirch.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
