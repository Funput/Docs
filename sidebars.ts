import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: 'install/index',
      label: 'Tải và cài đặt',
      customProps: {section: 'install', icon: 'download'},
    },
    {
      type: 'doc',
      id: 'install/ios',
      label: 'iPhone và iPad',
      customProps: {platform: 'ios'},
    },
    {type: 'doc', id: 'install/android', customProps: {platform: 'android'}},
    {type: 'doc', id: 'install/macos', customProps: {platform: 'macos'}},
    {type: 'doc', id: 'install/windows', customProps: {platform: 'windows'}},
    {
      type: 'category',
      label: 'Linux',
      link: {type: 'doc', id: 'install/linux/index'},
      customProps: {platform: 'linux'},
      collapsed: true,
      items: [
        'install/linux/fcitx5',
        'install/linux/ibus',
        'install/linux/other-methods',
        {
          type: 'doc',
          id: 'install/linux/session-setup',
          label: 'Cấu hình nâng cao',
        },
        {
          type: 'doc',
          id: 'install/linux/troubleshooting',
          label: 'Khắc phục lỗi Linux',
        },
      ],
    },
    {type: 'doc', id: 'intro', customProps: {section: 'usage', icon: 'book'}},
    {
      type: 'doc',
      id: 'input-methods/vietnamese',
      label: 'Telex và VNI',
      customProps: {icon: 'keyboard'},
    },
    {
      type: 'doc',
      id: 'input-methods/advanced-telex',
      customProps: {icon: 'advanced'},
    },
    {type: 'doc', id: 'playground', customProps: {icon: 'practice'}},
    {
      type: 'doc',
      id: 'troubleshooting',
      customProps: {section: 'help', icon: 'support'},
    },
  ],
  funputTermSidebar: [
    {
      type: 'doc',
      id: 'funput-term/install/index',
      label: 'Tổng quan',
      customProps: {section: 'install', icon: 'download'},
    },
    {
      type: 'doc',
      id: 'funput-term/install/macos',
      customProps: {platform: 'macos'},
    },
    {
      type: 'doc',
      id: 'funput-term/install/windows',
      customProps: {platform: 'windows'},
    },
    {
      type: 'doc',
      id: 'funput-term/install/linux',
      customProps: {platform: 'linux'},
    },
    {
      type: 'doc',
      id: 'funput-term/intro',
      customProps: {section: 'term', icon: 'terminal'},
    },
  ],
};

export default sidebars;
