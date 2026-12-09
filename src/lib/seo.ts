import {authorRegistry} from './lab-schema.ts';
import {hadiProfile} from './people.ts';

export const SITE_URL = 'https://fidret.com';
export const SOCIAL_IMAGE = `${SITE_URL}/social/fidret.png`;
export type ArticleMetadata = {headline:string; authors:string[]; published:string; updated:string};
export const absolute = (path:string) => new URL(path, SITE_URL).href;

const PREVIEWS: {prefix:string; file:string; alt:string}[] = [
  {prefix:'/lab/robotics-field-guide/',file:'robotics-field-guide.png',alt:'How AI is changing robotics in 2026. Illustrated field guide covering factory, warehouse, hospital and farm settings.'},
  {prefix:'/explorations/signal-freshness/',file:'signal-freshness.png',alt:'When is a signal too old to use? Software experiment on source-time expiry, delayed packets and recovery.'},
  {prefix:'/lab/autonomous-farm/',file:'autonomous-farm.png',alt:'Autonomous farm interactive policy workspace from Fidret Lab.'},
  {prefix:'/lab/ai-software-factory/',file:'ai-software-factory.png',alt:'AI software factory interactive release workspace from Fidret Lab.'},
  {prefix:'/lab/agentic-company-harness/',file:'agentic-company-harness.png',alt:'Agent authority boundary interactive bench from Fidret Lab.'},
];

export function socialPreview(canonical: string) {
  const path = new URL(canonical).pathname;
  const match = PREVIEWS.find(entry => path.startsWith(entry.prefix));
  return match
    ? {url:absolute(`/social/${match.file}`),alt:match.alt}
    : {url:SOCIAL_IMAGE,alt:'Fidret. Trust earned. Developing a Physical AI practice.'};
}

function personNode(author: {name:string; url:string}, orgId: string) {
  const url = absolute(author.url);
  const isHadi = author.url === '/people/hadi/';
  return {
    '@type':'Person',
    '@id':`${url}#person`,
    name:author.name,
    url,
    ...(isHadi ? {
      jobTitle:hadiProfile.role,
      description:hadiProfile.background,
      worksFor:{'@id':orgId},
      sameAs:[hadiProfile.source],
    } : {}),
  };
}

export function searchGraph(canonical:string, title:string, description:string, article?:ArticleMetadata) {
  const org = {
    '@type':'Organization',
    '@id':`${SITE_URL}/#organization`,
    name:'Fidret',
    url:`${SITE_URL}/`,
    logo:SOCIAL_IMAGE,
    description:'An engineering company developing its first practice in Physical AI. Trust earned through sound judgment, useful work and reliable delivery.',
  };
  const site = {'@type':'WebSite','@id':`${SITE_URL}/#website`,name:'Fidret',url:`${SITE_URL}/`,publisher:{'@id':org['@id']},inLanguage:'en'};
  const path = new URL(canonical).pathname;
  const person = Object.entries(authorRegistry).find(([,p]) => absolute(p.url)===canonical)?.[1];
  const crumbs = path === '/' ? [] : [
    {name:'Home',item:`${SITE_URL}/`},
    ...((path.startsWith('/lab/') && path !== '/lab/') || path.startsWith('/explorations/') ? [{name:'Fidret Lab',item:`${SITE_URL}/lab/`}] : []),
    {name:title.split(' | ')[0]!,item:canonical},
  ];
  const pageType = person ? 'ProfilePage' : path === '/lab/' ? 'CollectionPage' : path === '/contact/' ? 'ContactPage' : 'WebPage';
  const page = {
    '@type':pageType,
    '@id':`${canonical}#webpage`,
    url:canonical,
    name:title,
    description,
    inLanguage:'en',
    isPartOf:{'@id':site['@id']},
    publisher:{'@id':org['@id']},
    ...(crumbs.length >= 2 ? {breadcrumb:{'@id':`${canonical}#breadcrumb`}} : {}),
    ...(person?{mainEntity:{'@id':`${canonical}#person`}}:{}),
  };
  const graph:Record<string,unknown>[] = [org,site,page];
  if (crumbs.length >= 2) {
    graph.push({'@type':'BreadcrumbList','@id':`${canonical}#breadcrumb`,itemListElement:crumbs.map((c,i)=>({'@type':'ListItem',position:i+1,...c}))});
  }
  if (person) graph.push(personNode(person, org['@id']));
  if (article) {
    const preview = socialPreview(canonical);
    const authors = article.authors.map(id => {
      const entry = authorRegistry[id];
      if (!entry) throw new Error(`Unknown author ID: ${id}`);
      return entry;
    });
    for (const author of authors) graph.push(personNode(author, org['@id']));
    graph.push({
      '@type':'Article',
      '@id':`${canonical}#article`,
      headline:article.headline,
      description,
      url:canonical,
      image:preview.url,
      mainEntityOfPage:{'@id':page['@id']},
      author:authors.map(a=>({'@id':`${absolute(a.url)}#person`})),
      publisher:{'@id':org['@id']},
      datePublished:article.published,
      dateModified:article.updated,
      inLanguage:'en',
    });
  }
  return {'@context':'https://schema.org','@graph':graph};
}

// Escaping '<' prevents any metadata string from ending its inert script element.
export const serializeGraph = (graph:unknown) => JSON.stringify(graph).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
