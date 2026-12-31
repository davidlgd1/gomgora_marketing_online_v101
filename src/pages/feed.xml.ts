import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { siteConfig } from '@config/site';
import { postUrl } from '@data/blog';

const xml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export const GET: APIRoute = async () => {
  // El feed se comparte fuera del sitio, incluso si se consulta en desarrollo.
  const posts = await getCollection('blog', post => post.data.published);
  const items = posts.sort((a, b) => b.data.order - a.data.order).map(post => {
    const link = xml(siteConfig.url + postUrl(post));
    return `<item>
      <title>${xml(post.data.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${xml(post.data.description)}</description>
    </item>`;
  });

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>El taller de ${xml(siteConfig.name)}</title>
    <link>${xml(siteConfig.url)}/blog/</link>
    <description>Ideas de marketing y tecnología para pequeños negocios.</description>
    <language>${siteConfig.locale}</language>
    ${items.join('\n    ')}
  </channel>
</rss>`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
