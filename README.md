# Funput Docs

Official documentation site for [Funput](https://funput.app) — an open-source Vietnamese input method for **iOS**, **Android**, **macOS**, **Windows**, and **Linux**.

**Live site:** [docs.funput.app](https://docs.funput.app)

**App Store:** [Funput for iOS](https://apps.apple.com/vn/app/id6788829996)

**Google Play:** [Funput for Android](https://play.google.com/store/apps/details?id=app.funput.funput)

Built with [Docusaurus 3](https://docusaurus.io/). Default locale is **Vietnamese** (`vi`); **English** (`en`) is available via the locale switcher.

## Prerequisites

- [Node.js](https://nodejs.org/) **24** recommended. Builds require 20.19 or newer. Use Node 22.18+ for the lesson tests, which import TypeScript directly.
- [pnpm](https://pnpm.io/) (enabled via Corepack: `corepack enable`)

## Getting started

Install dependencies:

```bash
pnpm install
```

Start the development server (hot reload):

```bash
pnpm start
```

Open [http://localhost:3000](http://localhost:3000). Use `pnpm start --locale en` for English. The production preview includes both languages and full-text search.

## Build

Generate static files into `build/`:

```bash
pnpm run build
```

Preview the production build locally:

```bash
pnpm run serve
```

## Docker

The multi-stage image uses Node 24 to build the site and Nginx Alpine to serve it.

```bash
docker build -t funput-docs .
docker run --rm -p 8080:80 funput-docs
```

Then open [http://localhost:8080](http://localhost:8080).

## Project layout

```
Docs/
├── docs/              # Vietnamese source (default locale)
├── i18n/en/           # English translations
├── src/               # React pages & components (homepage)
│   └── theme/         # Custom navigation, search, 404 and article metadata
├── static/            # Images, favicon, etc.
├── docusaurus.config.ts
├── sidebars.ts
├── Dockerfile
└── nginx.conf
```

Installation guides live under `docs/install/` (`ios`, `android`, `macos`, `windows`, `linux`).

## Editing docs

- Vietnamese content: edit files in `docs/`.
- English content: edit the matching files under `i18n/en/docusaurus-plugin-content-docs/current/`.
- Use relative links between docs (e.g. `install/macos`) so i18n routing works.
- Admonitions (Docusaurus v3): use bracket titles, e.g. `:::tip[My title]` — not `:::tip My title`.

After changing navbar/footer labels, update the corresponding JSON files in `i18n/en/docusaurus-theme-classic/` if needed.

## Scripts

| Command | Description |
| ------- | ----------- |
| `pnpm start` | Dev server |
| `pnpm run build` | Production build |
| `pnpm run serve` | Serve `build/` locally |
| `pnpm run clear` | Clear Docusaurus cache |
| `pnpm run typecheck` | TypeScript check |
| `pnpm test` | Check all 36 lessons |
| `pnpm test:e2e` | Validate generated HTML, then run the browser suite against an existing build |
| `pnpm check` | Run type checks, lessons, the bilingual production build and end-to-end tests |
| `pnpm audit:performance` | Run three Lighthouse mobile audits per representative page |

## Release checklist

Install the browsers once and again after upgrading Playwright. On Linux CI, add `--with-deps` to the install command. The performance audit also needs a local Chrome installation.

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium firefox webkit
pnpm check
pnpm audit:performance
```

- [ ] Use a clean checkout or stop the development server before building in the same directory. Both processes generate files in `.docusaurus/`.
- [ ] Check Vietnamese and English routes, canonical and alternate URLs, social images, structured data, internal links and anchors. Search and 404 pages should stay out of the sitemaps.
- [ ] Check the Playwright summary and investigate failed traces under `.cache-loader/playwright`. The suite uses Chromium, Firefox and WebKit at eight viewport widths from 320 to 1920px. Axe runs in Chromium on mobile and desktop.
- [ ] Review the Help Center, screenshots, tables, tabs, dialogs and typing feedback with keyboard navigation, enlarged text, reduced motion and both themes. Check focus order and spoken feedback with a screen reader.
- [ ] Compare Lighthouse medians for the Vietnamese home page, iOS guide and English practice page. Aim for performance ≥90 and accessibility, best practices and SEO ≥95. The script prints the temporary report directory and the four scores in that order.
- [ ] Verify locale-specific 404s, gzip, revalidation of HTML and search indexes, and long-lived caching of versioned assets in Nginx.

The test server binds to `127.0.0.1:4395`. Run the audit and browser suite separately. Set `DOCS_BUILD` to an absolute path to test another output directory. Both tools prevent analytics requests during local checks.

### Assets and initial rendering

The production build inlines critical styles with Beasties, defers the complete stylesheet and keeps a fallback for browsers without JavaScript. Use `pnpm build` to include this step. Keep the dark theme and mobile menu in the critical styles when changing the theme.

Run `node tests/cards.mjs` to regenerate the 1200 × 630 social images from the Funput logo and local fonts. Keep the full-resolution PNG files for zoom. Preview images use WebP generated with `cwebp -q 88 -sharp_yuv -resize 0 1350 input.png -o output.webp`. Check the dimensions and preview mapping in the screenshot component when adding images.

## Links

- **Main repository:** [github.com/Funput/Funput](https://github.com/Funput/Funput)
- **Releases:** [github.com/Funput/Funput/releases](https://github.com/Funput/Funput/releases)
- **Website:** [funput.app](https://funput.app)

## License

MIT — see [LICENSE](https://github.com/Funput/Funput/blob/main/LICENSE) in the main repository.
