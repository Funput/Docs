import React, {type ReactNode} from 'react';
import macos from './macos.png';
import windows from './windows.png';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {
  Steps,
  Step,
  Keycap,
  Shortcut,
  SettingsPath,
  DownloadGrid,
  DownloadCard,
  Callout,
  FAQ,
  Screenshot,
  Gallery,
  Tabs,
  TabItem,
  CodeBlock,
} from '../components/Guide';
import TypingPlayground from '../components/Practice';
import s from './styles.module.css';

const names = [
  'Foundation',
  'Steps',
  'Keycap',
  'Callout',
  'Screenshot',
  'Gallery',
  'CodeBlock',
  'DownloadCard',
  'Tabs',
  'SettingsPath',
  'FAQ',
  'Playground',
  'Guide',
];
const release = 'https://github.com/Funput/Funput/releases';
const variants = ['iphone', 'android', 'macos', 'windows', 'plain'] as const;
const tones = ['note', 'info', 'tip', 'warning', 'danger'] as const;
const viPath = ['Cài đặt', 'Cài đặt chung', 'Bàn phím', 'Funput'];
const enPath = ['Settings', 'General', 'Keyboard', 'Funput'];
function Demo({
  name,
  children,
  source,
}: {
  name: string;
  children: ReactNode;
  source?: string;
}) {
  const vi = useDocusaurusContext().i18n.currentLocale === 'vi';
  const imports = [
    ...new Set(
      Array.from((source ?? '').matchAll(/<([A-Z]\w*)/g), (m) => m[1]),
    ),
  ];
  const snippet =
    name === 'Playground'
      ? "import TypingPlayground from '@site/src/components/Practice';"
      : 'import {' +
        imports?.join(', ') +
        "} from '@site/src/components/Guide';";
  return (
    <section id={name}>
      <h2>{name}</h2>
      {children}
      {source && (
        <details className={s.source}>
          <summary>{vi ? 'Xem mã MDX' : 'View MDX'}</summary>
          <CodeBlock language="jsx" title="MDX">
            {snippet + '\n\n' + source}
          </CodeBlock>
        </details>
      )}
    </section>
  );
}
export default function Showcase() {
  const vi = useDocusaurusContext().i18n.currentLocale === 'vi';
  const path = vi ? viPath : enPath;
  const open = vi ? 'Mở Cài đặt' : 'Open Settings';
  const choose = vi
    ? 'Chọn Funput trong danh sách bàn phím.'
    : 'Select Funput from the keyboard list.';
  const examples = vi
    ? [
        ['Ghi chú', 'Tên các mục có thể thay đổi theo ngôn ngữ hệ thống.'],
        ['Thông tin', 'Funput hỗ trợ cả Telex và VNI.'],
        ['Mẹo', 'Nhấn giữ biểu tượng quả địa cầu để đổi bàn phím.'],
        ['Lưu ý', 'Thoát bộ gõ đang chạy trước khi chuyển sang bản portable.'],
        ['Cảnh báo', 'Hãy xuất cấu hình trước khi xóa dữ liệu ứng dụng.'],
      ]
    : [
        ['Note', 'Menu labels may vary by system language.'],
        ['Information', 'Funput supports both Telex and VNI.'],
        ['Tip', 'Hold the globe icon to switch keyboards.'],
        [
          'Caution',
          'Quit your current input method before switching to the portable build.',
        ],
        ['Warning', 'Export your configuration before clearing app data.'],
      ];
  const images = ['keyboard', 'settings', 'typing'].map((name, i) => ({
    src: '/img/android/' + name + '.png',
    alt: (vi
      ? ['Bàn phím', 'Giao diện tối', 'Gõ thử']
      : ['Keyboard', 'Dark theme', 'Typing'])[i],
    variant: 'android' as const,
  }));
  const question = vi ? 'Thêm bàn phím ở đâu?' : 'Where do I add the keyboard?';
  const shot = '/img/ios/step1.png';
  const steps = (
    <Steps>
      <Step title={open}>
        <SettingsPath items={path} />
      </Step>
      <Step>{choose}</Step>
    </Steps>
  );
  const stepsCode =
    '<Steps>\n  <Step title="' +
    open +
    '"><SettingsPath items={' +
    JSON.stringify(path) +
    '}/></Step>\n  <Step>' +
    choose +
    '</Step>\n</Steps>';
  return (
    <Layout title="Component Showcase">
      <main className={s.layout}>
        <aside>
          <nav>
            {names.map((name) => (
              <a key={name} href={'#' + name}>
                {name}
              </a>
            ))}
          </nav>
        </aside>
        <article className="markdown">
          <small>FUNPUT DOCS / UI</small>
          <h1>Component Showcase</h1>
          <Demo name="Foundation">
            <div className={s.palette}>
              {[
                'paper',
                'surface',
                'ink',
                'accent',
                'link',
                'sage',
                'muted',
                'line',
              ].map((token) => (
                <span key={token}>
                  <i style={{background: 'var(--' + token + ')'}} />
                  {token}
                </span>
              ))}
            </div>
            <h3>Plus Jakarta Sans · Tiếng Việt</h3>
            <p>Be Vietnam Pro · Ă Â Ê Ô Ơ Ư Đ · 0123456789</p>
            <div className={s.samples}>
              {[8, 12, 16, 24].map((n) => (
                <span key={n} style={{borderRadius: n, padding: n}}>
                  {n}px
                </span>
              ))}
            </div>
          </Demo>
          <Demo name="Steps" source={stepsCode}>
            {steps}
          </Demo>
          <Demo
            name="Keycap"
            source={
              '<Keycap>Enter</Keycap>\n<Shortcut keys={["⌘","Shift","G"]} />'
            }
          >
            <Keycap>Enter</Keycap>　<Shortcut keys={['⌘', 'Shift', 'G']} />　
            <Shortcut keys={['Ctrl', 'Alt', 'Space']} />
          </Demo>
          <Demo
            name="Callout"
            source={tones
              .map(
                (t, i) =>
                  '<Callout type="' +
                  t +
                  '" title="' +
                  examples[i][0] +
                  '">' +
                  examples[i][1] +
                  '</Callout>',
              )
              .join('\n')}
          >
            {tones.map((t, i) => (
              <Callout key={t} type={t} title={examples[i][0]}>
                {examples[i][1]}
              </Callout>
            ))}
          </Demo>
          <Demo
            name="Screenshot"
            source={
              '<Screenshot variant="iphone" src="' +
              shot +
              '" alt="Funput" caption="iOS" />'
            }
          >
            <div className={s.frames}>
              {variants.map((v) => (
                <Screenshot
                  key={v}
                  variant={v}
                  caption={v}
                  alt={'Funput · ' + v}
                  src={
                    v === 'iphone'
                      ? shot
                      : v === 'android'
                        ? images[0].src
                        : v === 'windows'
                          ? windows
                          : v === 'macos'
                            ? macos
                            : '/img/funput-social-card.png'
                  }
                />
              ))}
            </div>
          </Demo>
          <Demo
            name="Gallery"
            source={
              '<Gallery images={' + JSON.stringify(images, null, 2) + '} />'
            }
          >
            <Gallery images={images} />
          </Demo>
          <Demo
            name="CodeBlock"
            source={
              '<CodeBlock language="bash">pwd</CodeBlock>\n<CodeBlock language="text" metastring="output">/home</CodeBlock>'
            }
          >
            <CodeBlock language="bash">pwd</CodeBlock>
            <CodeBlock language="text" metastring="output">
              /home
            </CodeBlock>
            <CodeBlock language="powershell">Get-Location</CodeBlock>
            <CodeBlock title="example.sh" language="bash">
              {'#!/bin/sh\necho "Funput"\npwd'}
            </CodeBlock>
          </Demo>
          <Demo
            name="DownloadCard"
            source={
              '<DownloadGrid>\n<DownloadCard file="Funput.pkg" recommended href="' +
              release +
              '">macOS</DownloadCard>\n<DownloadCard file="Funput.app.zip" href="' +
              release +
              '">macOS</DownloadCard>\n</DownloadGrid>'
            }
          >
            <DownloadGrid>
              <DownloadCard
                recommended
                href={release}
                file="Funput.pkg"
                permission={vi ? 'Cần quyền quản trị' : 'Requires admin access'}
              >
                macOS
              </DownloadCard>
              <DownloadCard href={release} file="Funput.app.zip">
                macOS
              </DownloadCard>
            </DownloadGrid>
          </Demo>
          <Demo
            name="Tabs"
            source={
              '<Tabs label="Windows" queryString="channel">\n<TabItem value="store" icon="store" label="Microsoft Store">Store</TabItem>\n<TabItem value="portable" icon="portable" label="Portable">GitHub Releases</TabItem>\n</Tabs>'
            }
          >
            <Tabs label="Windows" queryString="channel">
              <TabItem value="store" icon="store" label="Microsoft Store">
                Microsoft Store
              </TabItem>
              <TabItem value="portable" icon="portable" label="Portable">
                GitHub Releases
              </TabItem>
            </Tabs>
          </Demo>
          <Demo
            name="SettingsPath"
            source={'<SettingsPath items={' + JSON.stringify(path) + '} />'}
          >
            <SettingsPath items={path} />
            <SettingsPath inline items={['Funput', 'Telex']} />
          </Demo>
          <Demo
            name="FAQ"
            source={
              '<FAQ id="keyboard" question="' +
              question +
              '">' +
              choose +
              '</FAQ>'
            }
          >
            <FAQ id="keyboard" question={question}>
              {choose}
            </FAQ>
          </Demo>
          <Demo name="Playground" source="<TypingPlayground />">
            <TypingPlayground />
          </Demo>
          <Demo
            name="Guide"
            source={
              stepsCode +
              '\n<Callout type="tip">' +
              choose +
              '</Callout>\n<Screenshot variant="iphone" src="' +
              shot +
              '" alt="Funput" />'
            }
          >
            <h3>{vi ? 'Thêm Funput trên iPhone' : 'Add Funput on iPhone'}</h3>
            {steps}
            <Callout type="tip">{choose}</Callout>
            <Screenshot variant="iphone" src={shot} alt="Funput" />
          </Demo>
        </article>
      </main>
    </Layout>
  );
}
