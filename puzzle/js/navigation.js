/* ==========================================================
   NAVIGATION
   Переключение экранов (intro / puzzle / finale)
   и переход между паззлами.
   ========================================================== */

let puzzleIndex = 0;

function goTo(id) {
  document.querySelectorAll('.stage').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function startPuzzles() {
  goTo('stage-puzzle');
  puzzleIndex = 0;
  loadPuzzle();
}

function nextPuzzle() {
  puzzleIndex++;
  if (puzzleIndex < TOTAL_PUZZLES) {
    loadPuzzle();
  } else {
    for (let i = 0; i < TOTAL_PUZZLES; i++) {
      document.getElementById('dot' + i).classList.add('done');
    }
    updateMusic(FINALE_MUSIC);
    goTo('stage-finale');
  }
}
