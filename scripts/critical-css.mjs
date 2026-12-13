// Inline the styles used by each static page. Keep the complete stylesheet
// for interactive states, color changes and client-side navigation.
import {readFileSync, readdirSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {compileSheet} from 'beasties/compiler';
import {createProcessor} from 'beasties/runtime';

const root = process.env.DOCS_BUILD || 'build';
for (const locale of ['', 'en/']) {
  const prefix = locale + 'assets/css/';
  const fontDir = locale + 'assets/fonts/';
  const fonts = readdirSync(join(root, fontDir)).filter(
    (name) =>
      name.startsWith('plus-jakarta-sans-latin-800-normal-') ||
      name.startsWith('be-vietnam-pro-latin-400-normal-') ||
      (!locale && name.startsWith('be-vietnam-pro-vietnamese-400-normal-')),
  );
  const preloads = fonts
    .map(
      (name) =>
        `<link rel="preload" href="/${fontDir}${name}" as="font" type="font/woff2" crossorigin>`,
    )
    .join('');
  const sheets = readdirSync(join(root, prefix))
    .filter((name) => name.endsWith('.css'))
    .map((name) => {
      const css = readFileSync(join(root, prefix, name), 'utf8');
      return compileSheet(css, {
        href: '/' + prefix + name,
        exact: true,
        allowRules: [/data-theme/, /navbar-sidebar/],
      });
    });
  const processor = createProcessor(sheets, {
    preload: 'media',
    inlineFonts: true,
    noscriptFallback: true,
  });
  for (const path of readdirSync(join(root, locale), {recursive: true})) {
    if (!path.endsWith('.html') || (!locale && path.startsWith('en/')))
      continue;
    const file = join(root, locale, path);
    const html = readFileSync(file, 'utf8');
    const result = processor.process(html);
    if (result === html) throw new Error('Stylesheet not found in ' + file);
    writeFileSync(file, result.replace('<style>', preloads + '<style>'));
  }
}
