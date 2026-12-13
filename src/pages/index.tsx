import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  Wrench,
  Keyboard,
  LifeBuoy,
  Terminal,
} from 'lucide-react';
import Invitation from '../components/Practice/Invitation';
import PlatformGrid from '../components/Help/PlatformGrid';
import SearchTrigger, {SearchShortcut} from '../components/Help/SearchTrigger';
import {FAQ} from '../components/Guide';
import styles from './index.module.css';

function useVietnamese() {
  return useDocusaurusContext().i18n.currentLocale === 'vi';
}

function HelpHero() {
  const vi = useVietnamese();
  return (
    <header className={styles.hero}>
      <div className={styles.keys} aria-hidden>
        {['Ă', 'Â', 'Ê', 'Ô', 'Ơ', 'Ư', 'Đ'].map((key) => (
          <span key={key}>{key}</span>
        ))}
      </div>
      <div className={styles.kicker}>Funput Docs</div>
      <h1>
        {vi ? 'Bạn cần hỗ trợ điều gì' : 'How can we help'}
        <span>?</span>
      </h1>
      <p>
        {vi
          ? 'Tìm hướng dẫn cài đặt, cách gõ tiếng Việt và xử lý sự cố.'
          : 'Find installation guides, typing tips and troubleshooting help.'}
      </p>
      <SearchTrigger className={styles.search}>
        <Search size={22} aria-hidden />
        {vi ? 'Tìm kiếm hướng dẫn…' : 'Search guides…'}
        <SearchShortcut />
      </SearchTrigger>
      <div className={styles.tags}>
        {[
          'Telex',
          'VNI',
          vi ? 'Cài đặt' : 'Install',
          vi ? 'Gõ tắt' : 'Text expansion',
        ].map((word) => (
          <SearchTrigger key={word} query={word} className={styles.tag}>
            {word}
          </SearchTrigger>
        ))}
      </div>
    </header>
  );
}

function GuideCard({
  title,
  body,
  to,
  children,
}: {
  title: string;
  body: string;
  to: string;
  children: ReactNode;
}) {
  return (
    <Link className={styles.guide} to={to}>
      <div className={styles.art} aria-hidden>
        {children}
      </div>
      <div>
        <h3>{title}</h3>
        <p>{body}</p>
      </div>
      <ArrowRight size={20} aria-hidden />
    </Link>
  );
}

function Guides() {
  const vi = useVietnamese();
  return (
    <section>
      <h2>{vi ? 'Khám phá hướng dẫn' : 'Explore guides'}</h2>
      <div className={styles.guides}>
        <GuideCard
          title={vi ? 'Học gõ tiếng Việt' : 'Type in Vietnamese'}
          body={
            vi
              ? 'Bảng phím và ví dụ cho Telex, VNI.'
              : 'Key mappings and examples for Telex and VNI.'
          }
          to="/docs/input-methods/vietnamese"
        >
          <b>a</b>+<b>s</b>
          <b>á</b>
        </GuideCard>
        <GuideCard
          title={vi ? 'Telex nâng cao' : 'Advanced Telex'}
          body={
            vi ? 'Gõ nhanh ư, ơ bằng phím tắt.' : 'Use shortcuts for ư and ơ.'
          }
          to="/docs/input-methods/advanced-telex"
        >
          <b>w</b>
          <b>[</b>
          <b>]</b>
        </GuideCard>
        <GuideCard
          title={vi ? 'Khắc phục sự cố' : 'Troubleshooting'}
          body={
            vi
              ? 'Tìm cách sửa lỗi theo thiết bị.'
              : 'Find fixes for your device.'
          }
          to="/docs/troubleshooting"
        >
          <Keyboard size={52} />
          <Wrench size={32} />
        </GuideCard>
        <GuideCard
          title="Funput Term"
          body={
            vi
              ? 'Gõ tiếng Việt trong terminal.'
              : 'Type Vietnamese in your terminal.'
          }
          to="/docs/funput-term/intro"
        >
          <div className={styles.terminal}>
            <Terminal size={17} />
            xin chào
          </div>
        </GuideCard>
      </div>
    </section>
  );
}

