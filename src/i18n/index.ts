import es from './es';
import en from './en';
import ca from './ca';
import it from './it';
import fr from './fr';
import de from './de';
import pt from './pt';

export type UI = typeof es;
export type Lang = 'es' | 'en' | 'ca' | 'it' | 'fr' | 'de' | 'pt';

/** Each language: its name, its codes and the URL segment of the articles section. */
export const LANGS: Record<Lang, { name: string; hreflang: string; og: string; prefix: string; blog: string; date: string }> = {
  es: { name: 'Español', hreflang: 'es-ES', og: 'es_ES', prefix: '', blog: 'articulos', date: 'es-ES' },
  en: { name: 'English', hreflang: 'en', og: 'en_US', prefix: 'en', blog: 'articles', date: 'en-GB' },
  ca: { name: 'Català', hreflang: 'ca', og: 'ca_ES', prefix: 'ca', blog: 'articles', date: 'ca-ES' },
  it: { name: 'Italiano', hreflang: 'it-IT', og: 'it_IT', prefix: 'it', blog: 'articoli', date: 'it-IT' },
  fr: { name: 'Français', hreflang: 'fr-FR', og: 'fr_FR', prefix: 'fr', blog: 'articles', date: 'fr-FR' },
  de: { name: 'Deutsch', hreflang: 'de-DE', og: 'de_DE', prefix: 'de', blog: 'artikel', date: 'de-DE' },
  pt: { name: 'Português', hreflang: 'pt-PT', og: 'pt_PT', prefix: 'pt', blog: 'artigos', date: 'pt-PT' },
};
export const LANG_LIST = Object.keys(LANGS) as Lang[];
export const DEFAULT_LANG: Lang = 'es';

const UI_BY_LANG: Record<Lang, UI> = { es, en, ca, it, fr, de, pt };

/** Fails the build when a translation misses a text or has a different number of items than Spanish. */
function sameShape(a: unknown, b: unknown, path: string): void {
  if (typeof a !== typeof b || Array.isArray(a) !== Array.isArray(b)) throw new Error(`i18n: ${path} has a different type`);
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) throw new Error(`i18n: ${path} has ${b.length} items instead of ${a.length}`);
    a.forEach((v, i) => sameShape(v, b[i], `${path}[${i}]`));
  } else if (a && typeof a === 'object') {
    const ka = Object.keys(a).sort().join();
    const kb = Object.keys(b as object).sort().join();
    if (ka !== kb) throw new Error(`i18n: ${path} keys differ: ${ka} / ${kb}`);
    for (const k of Object.keys(a)) sameShape((a as any)[k], (b as any)[k], `${path}.${k}`);
  } else if (typeof b === 'string' && !b.trim()) throw new Error(`i18n: ${path} is empty`);
}
for (const lang of LANG_LIST) sameShape(es, UI_BY_LANG[lang], lang);

export const t = (lang: Lang): UI => UI_BY_LANG[lang];

/** "/" for Spanish, "/en/" for English… */
export const homePath = (lang: Lang) => (LANGS[lang].prefix ? `/${LANGS[lang].prefix}/` : '/');
export const blogPath = (lang: Lang) => `${homePath(lang)}${LANGS[lang].blog}/`;
export const articlePath = (lang: Lang, slug: string) => `${blogPath(lang)}${slug}/`;

export const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.nexelder.app';
export const playUrl = (lang: Lang) => `${PLAY_URL}&hl=${LANGS[lang].hreflang}`;
export const PANEL_URL = '/cuidador/';
export const PRIVACY_URL = '/privacidad.html';
export const TERMS_URL = '/condiciones.html';

export const formatDate = (lang: Lang, d: Date) =>
  new Intl.DateTimeFormat(LANGS[lang].date, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
