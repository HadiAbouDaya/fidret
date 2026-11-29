import assert from 'node:assert/strict';
import {after, before, test} from 'node:test';
import {startBrowser, startSite, withPage} from './helpers.mjs';

let browser, site;
before(async () => {
  site = await startSite();
  browser = await startBrowser();
});
after(async () => {
  try { await browser?.close(); } finally { await site?.close(); }
});

test('field guide keeps each comparison keyboard-accessible, shareable and printable without JavaScript', async () => {
  await withPage(browser, site, {javaScriptEnabled: false, viewport: {width: 320, height: 720}}, async page => {
    const url = site.origin + '/lab/robotics-field-guide/';
    await page.goto(url);
    const nav = page.getByRole('navigation', {name: 'Robotics settings'});
    const entryLinks = nav.getByRole('link');
    assert.equal(await entryLinks.count(), 4);
    for (const link of await entryLinks.all()) {
      await link.focus();
      await link.press('Enter');
      const active = page.locator('.rg-plate:target');
      await active.waitFor({state: 'visible'});
      const firstId = await active.getAttribute('id');
      const change = active.locator('.rg-compare');
      await change.focus();
      await change.press('Enter');
      await active.waitFor({state: 'visible'});
      assert.notEqual(await active.getAttribute('id'), firstId);
      const shared = page.url();
      await page.reload();
      assert.equal(page.url(), shared);
      assert.ok(await page.locator('.rg-plate:target').isVisible());
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.goBack();
      assert.equal(await active.getAttribute('id'), firstId);
    }
    await page.emulateMedia({media: 'print'});
    assert.equal(await page.locator('.rg-plate:visible').count(), 8);
  });
});
