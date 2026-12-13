# Funput Docs release review · 13 December 2026

This review compares the local production build at `58f9d02` with the working tree on `feat/docs-release-polish`. Nothing was published.

## Mobile performance

The largest improvement was the iOS guide. Its median transfer size fell from 7.25 MB to 0.55 MB. The first paragraph became visible sooner and the space for screenshots stayed stable even when image requests were delayed.

| Page | Performance | First contentful paint | Largest contentful paint | Transferred |
| --- | ---: | ---: | ---: | ---: |
| Help Center · vi | 81 → 93 | 2.70 → 1.50 s | 4.27 → 3.20 s | 570 → 399 KB |
| iOS installation · vi | 72 → 91 | 2.71 → 1.50 s | 6.68 → 3.42 s | 7,245 → 546 KB |
| Typing practice · en | 88 → 95 | 2.26 → 1.35 s | 3.54 → 2.82 s | 493 → 372 KB |

All three pages scored 100 for accessibility, best practices and SEO before and after the changes. Median layout shift stayed below 0.004. Every median met the agreed score targets. The iOS guide has the least headroom, with individual scores of 91, 91 and 88.

Each number is the median of three Lighthouse 12.8.2 mobile runs per page and build. The local HTTP server applied gzip. The same analytics request was blocked for both builds. Live network and device performance can vary.

| Screenshot group | Original PNGs | WebP previews | Reduction |
| --- | ---: | ---: | ---: |
| iOS | 6,626,647 B | 184,944 B | 97.2% |
| Android | 2,056,872 B | 160,166 B | 92.2% |
| Telex and VNI | 4,549,995 B | 78,642 B | 98.3% |

These sizes cover all ten preview files. Full-resolution PNGs remain available for zoom. The compressed external stylesheet fell from 101,381 to 35,137 bytes. Initial HTML now includes the styles needed for first paint and both color schemes.

## Coverage

- All 36 Playwright tests passed. Chromium, Firefox and WebKit checked 48 paths across both languages in light and dark modes at 320, 375, 390, 768, 1024, 1280, 1440 and 1920 px. Axe found no violations of the tested rules in Chromium at 375 and 1440 px.
- TypeScript and the bilingual production build passed. Four lesson tests validated 36 unique exercises and their keystroke sequences.
- The 46 static checks covered 42 guides, two Help Centers and both sets of sitemap rules. The comparison preserved all 388 existing article IDs. Internal links, fragments, local images, unique titles and descriptions, canonical URLs, language alternates, social cards and structured data were checked.
- Local Nginx 1.31.11 served all 44 sitemap URLs with HTTP 200 without redirects. Unknown paths returned HTTP 404 in the correct language. HTML and the search indexes revalidate, versioned assets use immutable caching, and gzip was verified. The Docker daemon was unavailable, so these checks used a temporary local Nginx configuration with the same rules and a different port and document root.
- Browser coverage includes search shortcuts, Vietnamese accent folding, recovery after an invalid search index, theme changes, tab selection across locale changes, FAQ, keyboard practice, image zoom, mobile navigation and focus restoration. The enlarged text scenarios use a 320px viewport and 200% root font size.

## Reproduction and limits

Use Node 24 and follow the [release checklist](README.md#release-checklist). Tests use browser engines with simulated viewport sizes. Automated accessibility tests cover a subset of WCAG. Manual screen reader testing, checks on physical phones and deployed CDN behavior remain outside these measurements.
