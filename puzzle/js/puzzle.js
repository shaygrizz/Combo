/* ==========================================================
   PUZZLE
   Построение сетки, лотка с кусочками и его скроллбара.
   ========================================================== */

let solvedCount = 0;

function bgProps(imgSrc, row, col, size) {
  return {
    backgroundImage: `url(${imgSrc})`,
    backgroundSize: `${size * 4}px ${size * 4}px`,
    backgroundPosition: `-${col * size}px -${row * size}px`
  };
}

function loadPuzzle() {
  solvedCount = 0;
  dragState = null;
  document.getElementById('puzzle-title').textContent = `PUZZLE ${puzzleIndex + 1} OF ${TOTAL_PUZZLES}`;
  document.getElementById('solved-count').textContent = '0';
  document.getElementById('puzzle-next').style.display = 'none';

  updateMusic(PUZZLE_MUSIC[puzzleIndex]);

  for (let i = 0; i < TOTAL_PUZZLES; i++) {
    const d = document.getElementById('dot' + i);
    d.classList.remove('current');
    if (i < puzzleIndex) d.classList.add('done'); else d.classList.remove('done');
    if (i === puzzleIndex) d.classList.add('current');
  }

  const imgSrc = PUZZLE_IMAGES[puzzleIndex];

  const grid = document.getElementById('puzzle-grid');
  grid.innerHTML = '';
  for (let idx = 0; idx < TOTAL; idx++) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.dataset.index = idx;
    grid.appendChild(cell);
  }

  const order = Array.from({ length: TOTAL }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }

  const tray = document.getElementById('piece-tray');
  tray.innerHTML = '';
  order.forEach(correctIdx => {
    const row = Math.floor(correctIdx / GRID);
    const col = correctIdx % GRID;
    const btn = document.createElement('button');
    btn.className = 'piece-btn';
    btn.dataset.correctIndex = correctIdx;
    const p = bgProps(imgSrc, row, col, SZ_TRAY);
    btn.style.backgroundImage = p.backgroundImage;
    btn.style.backgroundSize = p.backgroundSize;
    btn.style.backgroundPosition = p.backgroundPosition;
    btn.addEventListener('pointerdown', (e) => startDrag(e, btn, correctIdx));
    tray.appendChild(btn);
  });

  initTrayScrollbar();
}

function updateTrayThumb() {
  const tray = document.getElementById('piece-tray');
  const thumb = document.getElementById('tray-thumb');
  const trackWidth = thumb.parentElement.clientWidth;
  const ratio = Math.min(1, tray.clientWidth / tray.scrollWidth);
  const thumbWidth = Math.max(36, trackWidth * ratio);
  const maxThumbLeft = trackWidth - thumbWidth;
  const maxScroll = tray.scrollWidth - tray.clientWidth;
  const scrollRatio = maxScroll <= 0 ? 0 : tray.scrollLeft / maxScroll;
  thumb.style.width = thumbWidth + 'px';
  thumb.style.left = (maxThumbLeft * scrollRatio) + 'px';
}

function initTrayScrollbar() {
  const tray = document.getElementById('piece-tray');
  const thumb = document.getElementById('tray-thumb');
  updateTrayThumb();
  tray.onscroll = updateTrayThumb;

  let dragging = false, startX = 0, startLeft = 0;
  thumb.onpointerdown = (e) => {
    e.preventDefault();
    dragging = true;
    startX = e.clientX;
    startLeft = thumb.offsetLeft;
    thumb.setPointerCapture(e.pointerId);
  };
  thumb.onpointermove = (e) => {
    if (!dragging) return;
    const trackWidth = thumb.parentElement.clientWidth;
    const thumbWidth = thumb.offsetWidth;
    const maxThumbLeft = trackWidth - thumbWidth;
    let newLeft = startLeft + (e.clientX - startX);
    newLeft = Math.max(0, Math.min(maxThumbLeft, newLeft));
    thumb.style.left = newLeft + 'px';
    const maxScroll = tray.scrollWidth - tray.clientWidth;
    const scrollRatio = maxThumbLeft === 0 ? 0 : newLeft / maxThumbLeft;
    tray.scrollLeft = scrollRatio * maxScroll;
  };
  thumb.onpointerup = () => { dragging = false; };
  thumb.onpointercancel = () => { dragging = false; };
}
