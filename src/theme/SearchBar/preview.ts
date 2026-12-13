// EasyOps only generates its full-text index during a production build.
export function preview(vi: boolean) {
  const pages = [
    [
      'playground',
      'Luyện gõ tiếng Việt · Telex, VNI và Telex nâng cao',
      'Typing practice · Telex, VNI and Advanced Telex',
    ],
    ['intro', 'Bắt đầu', 'Getting started'],
    ['install/', 'Tổng quan cài đặt', 'Installation overview'],
    [
      'input-methods/vietnamese',
      'Gõ tiếng Việt với Telex và VNI',
      'Type Vietnamese with Telex and VNI',
    ],
    ['input-methods/advanced-telex', 'Telex nâng cao', 'Advanced Telex'],
    ['troubleshooting', 'Xử lý sự cố', 'Troubleshooting'],
    ['funput-term/intro', 'Funput Term', 'Funput Term'],
    [
      'install/linux/troubleshooting',
      'Xử lý sự cố Linux',
      'Linux troubleshooting',
    ],
    ['install/linux/fcitx5', 'Linux · Fcitx5', 'Linux · Fcitx5'],
    ['install/linux/ibus', 'Linux · IBus', 'Linux · IBus'],
    ...['iOS', 'Android', 'macOS', 'Windows', 'Linux'].map((name) => [
      'install/' + name.toLowerCase(),
      'Cài đặt trên ' + name,
      'Install on ' + name,
    ]),
    ...['macOS', 'Windows'].map((name) => [
      'install/' + name.toLowerCase() + '#configuration',
      'Gõ tắt trên ' + name,
      'Text expansion on ' + name,
    ]),
  ];
  return pages.map(([path, title, english]) => ({
    u: (vi ? '/' : '/en/') + 'docs/' + path,
    t: vi ? title : english,
  }));
}
