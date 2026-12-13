import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {resolve, join} from 'node:path';
import {load} from 'cheerio';

const root = resolve(process.env.DOCS_BUILD || 'build');
const origin = 'https://docs.funput.app';
const read = (path) => readFileSync(join(root, path), 'utf8');
const cache = new Map();
function html(path) {
  const file = path.endsWith('.html') ? path : join(path, 'index.html');
  if (!cache.has(file)) cache.set(file, load(read(file)));
  return cache.get(file);
}

for (const lang of ['vi', 'en']) {
  const base = lang === 'vi' ? '/' : '/en/';
  const sitemap = load(read(base + 'sitemap.xml'), {xml: true});
  const urls = sitemap('loc')
    .toArray()
    .map((el) => sitemap(el).text());
  test(lang + ' public routes', () => {
    assert.ok(urls.length >= 22);
    const pages = urls.map((url) => html(new URL(url).pathname));
    for (const field of [
      (page) => page('title').text(),
      (page) => page('meta[name=description]').attr('content'),
    ]) {
      assert.equal(
        new Set(pages.map(field)).size,
        pages.length,
        'Duplicate title or description',
      );
    }
    assert.ok(read('/robots.txt').includes(origin + base + 'sitemap.xml'));
    for (const name of ['markdown-page', 'component-showcase', 'search']) {
      assert.ok(!urls.some((url) => url.startsWith(origin + base + name)));
      if (name !== 'search')
        assert.ok(!existsSync(join(root, base, name, 'index.html')));
    }
    for (const page of ['search', '404.html'])
      assert.match(
        html(base + page)('meta[name=robots]').attr('content'),
        /noindex/,
      );
    assert.ok(JSON.parse(read(base + 'search-index.json'))[0].documents.length);
  });
  for (const url of urls) {
    const path = new URL(url).pathname;
    test(path, () => {
      const $ = html(path);
      assert.equal($('html').attr('lang'), lang);
      assert.equal($('h1').length, 1);
      assert.equal($('link[rel=canonical]').attr('href'), url);
      for (const other of ['vi', 'en', 'x-default']) {
        const href = $('link[hreflang="' + other + '"]').attr('href');
        assert.ok(href);
        assert.equal(
          html(new URL(href).pathname)('link[hreflang="' + lang + '"]').attr(
            'href',
          ),
          url,
        );
      }
      const desc = $('meta[name=description]').attr('content');
      assert.ok(desc?.trim().length >= 25);
      assert.equal($('meta[property="og:description"]').attr('content'), desc);
      assert.equal(
        $('meta[property="og:title"]').attr('content'),
        $('title').text(),
      );
      for (const selector of [
        'meta[property="og:image"]',
        'meta[name="twitter:image"]',
      ]) {
        const src = $(selector).attr('content');
        assert.equal(src, origin + '/img/docs-card-' + lang + '.png');
        assert.ok(existsSync(join(root, new URL(src).pathname)));
      }
      const schemas = $('script[type="application/ld+json"]')
        .toArray()
        .map((el) => JSON.parse($(el).text()));
      for (const type of path === base
        ? ['WebSite']
        : ['TechArticle', 'BreadcrumbList']) {
        const matches = schemas.filter((obj) => obj['@type'] === type);
        assert.equal(matches.length, 1, type);
        if (type !== 'BreadcrumbList') assert.equal(matches[0].url, url);
      }
      for (const el of $('img, picture source').toArray()) {
        const src = $(el).attr('src') || $(el).attr('srcset');
        if (el.name === 'img') assert.ok($(el).is('[alt]'), src);
        const img = new URL(src, url);
        if (img.origin === origin)
          assert.ok(existsSync(join(root, img.pathname)), src);
      }
      for (const el of $('a[href]').toArray()) {
        const dest = new URL($(el).attr('href'), url);
        if (dest.origin !== origin) continue;
        const file = decodeURIComponent(dest.pathname);
        if (/\.[a-z0-9]+$/i.test(file) && existsSync(join(root, file)))
          continue;
        const target = html(file);
        const id = decodeURIComponent(dest.hash.slice(1));
        if (id)
          assert.ok(
            target('[id]')
              .toArray()
              .some((node) => node.attribs.id === id),
            dest.href,
          );
      }
    });
  }
}
