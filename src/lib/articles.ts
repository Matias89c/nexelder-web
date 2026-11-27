import { getCollection, type CollectionEntry } from 'astro:content';
import { LANG_LIST, articlePath, type Lang } from '../i18n';

export type Article = CollectionEntry<'articles'>;

/** "es/configurar-movil" → its language and its URL slug. */
export const langOf = (a: Article) => a.id.split('/')[0] as Lang;
export const slugOf = (a: Article) => a.id.split('/')[1];
export const urlOf = (a: Article) => articlePath(langOf(a), slugOf(a));

export async function allArticles(): Promise<Article[]> {
  const list = await getCollection('articles');
  for (const a of list) if (!LANG_LIST.includes(langOf(a))) throw new Error(`articles: unknown language folder in ${a.id}`);
  return list.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function articlesIn(lang: Lang): Promise<Article[]> {
  return (await allArticles()).filter((a) => langOf(a) === lang);
}

/** The same article in every language it exists in, as paths for hreflang. */
export function translationsOf(article: Article, all: Article[]): Partial<Record<Lang, string>> {
  const out: Partial<Record<Lang, string>> = {};
  for (const a of all) if (a.data.key === article.data.key) out[langOf(a)] = urlOf(a);
  return out;
}

/** Minutes to read at 200 words a minute, at least 1. */
export const readingMinutes = (a: Article) => Math.max(1, Math.round((a.body ?? '').split(/\s+/).filter(Boolean).length / 200));
