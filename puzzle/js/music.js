/* ==========================================================
   MUSIC
   Управление фоновым аудио.
   ========================================================== */

function updateMusic(src) {
  const audio = document.getElementById('bg-music');
  if (!src) {
    audio.pause();
    return;
  }
  if (audio.dataset.current !== src) {
    audio.src = src;
    audio.dataset.current = src;
  }
  audio.loop = true;
  audio.play().catch(() => { /* повторим при следующем взаимодействии пользователя */ });
}
