import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const WEBSITE_URL = 'https://funput.app';
const GITHUB_URL = 'https://github.com/Funput/Funput';
const FACEBOOK_URL = 'https://www.facebook.com/FunputIME';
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

  // Shared by the Help Center and navigation.
  customFields: {
    websiteUrl: WEBSITE_URL,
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
      logo: {
        alt: 'Funput',
        src: 'img/funput-horizontal-lockup.webp',
      },
      // Docusaurus also uses these items for the primary mobile menu.
      items: [
        {to: '/docs/intro', label: 'Bắt đầu'},
        {href: WEBSITE_URL, label: 'Website Funput'},
        {href: GITHUB_URL, label: 'GitHub'},
        {type: 'localeDropdown', position: 'right'},
      ],
    },
    footer: {
      links: [
        {
          title: 'Cài đặt',
          className: 'install',
          items: [
            {label: 'iPhone và iPad', to: '/docs/install/ios'},
            {label: 'Android', to: '/docs/install/android'},
            {label: 'macOS', to: '/docs/install/macos'},
            {label: 'Windows', to: '/docs/install/windows'},
            {label: 'Linux', to: '/docs/install/linux/'},
          ],
        },
        {
          title: 'Học gõ',
          className: 'typing',
          items: [
            {label: 'Bắt đầu', to: '/docs/intro'},
            {label: 'Telex và VNI', to: '/docs/input-methods/vietnamese'},
            {label: 'Telex nâng cao', to: '/docs/input-methods/advanced-telex'},
            {label: 'Luyện gõ', to: '/docs/playground'},
          ],
        },
        {
          title: 'Hỗ trợ',
          className: 'support',
          items: [
            {label: 'Trung tâm trợ giúp', to: '/'},
            {label: 'Xử lý sự cố', to: '/docs/troubleshooting'},
            {label: 'Báo lỗi', href: `${GITHUB_URL}/issues`},
          ],
        },
        {
          title: 'Khám phá',
          className: 'explore',
          items: [
            {label: 'Website Funput', href: WEBSITE_URL},
            {label: 'Bản phát hành', href: `${GITHUB_URL}/releases`},
            {label: 'Funput Term', to: '/docs/funput-term/intro'},
          ],
        },
      ],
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
