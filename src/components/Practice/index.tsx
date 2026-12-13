import React, {useEffect, useRef, useState} from 'react';
import useIsBrowser from '@docusaurus/useIsBrowser';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useHistory, useLocation} from '@docusaurus/router';
import {
  ArrowLeft,
  ArrowRight,
  ArrowBigUp,
  Delete,
  RotateCcw,
  Play,
  Pause,
  StepBack,
  StepForward,
  Keyboard,
  Check,
} from 'lucide-react';
import {
  courses,
  methods,
  type TypingMethod,
  type TypingLesson,
} from './lessons';
import s from './styles.module.css';

function useVi() {
  return useDocusaurusContext().i18n.currentLocale === 'vi';
}
const storageKey = 'funput.practice.v1';
const allIds = new Set(
  Object.values(courses)
    .flat()
    .map((l) => l.id),
);

function useProgress() {
  const [done, setDone] = useState<string[]>([]);
  const [temporary, setTemporary] = useState(false);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
      if (Array.isArray(saved)) setDone(saved.filter((id) => allIds.has(id)));
    } catch {
      setTemporary(true);
    }
  }, []);
  function save(ids: string[]) {
    setDone(ids);
    try {
      localStorage.setItem(storageKey, JSON.stringify(ids));
      setTemporary(false);
    } catch {
      setTemporary(true);
    }
  }
  return {done, save, temporary};
}

function MethodSelector({
  method,
  choose,
}: {
  method: TypingMethod;
  choose: (value: TypingMethod) => void;
}) {
  const vi = useVi();
  return (
    <div
      role="group"
      aria-label={vi ? 'Kiểu gõ' : 'Input method'}
      className={s.methods}
    >
      {methods.map((m) => (
        <button key={m} aria-pressed={m === method} onClick={() => choose(m)}>
          {m === 'telex'
            ? 'Telex'
            : m === 'vni'
              ? 'VNI'
              : vi
                ? 'Telex nâng cao'
                : 'Advanced Telex'}
        </button>
      ))}
    </div>
  );
}

function LessonPicker({
  lessons,
  index,
  select,
  done,
}: {
  lessons: TypingLesson[];
  index: number;
  select: (i: number) => void;
  done: string[];
}) {
  const vi = useVi();
  return (
    <select
      className={s.picker}
      aria-label={vi ? 'Chọn bài' : 'Choose lesson'}
      value={index}
      onChange={(e) => select(Number(e.target.value))}
    >
      {(['basic', 'intermediate', 'advanced'] as const).map((level, i) => (
        <optgroup
          key={level}
          label={
            (vi
              ? ['Cơ bản', 'Trung cấp', 'Tổng hợp']
              : ['Basic', 'Intermediate', 'Review'])[i]
          }
        >
          {lessons.map(
            (l, n) =>
              l.level === level && (
                <option key={l.id} value={n}>
                  {n + 1}. {l.target}
                  {done.includes(l.id) ? ' ✓' : ''}
                </option>
              ),
          )}
        </optgroup>
      ))}
    </select>
  );
}

function LessonProgress({
  count,
  total,
  reset,
}: {
  count: number;
  total: number;
  reset: () => void;
}) {
  const vi = useVi();
  return (
    <div className={s.progress}>
      <span>
        {count}/{total} {vi ? 'bài đã xong' : 'completed'}
      </span>
      <progress
        aria-label={vi ? 'Tiến độ' : 'Progress'}
        max={total}
        value={count}
      />
      <button
        disabled={!count}
        onClick={() => {
          if (
            window.confirm(
              vi
                ? 'Đặt lại tiến độ của kiểu gõ này?'
                : 'Reset progress for this method?',
            )
          )
            reset();
        }}
      >
        {vi ? 'Đặt lại' : 'Reset'}
      </button>
    </div>
  );
}

function KeystrokeSequence({
  lesson,
  position,
  practice = false,
  error = false,
}: {
  lesson: TypingLesson;
  position: number;
  practice?: boolean;
  error?: boolean;
}) {
  return (
    <div className={s.sequence}>
      {lesson.steps.map(({key}, i) => (
        <kbd
          key={i}
          data-state={
            practice && i < position
              ? 'correct'
              : i === (practice ? position : position - 1)
                ? error
                  ? 'error'
                  : 'active'
                : undefined
          }
        >
          {key === ' ' ? '␣' : key}
        </kbd>
      ))}
    </div>
  );
}

