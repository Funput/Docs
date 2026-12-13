import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const GITHUB_URL = 'https://github.com/Funput/Funput';
const FACEBOOK_URL = 'https://www.facebook.com/FunputIME';
const APP_STORE_URL = 'https://apps.apple.com/vn/app/id6788829996';
const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=app.funput.funput';
const DOCS_EDIT_BASE = 'https://github.com/Funput/Docs/edit/main/';

const config: Config = {
  title: 'Funput',
  tagline: 'Bộ gõ tiếng Việt cho iOS, Android, macOS, Windows và Linux',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://docs.funput.app',
  baseUrl: '/',

  organizationName: 'Funput',
  projectName: 'Funput',

  onBrokenLinks: 'throw',

  // Consumed by the swizzled footer layout (src/theme/Footer/Layout).
  customFields: {
    githubUrl: GITHUB_URL,
    facebookUrl: FACEBOOK_URL,
  },

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        indexBlog: false,
        hashed: false,
        searchBarShortcut: false,
      },
    ],
  ],

  // Self-hosted Umami analytics for docs.funput.app.
  scripts: [
    {
      src: 'https://ana.pulsefu.com/script.js',
      defer: true,
      'data-website-id': '0909d476-941d-44e5-a883-bb006b1fcf4b',
    },
  ],

  i18n: {
    defaultLocale: 'vi',
    locales: ['vi', 'en'],
    localeConfigs: {
      vi: {
        label: 'Tiếng Việt',
        direction: 'ltr',
        htmlLang: 'vi',
      },
      en: {
        label: 'English',
        direction: 'ltr',
        htmlLang: 'en',
      },
    },
  },

  plugins:
    process.env.NODE_ENV === 'development'
      ? [
          () => ({
            name: 'funput-guide-showcase',
            contentLoaded({actions}) {
              actions.addRoute({
                path: '/component-showcase',
                component: '@site/src/showcase/index.tsx',
                exact: true,
              });
            },
          }),
        ]
      : [],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: DOCS_EDIT_BASE,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/funput-social-card.png',
    metadata: [
      {
        name: 'description',
        content:
          'Tài liệu Funput — bộ gõ tiếng Việt mã nguồn mở, nhẹ và tập trung vào quyền riêng tư. Gõ Telex hoặc VNI trên iOS, Android, macOS, Windows và Linux.',
      },
      {
        name: 'keywords',
        content:
          'Funput, bộ gõ tiếng Việt, bàn phím tiếng Việt, Telex, VNI, iOS, Android, macOS, Windows, Linux, input method',
      },
    ],
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Funput',
      logo: {
        alt: 'Funput logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'dropdown',
          label: 'Tài liệu',
          position: 'left',
          items: [
            {
              type: 'docSidebar',
              sidebarId: 'tutorialSidebar',
              label: 'Bộ gõ Funput',
            },
            {
              type: 'docSidebar',
              sidebarId: 'funputTermSidebar',
              label: 'Funput Terminal',
            },
          ],
        },
        {
          href: 'https://funput.app',
          label: 'Website',
          position: 'right',
        },
        {
          href: GITHUB_URL,
          label: 'GitHub',
          position: 'right',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
      ],
    },
    footer: {
      logo: {
        alt: 'Funput',
        src: 'img/logo.svg',
        href: 'https://funput.app',
        width: 36,
        height: 36,
      },
      links: [
        {
          title: 'Tài liệu',
          items: [
            {
              label: 'Bắt đầu',
              to: '/docs/intro',
            },
            {
              label: 'Cài đặt',
              to: '/docs/install',
            },
            {
              label: 'Gõ tiếng Việt',
              to: '/docs/input-methods/vietnamese',
            },
            {
              label: 'Funput Term',
              to: '/docs/funput-term/intro',
            },
          ],
        },
        {
          title: 'Tải xuống',
          items: [
            {
              label: 'App Store',
              href: APP_STORE_URL,
            },
            {
              label: 'Google Play',
              href: PLAY_STORE_URL,
            },
            {
              label: 'Bản phát hành',
              href: `${GITHUB_URL}/releases`,
            },
            {
              label: 'Website',
              href: 'https://funput.app',
            },
          ],
        },
        {
          title: 'Cộng đồng',
          items: [
            {
              label: 'GitHub',
              href: GITHUB_URL,
            },
            {
              label: 'Báo lỗi',
              href: `${GITHUB_URL}/issues`,
            },
            {
              label: 'Facebook',
              href: FACEBOOK_URL,
            },
          ],
        },
      ],
      copyright: `<span>© ${new Date().getFullYear()} Funput</span><a href="${GITHUB_URL}/blob/main/LICENSE">Giấy phép MIT</a>`,
    },
    prism: {
      theme: {
        ...prismThemes.github,
        styles: [
          ...prismThemes.github.styles,
          {
            types: ['comment', 'prolog', 'doctype', 'cdata'],
            style: {color: '#5a6359'},
          },
          {types: ['function', 'deleted', 'tag'], style: {color: '#b32d3e'}},
          {
            types: [
              'entity',
              'url',
              'symbol',
              'number',
              'boolean',
              'variable',
              'constant',
              'property',
              'regex',
              'inserted',
            ],
            style: {color: '#116967'},
          },
          {
            types: ['atrule', 'keyword', 'attr-name', 'selector'],
            style: {color: '#235e9c'},
          },
          {types: ['string', 'attr-value'], style: {color: '#a9225f'}},
        ],
      },
      darkTheme: {
        ...prismThemes.dracula,
        styles: [
          ...prismThemes.dracula.styles,
          {
            types: ['comment', 'prolog', 'doctype', 'cdata'],
            style: {color: '#acb6d4'},
          },
        ],
      },
      additionalLanguages: ['bash', 'powershell'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