function HelpFAQ() {
  const vi = useVietnamese();
  return (
    <section className={styles.faq}>
      <h2>{vi ? 'Câu hỏi thường gặp' : 'Frequently asked questions'}</h2>
      <div>
        <FAQ
          id="free"
          question={vi ? 'Funput có miễn phí không?' : 'Is Funput free?'}
        >
          {vi
            ? 'Có. Funput miễn phí và được phát hành theo giấy phép MIT. '
            : 'Yes. Funput is free and available under the MIT license. '}
          <Link to="/docs/intro">
            {vi ? 'Bắt đầu với Funput' : 'Get started with Funput'}
          </Link>
        </FAQ>
        <FAQ
          id="typing"
          question={
            vi ? 'Nên sử dụng Telex hay VNI?' : 'Should I choose Telex or VNI?'
          }
        >
          {vi
            ? 'Telex dùng chữ cái để đặt dấu, VNI dùng phím số. Để gõ “á”, thử “as” với Telex hoặc “a1” với VNI. '
            : 'Telex uses letters for tone marks and VNI uses numbers. For “á”, type “as” in Telex or “a1” in VNI. '}
          <Link to="/docs/input-methods/vietnamese">
            {vi ? 'Xem bảng phím' : 'See key mappings'}
          </Link>
        </FAQ>
        <FAQ
          id="enable"
          question={
            vi ? 'Làm sao để bật bàn phím Funput?' : 'How do I enable Funput?'
          }
        >
          {vi
            ? 'Sau khi cài ứng dụng, thêm Funput vào danh sách bàn phím trong cài đặt hệ thống rồi chọn Funput khi nhập văn bản. '
            : 'After installing the app, add Funput to your system keyboards and select it when typing. '}
          <Link to="/docs/install/">
            {vi ? 'Chọn thiết bị của bạn' : 'Choose your device'}
          </Link>
        </FAQ>
        <FAQ
          id="troubleshooting"
          question={
            vi
              ? 'Tại sao tôi chưa gõ được tiếng Việt?'
              : 'Why can’t I type Vietnamese?'
          }
        >
          {vi
            ? 'Kiểm tra xem bạn đã chọn Funput và bật chế độ tiếng Việt chưa. '
            : 'Check that Funput is selected and Vietnamese mode is on. '}
          <Link to="/docs/troubleshooting">
            {vi
              ? 'Xem cách xử lý theo nền tảng'
              : 'Find fixes for your platform'}
          </Link>
        </FAQ>
        <FAQ
          id="updates"
          question={
            vi ? 'Cập nhật Funput bằng cách nào?' : 'How do I update Funput?'
          }
        >
          {vi
            ? 'Trên điện thoại, mở App Store hoặc Google Play để kiểm tra bản cập nhật. Trên máy tính, xem hướng dẫn cho '
            : 'On mobile, check the App Store or Google Play. On desktop, follow the steps for '}
          <Link to={'/docs/install/macos#' + (vi ? 'update' : 'updating')}>
            macOS
          </Link>
          ,{' '}
          <Link to={'/docs/install/windows#' + (vi ? 'update' : 'updating')}>
            Windows
          </Link>{' '}
          {vi ? 'hoặc' : 'or'} <Link to="/docs/install/linux/">Linux</Link>.
        </FAQ>
      </div>
    </section>
  );
}

function SupportBanner() {
  const vi = useVietnamese();
  const {githubUrl, facebookUrl} = useDocusaurusContext().siteConfig
    .customFields as {githubUrl: string; facebookUrl: string};
  return (
    <section className={styles.support}>
      <LifeBuoy size={32} aria-hidden />
      <h2>{vi ? 'Vẫn cần trợ giúp?' : 'Still need help?'}</h2>
      <a href={githubUrl + '/issues'}>
        GitHub <ArrowUpRight size={16} />
      </a>
      <a href={facebookUrl}>
        Facebook <ArrowUpRight size={16} />
      </a>
    </section>
  );
}

export default function Home() {
  const vi = useVietnamese();
  return (
    <Layout
      title={vi ? 'Trung tâm hướng dẫn' : 'Help Center'}
      description={
        vi
          ? 'Cài đặt Funput trên iOS, Android, macOS, Windows và Linux. Học gõ tiếng Việt với Telex, VNI và tìm cách khắc phục sự cố.'
          : 'Install Funput on iOS, Android, macOS, Windows and Linux. Learn Telex and VNI and troubleshoot Vietnamese typing.'
      }
    >
      <main className={styles.home}>
        <HelpHero />
        <section>
          <div className={styles.heading}>
            <h2>{vi ? 'Cài đặt Funput' : 'Install Funput'}</h2>
            <Link to="/docs/install/">
              {vi ? 'Xem tất cả hướng dẫn' : 'All installation guides'}{' '}
              <ArrowRight size={16} />
            </Link>
          </div>
          <PlatformGrid />
        </section>
        <Invitation />
        <Guides />
        <HelpFAQ />
        <SupportBanner />
      </main>
    </Layout>
  );
}