function ExamplePlayer({
  lesson,
  index,
  highlight,
  practicing,
}: {
  lesson: TypingLesson;
  index: number;
  highlight: (key: string) => void;
  practicing: boolean;
}) {
  const vi = useVi();
  const {steps, target} = lesson;
  const [pos, setPos] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const ended = pos === steps.length;
  useEffect(() => {
    if (!playing) return;
    if (ended) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setPos(pos + 1), 500 / speed);
    return () => window.clearTimeout(timer);
  }, [pos, playing, ended, speed]);
  useEffect(() => {
    if (practicing) {
      setPlaying(false);
      return;
    }
    highlight(steps[pos - 1]?.key ?? '');
  }, [pos, steps, highlight, practicing]);
  function seek(n: number) {
    setPlaying(false);
    highlight(steps[n - 1]?.key ?? '');
    setPos(n);
  }
  return (
    <div className={s.demo}>
      <div className={s.eyebrow}>
        {vi ? 'Bài tập' : 'Lesson'} {String(index + 1).padStart(2, '0')} / 12
      </div>
      <div className={s.target} lang="vi">
        {pos ? steps[pos - 1].text : target}
      </div>
      <KeystrokeSequence lesson={lesson} position={pos} />
      <div className={s.controls}>
        <button aria-label={vi ? 'Về đầu' : 'Rewind'} onClick={() => seek(0)}>
          <RotateCcw />
        </button>
        <button
          aria-label={vi ? 'Lùi một phím' : 'Previous key'}
          disabled={!pos}
          onClick={() => seek(pos - 1)}
        >
          <StepBack />
        </button>
        <button
          className={s.primary}
          onClick={() => {
            if (ended || !pos) {
              setPos(1);
              highlight(steps[0].key);
            } else highlight(steps[pos - 1].key);
            setPlaying(!playing);
          }}
        >
          {playing ? <Pause /> : <Play />}
          {playing
            ? vi
              ? 'Dừng'
              : 'Pause'
            : ended
              ? vi
                ? 'Phát lại'
                : 'Replay'
              : vi
                ? 'Phát'
                : 'Play'}
        </button>
        <button
          aria-label={vi ? 'Tiến một phím' : 'Next key'}
          disabled={ended}
          onClick={() => seek(pos + 1)}
        >
          <StepForward />
        </button>
        <select
          value={speed}
          aria-label={vi ? 'Tốc độ' : 'Speed'}
          onChange={(e) => setSpeed(Number(e.target.value))}
        >
          {[0.5, 1, 1.5].map((n) => (
            <option key={n} value={n}>
              {n}×
            </option>
          ))}
        </select>
      </div>
      <div className={s.tip}>
        {vi ? lesson.explanation.vi : lesson.explanation.en}
      </div>
    </div>
  );
}

