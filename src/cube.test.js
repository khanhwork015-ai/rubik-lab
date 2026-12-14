import test from 'node:test';
import assert from 'node:assert/strict';
import { solved, apply, parse, inverse, scramble, isSolved } from './cube.js';

const ids = Array.from({ length: 54 }, (_, i) => i);

test('parses compact and pasted moves without ignoring malformed input', () => {
  assert.deepEqual(parse(' RUR’ U′ Rw2 M2 x '), ['R', 'U', "R'", "U'", 'r2', 'M2', 'x']);
  assert.deepEqual(parse(' '), []);
  for (const bad of ['R3', 'RR?', "U''", 'w', 'R22', 'Uwq']) assert.throws(() => parse(bad), SyntaxError);
});

test('R takes the front right column to the top without mutating input', () => {
  const start = Object.freeze(solved());
  const result = apply(start, 'R');
  assert.equal(result.join(''), 'UUFUUFUUF' + 'RRRRRRRRR' + 'FFDFFDFFD' + 'DDBDDBDDB' + 'LLLLLLLLL' + 'UBBUBBUBB');
  assert.equal(isSolved(result), false);
  assert.equal(isSolved(start), true);
});

test('clockwise turns move the adjacent strips in the correct direction', () => {
  const strips = [[18, 9], [2, 20], [9, 6], [24, 42], [18, 0], [36, 2]];
  strips.forEach(([to, from], face) => {
    const result = apply(ids, 'URFDLB'[face]);
    assert.equal(result[to], from);
    assert.equal(result[9 * face], 9 * face + 6);
  });
});

test('wide turns and rotations move matching slices and centers', () => {
  const equivalents = { r: "R M'", l: 'L M', u: "U E'", d: 'D E', f: 'F S', b: "B S'", x: "r L'", y: "u D'", z: "f B'" };
  for (const [move, alg] of Object.entries(equivalents)) assert.deepEqual(apply(ids, move), apply(ids, alg));
  for (const [move, top] of [['x', 'F'], ['y', 'U'], ['z', 'L']]) {
    const rotated = apply(solved(), move);
    assert.equal(isSolved(rotated), true);
    assert.equal(rotated[4], top);
  }
  assert.deepEqual(apply(ids, "x F x'"), apply(ids, 'D'));
});

test('turns are reversible, with correct ordering in mixed sequences', () => {
  for (const move of 'URFDLBMESxyzurfdlb') {
    const once = apply(ids, move);
    assert.notDeepEqual(once, ids);
    assert.deepEqual(apply(once, move + "'"), ids);
    assert.deepEqual(apply(once, move), apply(ids, move + '2'));
    assert.deepEqual(apply(ids, move.repeat(4)), ids);
  }
  assert.equal(inverse("R U' F2"), "F2 U R'");
  assert.deepEqual(apply(ids, "R U R' U' ".repeat(6)), ids);
});

test('scrambles have the requested length and alternate axes', () => {
  assert.equal(parse(scramble()).length, 20);
  assert.equal(scramble(0), '');
  const alg = scramble(80);
  const moves = parse(alg);
  assert.equal(moves.length, 80);
  const axis = move => 'URFDLB'.indexOf(move[0]) % 3;
  moves.forEach((move, i) => {
    assert.match(move, /^[URFDLB]['2]?$/);
    if (i) assert.notEqual(axis(move), axis(moves[i - 1]));
  });
  assert.deepEqual(apply(apply(ids, alg), inverse(alg)), ids);
});
