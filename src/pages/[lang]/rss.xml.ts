import type { APIRoute } from 'astro';
import { LANG_LIST, DEFAULT_LANG, type Lang } from '../../i18n';
import { feed } from '../../lib/rss';

export const getStaticPaths = () => LANG_LIST.filter((l) => l !== DEFAULT_LANG).map((lang) => ({ params: { lang } }));
export const GET: APIRoute = ({ params, site }) => feed(params.lang as Lang, site!);
