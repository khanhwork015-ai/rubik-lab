const faces = 'URFDLB';

export function solved() {
  return [...faces].flatMap(face => Array(9).fill(face));
}

export function isSolved(state) {
  return state.length === 54 && new Set(state).size === 6 &&
    state.every((color, i) => faces.includes(color) && color === state[i - i % 9]);
}

export function parse(algorithm) {
  const source = algorithm.replace(/[’′‘]/g, "'");
  const token = /\s+|(?:[URFDLB]w?|[urfdlbMESxyz])['2]?/y;
  const moves = [];
  while (token.lastIndex < source.length) {
    const index = token.lastIndex;
    const match = token.exec(source);
    if (!match) throw new SyntaxError('Ký hiệu không hợp lệ ở vị trí ' + (index + 1));
    const move = match[0];
    if (move.trim()) moves.push(move.replace(/([URFDLB])w/, (_, f) => f.toLowerCase()));
  }
  return moves;
}

export function inverse(algorithm) {
  return parse(algorithm).reverse().map(move => {
    if (move.endsWith('2')) return move;
    return move.length === 2 ? move[0] : move + "'";
  }).join(' ');
}

// Right-handed coordinates (+x right, +y up, +z front). A sticker sits
// at ±2 on its outward axis so even corner stickers have unique positions.
const positions = Array.from({ length: 54 }, (_, i) => {
  const u = i % 3 - 1;
  const v = Math.floor(i / 3) % 3 - 1;
  return [[u, 2, v], [2, -v, -u], [u, -v, 2], [u, -2, -v], [-2, -v, u], [-u, -v, -2]][Math.floor(i / 9)];
});

// Each table maps a destination to its source, so rotate coordinates
// backwards by one quarter turn about the selected axis.
function permutation(axis, direction, layer) {
  const a = (axis + 1) % 3;
  const b = (axis + 2) % 3;
  return positions.map((point, i) => {
    if (!layer(Math.sign(point[axis]))) return i;
    const source = [...point];
    source[a] = -direction * point[b];
    source[b] = direction * point[a];
    return positions.findIndex(p => p.every((value, j) => value === source[j]));
  });
}

const turns = {};
for (const [axis, pair] of ['RL', 'UD', 'FB'].entries()) {
  turns['xyz'[axis]] = permutation(axis, 1, () => true);
  turns['MES'[axis]] = permutation(axis, axis === 2 ? 1 : -1, n => n === 0);
  for (const [side, face] of [...pair].entries()) {
    const direction = side === 0 ? 1 : -1;
    turns[face] = permutation(axis, direction, n => n === direction);
    turns[face.toLowerCase()] = permutation(axis, direction, n => n !== -direction);
  }
}

export function apply(state, algorithm) {
  if (state.length !== 54) throw new RangeError('Khối 3×3 cần đủ 54 ô.');
  let result = [...state];
  for (const move of parse(algorithm)) {
    const count = move[1] === '2' ? 2 : move[1] === "'" ? 3 : 1;
    for (let i = 0; i < count; i++) result = turns[move[0]].map(index => result[index]);
  }
  return result;
}

// Practice sequences only, without a uniform random-state solver.
export function scramble(length = 20) {
  if (!Number.isInteger(length) || length < 0 || length > 1000) throw new RangeError('Độ dài không hợp lệ.');
  const moves = [];
  let axis = Math.floor(Math.random() * 3);
  for (let i = 0; i < length; i++) {
    axis = (axis + 1 + Math.floor(Math.random() * 2)) % 3;
    const face = faces[axis + (Math.random() < 0.5 ? 0 : 3)];
    moves.push(face + ['', "'", '2'][Math.floor(Math.random() * 3)]);
  }
  return moves.join(' ');
}
