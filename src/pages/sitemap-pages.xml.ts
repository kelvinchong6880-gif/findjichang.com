import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../config/site';
import { entryPath, isIndexable } from '../lib/seo';
import { REDIRECTED_GUIDES } from '../data/redirects';
import { UPDATED } from '../data/plans';
import { HOME_UPDATED } from '../data/speed-updates';

const escapeXml = (value: string) => value.replace(/[<>&'\"]/g, (char) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[char]!);

export const GET: APIRoute = async () => {
  if (!site.allowIndexing) {
    return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>', { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
  }
  const names = ['reviews', 'speedTests', 'guides', 'knowledge', 'comparisons'] as const;
  const groups = await Promise.all(names.map((name) => getCollection(name)));
  const articleUrls = groups.flat().filter(isIndexable).filter((e) => !(e.collection === 'guides' && REDIRECTED_GUIDES.includes(e.id))).map((entry) => {
    const loc = new URL(entryPath(entry.collection, entry.id), site.url).toString();
    const lastmod = (entry.data.updatedAt ?? entry.data.publishedAt)!.toISOString();
    return `<url><loc>${escapeXml(loc)}</loc><lastmod>${lastmod}</lastmod></url>`;
  });
  const staticPaths = [
    '/', '/recommend/', '/ranking/', '/cheap-airport/', '/best-value-airport/', '/clash-airport/', '/pay-as-you-go-airport/', '/airport-promo-codes/', '/shadowrocket-airport/', '/free-trial-airport/', '/chatgpt-airport/', '/quantumult-x-airport/', '/sing-box-airport/',
    '/recommend/weifeng/', '/recommend/feimao-yun/', '/recommend/firefly-streaming-ai/', '/recommend/weifeng-stability/',
    '/jichang/', '/compare/', '/guide/', '/knowledge/',
    '/about/', '/author/', '/contact/', '/methodology/', '/corrections/', '/affiliate-disclosure/', '/privacy/', '/terms/', '/disclaimer/',
  ];
  // 榜单类页面的数据来自 plans.ts，跟随价格更新日期；其他静态页保持原日期
  const plansPaths = ['/', '/recommend/', '/ranking/', '/cheap-airport/', '/best-value-airport/', '/compare/', '/clash-airport/', '/pay-as-you-go-airport/', '/airport-promo-codes/', '/shadowrocket-airport/', '/free-trial-airport/', '/chatgpt-airport/', '/quantumult-x-airport/', '/sing-box-airport/'];
  const plansUpdated = new Date(`${UPDATED}T00:00:00.000Z`).toISOString();
  const staticUpdated = '2026-10-04T00:00:00.000Z';
  // 首页另有测速更新板块，取两者中较新的日期
  const homeUpdated = new Date(`${HOME_UPDATED > UPDATED ? HOME_UPDATED : UPDATED}T00:00:00.000Z`).toISOString();
  const staticUrls = staticPaths.map((path) => `<url><loc>${escapeXml(new URL(path, site.url).toString())}</loc><lastmod>${path === '/' ? homeUpdated : plansPaths.includes(path) ? plansUpdated : staticUpdated}</lastmod></url>`);
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...staticUrls, ...articleUrls].join('')}</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
