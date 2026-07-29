/* ==========================================================
   DRAG & DROP
   Перетаскивание кусочков паззла из лотка на сетку.
   ========================================================== */

let dragState = null; // { btn, correctIdx, clone, offsetX, offsetY, pointerId, currentCell }

function startDrag(e, btn, correctIdx) {
  e.preventDefault();
  const rect = btn.getBoundingClientRect();

  const clone = document.createElement('div');
  clone.className = 'drag-clone';
  clone.style.backgroundImage = btn.style.backgroundImage;
  clone.style.backgroundSize = btn.style.backgroundSize;
  clone.style.backgroundPosition = btn.style.backgroundPosition;
  clone.style.width = rect.width + 'px';
  clone.style.height = rect.height + 'px';
  clone.style.left = rect.left + 'px';
  clone.style.top = rect.top + 'px';
  document.body.appendChild(clone);

  btn.classList.add('dragging-source');

  dragState = {
    btn, correctIdx, clone,
    offsetX: e.clientX - rect.left,
    offsetY: e.clientY - rect.top,
    pointerId: e.pointerId,
    currentCell: null
  };

  window.addEventListener('pointermove', onDragMove);
  window.addEventListener('pointerup', onDragEnd);
  window.addEventListener('pointercancel', onDragEnd);
}

function onDragMove(e) {
  if (!dragState) return;
  const { clone, offsetX, offsetY } = dragState;
  clone.style.left = (e.clientX - offsetX) + 'px';
  clone.style.top = (e.clientY - offsetY) + 'px';

  clone.style.display = 'none';
  const under = document.elementFromPoint(e.clientX, e.clientY);
  clone.style.display = '';
  const cell = under ? under.closest('.cell') : null;

  if (dragState.currentCell && dragState.currentCell !== cell) {
    dragState.currentCell.classList.remove('drag-over');
  }
  if (cell && !cell.classList.contains('filled')) {
    cell.classList.add('drag-over');
    dragState.currentCell = cell;
  } else {
    dragState.currentCell = null;
  }
}

function onDragEnd(e) {
  if (!dragState) return;
  window.removeEventListener('pointermove', onDragMove);
  window.removeEventListener('pointerup', onDragEnd);
  window.removeEventListener('pointercancel', onDragEnd);

  const { btn, correctIdx, clone, currentCell } = dragState;
  if (currentCell) currentCell.classList.remove('drag-over');
  btn.classList.remove('dragging-source');

  const targetIdx = currentCell ? Number(currentCell.dataset.index) : null;

  if (currentCell && targetIdx === correctIdx) {
    placePiece(currentCell, correctIdx);
    clone.remove();
    btn.remove();
    updateTrayThumb();

    solvedCount++;
    document.getElementById('solved-count').textContent = solvedCount;
    if (solvedCount === TOTAL) {
      document.getElementById('puzzle-next').style.display = 'inline-block';
      if (window.YevaCrystals) YevaCrystals.award('puzzle-' + puzzleIndex, PUZZLE_CRYSTAL_REWARD);
    }
  } else {
    bounceBack(clone, btn, currentCell);
  }

  dragState = null;
}

function placePiece(cell, correctIdx) {
  const row = Math.floor(correctIdx / GRID);
  const col = correctIdx % GRID;
  const imgSrc = PUZZLE_IMAGES[puzzleIndex];
  const piece = document.createElement('div');
  piece.className = 'piece';
  const p = bgProps(imgSrc, row, col, SZ_CELL);
  piece.style.backgroundImage = p.backgroundImage;
  piece.style.backgroundSize = p.backgroundSize;
  piece.style.backgroundPosition = p.backgroundPosition;
  cell.appendChild(piece);
  cell.classList.add('filled', 'snap');
  setTimeout(() => cell.classList.remove('snap'), 400);
}

function bounceBack(clone, btn, currentCell) {
  if (currentCell) {
    currentCell.classList.add('shake');
    setTimeout(() => currentCell.classList.remove('shake'), 260);
  }
  const rect = btn.getBoundingClientRect();
  clone.style.transition = 'left .25s ease, top .25s ease, transform .25s ease';
  clone.style.left = rect.left + 'px';
  clone.style.top = rect.top + 'px';
  clone.style.transform = 'scale(1)';
  setTimeout(() => clone.remove(), 260);
}
