import assert from 'node:assert/strict';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, test } from 'node:test';
import { createSiteFixture, buildSite as build } from './helpers/site-fixture.mjs';

const fixtures = [];
afterEach(() => { for (const path of fixtures.splice(0)) rmSync(path, { recursive: true, force: true }); });

function fixture() {
  const root = createSiteFixture();
  fixtures.push(root);
  return root;
}

const narrative = `## Question
How does the publishing pipeline behave?

## Approach
Build a disposable fixture.

\`\`\`html
<script>alert('inert fixture')</script>
\`\`\`

## Takeaways
This is a rendering test fixture.

## Limits
No real experiment or client result is claimed.

## Next steps
Discard the fixture after checking it.
`;

function writePiece(root, slug, { status = 'published', authors = ['elie', 'hadi'], body = narrative, media = [], resources = [], publicationDate = '2025-01-02' } = {}) {
  const data = {
    schema_version: 1, slug, title: 'Pipeline fixture <b>literal</b>', kind: 'technical-note', status,
    authors, created: '2025-01-01', published: status === 'published' ? publicationDate : null,
    updated: publicationDate, summary: 'A disposable pipeline test, not company evidence.',
    resources, media, snippets: [],
  };
  const frontmatter = Object.entries(data).map(([key, value]) => `${key}: ${JSON.stringify(value)}`).join('\n');
  writeFileSync(join(root, 'lab/pieces', `${slug}.md`), `---\n${frontmatter}\n---\n\n${body}`);
}

test('robotics guide and Home entry follow the published article with inline sources and no /sources/ stub', () => {
  const root = fixture();
  const slug = 'robotics-field-guide';
  const href = `/lab/${slug}/`;
  const home = join(root, 'website/index.html');
  const guide = join(root, 'website', href, 'index.html');
  writePiece(root, slug, { resources: [{ label: 'Primary study', url: 'https://example.com/study' }] });
  let result = build(root);
  assert.equal(result.status, 0, result.output);
  assert.ok(readFileSync(home, 'utf8').includes(`href="${href}"`));
  const guideHtml = readFileSync(guide, 'utf8');
  assert.ok(guideHtml.includes('id="field-guide"'));
  assert.ok(guideHtml.includes('id="piece-resources"'));
  assert.equal(existsSync(join(root, 'website/lab/robotics-field-guide/sources')), false);
  for (const route of ['lab/index.html', 'llms.txt', 'sitemap.xml']) {
    assert.ok(readFileSync(join(root, 'website', route), 'utf8').includes(href));
  }

  writePiece(root, slug, { status: 'draft' });
  result = build(root);
  assert.equal(result.status, 0, result.output);
  assert.equal(existsSync(guide), false);
  for (const route of ['index.html', 'lab/index.html', 'llms.txt', 'sitemap.xml']) {
    assert.equal(readFileSync(join(root, 'website', route), 'utf8').includes(href), false);
  }
});

