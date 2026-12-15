import type { APIRoute } from 'astro';
import { getPublishedPieces } from '../lib/lab';
import { SITE_URL } from '../lib/seo';

export const prerender = true;

export const GET: APIRoute = async () => {
  const pieces = await getPublishedPieces();
  const labLines = pieces.map(p => `- [${p.data.title}](${SITE_URL}/lab/${p.data.slug}/): ${p.data.summary}`).join('\n');
  const text = `# Fidret

> Engineering company focused on Physical AI. Trust earned through sound judgment, useful work and reliable delivery.

## Core pages

- [Fidret](${SITE_URL}/): Overview of Physical AI practice, experiments, interactive models and how we evaluate AI decisions.
- [Fidret Lab](${SITE_URL}/lab/): Field guides, software experiments and interactive policy models.
- [Hadi Abou Daya](${SITE_URL}/people/hadi/): Founder background, company overview and published work.
- [Contact](${SITE_URL}/contact/): Inquiry route through Hadi Abou Daya.

## Published research and experiments

${labLines ? `${labLines}\n` : ''}- [When is a signal too old?](${SITE_URL}/explorations/signal-freshness/): Interactive software walkthrough of a deterministic sensor freshness guard and recovery rule.
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
