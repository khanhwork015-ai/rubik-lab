import test from 'node:test';
import assert from 'node:assert/strict';
import { averageOf, formatTime, readTimes, parseTime, makeTask } from './timer.js';

import {cases} from './cases.js';
import {apply, solved, isSolved} from './cube.js';
import {hasCross} from './lessons.js';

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

test('Manual results accept seconds and minute times to centiseconds', () => {
  for (const [value, cs] of [['12,34',1234],['1:02.3',6230],['0.01',1],['60',6000]]) assert.equal(parseTime(value),cs);
  for (const value of ['0','-1','1:60','12.345','', '1:2']) assert.equal(parseTime(value),null);
});

test('Every fixed task sets up its case and survives history reload', () => {
  for (const item of cases) {
    const task = makeTask(item.group,item);
    assert.ok(isSolved(apply(solved(), task.moves+' '+item.alg)));
    const history = [{...rows[0],...task}];
    assert.deepEqual(readTimes(JSON.stringify(history),item.group),history);
    assert.throws(()=>readTimes(JSON.stringify(history)));
    assert.notEqual(makeTask(item.group,null,item.id).drill,item.id);
  }
  assert.throws(()=>readTimes(JSON.stringify([{...rows[0],drill:'oll-1'}]),'OLL'));
  assert.ok(!hasCross(apply(solved(),makeTask('Cross').moves)));
});
