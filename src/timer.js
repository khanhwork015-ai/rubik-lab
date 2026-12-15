import { apply, solved, scramble, inverse, parse } from './cube.js';

import { cases } from './cases.js';
import { hasCross } from './lessons.js';

const temporaryHistory = new Map();
const goals = {
  '3x3': 'Giải đủ sáu mặt theo mã tráo 20 bước.',
  Cross: 'Tạo dấu cộng trắng ở đáy, khớp cả bốn tâm bên.',
  F2L: 'Ghép cặp trước phải để hoàn tất hai tầng dưới.',
  OLL: 'Đưa toàn bộ ô vàng lên trên, giữ nguyên hai tầng dưới.',
  PLL: 'Hoán vị tầng cuối để giải xong khối.'
};
const drills = new Map(cases.map(c => [c.id, c]));
export function makeTask(mode, fixed, previous) {
  if (mode === '3x3' || mode === 'Cross') {
    let moves = scramble(20);
    if (mode === 'Cross' && hasCross(apply(solved(), moves))) moves += ' F';
    return { moves };
  }
  const pool = cases.filter(c => c.group === mode && c.id !== previous);
  const item = fixed || pool[Math.floor(Math.random() * pool.length)];
  return { moves: inverse(item.alg), drill: item.id };
}

export function parseTime(value) {
  const match = /^(?:(\d{1,3}):([0-5]\d)|(\d{1,5}))(?:[.,](\d{1,2}))?$/.exec(value.trim());
  if (!match) return null;
  const [, minutes, seconds, total, fraction = ''] = match;
  return (total ? +total : minutes * 60 + Number(seconds)) * 100 + Number(fraction.padEnd(2,'0')) || null;
}
const colors = { U: '#ffda24', R: '#ff772e', F: '#13c986', D: '#f6f8ff', L: '#f44350', B: '#2581ff' };
const score = row => row.penalty === 'DNF' ? Infinity : row.cs + (row.penalty === '+2' ? 200 : 0);

// Store integer centiseconds so every statistic uses the displayed time.
export function formatTime(cs) {
  if (cs === null) return '—';
  if (cs === Infinity) return 'DNF';
  const two = n => String(n).padStart(2, '0');
  return `${two(Math.floor(cs / 6000))}:${two(Math.floor(cs / 100) % 60)}.${two(cs % 100)}`;
}

export function averageOf(rows, n) {
  if (rows.length < n) return null;
  const times = rows.slice(-n).map(score).sort((a, b) => a - b);
  return Math.round(times.slice(1, -1).reduce((a, b) => a + b, 0) / (n - 2));
}

