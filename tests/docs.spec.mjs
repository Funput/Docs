import {test, expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {readFileSync} from 'node:fs';
import {load} from 'cheerio';

const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
async function audit(page, path) {
  const {violations} = await new AxeBuilder({page}).withTags(tags).analyze();
  for (const {id, nodes} of violations)
    expect
      .soft(
        nodes.map((n) => n.target),
        path + ' ' + id + ' ' + nodes[0].failureSummary,
      )
      .toEqual([]);
}

test.beforeEach(async ({page}) => {
  await page.route('https://ana.pulsefu.com/**', (route) =>
    route.fulfill({status: 204}),
  );
  page.on('pageerror', (error) =>
    expect.soft(error.message, page.url()).toBe(''),
  );
  page.on('console', (msg) => {
    if (
      msg.type() === 'error' &&
      !msg.text().includes('404') &&
      !msg.text().includes('Failed to load resource')
    )
      expect.soft(msg.text(), page.url()).toBe('');
  });
  page.on('response', (r) => {
    if (r.status() >= 400 && !r.url().endsWith('missing-preview'))
      expect.soft(r.status(), r.url()).toBeLessThan(400);
  });
});
async function visit(page, path) {
  await page.goto(path);
  await page.waitForSelector('html[data-has-hydrated=true]');
  await page.evaluate(() => document.fonts.ready);
}
for (const base of ['/', '/en/']) {
  const vi = base === '/';
  for (const colorScheme of ['light', 'dark'])
    test(
      base + ' public pages and responsive layout ' + colorScheme,
      async ({page, browserName}) => {
        const xml = load(
          readFileSync(
            (process.env.DOCS_BUILD || 'build') + base + 'sitemap.xml',
            'utf8',
          ),
          {xml: true},
        );
        const paths = xml('loc')
          .toArray()
          .map((e) => new URL(xml(e).text()).pathname);
        for (const path of [
          ...paths,
          base + 'search',
          base + 'missing-preview',
        ]) {
          await page.emulateMedia({colorScheme});
          await visit(page, path);
          for (const width of [1440, 1280, 1024, 768, 390, 375, 320, 1920]) {
            await page.setViewportSize({width, height: 850});
            const overflow = await page.evaluate(async () => {
              // Docusaurus switches navigation layouts after the resize event.
              await new Promise((done) =>
                requestAnimationFrame(() => requestAnimationFrame(done)),
              );
              return document.documentElement.scrollWidth - innerWidth;
            });
            expect.soft(overflow, path + ' at ' + width).toBeLessThanOrEqual(1);
            if (browserName === 'chromium' && (width === 1440 || width === 375))
              await audit(page, path + ' ' + width);
          }
        }
      },
    );
  test(base + ' search and recovery', async ({page, browserName}) => {
    let fetched = false;
    page.on('request', (r) => {
      if (r.url().includes('search-index.json')) fetched = true;
    });
    await visit(page, base + 'docs/install/windows');
    expect(fetched).toBe(false);
    const open = page.locator('.guide-search');
    await open.focus();
    await page.keyboard.press('Control+k');
    const search = page.getByRole('combobox');
    await expect(search).toBeFocused();
    await expect(page.getByRole('option')).toHaveCount(9);
    await expect.poll(() => fetched).toBe(true);
    if (browserName === 'chromium') await audit(page, 'search');
    for (const word of vi
      ? ['gõ tiếng Việt', 'go tieng viet']
      : ['typing', 'Telex']) {
      await search.fill(word);
      await expect(page.locator('dialog [role=status]')).toHaveText(
        vi ? 'Kết quả tìm kiếm' : 'Search results',
      );
      await expect(
        page.locator('dialog a[href*="vietnamese"]'),
      ).not.toHaveCount(0);
    }
    await search.fill('xyzxyzxyz');
    await search.press('Enter');
    await expect(search).toBeFocused();
    await search.press('Escape');
    await expect(open).toBeFocused();
    await visit(page, base + 'missing-preview');
    await page.locator('main button[aria-haspopup=dialog]').click();
    await search.press('ArrowDown');
    await search.press('Enter');
    await expect(page).toHaveURL(
      new RegExp('vietnamese#' + (vi ? 'vni' : 'vni-input') + '$'),
    );
  });
  test(base + ' search index retry and theme', async ({page}) => {
    await page.emulateMedia({colorScheme: vi ? 'dark' : 'light'});
    await visit(page, base + 'docs/install/ios');
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', vi ? 'dark' : 'light');
    await page.locator('nav.navbar button[title]').last().click();
    await expect(html).toHaveAttribute('data-theme', vi ? 'light' : 'dark');
    await page.route(
      '**/search-index.json',
      (route) => route.fulfill({json: []}),
      {times: 1},
    );
    const trigger = page.locator('.guide-search');
    const search = page.getByRole('combobox');
    await trigger.click();
    await search.fill('Telex');
    await expect(page.locator('dialog [role=status]')).toHaveText(
      vi ? 'Chưa tải được dữ liệu tìm kiếm.' : 'Search is unavailable.',
    );
    await expect(page.getByRole('option')).toHaveCount(9);
    await search.press('Escape');
    await trigger.click();
    await search.fill('Telex');
    await expect(page.locator('dialog [role=status]')).toHaveText(
      vi ? 'Kết quả tìm kiếm' : 'Search results',
    );
  });
  test(base + ' keyboard practice', async ({page}) => {
    await visit(page, base + 'docs/playground?method=telex');
    const input = page.locator('#practice-input');
    await input.press('x');
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await input.press('Backspace');
    await input.press('a');
    await expect(page.locator('#practice-hint')).toContainText(
      vi ? 'Đúng rồi' : 'Correct',
    );
    await input.press('s');
    await expect(page.locator('#practice-hint')).toContainText(
      vi ? 'Chính xác' : 'Correct',
    );
  });
  test(base + ' tabs, locale, FAQ and images', async ({page, browserName}) => {
    await visit(page, base + 'docs/install/windows?method=portable#download');
    const portable = page.getByRole('tab', {name: 'Portable'}).first();
    await expect(portable).toHaveAttribute('aria-selected', 'true');
    const menu = page.locator('nav.navbar button[aria-controls]').first();
    await menu.click();
    await page
      .locator('nav.navbar a[hreflang="' + (vi ? 'en' : 'vi') + '"]')
      .click();
    await expect(page).toHaveURL(
      new RegExp(
        (vi ? '/en' : '') +
          '/docs/install/windows/?\\?method=portable#download$',
      ),
    );
    await expect(portable).toHaveAttribute('aria-selected', 'true');
    await portable.press('ArrowLeft');
    await expect(portable).toHaveAttribute('aria-selected', 'false');
    const summary = page.locator('article details[id] summary').first();
    await summary.press('Enter');
    await expect(summary.locator('..')).toHaveAttribute('open', '');
    const screens = page.locator('article img[src^="/img/windows/"]');
    await expect(screens).toHaveCount(8);
    const converter = page.locator(
      'article button:has(img[src="/img/windows/converter.webp"])',
    );
    await converter.press('Enter');
    const enlarged = page.locator('dialog[open] img');
    await expect(enlarged).toHaveAttribute('src', '/img/windows/converter.webp');
    await page.keyboard.press('ArrowRight');
    await expect(enlarged).toHaveAttribute(
      'src',
      '/img/windows/convert-files.webp',
    );
    await page.keyboard.press('Escape');
    await expect(converter).toBeFocused();
    await visit(page, base + 'docs/install/ios');
    const lastImage = page.locator('article picture img').last();
    expect(await lastImage.evaluate((img) => img.offsetHeight)).toBeGreaterThan(
      300,
    );
    const photo = page.locator('article button[aria-haspopup=dialog]').first();
    await photo.focus();
    await photo.press('Enter');
    await expect(page.locator('dialog[open] img')).toHaveAttribute(
      'src',
      /\.png$/,
    );
    await page.keyboard.press('Escape');
    await expect(photo).toBeFocused();
    await page.setViewportSize({width: 375, height: 800});
    await page.locator('.navbar__toggle').click();
    await expect(page.locator('.navbar__toggle')).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    await expect(page.locator('.navbar-sidebar__close')).toBeFocused();
    if (browserName === 'chromium') await audit(page, 'menu');
    await page.keyboard.press('Escape');
    await expect(page.locator('.navbar__toggle')).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    await expect(page.locator('.navbar__toggle')).toBeFocused();
    await page.setViewportSize({width: 320, height: 780});
    for (const path of [
      'install/ios',
      'install/windows',
      'install/linux/',
      'input-methods/vietnamese',
      'playground',
    ]) {
      await visit(page, base + 'docs/' + path);
      await page.evaluate(() => {
        document.documentElement.style.fontSize = '200%';
      });
      expect
        .soft(
          await page.evaluate(
            () => document.documentElement.scrollWidth - innerWidth,
          ),
          path + ' at 200%',
        )
        .toBeLessThanOrEqual(1);
    }
  });
}
