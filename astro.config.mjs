import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Adresse publique du site. Elle sert aux URL canoniques, au plan du site, au flux RSS et aux aperçus de partage.
// Ordre de priorité : la variable SITE_URL (à définir sur Railway quand le nom de domaine sera confirmé),
// sinon le domaine attribué par Railway, sinon une adresse provisoire pour le travail en local.
const SITE =
  process.env.SITE_URL ||
  (process.env.RAILWAY_PUBLIC_DOMAIN ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}` : 'https://www.maisonaulna.com');

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  image: { layout: 'constrained' },
  integrations: [
    sitemap({
      // Les pages sans contenu définitif ne sont pas proposées aux moteurs de recherche.
      filter: (page) => !/\/(mentions-legales|nota-prawna)\/$/.test(page),
    }),
  ],
});
