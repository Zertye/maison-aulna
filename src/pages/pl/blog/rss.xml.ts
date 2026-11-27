import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { journalPage } from '@/i18n/pages';
import { articleUrl } from '@/i18n/routes';
import { getArticles, articleSlug } from '@/lib/articles';

const lang = 'pl';

export async function GET(context: APIContext) {
  const articles = await getArticles(lang);
  return rss({
    title: `${journalPage[lang].title} — Maison Aulna`,
    description: journalPage[lang].description,
    site: context.site!,
    customData: `<language>${lang}</language>`,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.date,
      link: articleUrl(articleSlug(article), lang),
    })),
  });
}
