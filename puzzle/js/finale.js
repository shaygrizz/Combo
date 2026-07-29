/* ==========================================================
   FINALE
   По клику на "Claim Prize" на весь экран распускаются
   крупные цветы (роза, пион, ромашка) с посланием для Евы.
   ========================================================== */

function takePrize() {
  const btn = document.getElementById('prize-btn');
  btn.disabled = true;
  btn.style.display = 'none';

  const overlay = document.getElementById('flower-overlay');
  overlay.style.display = 'block';
  // force reflow so the animation reliably restarts each time
  void overlay.offsetWidth;
  overlay.classList.add('show');
}
