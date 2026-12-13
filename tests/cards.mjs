import {chromium} from '@playwright/test';
import {readFileSync} from 'node:fs';
const data = (file) => readFileSync(file).toString('base64');
const fonts = ['latin', 'vietnamese']
  .map(
    (subset) =>
      '@font-face{font-family:Fun;src:url(data:font/woff2;base64,' +
      data(
        'node_modules/@fontsource/be-vietnam-pro/files/be-vietnam-pro-' +
          subset +
          '-700-normal.woff2',
      ) +
      ')}',
  )
  .join('');
const logo = data('static/img/funput-horizontal-lockup.webp');
const browser = await chromium.launch();
try {
  const page = await browser.newPage({viewport: {width: 1200, height: 630}});
  for (const locale of ['vi', 'en']) {
    const vi = locale === 'vi';
    await page.setContent(`<!doctype html><html lang="${locale}"><style>
    ${fonts}
    body{margin:0;background:radial-gradient(ellipse at 100% 85%,#ffddb9,transparent 46%),radial-gradient(ellipse at 76% 1%,#e1dafa,transparent 44%),#f7f5ef;color:#24251f;font:26px Fun}
    main{padding:66px 80px;height:498px}
    img{width:300px;margin-left:-18px}
    h1{font:76px/1.15 Fun;letter-spacing:-4px;margin:58px 0 82px}
    em{font-style:normal;color:#ba3919}
    aside{position:absolute;right:66px;top:166px;display:grid;grid-template-columns:repeat(2,152px);gap:24px;transform:rotate(-12deg)}
    b{font:76px/152px Fun;text-align:center;border-radius:32px;background:#fff;box-shadow:0 10px #deded4,0 22px 38px #55221419}
    b:first-child{background:#e8eddb}b:last-child{background:#ba3919;color:#fff}
    </style><main><img alt="Funput" src="data:image/webp;base64,${logo}"><h1>${vi ? 'Hướng dẫn gõ<br><em>tiếng Việt</em>' : 'A guide to typing<br><em>in Vietnamese</em>'}</h1>docs.funput.app</main><aside><b>Ă</b><b>Đ</b><b>Ơ</b><b>Ư</b></aside></html>`);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({path: 'static/img/docs-card-' + locale + '.png'});
  }
} finally {
  await browser.close();
}