test('actual Astro builds publish only complete pieces, omit uncredited author stubs and render interactive signal walkthrough cleanly', () => {
  const root = fixture();
  mkdirSync(join(root, 'public/lab-assets'), { recursive: true });
  writeFileSync(join(root, 'public/lab-assets/pipeline-fixture.svg'), '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><rect width="8" height="8"/></svg>');
  writePiece(root, 'published-fixture', {
    resources: [{ label: 'Independent reference', url: 'https://example.com/reference' }],
    body: `${narrative}\n## Piece resources\nAuthored heading tests shared ID space.\n\n## Resources title\nAnother authored heading.\n\n![Markdown fixture image](/lab-assets/pipeline-fixture.svg)\n`,
    media: [{ src: '/lab-assets/pipeline-fixture.svg', alt: 'Structured fixture image', caption: 'Disposable test image.', width: 8, height: 8 }],
  });
  writePiece(root, 'private-draft', { status: 'draft', body: '## Question\n' });
  let result = build(root);
  assert.equal(result.status, 0, result.output);
  const article = readFileSync(join(root, 'website/lab/published-fixture/index.html'), 'utf8');
  const listing = readFileSync(join(root, 'website/lab/index.html'), 'utf8');
  const sitemap = readFileSync(join(root, 'website/sitemap.xml'), 'utf8');
  const signal = readFileSync(join(root, 'website/explorations/signal-freshness/index.html'), 'utf8');
  assert.doesNotMatch(signal, /<script(?! type="application\/ld\+json")(?:\s|>)/i);
  assert.doesNotMatch(signal, /synthetic units|agent-prepared/);
  for (const [key, historical, available] of [
    ['fresh', 21, 21], ['expired', 21, 'Withheld'], ['delayed', 21, 'Withheld'],
    ['recovering', 23, 'Withheld'], ['recovered', 24, 24],
  ]) {
    const panel = new RegExp(`<section[^>]*id="snapshot-${key}"[^>]*>([\\s\\S]*?)</section>`).exec(signal)?.[1];
    assert.ok(panel, `Recorded moment ${key} remains in initial HTML`);
    const text = panel.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
    assert.ok(text.includes(`Last accepted number ${historical} units`), key);
    assert.ok(text.includes(`Value available to use ${available}`), key);
    assert.ok(signal.includes(`aria-controls="snapshot-${key}"`), key);
  }
  assert.match(article, /&lt;b&gt;literal&lt;\/b&gt;/);
  assert.match(article, /(?:&lt;|&#x3c;)script(?:&gt;|>)/i);
  assert.match(article, /src="\/lab-assets\/pipeline-fixture.svg"/);
  assert.match(article, /width="8"/);
  const articleIds = [...article.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(articleIds).size, articleIds.length, 'Authored headings cannot collide with template anchors');
  for (const [, target] of article.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(articleIds.includes(target), `Article navigation must resolve: ${target}`);
  }
  assert.doesNotMatch(article, /<script(?! type="application\/ld\+json")(?:\s|>)/i);
  assert.ok(article.indexOf('Elie Azoury') < article.indexOf('Hadi Abou Daya'));
  assert.equal(existsSync(join(root, 'website/people/elie/index.html')), true, 'Credited author gets a profile page');
  assert.match(article, /https:\/\/fidret\.com\/lab\/published-fixture\//);
  assert.match(listing, /published-fixture/);
  assert.match(readFileSync(join(root, 'website/llms.txt'), 'utf8'), /published-fixture/);
  assert.doesNotMatch(readFileSync(join(root, 'website/llms.txt'), 'utf8'), /private-draft/);
  const schema = JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(article)[1]);
  assert.ok(schema['@graph'].some(node => node['@type'] === 'Article' && node.url.endsWith('/published-fixture/')));
  assert.equal(existsSync(join(root, 'website/lab/published-fixture/sources')), false);
  assert.match(sitemap, /<loc>https:\/\/fidret\.com\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/fidret\.com\/lab\/<\/loc>/);
  assert.match(sitemap, /published-fixture/);
  assert.doesNotMatch(listing + sitemap, /private-draft/);
  assert.equal(existsSync(join(root, 'website/lab/private-draft')), false);
  assert.equal(existsSync(join(root, 'website/lab/authors.json')), false);
  assert.equal(existsSync(join(root, 'website/AGENTS.md')), false);

  writePiece(root, 'published-fixture', { status: 'draft', body: '## Question\n' });
  result = build(root);
  assert.equal(result.status, 0, result.output);
  assert.equal(existsSync(join(root, 'website/lab/published-fixture')), false);
  assert.equal(existsSync(join(root, 'website/people/elie')), false, 'Uncredited author profile is omitted');
  assert.doesNotMatch(readFileSync(join(root, 'website/llms.txt'), 'utf8'), /published-fixture/);
  assert.doesNotMatch(readFileSync(join(root, 'website/sitemap.xml'), 'utf8'), /published-fixture|people\/elie/);
});

test('interactive policy workspaces and authority bench stay live with noindex and zero retired companions', () => {
  const root = fixture();
  const result = build(root);
  assert.equal(result.status, 0, result.output);
  const sitemap = readFileSync(join(root, 'website/sitemap.xml'), 'utf8');
  const llms = readFileSync(join(root, 'website/llms.txt'), 'utf8');

  for (const slug of ['autonomous-farm', 'ai-software-factory']) {
    const html = readFileSync(join(root, `website/lab/${slug}/index.html`), 'utf8');
    assert.match(html, /<meta name="robots" content="noindex, follow">/);
    assert.match(html, /data-lab-journey/);
    assert.equal([...html.matchAll(/data-scene(?:\s|>)/g)].length, 5);
    assert.match(html, /<script type="module" src="\/_astro\/lab-experience\.[A-Za-z0-9_-]+\.js"><\/script>/);
    assert.doesNotMatch(html, /experience-legacy|\?scene=|application\/ld\+json/);
    assert.doesNotMatch(sitemap + llms, new RegExp(`/lab/${slug}/`));
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
    assert.equal(new Set(ids).size, ids.length);
    for (const [, target] of html.matchAll(/(?:href="#|aria-controls=")([^"]+)"/g)) assert.ok(ids.includes(target), target);
  }

  const bench = readFileSync(join(root, 'website/lab/agentic-company-harness/index.html'), 'utf8');
  assert.match(bench, /<meta name="robots" content="noindex, follow">/);
  assert.doesNotMatch(bench, /<script|application\/ld\+json/);
  for (const [key, label] of [['investigate', 'Allowed within scope'], ['reply', 'Review required'], ['deploy', 'Denied']]) {
    assert.ok(bench.includes(`aria-controls="agentic-boundary-${key}-panel"`));
    const panel = new RegExp(`<section[^>]*id="agentic-boundary-${key}-panel"[^>]*>([\\s\\S]*?)</section>`).exec(bench)?.[1];
    assert.ok(panel?.includes(label), `Keep the ${key} permission boundary in initial HTML`);
  }
  assert.doesNotMatch(sitemap + llms, /\/lab\/agentic-company-harness\//);

  for (const retired of [
    'website/work', 'website/approach', 'website/charter', 'website/project',
    'website/explorations/signal-freshness/method',
    'website/lab/autonomous-farm/blueprint', 'website/lab/autonomous-farm/scenario-desk', 'website/lab/autonomous-farm/sources', 'website/lab/autonomous-farm/operating-brief.md',
    'website/lab/ai-software-factory/engineering-notes', 'website/lab/ai-software-factory/scenarios', 'website/lab/ai-software-factory/sources', 'website/lab/ai-software-factory/operating-brief.md',
    'website/lab/agentic-company-harness/workflow-brief', 'website/lab/agentic-company-harness/sources', 'website/lab/agentic-company-harness/workflow-brief.md',
  ]) {
    assert.equal(existsSync(join(root, retired)), false, `Retired output must stay absent: ${retired}`);
  }
});

test('actual Astro build rejects incomplete published narrative', () => {
  const root = fixture();
  writePiece(root, 'incomplete', { body: '## Question\n\n## Approach\n\n## Takeaways\n\n## Limits\n\n## Next steps\n' });
  const result = build(root);
  assert.notEqual(result.status, 0, 'Build must fail for blank published sections');
  writePiece(root, 'incomplete');
  const repaired = build(root);
  assert.equal(repaired.status, 0, repaired.output);
});

test('actual Astro build rejects raw HTML through the configured Markdown pipeline', () => {
  const root = fixture();
  writePiece(root, 'injected', { body: `${narrative}\n<script>alert('blocked')</script>\n` });
  const result = build(root);
  assert.notEqual(result.status, 0, 'Build must reject active authored HTML');
  writePiece(root, 'injected');
  const repaired = build(root);
  assert.equal(repaired.status, 0, repaired.output);
});

test('homepage shows AI perspective with descriptive headings, no extra scripts and unchanged canonical SEO/GEO surface', () => {
  const root = fixture();
  const result = build(root);
  assert.equal(result.status, 0, result.output);

  const home = readFileSync(join(root, 'website/index.html'), 'utf8');
  assert.match(home, /<h1>Experiments in dependable AI<\/h1>/);
  assert.match(home, /id="approach"/);
  assert.match(home, /<h2 id="approach-title">How we think about AI<\/h2>/);
  assert.match(home, /Illustrative example/);
  assert.match(home, /30s quotes/);
  assert.match(home, /Stock on site/);
  assert.match(home, /A year after you delegate this work to AI, will you understand your customers better, or will only your supplier\?/);
  assert.doesNotMatch(home, /collaboration-summary/);
  assert.doesNotMatch(home, /<script(?! type="application\/ld\+json")(?:\s|>)/i);
  assert.match(home, /<link rel="canonical" href="https:\/\/fidret\.com\/">/);

  const schema = JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(home)[1]);
  assert.deepEqual(schema['@graph'].map(node => node['@type']), ['Organization', 'WebSite', 'WebPage']);

  const sitemap = readFileSync(join(root, 'website/sitemap.xml'), 'utf8');
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.deepEqual(locs, [
    'https://fidret.com/',
    'https://fidret.com/lab/',
    'https://fidret.com/explorations/signal-freshness/',
    'https://fidret.com/people/hadi/',
    'https://fidret.com/contact/',
    'https://fidret.com/lab/robotics-field-guide/',
  ]);

  const llms = readFileSync(join(root, 'website/llms.txt'), 'utf8');
  assert.match(llms, /how we evaluate AI decisions/);
  assert.equal([...llms.matchAll(/\]\(https:\/\/[^)]+\)/g)].length, 6);
});

test('actual Astro collection rejects an unregistered author', () => {
  const root = fixture();
  writePiece(root, 'wrong-author', { authors: ['unregistered'] });
  const result = build(root);
  assert.notEqual(result.status, 0, 'Build must reject unregistered authors');
  writePiece(root, 'wrong-author', { authors: ['hadi'] });
  const repaired = build(root);
  assert.equal(repaired.status, 0, repaired.output);
});
