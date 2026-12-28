// @ts-check
import { writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

const site = 'https://ardenhillsfiber.org';

// https://docs.astro.build/config
export default defineConfig({
  site,
  output: 'static',
  integrations: [{
    name: 'search-files',
    hooks: {
      'astro:build:done': async ({ dir, pages }) => {
        const urls = pages
          .filter(({ pathname }) => !['404/', '500/'].includes(pathname))
          .map(({ pathname }) => new URL(pathname, site).href.replaceAll('&', '&amp;'))
          .sort();
        const sitemap = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...urls.map((url) => '  <url><loc>' + url + '</loc></url>'),
          '</urlset>',
          '',
        ].join('\n');
        const robots = [
          'User-agent: *',
          'Allow: /',
          '',
          'Sitemap: ' + new URL('/sitemap.xml', site).href,
          '',
        ].join('\n');

        await Promise.all([
          writeFile(new URL('sitemap.xml', dir), sitemap),
          writeFile(new URL('robots.txt', dir), robots),
        ]);
      },
    },
  }],
  vite: {
    plugins: [tailwindcss()]
  }
});
