import {execFileSync} from 'node:child_process';
import {readFileSync, mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawn} from 'node:child_process';
const output = mkdtempSync(join(tmpdir(), 'funput-audit-'));
console.log(output);
const server = spawn(process.execPath, ['tests/serve.mjs'], {stdio: 'inherit'});
try {
  await new Promise((r) => setTimeout(r, 500));
  if (server.exitCode !== null) throw Error('Preview failed');
  for (const page of ['', 'docs/install/ios', 'en/docs/playground']) {
    const scores = [];
    for (let i = 1; i <= 3; i++) {
      const file = join(
        output,
        (page.replaceAll('/', '-') || 'home') + i + '.json',
      );
      execFileSync(
        'node_modules/.bin/lighthouse',
        [
          'http://127.0.0.1:4395/' + page,
          '--quiet',
          '--chrome-flags=--headless --disable-extensions',
          '--blocked-url-patterns=https://ana.pulsefu.com/*',
          '--only-categories=performance,accessibility,best-practices,seo',
          '--output=json',
          '--output-path=' + file,
        ],
        {stdio: 'inherit', timeout: 120000},
      );
      const report = JSON.parse(readFileSync(file));
      const values = [
        'performance',
        'accessibility',
        'best-practices',
        'seo',
      ].map((k) => Math.round(report.categories[k].score * 100));
      console.log(page, i, values);
      scores.push(values);
    }
    console.log(
      page,
      'median',
      scores[0].map((_, i) => scores.map((s) => s[i]).sort((a, b) => a - b)[1]),
    );
  }
} finally {
  server.kill();
}
