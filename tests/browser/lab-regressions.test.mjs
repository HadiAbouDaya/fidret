import assert from 'node:assert/strict';
import {after, before, test} from 'node:test';
import {assertFocusVisible, isModule, layoutReady, ready, sceneSnapshot, startBrowser, startSite, withPage} from './helpers.mjs';

let site, browser;
before(async () => {
  site = await startSite();
  browser = await startBrowser();
  console.info(`Browser regressions: Chromium ${browser.version()} on an ephemeral loopback port`);
}, {timeout: 30_000});
after(async () => {
  try { await browser?.close(); } finally { await site?.close(); }
}, {timeout: 30_000});

const workspaces = ['/lab/autonomous-farm/', '/lab/ai-software-factory/'];
const phone = {width: 390, height: 844};
const options = {timeout: 60_000};

async function activate(link) {
  await link.focus();
  await link.press('Enter');
}

async function assertOnlyScene(page, scene) {
  await scene.waitFor({state: 'visible'});
  assert.equal(await page.locator('[data-scene]:visible').count(), 1, 'exactly the selected situation is visible');
}

for (const path of workspaces) {
  test(`${path} Next then Back restores the bare URL and visible focus`, options, async () => {
    await withPage(browser, site, {}, async page => {
      await page.goto(site.origin + path);
      await ready(page);
      const scenes = page.locator('[data-scene]');
      assert.equal(new URL(page.url()).hash, '', 'start at the genuinely bare URL');
      await activate(scenes.first().locator('[data-direction="next"]'));
      await assertOnlyScene(page, scenes.nth(1));
      await assertFocusVisible(scenes.nth(1).locator('h2'), 'Next focuses the second situation heading');
      await page.goBack({waitUntil: 'commit'});
      await page.waitForURL(url => url.hash === '');
      await assertOnlyScene(page, scenes.first());
      await assertFocusVisible(scenes.first().locator('h2'), 'Back repairs focus hidden with the second situation');
    });
  });

  test(`${path} leaving mobile read-all repairs CSS-hidden navigation focus`, options, async () => {
    await withPage(browser, site, {viewport: phone}, async page => {
      await page.goto(site.origin + path);
      await ready(page);
      await activate(page.locator('.journey-tools a[href="#read-all"]'));
      const nav = page.locator('.journey-progress');
      await nav.waitFor({state: 'visible'});
      const link = nav.locator('a').nth(2);
      await link.focus();
      await assertFocusVisible(link, 'mobile read-all navigation starts focused and visible');
      await page.goBack({waitUntil: 'commit'});
      await page.waitForURL(url => url.hash === '');
      await nav.waitFor({state: 'hidden'});
      assert.equal(await nav.evaluate(element => element.hidden), false, 'navigation is hidden by CSS, not a hidden attribute');
      await assertOnlyScene(page, page.locator('[data-scene]').first());
      await assertFocusVisible(page.locator('[data-scene]').first().locator('h2'), 'Back repairs focus inside CSS-hidden navigation');
    });
  });

  test(`${path} changing conditions updates outcome and survives reload via versioned fragment`, options, async () => {
    await withPage(browser, site, {}, async page => {
      await page.goto(site.origin + path);
      await ready(page);
      const scene = page.locator('[data-scene]').first();
      const controls = scene.locator('[data-model-input]');
      const chosen = await scene.evaluate(element => {
        const table = JSON.parse(element.dataset.model);
        const key = Object.keys(table).find(key => key !== element.dataset.initial);
        return {key, expected: table[key]};
      });
      assert.ok(chosen.key, 'the first situation offers a changed condition');
      for (let index = 0; index < chosen.key.length; index++) await controls.nth(index).selectOption(chosen.key[index]);
      const before = await sceneSnapshot(scene);
      assert.equal(before.controls.join(''), chosen.key);
      assert.equal(before.state, chosen.key);
      assert.equal(before.response, chosen.expected.decision);
      assert.equal(before.label, chosen.expected.label);
      assert.deepEqual(before.reasons, chosen.expected.reasons);
      const hash = new URL(page.url()).hash;
      assert.equal(hash, `#scene-${before.key}~v1-${chosen.key}`);
      await page.reload();
      await ready(page);
      await assertOnlyScene(page, scene);
      assert.deepEqual(await sceneSnapshot(scene), before);
    });
  });

  for (const mode of ['disabled JavaScript', 'failed module']) {
    test(`${path} ${mode} retains five explicit starting examples for a changed shared link`, options, async () => {
      await withPage(browser, site, {javaScriptEnabled: mode !== 'disabled JavaScript'}, async page => {
        if (mode === 'failed module') await page.route(url => url.origin === site.origin && isModule(url.href), route => route.abort('failed'));
        await page.goto(site.origin + path);
        const shared = await page.locator('[data-scene]').nth(1).evaluate(element => ({
          scene: element.dataset.key,
          key: Object.keys(JSON.parse(element.dataset.model)).find(key => key !== element.dataset.initial),
        }));
        assert.ok(shared.key);
        await page.goto(`${site.origin}${path}#scene-${shared.scene}~v1-${shared.key}`);
        await layoutReady(page);
        assert.notEqual(await page.locator('[data-lab-journey]').getAttribute('data-enhanced'), 'true');
        assert.equal(await page.locator('[data-scene]:visible').count(), 5);
        const context = page.locator('[data-static-context]');
        assert.equal(await context.isVisible(), true);
        for (const scene of await page.locator('[data-scene]').all()) {
          const actual = await scene.evaluate(element => ({
            expected: JSON.parse(element.dataset.model)[element.dataset.initial],
            label: element.querySelector('[data-response-label]').textContent,
            reasons: [...element.querySelectorAll('[data-reason]')].filter(line => !line.hidden).map(line => line.textContent),
          }));
          assert.equal(actual.label, actual.expected.label);
          assert.deepEqual(actual.reasons, actual.expected.reasons);
          assert.equal(await scene.locator('[data-static-answer]').isVisible(), true);
          assert.equal(await scene.locator('[data-model-input]').first().isVisible(), false);
        }
        const summary = page.locator('[data-scene]').nth(1).locator('summary').first();
        await activate(summary);
        assert.equal(await page.locator('[data-scene]').nth(1).locator('details').first().getAttribute('open'), '');
      });
    });
  }

  test(`${path} last situation opens the completion hub and Back restores it`, options, async () => {
    await withPage(browser, site, {}, async page => {
      await page.goto(site.origin + path);
      await ready(page);
      const last = page.locator('[data-scene]').last();
      const key = await last.getAttribute('data-key');
      await activate(page.locator(`.journey-progress a[href="#scene-${key}"]`));
      await assertOnlyScene(page, last);
      await activate(last.locator('[data-complete]'));
      const hub = page.locator('#story-complete');
      await hub.waitFor({state: 'visible'});
      assert.equal(new URL(page.url()).hash, '#story-complete');
      assert.equal(await page.locator('[data-scene]:visible').count(), 0);
      await assertFocusVisible(hub, 'completion hub receives visible keyboard focus');
      await page.goBack({waitUntil: 'commit'});
      await page.waitForURL(url => url.hash === `#scene-${key}`);
      await assertOnlyScene(page, last);
      assert.equal(await hub.isVisible(), false);
      await assertFocusVisible(last.locator('h2'), 'Back restores visible focus in the last situation');
    });
  });
}
