// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.oliveilaura.com.br',
  integrations: [
    react(),
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return !pathname.includes("/favorites") && !/^\/resume\/.+/.test(pathname);
      },
    }),
  ],

  vite: {
    plugins: [tailwindcss()]
  }
});