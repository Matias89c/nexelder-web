// Rehype plugin: in articles, a link written as [text](key:<key>) points to the article with that `key`
// in the same language, so translators never need each other's slugs.
import { readdirSync, readFileSync } from 'node:fs';
import { join, sep } from 'node:path';
import { articlePath, type Lang } from '../i18n/index';

const ROOT = 'src/content/articles';

function keyMap() {
  const map = new Map<string, string>(); // "<lang>/<key>" -> url
  for (const lang of readdirSync(ROOT)) {
    for (const file of readdirSync(join(ROOT, lang)).filter((f) => f.endsWith('.md'))) {
      const key = readFileSync(join(ROOT, lang, file), 'utf8').match(/^key:\s*["']?([\w-]+)/m)?.[1];
      if (key) map.set(`${lang}/${key}`, articlePath(lang as Lang, file.slice(0, -3)));
    }
  }
  return map;
}

type Node = { type: string; tagName?: string; properties?: Record<string, unknown>; children?: Node[] };

export function keyLinks() {
  return (tree: Node, file: { path?: string; history?: string[] }) => {
    const path = (file.path ?? file.history?.[0] ?? '').split(sep).join('/');
    const lang = path.match(/articles\/([a-z]{2})\/[^/]+\.md$/)?.[1];
    if (!lang) return;
    const map = keyMap(); // rebuilt per file so new articles resolve in dev too
    const walk = (n: Node) => {
      const href = n.tagName === 'a' ? n.properties?.href : undefined;
      if (typeof href === 'string' && href.startsWith('key:')) {
        const key = href.slice(4);
        const url = map.get(`${lang}/${key}`) ?? map.get(`es/${key}`);
        if (!url) throw new Error(`${path}: link to unknown article key "${key}"`);
        if (!map.has(`${lang}/${key}`)) console.warn(`[key-links] ${path}: "${key}" has no ${lang} version, linking Spanish`);
        n.properties!.href = url;
      }
      n.children?.forEach(walk);
    };
    walk(tree);
  };
}
