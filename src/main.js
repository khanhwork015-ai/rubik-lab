import './style.css';

const moves = [
  { notation: 'R', label: 'Right', copy: 'Xoay mặt phải 90° theo chiều kim đồng hồ.' },
  { notation: 'U', label: 'Up', copy: 'Xoay mặt trên 90° theo chiều kim đồng hồ.' },
  { notation: 'F', label: 'Front', copy: 'Xoay mặt trước 90° theo chiều kim đồng hồ.' },
  { notation: "R'", label: 'Right prime', copy: 'Xoay mặt phải ngược chiều kim đồng hồ.' },
  { notation: 'M2', label: 'Middle two', copy: 'Xoay lớp giữa 180°.' },
];

const paths = [
  { id: 'beginner', name: 'Nhập môn', time: '1–3 phút', detail: 'Layer by Layer · 8 công thức', accent: 'lime' },
  { id: 'intermediate', name: 'Trung cấp', time: '< 45 giây', detail: '2-Look CFOP · 24 công thức', accent: 'blue' },
  { id: 'pro', name: 'Chuyên nghiệp', time: '< 15 giây', detail: 'Full CFOP · 78+ công thức', accent: 'orange' },
];

document.querySelector('#app').innerHTML = `
  <header class="topbar">
    <a class="brand" href="#top" aria-label="Rubik Lab trang chủ"><span class="brand-mark">R</span><span>RUBIK<span class="brand-muted">LAB</span></span></a>
    <nav aria-label="Điều hướng chính"><a href="#paths">Lộ trình</a><a href="#notation">Ký hiệu</a><a href="#practice">Luyện tập</a></nav>
    <a class="header-cta" href="#practice">Bắt đầu luyện <span aria-hidden="true">→</span></a>
  </header>
  <main id="top">
    <section class="hero shell">
      <div class="hero-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span> HỌC CÓ HỆ THỐNG · XOAY CÓ MỤC ĐÍCH</p>
        <h1>Giải được.<br><em>Hiểu được.</em><br>Nhanh hơn.</h1>
        <p class="hero-lede">Lộ trình tương tác cho Rubik 3x3. Từ dấu cộng đầu tiên đến những lượt xoay dưới 15 giây.</p>
        <div class="hero-actions"><a class="button button-primary" href="#paths">Chọn lộ trình <span>→</span></a><a class="text-link" href="#notation">Xem ký hiệu <span>↘</span></a></div>
        <div class="hero-proof"><div class="avatars"><span>◉</span><span>✦</span><span>+</span></div><span><strong>Luyện theo nhịp riêng.</strong> Mỗi lần xoay đều có ý nghĩa.</span></div>
      </div>
      <div class="hero-visual" aria-label="Mô hình Rubik 3D tương tác">
        <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
        <div class="cube-stage"><div class="cube cube-hero" id="hero-cube">
          <div class="cube-face front"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
          <div class="cube-face right"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
          <div class="cube-face top"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
        </div></div>
        <div class="float-label label-moves"><span class="label-number">01</span><span>THINK IN<br>TRIGGERS</span></div>
        <div class="float-label label-speed"><span class="label-number">02</span><span>BUILD<br>FLOW</span></div>
        <p class="visual-caption">3D SANDBOX <span></span> KÉO ĐỂ XOAY</p>
      </div>
    </section>

    <section class="paths shell" id="paths"><div class="section-heading"><div><p class="eyebrow">LỘ TRÌNH CỦA BẠN</p><h2>Chọn tốc độ<br>muốn đạt tới.</h2></div><p class="section-note">Mỗi cấp độ là một cách nhìn mới về cùng một khối Rubik. Bắt đầu từ nơi bạn đang đứng.</p></div><div class="path-grid" id="path-grid"></div></section>

    <section class="notation-band" id="notation"><div class="shell notation-layout"><div><p class="eyebrow">PHÒNG THÍ NGHIỆM</p><h2>Ký hiệu trở nên<br><em>trực quan.</em></h2><p class="body-copy">Chạm vào một ký hiệu để xem mặt nào chuyển động. Học bằng mắt, ghi nhớ bằng tay.</p><div class="move-list" id="move-list"></div></div><div class="notation-demo"><div class="demo-meta"><span id="move-name">Right</span><span class="live-pill"><span></span> LIVE PREVIEW</span></div><div class="cube-stage cube-stage-small"><div class="cube cube-demo" id="demo-cube"><div class="cube-face front"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="cube-face right"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="cube-face top"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div></div><div class="notation-result"><strong id="move-notation">R</strong><span id="move-copy">Xoay mặt phải 90° theo chiều kim đồng hồ.</span></div></div></div></section>

    <section class="practice shell" id="practice"><div class="practice-intro"><p class="eyebrow">LUYỆN TẬP HÔM NAY</p><h2>Đừng chỉ học.<br><em>Hãy xoay.</em></h2><p class="body-copy">Tập trung vào một phiên ngắn. Kết quả của bạn được lưu ngay trên thiết bị.</p></div><div class="timer-panel"><div class="timer-top"><span>SESSION 01</span><span class="timer-status" id="timer-status">SẴN SÀNG</span></div><div class="timer-value" id="timer-value">00:00.00</div><p>Nhấn <kbd>Space</kbd> hoặc nút bên dưới để bắt đầu</p><button class="button button-primary timer-button" id="timer-button">Bắt đầu timer <span>→</span></button><div class="timer-bottom"><span>SCRAMBLE</span><strong id="scramble">R U R' U' F2 L D' B</strong><button class="refresh-button" id="scramble-button" aria-label="Tạo scramble mới">↻</button></div></div></section>
  </main>
  <footer class="footer shell"><a class="brand" href="#top"><span class="brand-mark">R</span><span>RUBIK<span class="brand-muted">LAB</span></span></a><span>Học chậm một nhịp. Xoay nhanh hơn.</span><span>© 2026 Rubik Lab</span></footer>
`;

