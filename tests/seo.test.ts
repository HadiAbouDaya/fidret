import assert from 'node:assert/strict';
import {test} from 'node:test';
import {searchGraph,serializeGraph,socialPreview,SOCIAL_IMAGE} from '../src/lib/seo.ts';

test('structured metadata cannot terminate an inert script even with hostile authored titles',()=>{
  const text='A </script><script>alert(1)</script> title';
  const graph=searchGraph('https://fidret.com/lab/fixture/',text,'A fixture.',{headline:text,authors:['hadi'],published:'2025-01-01',updated:'2025-01-02'});
  const serialized=serializeGraph(graph);
  assert.doesNotMatch(serialized,/<\/script|<script/);
  assert.deepEqual(JSON.parse(serialized),graph);
  const article = graph['@graph'].find(n=>n['@type']==='Article');
  assert.equal(article?.headline,text);
  assert.equal(article?.image,SOCIAL_IMAGE);
});

test('author identities come from the real registry, enrich Hadi with verified sameAs/description and use ContactPage',()=>{
  assert.throws(()=>searchGraph('https://fidret.com/lab/fixture/','Fixture','Description',{headline:'Fixture',authors:['invented'],published:'2025-01-01',updated:'2025-01-02'}));
  const home=searchGraph('https://fidret.com/','Fidret | Engineering','Overview.');
  assert.equal(home['@graph'].some(n=>n['@type']==='BreadcrumbList'),false);
  const contact=searchGraph('https://fidret.com/contact/','Contact Hadi Abou Daya | Fidret','Contact.');
  assert.equal(contact['@graph'].find(n=>n['@type']==='ContactPage')?.url,'https://fidret.com/contact/');
  const graph=searchGraph('https://fidret.com/people/hadi/','Hadi Abou Daya | Fidret','Founder profile.');
  assert.equal(graph['@graph'].find(n=>n['@type']==='ProfilePage')?.url,'https://fidret.com/people/hadi/');
  const person=graph['@graph'].find(n=>n['@type']==='Person');
  assert.deepEqual(person?.sameAs,['https://hadi.aboudaya.com/about/']);
  assert.ok(person?.jobTitle && person?.description);
  const breadcrumb=graph['@graph'].find(n=>n['@type']==='BreadcrumbList') as {itemListElement:unknown[]} | undefined;
  assert.equal(breadcrumb?.itemListElement.length,2);
});

test('social previews stay specific across flagship robotics guide, interactive models and core pages',()=>{
  assert.equal(socialPreview('https://fidret.com/lab/robotics-field-guide/').url,'https://fidret.com/social/robotics-field-guide.png');
  assert.equal(socialPreview('https://fidret.com/lab/ai-software-factory/').url,'https://fidret.com/social/ai-software-factory.png');
  assert.equal(socialPreview('https://fidret.com/lab/autonomous-farm/').url,'https://fidret.com/social/autonomous-farm.png');
  assert.equal(socialPreview('https://fidret.com/lab/agentic-company-harness/').url,'https://fidret.com/social/agentic-company-harness.png');
  assert.equal(socialPreview('https://fidret.com/explorations/signal-freshness/').url,'https://fidret.com/social/signal-freshness.png');
  assert.equal(socialPreview('https://fidret.com/lab/').url,SOCIAL_IMAGE);
  assert.equal(socialPreview('https://fidret.com/contact/').url,SOCIAL_IMAGE);
});
