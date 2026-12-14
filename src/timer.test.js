import test from 'node:test';
import assert from 'node:assert/strict';
import { averageOf, formatTime, readTimes } from './timer.js';

const rows = Array.from({length: 12}, (_, i) => ({ cs: (i + 1) * 100, at: 1, moves: 'F', penalty: '' }));

test('Averages trim exactly one best and worst within the latest window', () => {
  assert.equal(averageOf(rows.slice(0, 4), 5), null);
  assert.equal(averageOf(rows, 5), 1000);
  assert.equal(averageOf(rows, 12), 650);
  assert.equal(averageOf(Array(5).fill(rows[0]), 5), 100);
  assert.equal(averageOf([{...rows[0], penalty: '+2'}, ...rows.slice(1, 5)], 5), 333);
});

test('One DNF is discarded, two invalidate the average', () => {
  const dnf = { ...rows[0], penalty: 'DNF' };
  assert.equal(averageOf([...rows, dnf], 5), 1100);
  assert.equal(averageOf([...rows, dnf, dnf], 5), Infinity);
  assert.equal(formatTime(Infinity), 'DNF');
  assert.equal(formatTime(null), '—');
  assert.equal(formatTime(6109), '01:01.09');
});

test('Malformed history is rejected without rendering unsafe markup', () => {
  for (const raw of ['{', 'null', '[null]', '[{}]', JSON.stringify([{...rows[0], moves: '<img>'}])]) {
    assert.throws(() => readTimes(raw));
  }
  assert.deepEqual(readTimes(null), []);
  assert.deepEqual(readTimes(JSON.stringify(rows)), rows);
});
