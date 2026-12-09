import type { APIRoute } from 'astro';
import { getPublishedPieces } from '../lib/lab';
import { authorRegistry } from '../lib/lab-schema';

export const prerender = true;

export const GET: APIRoute = async () => {
  const pieces = await getPublishedPieces();
  const credited = new Set(pieces.flatMap(piece => piece.data.authors));
  const authors = Object.keys(authorRegistry).filter(id => id === 'hadi' || credited.has(id));
  const urls = [
    'https://fidret.com/',
    'https://fidret.com/lab/',
    'https://fidret.com/explorations/signal-freshness/',
    ...authors.map(id => `https://fidret.com/people/${id}/`),
    'https://fidret.com/contact/',
    ...pieces.map((piece) => `https://fidret.com/lab/${piece.data.slug}/`),
  ];
  const updated = new Map(pieces.map(piece => [`https://fidret.com/lab/${piece.data.slug}/`, piece.data.updated]));
  const body = '<?xml version="1.0" encoding="UTF-8"?>\n'
    + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + urls.map((url) => `  <url><loc>${url}</loc>${updated.has(url) ? `<lastmod>${updated.get(url)}</lastmod>` : ''}</url>`).join('\n')
    + '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