export function readTimes(raw, mode = '3x3') {
  const rows = JSON.parse(raw ?? '[]');
  if (!Array.isArray(rows) || !rows.every(row => row && Number.isSafeInteger(row.cs) && row.cs >= 0 &&
    Number.isSafeInteger(row.at) && Math.abs(row.at) < 8.64e15 && ['', '+2', 'DNF'].includes(row.penalty) &&
    typeof row.moves === 'string' && row.moves.length <= 500 && parse(row.moves).length &&
    (mode === '3x3' || mode === 'Cross' ? row.drill === undefined && /^[URFDLB'2 ]+$/.test(row.moves)
      : drills.get(row.drill)?.group === mode && inverse(drills.get(row.drill).alg) === row.moves))) throw new Error('Invalid history');
  return rows;
}

export function mountTimer(root, selection) {
  const fixed = drills.get(selection);
  const mode = fixed?.group ?? (Object.hasOwn(goals, selection) ? selection : '3x3');
  const key = 'rubik-lab:timer:v1' + (mode === '3x3' ? '' : ':' + mode);
  const pool = cases.filter(c => c.group === mode);
  root.innerHTML = `<section class="speed-timer">
    <div class="practice-bar"><h1>Luyện tập</h1>
      <div class="practice-modes" aria-label="Dạng đề" role="group">
        ${Object.keys(goals).map(m => `<a href="#practice/${m}" aria-current="${m === mode ? 'page' : 'false'}">${m === '3x3' ? '3×3' : m}</a>`).join('')}
      </div>
    </div>
    <div class="practice-task"><p>${goals[mode]}</p>
      ${pool.length ? `<select aria-label="Chọn đề"><option value="${mode}">Ngẫu nhiên · ${pool.length} thế</option>${pool.map(c => `<option value="${c.id}" ${fixed === c ? 'selected' : ''}>${c.name} · ${c.shape}</option>`).join('')}</select>` : ''}
    </div>
    <div class="speed-layout">
      <div class="speed-watch">
        <button type="button" class="speed-pad" aria-describedby="speed-help">
          <span role="timer">00:00.00</span><strong>Nhấn giữ để bắt đầu</strong>
        </button>
        <p id="speed-help">Giữ phím cách hoặc chạm giữ đồng hồ. Thả khi sẵn sàng, nhấn lần nữa để dừng.</p>
        <details class="manual-time"><summary>Nhập thời gian thủ công</summary>
          <form><input aria-label="Thời gian giải" required placeholder="12,34 hoặc 1:02.34" maxlength="12" autocomplete="off"><button class="primary">Lưu lượt</button></form>
        </details>
        <dl><div><dt>Kỷ lục</dt><dd></dd></div><div><dt>Ao5</dt><dd></dd></div><div><dt>Ao12</dt><dd></dd></div></dl>
      </div>
      <div class="speed-mix">
        <div><h2>Mã tráo</h2><button type="button">Đổi đề</button></div>
        <code></code>
        <div class="speed-net" role="img" aria-label="Sơ đồ sáu mặt sau khi tráo"></div>
        <small>Từ khối đã giải, đặt vàng ở trên và xanh lá ở trước rồi làm theo mã.</small>
        <details class="solution" hidden><summary>Xem lời giải mẫu</summary><code></code><a>Học trên khối 3D →</a></details>
      </div>
    </div>
    <p role="status"></p>
    <h2>Lịch sử · ${fixed?.name ?? (mode === '3x3' ? '3×3' : mode)} <span></span></h2>
    <p>Ao5 và Ao12 tính trung bình 5 và 12 lượt gần nhất sau khi bỏ lượt nhanh nhất và chậm nhất. Hai lượt không hoàn thành (DNF) khiến trung bình là DNF.</p>
    <div class="speed-list"></div>
  </section>`;
  const host = root.querySelector('.speed-timer');
  const $ = selector => host.querySelector(selector);
  const pad = $('.speed-pad');
  const clock = $('[role=timer]');
  const change = $('.speed-mix button');
  const list = $('.speed-list');
  const status = $('[role=status]');
  const controller = new AbortController();
  const {signal} = controller;
  let rows = [], storageAvailable = true;
  let held = null, heldSince, timeout, started = null, frame, task;
  const picker = $('.practice-task select');
  if (picker) picker.onchange = () => { location.hash = '#practice/' + picker.value; };
  const form = $('form');
  const input = $('form input');
  if (temporaryHistory.has(key)) {
    rows = temporaryHistory.get(key);
    storageAvailable = false;
  } else {
    try { rows = readTimes(localStorage.getItem(key), mode); }
    catch { storageAvailable = false; }
  }

  function nextScramble(retry) {
    task = retry ?? makeTask(mode, fixed, task?.drill);
    const {moves, drill} = task;
    const item = drills.get(drill);
    $('.speed-mix h2').textContent = item ? 'Mã tráo · ' + item.name : 'Mã tráo';
    $('.speed-mix > code').textContent = moves;
    $('.solution').hidden = !item;
    $('.solution').open = false;
    if (item) {
      $('.solution code').textContent = item.alg;
      $('.solution a').href = '#vault/' + drill;
    }
    form.reset();
    input.setCustomValidity('');
    $('.manual-time').open = false;
    const stickers = apply(solved(), moves);
    $('.speed-net').innerHTML = [...'URFDLB'].map((face, i) =>
      `<div style="grid-area:${face}">${stickers.slice(i*9, i*9+9).map(color =>
        `<i style="background:${colors[color]}"></i>`).join('')}</div>`).join('');
  }

  function refresh() {
    if (!storageAvailable) status.textContent = 'Không đọc hoặc ghi được lịch sử. Kết quả tạm sẽ mất khi tải lại hoặc đóng trang.';
    const visible = fixed ? rows.filter(row => row.drill === fixed.id) : rows;
    const best = visible.reduce((min, row) => Math.min(min, score(row)), Infinity);
    const stats = [best === Infinity ? null : best, averageOf(visible, 5), averageOf(visible, 12)];
    host.querySelectorAll('dd').forEach((el, i) => el.textContent = formatTime(stats[i]));
    $('h2 span').textContent = `(${visible.length})`;
    list.innerHTML = visible.length ? rows.map(({at, moves, cs, penalty, drill}, i) => fixed && drill !== fixed.id ? '' : `
      <div data-index="${i}">
        <details><summary>${drills.get(drill)?.name ?? (i+1)+'.'} <b>${formatTime(score(rows[i]))}</b> · ${new Date(at).toLocaleString('vi-VN')}</summary>
          <code>${moves}</code>Thời gian gốc ${formatTime(cs)}</details>
        <button type="button" data-retry>Luyện lại</button>
        <select aria-label="Hình phạt lượt ${i+1}">${[['', 'Hợp lệ'], ['+2','+2 giây'], ['DNF','DNF']].map(([value, label]) =>
          `<option value="${value}" ${penalty === value ? 'selected' : ''}>${label}</option>`).join('')}</select>
        <button type="button" aria-label="Xóa lượt ${i+1}">Xóa</button>
      </div>`).reverse().join('') : '<p>Chưa có lượt giải nào.</p>';
  }

  function save() {
    if (storageAvailable) {
      try { localStorage.setItem(key, JSON.stringify(rows)); }
      catch { storageAvailable = false; }
    }
    if (!storageAvailable) temporaryHistory.set(key, rows);
    refresh();
  }

  list.onchange = event => {
    const i = Number(event.target.parentElement.dataset.index);
    rows[i].penalty = event.target.value;
    status.textContent = 'Kết quả sau điều chỉnh ' + formatTime(score(rows[i]));
    save();
    list.querySelector(`[data-index="${i}"] select`).focus();
  };
  list.onclick = event => {
    if (!event.target.matches('button')) return;
    const i = Number(event.target.parentElement.dataset.index);
    if (event.target.hasAttribute('data-retry')) {
      const {moves, drill} = rows[i];
      nextScramble({moves, drill});
      clock.textContent = '00:00.00';
      if (storageAvailable) status.textContent = 'Đã tải lại mã tráo của lượt đã chọn.';
      pad.focus();
      $('.speed-layout').scrollIntoView({block:'nearest'});
      return;
    }
    if (!confirm(`Xóa kết quả lượt ${i+1}?`)) return;
    rows.splice(i, 1);
    status.textContent = '';
    save();
    pad.focus();
  };
  change.onclick = () => {
    if (fixed) location.hash = '#practice/' + mode;
    else { nextScramble(); pad.focus(); }
  };
  function record(cs) {
    rows.push({ at: Date.now(), cs, ...task, penalty: '' });
    clock.textContent = formatTime(cs);
    show('Nhấn giữ để luyện tiếp');
    status.textContent = `${drills.get(task.drill)?.name ?? mode} · ${formatTime(cs)}. ${fixed ? 'Tiếp tục luyện cùng đề.' : 'Đã tạo đề mới.'}`;
    save();
    nextScramble();
  }
  input.oninput = () => input.setCustomValidity('');
  form.onsubmit = event => {
    event.preventDefault();
    if (started !== null || held !== null) return;
    const cs = parseTime(input.value);
    if (!cs) {
      input.setCustomValidity('Nhập thời gian lớn hơn 0, ví dụ 12,34 hoặc 1:02.34.');
      input.reportValidity();
      return;
    }
    record(cs);
    pad.focus();
  };

  function show(label, busy = false) {
    change.disabled = busy;
    list.inert = busy;
    $('.practice-modes').inert = busy;
    $('.manual-time').inert = busy;
    $('.solution').inert = busy;
    if (picker) picker.disabled = busy;
    $('strong').textContent = label;
  }
  function cancelHold() {
    if (held === null) return;
    clearTimeout(timeout);
    held = null;
    show('Nhấn giữ để bắt đầu');
  }
  function elapsed() { return Math.floor((performance.now() - started) / 10); }
  function tick() {
    clock.textContent = formatTime(elapsed());
    frame = requestAnimationFrame(tick);
  }
  function start() {
    $('.solution').open = false;
    started = performance.now();
    pad.focus({preventScroll: true});
    if (storageAvailable) status.textContent = '';
    show('Nhấn để dừng', true);
    tick();
  }
  function press(input) {
    if (held !== null) return;
    if (started !== null) {
      const cs = elapsed();
      cancelAnimationFrame(frame);
      started = null;
      record(cs);
      return;
    }
    held = input;
    heldSince = performance.now();
    pad.focus({preventScroll: true});
    show('Tiếp tục giữ…', true);
    timeout = setTimeout(() => show('Sẵn sàng, thả để chạy', true), 350);
  }
  function release(input) {
    if (input !== held) return;
    cancelHold();
    if (performance.now() - heldSince >= 350) start();
  }
  pad.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    pad.setPointerCapture(event.pointerId);
    press(event.pointerId);
  };
  pad.onpointerup = event => release(event.pointerId);
  pad.onlostpointercapture = event => { if (held === event.pointerId) cancelHold(); };
  pad.oncontextmenu = event => event.preventDefault();
  // Assistive technologies may activate the button without a pointer or key sequence.
  pad.onclick = event => {
    if (event.detail === 0 && held === null) {
      if (started === null) start(); else press('click');
    }
  };
  window.addEventListener('keydown', event => {
    if (event.target === pad && event.key === 'Enter' && event.repeat) {
      event.preventDefault();
      return;
    }
    if (event.code !== 'Space' || event.altKey || event.ctrlKey || event.metaKey ||
        (event.target !== pad && event.target.closest?.('button, input, textarea, select, summary, a, [contenteditable]'))) return;
    event.preventDefault();
    if (!event.repeat) press('Space');
  }, {signal});
  window.addEventListener('keyup', event => {
    if (event.code === 'Space' && held === 'Space') { event.preventDefault(); release('Space'); }
  }, {signal});
  window.addEventListener('blur', cancelHold, {signal});
  window.addEventListener('storage', event => {
    if (!storageAvailable || (event.key !== key && event.key !== null)) return;
    try { rows = readTimes(localStorage.getItem(key), mode); }
    catch { storageAvailable = false; }
    refresh();
  }, {signal});
  refresh();
  nextScramble();
  return () => {
    controller.abort();
    clearTimeout(timeout);
    cancelAnimationFrame(frame);
    host.remove();
  };
}
