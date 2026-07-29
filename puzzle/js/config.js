/* ==========================================================
   CONFIG
   Всё, что нужно менять чаще всего, лежит здесь:
   картинки паззлов, музыка, размеры сетки.
   ========================================================== */

// Картинки для каждого паззла (в порядке прохождения)
const PUZZLE_IMAGES = [
  "assets/images/puzzle1.jpg",
  "assets/images/puzzle2.jpg",
  "assets/images/puzzle3.jpg",
  "assets/images/puzzle4.jpg"
];

// Размеры кусочков паззла (px)
const SZ_CELL = 66; // кусочек в сетке
const SZ_TRAY = 58; // кусочек в лотке снизу

// Сетка 4x4
const GRID = 4;
const TOTAL = GRID * GRID;

// Количество паззлов в игре (берётся из списка картинок)
const TOTAL_PUZZLES = PUZZLE_IMAGES.length;

// Одна музыкальная дорожка на паззл (по порядку).
// null — если для этого паззла пока нет трека.
const PUZZLE_MUSIC = [
  'audio/music-puzzle1.m4a',
  'audio/music-puzzle2.mp3',
  'audio/music-puzzle3.mp3',
  'audio/music-puzzle4.m4a'
];

// Трек для финального экрана (null = не менять то, что играло / тишина)
const FINALE_MUSIC = null;

// Кристаллов за один собранный пазл (4 пазла x 5 = 20 кристаллов всего)
const PUZZLE_CRYSTAL_REWARD = 5;
