import { getCollection, type CollectionEntry } from 'astro:content';
import { locales, type Lang } from '@/data/site';

export type Article = CollectionEntry<'articles'>;

// L'identifiant d'un article est « langue/nom-du-fichier ».
export const articleLang = (article: Article): Lang => article.id.split('/')[0] as Lang;
export const articleSlug = (article: Article): string => article.id.split('/')[1];

export async function getArticles(lang: Lang): Promise<Article[]> {
  const all = await getCollection('articles');
  return all
    .filter((article) => articleLang(article) === lang)
    .sort((a, b) => a.data.order - b.data.order || b.data.date.getTime() - a.data.date.getTime());
}

/** La version du même article dans l'autre langue, si elle existe. */
export async function getTranslation(article: Article): Promise<Article | undefined> {
  const all = await getCollection('articles');
  return all.find((other) => other.data.translationKey === article.data.translationKey && other.id !== article.id);
}

export function readingTime(article: Article): number {
  const words = (article.body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export const formatDate = (date: Date, lang: Lang): string =>
  new Intl.DateTimeFormat(locales[lang], { day: 'numeric', month: 'long', year: 'numeric' }).format(date);

/** Articles proches : même rubrique d'abord, puis collections en commun. */
export function relatedArticles(article: Article, pool: Article[], count = 3): Article[] {
  const score = (other: Article) =>
    (other.data.category === article.data.category ? 2 : 0) +
    other.data.collections.filter((c) => article.data.collections.includes(c)).length;
  return pool
    .filter((other) => other.id !== article.id)
    .sort((a, b) => score(b) - score(a) || a.data.order - b.data.order)
    .slice(0, count);
}

export const breadcrumbSchema = (items: { name: string; url: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: item.url })),
});
