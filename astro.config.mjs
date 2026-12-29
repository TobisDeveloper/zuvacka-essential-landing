import { defineConfig } from 'astro/config';

const base = process.env.ASTRO_BASE || '/';

export default defineConfig({
  site: 'https://tobisdeveloper.github.io',
  base,
  output: 'static',
  build: {
    assets: '_astro',
  },
});
