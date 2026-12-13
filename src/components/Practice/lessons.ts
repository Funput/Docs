export const methods = ['telex', 'vni', 'advanced-telex'] as const;
export type TypingMethod = (typeof methods)[number];
export type TypingStep = {key: string; text: string};
export type TypingLesson = {
  id: string;
  method: TypingMethod;
  level: 'basic' | 'intermediate' | 'advanced';
  target: string;
  explanation: {vi: string; en: string};
  steps: TypingStep[];
};

// Each frame is authored explicitly. These are demonstrations, not IME rules.
function word(keys: string, frames: string): TypingStep[] {
  const texts = frames.split(' ');
  if (keys.length !== texts.length)
    throw new Error('Missing frame for ' + keys);
  return texts.map((text, index) => ({key: keys[index], text}));
}

function phrase(...words: TypingStep[][]): TypingStep[] {
  const steps: TypingStep[] = [];
  for (const part of words) {
    let prefix = steps.at(-1)?.text ?? '';
    if (prefix && part[0].key !== '.') {
      prefix += ' ';
      steps.push({key: ' ', text: prefix});
    }
    steps.push(...part.map(({key, text}) => ({key, text: prefix + text})));
  }
  return steps;
}

type Sample = [
  id: string,
  target: string,
  steps: TypingStep[],
  vi: string,
  en: string,
];
const hello = word('Xin', 'X Xi Xin');
const stop = word('.', '.');
export const telexExample = word('tieengs', 't ti tie tiê tiên tiêng tiếng');

function standard(vni: boolean): Sample[] {
  const helloEnd = word(vni ? 'chao2' : 'chaof', 'c ch cha chao chào');
  const language = vni
    ? word('tie61ng', 't ti tie tiê tiế tiến tiếng')
    : telexExample;
  const viet = vni
    ? word('Vie65t', 'V Vi Vie Viê Việ Việt')
    : word('Vieetj', 'V Vi Vie Viê Viêt Việt');
  const road = word(
    vni ? 'd9u7o7ng2' : 'dduwowngf',
    'd đ đu đư đưo đươ đươn đương đường',
  );
  const street = word(vni ? 'pho61' : 'phoos', 'p ph pho phô phố');
  const person = word(
    vni ? 'ngu7o7i2' : 'nguwowif',
    'n ng ngu ngư ngưo ngươ ngươi người',
  );
  const me = word(vni ? 'To6i' : 'Tooi', 'T To Tô Tôi');
  const love = word(vni ? 'ye6u' : 'yeeu', 'y ye yê yêu');
  return [
    [
      'acute',
      'á',
      word(vni ? 'a1' : 'as', 'a á'),
      vni ? 'Nhấn 1 sau a để thêm dấu sắc.' : 'Nhấn s sau a để thêm dấu sắc.',
      vni
        ? 'Press 1 after a for the acute tone.'
        : 'Press s after a for the acute tone.',
    ],
    [
      'grave',
      'à',
      word(vni ? 'a2' : 'af', 'a à'),
      vni ? 'Phím 2 thêm dấu huyền.' : 'Phím f thêm dấu huyền.',
      vni ? 'Use 2 for the grave tone.' : 'Use f for the grave tone.',
    ],
    [
      'breve',
      'ă',
      word(vni ? 'a8' : 'aw', 'a ă'),
      vni ? 'Gõ a rồi 8 để tạo ă.' : 'Gõ a rồi w để tạo ă.',
      vni ? 'Add 8 to a to form ă.' : 'Add w to a to form ă.',
    ],
    [
      'stroke',
      'đ',
      word(vni ? 'd9' : 'dd', 'd đ'),
      vni ? 'Thêm 9 sau d để tạo đ.' : 'Gõ d hai lần để tạo đ.',
      vni ? 'Follow d with 9 to get đ.' : 'Type d twice to get đ.',
    ],
    [
      'language',
      'tiếng',
      language,
      vni
        ? 'Gõ 6 rồi 1 sau e để tạo ế.'
        : 'Gõ ee để tạo ê, thêm s ở cuối để đặt dấu sắc.',
      vni
        ? 'Follow e with 6 then 1 to get ế.'
        : 'Type ee for ê, then finish with s for the acute tone.',
    ],
    [
      'viet',
      'Việt',
      viet,
      vni
        ? 'Viết hoa V, dùng 6 và 5 để tạo ệ.'
        : 'Viết hoa V, gõ ee rồi thêm j sau t.',
      vni
        ? 'Start with capital V. Use 6 and 5 to make ệ.'
        : 'Start with capital V. Double e and add j after t.',
    ],
    [
      'ask',
      'hỏi',
      word(vni ? 'hoi3' : 'hoir', 'h ho hoi hỏi'),
      vni ? 'Phím 3 đặt dấu hỏi lên o.' : 'Phím r đặt dấu hỏi lên o.',
      vni ? 'Use 3 to put a hook above o.' : 'Use r to put a hook above o.',
    ],
    [
      'tilde',
      'đã',
      word(vni ? 'd9a4' : 'ddax', 'd đ đa đã'),
      vni
        ? 'Gõ d9 để tạo đ rồi a4 để tạo ã.'
        : 'Gõ dd để tạo đ rồi ax để tạo ã.',
      vni ? 'Type d9 for đ, then a4 for ã.' : 'Type dd for đ, then ax for ã.',
    ],
    [
      'hello',
      'Xin chào',
      phrase(hello, helloEnd),
      'Viết hoa X và nhớ khoảng trắng giữa hai từ.',
      'Capitalize X and leave a space between words.',
    ],
    [
      'street',
      'đường phố',
      phrase(road, street),
      vni
        ? 'Dùng 7 cho cả u và o, rồi 6 cho o trong phố.'
        : 'Dùng uw và ow để ghép ươ, rồi oo để tạo ô.',
      vni
        ? 'Use 7 on both u and o, then 6 on o in phố.'
        : 'Combine uw and ow to get ươ. Double o for ô.',
    ],
    [
      'people',
      'người Việt',
      phrase(person, viet),
      'Đặt dấu huyền ở từ đầu, dấu nặng ở từ sau.',
      'Use a grave tone on the first word and a dot below on the second.',
    ],
    [
      'sentence',
      'Tôi yêu tiếng Việt.',
      phrase(me, love, language, viet, stop),
      'Viết hoa T và V, kết thúc bằng dấu chấm.',
      'Capitalize T and V and finish with a period.',
    ],
  ];
}