const pathGrid = document.querySelector('#path-grid');
pathGrid.innerHTML = paths.map((path, index) => `<button class="path-card ${index === 0 ? 'selected' : ''}" data-path="${path.id}"><span class="path-index">0${index + 1}</span><span class="path-accent ${path.accent}"></span><span class="path-name">${path.name}</span><strong>${path.time}</strong><span class="path-detail">${path.detail}</span><span class="path-arrow">↗</span></button>`).join('');
pathGrid.querySelectorAll('.path-card').forEach((card) => card.addEventListener('click', () => { pathGrid.querySelectorAll('.path-card').forEach((item) => item.classList.remove('selected')); card.classList.add('selected'); }));

const moveList = document.querySelector('#move-list');
moveList.innerHTML = moves.map((move, index) => `<button class="move-button ${index === 0 ? 'active' : ''}" data-notation="${move.notation}" data-label="${move.label}" data-copy="${move.copy}"><span>${move.notation}</span><small>${move.label}</small><b>↗</b></button>`).join('');
moveList.querySelectorAll('.move-button').forEach((button) => button.addEventListener('click', () => {
  moveList.querySelectorAll('.move-button').forEach((item) => item.classList.remove('active')); button.classList.add('active');
  document.querySelector('#move-name').textContent = button.dataset.label; document.querySelector('#move-notation').textContent = button.dataset.notation; document.querySelector('#move-copy').textContent = button.dataset.copy;
  document.querySelector('#demo-cube').className = `cube cube-demo move-${button.dataset.notation.replace("'", 'prime').replace('2', 'two')}`;
}));

let timerStarted = false; let timerStart = 0; let interval;
const timerValue = document.querySelector('#timer-value'); const status = document.querySelector('#timer-status');
function toggleTimer() { if (!timerStarted) { timerStarted = true; timerStart = performance.now(); status.textContent = 'EN COURS'; status.classList.add('running'); document.querySelector('#timer-button').innerHTML = 'Dừng timer <span>■</span>'; interval = setInterval(() => { const elapsed = performance.now() - timerStart; timerValue.textContent = `${String(Math.floor(elapsed / 60000)).padStart(2, '0')}:${String(Math.floor((elapsed % 60000) / 1000)).padStart(2, '0')}.${String(Math.floor(elapsed % 1000)).padStart(3, '0').slice(0, 2)}`; }, 30); } else { timerStarted = false; clearInterval(interval); status.textContent = 'ĐÃ LƯU'; status.classList.remove('running'); document.querySelector('#timer-button').innerHTML = 'Luyện lại <span>↻</span>'; } }
document.querySelector('#timer-button').addEventListener('click', toggleTimer); window.addEventListener('keydown', (event) => { if (event.code === 'Space' && !event.repeat && !event.target.matches('button, a, input')) { event.preventDefault(); toggleTimer(); } });
const scrambles = ['R U R\' U\' F2 L D\' B', 'F R2 U\' L B2 D F\' U2', 'L2 U F\' R2 D B\' U L']; let scrambleIndex = 0; document.querySelector('#scramble-button').addEventListener('click', () => { scrambleIndex = (scrambleIndex + 1) % scrambles.length; document.querySelector('#scramble').textContent = scrambles[scrambleIndex]; });

document.querySelectorAll('.cube-stage').forEach((stage) => { const cube = stage.querySelector('.cube'); let dragging = false; let startX = 0; let startY = 0; let rotateX = -24; let rotateY = -37; stage.addEventListener('pointerdown', (event) => { dragging = true; startX = event.clientX; startY = event.clientY; cube.style.animation = 'none'; stage.setPointerCapture(event.pointerId); }); stage.addEventListener('pointermove', (event) => { if (!dragging) return; rotateY += (event.clientX - startX) * .45; rotateX -= (event.clientY - startY) * .45; startX = event.clientX; startY = event.clientY; cube.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`; }); stage.addEventListener('pointerup', () => { dragging = false; }); });
