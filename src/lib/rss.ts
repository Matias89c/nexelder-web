import rss from '@astrojs/rss';
import { LANGS, t, blogPath, type Lang } from '../i18n';
import { articlesIn, urlOf } from './articles';

export async function feed(lang: Lang, site: URL) {
  const ui = t(lang);
  return rss({
    title: `NexElder · ${ui.blog.h1}`,
    description: ui.blog.description,
    site: new URL(blogPath(lang), site).href,
    customData: `<language>${LANGS[lang].hreflang}</language>`,
    items: (await articlesIn(lang)).map((a) => ({
      title: a.data.title,
      description: a.data.description,
      pubDate: a.data.date,
      link: urlOf(a),
      categories: a.data.tags,
    })),
  });
}
