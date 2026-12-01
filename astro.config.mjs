// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Project Pages site: https://vivekverma1993.github.io/vivek-verma/
// Do not deploy to vivekverma1993.github.io or kavivek.github.io.
const site = process.env.SITE ?? 'https://vivekverma1993.github.io';
const base = process.env.BASE_PATH ?? '/vivek-verma/';

// https://astro.build/config
export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [mdx(), sitemap()],
});
