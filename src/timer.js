import { apply, solved, scramble } from './cube.js';

const key = 'rubik-lab:timer:v1';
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

export function readTimes(raw) {
  const rows = JSON.parse(raw ?? '[]');
  if (!Array.isArray(rows) || !rows.every(row => row && Number.isSafeInteger(row.cs) && row.cs >= 0 &&
    Number.isSafeInteger(row.at) && Math.abs(row.at) < 8.64e15 && ['', '+2', 'DNF'].includes(row.penalty) &&
    typeof row.moves === 'string' && /^[URFDLB'2 ]+$/.test(row.moves))) throw new Error('Invalid history');
  return rows;
}

export function mountTimer(root) {
  root.innerHTML = `<section class="speed-timer">
    <h1>Bấm giờ</h1>
    <div class="speed-layout">
      <div class="speed-watch">
        <button type="button" class="speed-pad" aria-describedby="speed-help">
          <span role="timer">00:00.00</span><strong>Nhấn giữ để bắt đầu</strong>
        </button>
        <p id="speed-help">Giữ phím cách hoặc chạm giữ đồng hồ. Thả khi sẵn sàng, nhấn lần nữa để dừng.</p>
        <dl><div><dt>Kỷ lục</dt><dd></dd></div><div><dt>Ao5</dt><dd></dd></div><div><dt>Ao12</dt><dd></dd></div></dl>
      </div>
      <div class="speed-mix">
        <div><h2>Mã tráo</h2><button type="button">Đổi mã</button></div>
        <code></code>
        <div class="speed-net" role="img" aria-label="Sơ đồ sáu mặt sau khi tráo"></div>
        <small>Đặt tâm vàng ở trên, tâm xanh lá ở trước.</small>
      </div>
    </div>
    <p role="status"></p>
    <h2>Lịch sử <span></span></h2>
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
  let held = null, heldSince, timeout, started = null, frame, moves;
  try { rows = readTimes(localStorage.getItem(key)); }
  catch { storageAvailable = false; }

  function nextScramble() {
    moves = scramble(20);
    $('code').textContent = moves;
    const stickers = apply(solved(), moves);
    $('.speed-net').innerHTML = [...'URFDLB'].map((face, i) =>
      `<div style="grid-area:${face}">${stickers.slice(i*9, i*9+9).map(color =>
        `<i style="background:${colors[color]}"></i>`).join('')}</div>`).join('');
  }

  function refresh() {
    if (!storageAvailable) status.textContent = 'Không đọc hoặc ghi được lịch sử. Các thay đổi chỉ có trong phiên này.';
    const best = rows.reduce((min, row) => Math.min(min, score(row)), Infinity);
    const stats = [best === Infinity ? null : best, averageOf(rows, 5), averageOf(rows, 12)];
    host.querySelectorAll('dd').forEach((el, i) => el.textContent = formatTime(stats[i]));
    $('h2 span').textContent = `(${rows.length})`;
    list.innerHTML = rows.length ? rows.map(({at, moves, cs, penalty}, i) => `
      <div data-index="${i}">
        <details><summary>${i+1}. <b>${formatTime(score(rows[i]))}</b> · ${new Date(at).toLocaleString('vi-VN')}</summary>
          <code>${moves}</code>Thời gian gốc ${formatTime(cs)}</details>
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
    if (!confirm(`Xóa kết quả lượt ${i+1}?`)) return;
    rows.splice(i, 1);
    status.textContent = '';
    save();
    pad.focus();
  };
  change.onclick = () => { nextScramble(); pad.focus(); };

  function show(label, busy = false) {
    change.disabled = busy;
    list.inert = busy;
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
      rows.push({ at: Date.now(), cs, moves, penalty: '' });
      clock.textContent = formatTime(cs);
      show('Nhấn giữ để luyện tiếp');
      status.textContent = `Lượt ${rows.length} đạt ${formatTime(cs)}. Đã tạo mã tráo mới.`;
      save();
      nextScramble();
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
    try { rows = readTimes(localStorage.getItem(key)); }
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
