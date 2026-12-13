import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {Keycap} from './Primitives';
import s from './styles.module.css';

export function TypingCheck() {
  const vi = useDocusaurusContext().i18n.currentLocale === 'vi';
  return (
    <div className={s.check}>
      <p>
        {vi
          ? 'Mở một ghi chú mới. Gõ lần lượt các phím ở dòng tương ứng với kiểu gõ bạn đang dùng.'
          : 'Open a new note. Find your input method below and press the keys in order.'}
      </p>
      {['Telex', 'VNI'].map((method) => (
        <div key={method} className={s.example}>
          <Link
            to={'/docs/playground?method=' + method.toLowerCase()}
            aria-label={vi ? 'Luyện gõ ' + method : 'Practice ' + method}
          >
            {method} <ArrowUpRight size={14} aria-hidden />
          </Link>
          <span className={s.sequence}>
            {Array.from(method === 'Telex' ? 'chaof' : 'chao2', (key) => (
              <Keycap key={key}>{key}</Keycap>
            ))}
          </span>
          <ArrowRight aria-hidden size={17} />
          <strong lang="vi">chào</strong>
        </div>
      ))}
      <p>
        {vi ? 'Nếu thấy chữ ' : 'If you see '}
        <strong lang="vi">chào</strong>
        {vi
          ? ', bạn đã có thể gõ tiếng Việt. Chọn Telex hoặc VNI ở trên để luyện thêm.'
          : ', you’re ready to type in Vietnamese. Select Telex or VNI above to practice.'}
      </p>
    </div>
  );
}
