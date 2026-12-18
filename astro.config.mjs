// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import yaml from '@rollup/plugin-yaml';

// https://astro.build/config
export default defineConfig({
  site: 'https://tskaneva.com',
  // Cloudflare serves folder index pages at URLs with a trailing slash and
  // redirects the slash-less form, so every internal URL must end with "/".
  trailingSlash: 'always',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover'
  },
  vite: {
    plugins: [tailwindcss(), yaml()]
  }
});
