import test from 'node:test';
import assert from 'node:assert/strict';
import {courses, methods} from '../src/components/Practice/lessons.ts';

const expected = {
  telex: [
    'as',
    'af',
    'aw',
    'dd',
    'tieengs',
    'Vieetj',
    'hoir',
    'ddax',
    'Xin chaof',
    'dduwowngf phoos',
    'nguwowif Vieetj',
    'Tooi yeeu tieengs Vieetj.',
  ],
  vni: [
    'a1',
    'a2',
    'a8',
    'd9',
    'tie61ng',
    'Vie65t',
    'hoi3',
    'd9a4',
    'Xin chao2',
    'd9u7o7ng2 pho61',
    'ngu7o7i2 Vie65t',
    'To6i ye6u tie61ng Vie65t.',
  ],
  'advanced-telex': [
    'w',
    'wf',
    't]',
    'm[',
    'thw',
    'giwx',
    'tr][ngf',
    'ng][if',
    'thw vieenj',
    '][cs m[',
    'tr][ngf hocj',
    'Tooi laf ng][if Vieetj.',
  ],
};
test('36 distinct progress IDs', () =>
  assert.equal(
    new Set(
      Object.values(courses)
        .flat()
        .map((l) => l.id),
    ).size,
    36,
  ));
for (const method of methods)
  test(method, () => {
    const lessons = courses[method];
    assert.equal(lessons.length, 12);
    for (const level of ['basic', 'intermediate', 'advanced'])
      assert.equal(lessons.filter((l) => l.level === level).length, 4);
    for (const [i, l] of lessons.entries()) {
      assert.equal(l.steps.map((s) => s.key).join(''), expected[method][i]);
      assert.equal(l.steps.at(-1).text, l.target);
      assert.ok(l.steps.every((s) => s.text && s.key.length === 1));
      assert.ok(l.explanation.vi && l.explanation.en);
    }
  });