const school = word('tr][ngf', 't tr trư trươ trươn trương trường');
const person = word('ng][if', 'n ng ngư ngươ ngươi người');
const letter = word('thw', 't th thư');
const dream = word('m[', 'm mơ');
const advanced: Sample[] = [
  [
    'u',
    'ư',
    word('w', 'ư'),
    'Đầu từ, phím w tạo ngay chữ ư.',
    'At the start of a word, w produces ư.',
  ],
  [
    'grave',
    'ừ',
    word('wf', 'ư ừ'),
    'Thêm f sau w để đặt dấu huyền.',
    'Add f after w for the grave tone.',
  ],
  [
    'right',
    'tư',
    word('t]', 't tư'),
    'Ngoặc vuông đóng ] tạo ư.',
    'The closing bracket ] produces ư.',
  ],
  [
    'left',
    'mơ',
    dream,
    'Ngoặc vuông mở [ tạo ơ.',
    'The opening bracket [ produces ơ.',
  ],
  [
    'letter',
    'thư',
    letter,
    'Sau phụ âm th, phím w tạo ư.',
    'After th, use w for ư.',
  ],
  [
    'keep',
    'giữ',
    word('giwx', 'g gi giư giữ'),
    'Sau gi, gõ w rồi x để tạo ữ.',
    'After gi, type w then x for ữ.',
  ],
  [
    'school',
    'trường',
    school,
    'Gõ ] rồi [ để ghép ươ, kết thúc bằng f.',
    'Type ] then [ to form ươ and finish with f.',
  ],
  [
    'person',
    'người',
    person,
    'Sau ng, ghép ươ bằng ][ rồi thêm i và f.',
    'After ng, enter ][ for ươ, then i and f.',
  ],
  [
    'library',
    'thư viện',
    phrase(letter, word('vieenj', 'v vi vie viê viên viện')),
    'Dùng w trong thư và ee trong viện.',
    'Use w in thư and ee in viện.',
  ],
  [
    'dream',
    'ước mơ',
    phrase(word('][cs', 'ư ươ ươc ước'), dream),
    'Bắt đầu bằng ][, dùng lại [ sau m.',
    'Start with ][ and use [ again after m.',
  ],
  [
    'class',
    'trường học',
    phrase(school, word('hocj', 'h ho hoc học')),
    'Kết hợp phím ngoặc và hai dấu f, j.',
    'Combine bracket shortcuts with the f and j tone keys.',
  ],
  [
    'sentence',
    'Tôi là người Việt.',
    phrase(
      word('Tooi', 'T To Tô Tôi'),
      word('laf', 'l la là'),
      person,
      word('Vieetj', 'V Vi Vie Viê Viêt Việt'),
      stop,
    ),
    'Kết hợp Telex với ][ trong từ người.',
    'Combine standard Telex with ][ in người.',
  ],
];

function course(method: TypingMethod, samples: Sample[]): TypingLesson[] {
  return samples.map(([name, target, steps, vi, en], i) => ({
    id: method + '/' + name,
    method,
    target,
    steps,
    explanation: {vi, en},
    level: i < 4 ? 'basic' : i < 8 ? 'intermediate' : 'advanced',
  }));
}
export const courses = {
  telex: course('telex', standard(false)),
  vni: course('vni', standard(true)),
  'advanced-telex': course('advanced-telex', advanced),
};
