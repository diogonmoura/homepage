import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://diogonmoura.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
