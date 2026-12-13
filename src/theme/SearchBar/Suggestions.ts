import {
  CirclePlay,
  Keyboard,
  LifeBuoy,
  ListOrdered,
  type LucideIcon,
} from 'lucide-react';

export type Choice = {
  title: string;
  url: string;
  page?: string;
  icon?: LucideIcon;
  platform?: string;
};

export function suggestions(vi: boolean, docs: string) {
  const typing = docs + 'input-methods/vietnamese#';
  const topics: Choice[] = [
    {
      title: vi ? 'Cách gõ Telex' : 'Typing with Telex',
      url: typing + (vi ? 'telex' : 'telex-input'),
      icon: Keyboard,
    },
    {
      title: vi ? 'Cách gõ VNI' : 'Typing with VNI',
      url: typing + (vi ? 'vni' : 'vni-input'),
      icon: ListOrdered,
    },
    {
      title: vi ? 'Luyện gõ tiếng Việt' : 'Practice typing Vietnamese',
      url: docs + 'playground',
      icon: CirclePlay,
    },
    {
      title: vi ? 'Xử lý sự cố' : 'Troubleshooting',
      url: docs + 'troubleshooting',
      icon: LifeBuoy,
    },
  ];
  const devices: Choice[] = ['iOS', 'Android', 'macOS', 'Windows', 'Linux'].map(
    (title) => ({
      title,
      platform: title === 'macOS' ? 'apple' : title.toLowerCase(),
      url:
        docs +
        'install/' +
        title.toLowerCase() +
        (title === 'Linux' ? '/' : ''),
    }),
  );
  return {topics, devices};
}
