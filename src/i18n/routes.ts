import type { Lang } from '@/data/site';

// Adresses des pages dans chaque langue. Les fichiers de src/pages/ doivent correspondre.
export const routes = {
  home: { fr: '/', pl: '/pl/' },
  maison: { fr: '/la-maison/', pl: '/pl/o-nas/' },
  fondateurs: { fr: '/fondateurs/', pl: '/pl/zalozyciele/' },
  collections: { fr: '/collections/', pl: '/pl/kolekcje/' },
  producteurs: { fr: '/producteurs/', pl: '/pl/producenci/' },
  pro: { fr: '/professionnels/', pl: '/pl/dla-profesjonalistow/' },
  journal: { fr: '/articles/', pl: '/pl/blog/' },
  contact: { fr: '/contact/', pl: '/pl/kontakt/' },
  credits: { fr: '/credits/', pl: '/pl/autorzy-zdjec/' },
  legal: { fr: '/mentions-legales/', pl: '/pl/nota-prawna/' },
} as const;

export type RouteKey = keyof typeof routes;
export type Alternates = Record<Lang, string>;

export const url = (key: RouteKey, lang: Lang): string => routes[key][lang];

export const collectionSlugs = ['aperitif', 'la-table', 'douceurs', 'fromages', 'cave'] as const;
export type CollectionSlug = (typeof collectionSlugs)[number];
export const collectionUrl = (slug: CollectionSlug, lang: Lang): string => `${routes.collections[lang]}${slug}/`;

export const categoryKeys = ['produits', 'vins-accords', 'terroir', 'professionnels'] as const;
export type CategoryKey = (typeof categoryKeys)[number];
export const categorySlugs: Record<CategoryKey, Record<Lang, string>> = {
  produits: { fr: 'produits', pl: 'produkty' },
  'vins-accords': { fr: 'vins-et-accords', pl: 'wina-i-polaczenia' },
  terroir: { fr: 'terroir', pl: 'terroir' },
  professionnels: { fr: 'professionnels', pl: 'dla-profesjonalistow' },
};
export const categoryUrl = (cat: CategoryKey, lang: Lang): string =>
  lang === 'fr' ? `/articles/categorie/${categorySlugs[cat].fr}/` : `/pl/blog/kategoria/${categorySlugs[cat].pl}/`;

export const articleUrl = (slug: string, lang: Lang): string => `${routes.journal[lang]}${slug}/`;
