import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = (env.VITE_SITE_URL || '').replace(/\/+$/, '');

  return {
    plugins: [
      react(),
      {
        name: 'inject-site-url',
        transformIndexHtml(html) {
          const ogBase = siteUrl || '';
          const canonicalTag = siteUrl
            ? `<link rel="canonical" href="${siteUrl}/" />`
            : '';
          const ogUrlTag = siteUrl
            ? `<meta property="og:url" content="${siteUrl}/" />`
            : '';
          return html
            .replaceAll('__SITE_URL__', ogBase)
            .replace('<!--CANONICAL_TAG-->', canonicalTag)
            .replace('<!--OG_URL_TAG-->', ogUrlTag);
        },
        closeBundle() {
          if (!siteUrl) return;
          const distDir = path.resolve(process.cwd(), 'dist');

          const sitemapPath = path.join(distDir, 'sitemap.xml');
          if (fs.existsSync(sitemapPath)) {
            const xml = fs
              .readFileSync(sitemapPath, 'utf8')
              .replace('<loc>/</loc>', `<loc>${siteUrl}/</loc>`)
              .replace('<loc>/card-studio</loc>', `<loc>${siteUrl}/card-studio</loc>`);
            fs.writeFileSync(sitemapPath, xml, 'utf8');
          }

          const robotsPath = path.join(distDir, 'robots.txt');
          if (fs.existsSync(robotsPath)) {
            const txt = fs
              .readFileSync(robotsPath, 'utf8')
              .replace(
                /^#\s*Sitemap:.*$/m,
                `Sitemap: ${siteUrl}/sitemap.xml`
              );
            fs.writeFileSync(robotsPath, txt, 'utf8');
          }
        },
      },
    ],
    build: {
      sourcemap: false,
      target: 'es2020',
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/react')) {
              return 'react-vendor';
            }
          },
        },
      },
    },
  };
});