type KeyboardProps = {
  method: TypingMethod;
  active: string;
  press: (key: string) => void;
};
function VirtualKeyboard({method, active, press}: KeyboardProps) {
  const vi = useVi();
  const [shift, setShift] = useState(false);
  const layout = [
    ...(method === 'vni' ? [Array.from('1234567890')] : []),
    Array.from('qwertyuiop'),
    Array.from('asdfghjkl'),
    ['Shift', ...Array.from('zxcvbnm'), 'Backspace'],
    [...(method === 'advanced-telex' ? ['[', ']'] : []), ' ', '.'],
  ];
  const special =
    method === 'vni'
      ? '0123456789'
      : 'sfrxjzwadeo' + (method === 'advanced-telex' ? '[]' : '');
  return (
    <div
      className={s.board}
      role="group"
      aria-label={vi ? 'Bàn phím ảo' : 'On-screen keyboard'}
    >
      {layout.map((row, i) => (
        <div key={i}>
          {row.map((key) => {
            const value = shift && key.length === 1 ? key.toUpperCase() : key;
            const space = key === ' ';
            return (
              <button
                key={key}
                data-key={key}
                aria-label={space ? (vi ? 'Dấu cách' : 'Space') : value}
                data-special={special.includes(key)}
                data-active={
                  key === 'Shift'
                    ? !shift && /^[A-Z]$/.test(active)
                    : active.toLowerCase() === key.toLowerCase()
                }
                aria-pressed={key === 'Shift' ? shift : undefined}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  if (key === 'Shift') {
                    setShift(!shift);
                    return;
                  }
                  press(value);
                  setShift(false);
                }}
              >
                {key === 'Shift' ? (
                  <ArrowBigUp />
                ) : key === 'Backspace' ? (
                  <Delete />
                ) : space ? (
                  vi ? (
                    'Dấu cách'
                  ) : (
                    'Space'
                  )
                ) : (
                  value
                )}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function PracticeInput({
  lesson,
  complete,
  demoKey,
  visible,
  toggle,
  onPractice,
}: {
  onPractice: () => void;
  lesson: TypingLesson;
  complete: () => void;
  demoKey: string;
  visible: boolean;
  toggle: () => void;
}) {
  const vi = useVi();
  const input = useRef<HTMLInputElement>(null);
  const [typed, setTyped] = useState('');
  const [error, setError] = useState('');
  const {steps} = lesson;
  const pos = typed.length;
  const finished = pos === steps.length;
  const result = steps[pos - 1]?.text ?? '';
  useEffect(() => {
    const field = input.current;
    if (field) field.scrollLeft = field.scrollWidth;
  }, [typed, error]);
  function press(key: string) {
    onPractice();
    if (key === 'Backspace') {
      if (error) setError('');
      else setTyped(typed.slice(0, -1));
    } else if (!error && !finished) {
      if (key !== steps[pos].key) setError(key);
      else {
        setTyped(typed + key);
        if (pos + 1 === steps.length) complete();
      }
    }
    input.current?.focus({preventScroll: true});
  }
  return (
    <div className={s.practice}>
      <div className={s.line}>
        <label htmlFor="practice-input">
          {vi ? 'Đến lượt bạn' : 'Your turn'}
        </label>
        <button
          onClick={() => {
            onPractice();
            setTyped('');
            setError('');
            input.current?.focus();
          }}
        >
          <RotateCcw />
          {vi ? 'Làm lại' : 'Retry'}
        </button>
      </div>
      <div className={s.field} data-error={!!error}>
        <input
          id="practice-input"
          aria-describedby="practice-hint"
          aria-invalid={!!error}
          value={typed + error}
          readOnly
          inputMode="none"
          placeholder={
            vi
              ? 'Chạm vào đây và gõ theo mẫu'
              : 'Select here and type the keys above'
          }
          onFocus={onPractice}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing || e.metaKey || e.altKey || e.ctrlKey)
              return;
            if (e.key === 'Backspace' || e.key.length === 1) {
              e.preventDefault();
              press(e.key);
            }
          }}
        />
        <output lang="vi">{result}</output>
      </div>
      <KeystrokeSequence
        lesson={lesson}
        position={pos}
        practice
        error={!!error}
      />
      <div
        id="practice-hint"
        aria-atomic="true"
        role="status"
        className={s.tip}
        data-error={!!error}
      >
        {finished ? (
          <strong>
            <Check />{' '}
            {vi
              ? 'Chính xác! Bạn đã hoàn thành bài này.'
              : 'Correct! Lesson completed.'}
          </strong>
        ) : error ? (
          vi ? (
            'Sai phím. Nhấn Backspace rồi thử lại.'
          ) : (
            'Wrong key. Press Backspace and try again.'
          )
        ) : pos > 0 ? (
          vi ? (
            `Đúng rồi. Gõ tiếp phím ${steps[pos].key === ' ' ? 'cách' : steps[pos].key}.`
          ) : (
            `Correct. Next key: ${steps[pos].key === ' ' ? 'Space' : steps[pos].key}.`
          )
        ) : vi ? (
          'Dùng bàn phím tiếng Anh hoặc chạm các phím bên dưới.'
        ) : (
          'Use an English keyboard or tap the keys below.'
        )}
      </div>
      <button className={s.toggle} aria-expanded={visible} onClick={toggle}>
        <Keyboard />
        {visible
          ? vi
            ? 'Ẩn bàn phím'
            : 'Hide keyboard'
          : vi
            ? 'Hiện bàn phím'
            : 'Show keyboard'}
      </button>
      {visible && (
        <VirtualKeyboard
          method={lesson.method}
          active={demoKey || (error ? 'Backspace' : steps[pos]?.key || '')}
          press={press}
        />
      )}
    </div>
  );
}

export default function TypingPlayground() {
  const vi = useVi();
  const history = useHistory();
  const {search, pathname} = useLocation();
  const request = new URLSearchParams(search).get('method');
  const browser = useIsBrowser();
  const method =
    (browser ? methods.find((m) => m === request) : undefined) ?? 'telex';
  const lessons = courses[method];
  const [index, select] = useState(0);
  const [demoKey, highlight] = useState<string | null>(null);
  const [visible, setVisible] = useState(true);
  const [revision, restart] = useState(0);
  const {done, save, temporary} = useProgress();
  const lesson = lessons[index];
  const count = lessons.filter((l) => done.includes(l.id)).length;
  return (
    <div className={s.root}>
      <div className={s.top}>
        <MethodSelector
          method={method}
          choose={(m) => {
            if (m !== method) {
              select(0);
              history.replace(pathname + '?method=' + m);
            }
          }}
        />
        <LessonPicker
          lessons={lessons}
          index={index}
          select={select}
          done={done}
        />
      </div>
      <LessonProgress
        count={count}
        total={lessons.length}
        reset={() => {
          save(done.filter((id) => !id.startsWith(method + '/')));
          restart(revision + 1);
        }}
      />
      {temporary && (
        <div role="status">
          {vi
            ? 'Tiến độ chỉ được giữ trong phiên này.'
            : 'Progress is available for this session only.'}
        </div>
      )}
      <div key={lesson.id + revision} className={s.panel}>
        <ExamplePlayer
          lesson={lesson}
          index={index}
          highlight={highlight}
          practicing={demoKey === null}
        />
        <PracticeInput
          lesson={lesson}
          demoKey={demoKey ?? ''}
          onPractice={() => highlight(null)}
          visible={visible}
          toggle={() => setVisible(!visible)}
          complete={() => {
            if (!done.includes(lesson.id)) save([...done, lesson.id]);
          }}
        />
      </div>
      <div className={s.navigation}>
        <button disabled={index === 0} onClick={() => select(index - 1)}>
          <ArrowLeft />
          {vi ? 'Bài trước' : 'Previous'}
        </button>
        <button
          className={s.primary}
          disabled={index === lessons.length - 1}
          onClick={() => select(index + 1)}
        >
          {vi ? 'Bài tiếp theo' : 'Next lesson'}
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
