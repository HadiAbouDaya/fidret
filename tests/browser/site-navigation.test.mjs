import assert from 'node:assert/strict';
import {test} from 'node:test';
import {startBrowser, startSite, withPage} from './helpers.mjs';

test('a phone reader can navigate the company and Lab without JavaScript', async () => {
  const site = await startSite();
  const browser = await startBrowser();
  try {
    await withPage(browser, site, {javaScriptEnabled: false, viewport: {width: 320, height: 740}}, async page => {
      await page.goto(site.origin);
      const nav = page.getByRole('navigation', {name: 'Main navigation'});
      for (const [name, path] of [['Work', '/work/'], ['Lab', '/lab/'], ['About', '/project/'], ['Contact', '/contact/']]) {
        const link = nav.getByRole('link', {name, exact: true});
        await link.focus();
        await link.press('Enter');
        assert.equal(new URL(page.url()).pathname, path);
        assert.equal(await link.getAttribute('aria-current'), 'page');
      }
      const footer = page.getByRole('navigation', {name: 'Footer navigation'});
      await footer.getByRole('link', {name: 'Our approach'}).click();
      assert.equal(new URL(page.url()).pathname, '/approach/');
      await footer.getByRole('link', {name: 'Company charter'}).click();
      assert.equal(new URL(page.url()).pathname, '/charter/');
      const top = footer.getByRole('link', {name: 'Back to top'});
      await top.focus();
      await top.press('Enter');
      assert.equal(await page.evaluate(() => document.activeElement?.id), 'top');
    });
  } finally {
    await browser.close();
    await site.close();
  }
});
