/**
 * data.js
 * -----------------------------------------------------------------------
 * ВСЁ, что вы, скорее всего, захотите поменять — здесь, в одном файле:
 *   - CONFIG        — заголовок, подпись, текст приза
 *   - CHAPTER_META   — название и цвет каждой главы
 *   - CHAPTER_IMAGES — имена PNG-баннеров для каждой главы
 *   - QUESTIONS      — сами вопросы квиза
 *
 * Логика (js/app.js) и стили (css/style.css) трогать не нужно,
 * если вы просто меняете текст или вопросы.
 * -----------------------------------------------------------------------
 */

const CONFIG = {
  title: "For Princess Yeva",
  subtitle: "Funny quizz for the best cutest lovely smart girl",
  footerSignature: "With love from Rese for Yeva",
  finalTitle: "Quest Complete ✦",
  finalSubtitle:
    "From the Moon Kingdom, through Teyvat, to the Raimon pitch — you made it through all three worlds.",
  prizeButtonLabel: "Claim your prize 🎁",
  prizeText: "Your prize is waiting for you in your favourite game 🩵",
};

/**
 * Метаданные глав. Ключ (moon / ice / turf) должен совпадать с полем
 * `theme` у вопросов в QUESTIONS ниже.
 */
const CHAPTER_META = {
  moon: {
    label: "Chapter 1",
    title: "Sailor Moon",
    tagClass: "moon",
    tagLabel: "Sailor Moon",
  },
  ice: {
    label: "Chapter 2",
    title: "Genshin Impact",
    tagClass: "ice",
    tagLabel: "Genshin · Snezhnaya",
  },
  turf: {
    label: "Chapter 3",
    title: "Inazuma Eleven",
    tagClass: "turf",
    tagLabel: "Inazuma Eleven",
  },
};

/**
 * Баннеры глав. Положите PNG с таким именем в assets/images/,
 * иначе покажется красивая SVG-заглушка (см. fallback ниже в app.js).
 */
const CHAPTER_IMAGES = {
  moon: "assets/images/sailormoon.png",
  ice: "assets/images/genshin.png",
  turf: "assets/images/inazuma.png",
};

/**
 * Вопросы квиза. theme — ключ главы (moon/ice/turf), a — индекс
 * правильного варианта в opts (считая с 0).
 */
const QUESTIONS = [
  // ---- Chapter 1: Sailor Moon ----
  { theme: "moon", q: "What is Sailor Moon’s civilian name?", opts: ["Usagi Tsukino", "Minako Aino", "Rei Hino", "Ami Mizuno"], a: 0, fact: '"Usagi" means "rabbit" — hence her odango hairstyle, shaped like rabbit ears.' },
  { theme: "moon", q: "What is the name of Usagi’s talking cat mentor?", opts: ["Diana", "Luna", "Artemis", "Chibi"], a: 1, fact: "Luna is an advisor from the Moon who finds Usagi first and gives her the Transformation Brooch." },
  { theme: "moon", q: 'Sailor Moon’s first signature attack is "Moon Tiara …"?', opts: ["… Forward!", "… Boomerang!", "… Action!", "… Cleanse!"], a: 2, fact: '"Moon Tiara Action" throws her tiara like a discus — her very first attack in the series.' },
  { theme: "moon", q: "Who is Usagi’s masked love interest?", opts: ["Motoki", "Mamoru Chiba", "Umino", "Naru"], a: 1, fact: "Mamoru is secretly Tuxedo Mask, and in the far future becomes King Endymion." },
  { theme: "moon", q: "What was the ancient kingdom Usagi ruled in her past life?", opts: ["Golden Kingdom", "Silver Millennium", "Crystal Empire", "Moon Alliance"], a: 1, fact: "The Silver Millennium was the Moon Kingdom ruled by Queen Serenity before it fell." },
  { theme: "moon", q: "Which Guardian is the top student and controls water/ice attacks?", opts: ["Sailor Mars", "Sailor Mercury", "Sailor Jupiter", "Sailor Venus"], a: 1, fact: "Ami Mizuno, Sailor Mercury, uses a mini-computer to calculate enemy weaknesses mid-battle." },
  { theme: "moon", q: "Who is the primary villain commanding the Dark Kingdom in Season 1?", opts: ["Queen Beryl", "Queen Nehelenia", "Galaxia", "Queen Metalia"], a: 0, fact: "Queen Beryl leads the Dark Kingdom, hunting the Silver Crystal and Prince Endymion." },
  { theme: "moon", q: "What is the Guardians’ ultimate object of protection?", opts: ["The Crystal Palace", "The Ginzuishou (Silver Crystal)", "The Golden Mirror", "Tokyo Tower"], a: 1, fact: "The Ginzuishou holds immense power tied to the Moon Kingdom’s royal bloodline." },
  { theme: "moon", q: "What is Chibiusa’s kitten (Diana’s counterpart in the future) named?", opts: ["Luna-P", "Artemis", "Phobos", "Deimos"], a: 0, fact: "Luna-P is actually a shapeshifting toy/robot companion, not a real cat — a fun twist for fans." },
  { theme: "moon", q: "Which Guardian is a shrine priestess with fire-based psychic powers?", opts: ["Sailor Venus", "Sailor Jupiter", "Sailor Mars", "Sailor Mercury"], a: 2, fact: "Rei Hino serves at her grandfather’s Shinto shrine and has precognitive fire readings." },

  // ---- Chapter 2: Genshin Impact ----
  { theme: "ice", q: "Which nation does the Tsaritsa rule over?", opts: ["Mondstadt", "Liyue", "Snezhnaya", "Inazuma"], a: 2, fact: "Snezhnaya is the seventh nation of Teyvat, ruled by the Cryo Archon, the Tsaritsa." },
  { theme: "ice", q: "What element does the Tsaritsa command?", opts: ["Pyro", "Hydro", "Anemo", "Cryo"], a: 3, fact: "Her entire throne room is carved from ice, matching her cold, calculating reputation." },
  { theme: "ice", q: "What is the name of the covert organization she quietly directs?", opts: ["The Fatui", "Millelith", "The Akademiya", "Corps of Ten Flowers"], a: 0, fact: "The Fatui is Snezhnaya’s diplomatic corps, famous for its powerful Harbingers." },
  { theme: "ice", q: "How many Archons rule Teyvat’s seven nations in total?", opts: ["5", "6", "7", "8"], a: 2, fact: "Seven Archons rule seven nations — one per element featured in the game." },
  { theme: "ice", q: "What is the in-game currency used for character/weapon wishes?", opts: ["Mora", "Primogems", "Fate Crystals", "Starglitter"], a: 1, fact: "Primogems are earned through quests and chests, then spent on wishes (banners)." },
  { theme: "ice", q: "In which city does the Traveler’s journey begin?", opts: ["Liyue", "Inazuma", "Mondstadt", "Sumeru"], a: 2, fact: 'Mondstadt, the "City of Freedom," is ruled by Barbatos, the Anemo Archon.' },
  { theme: "ice", q: "What is the Tsaritsa’s long-term secret plan called?", opts: ["Abyssal Forging", "Eternal Winter", "Ice Harvest", "Crystal Accord"], a: 0, fact: "Abyssal Forging is central to Snezhnaya’s mysterious plot against the heavens." },
  { theme: "ice", q: "What rarity tier are the strongest characters and weapons?", opts: ["Legendary", "5-star", "Epic", "Mythic"], a: 1, fact: "5-star is the rarest and most powerful tier among characters and weapons." },
  { theme: "ice", q: "Who is the Geo Archon of Liyue?", opts: ["Zhongli (Morax)", "Venti", "Raiden Shogun", "Nahida"], a: 0, fact: "Zhongli, once known as Morax, secretly ruled as Liyue’s Geo Archon for millennia." },
  { theme: "ice", q: "Who is the Electro Archon ruling Inazuma?", opts: ["Nahida", "Raiden Shogun (Baal)", "Furina", "Tsaritsa"], a: 1, fact: 'The Raiden Shogun, also known as Baal, enforces her "Eternity" vision over Inazuma.' },

  // ---- Chapter 3: Inazuma Eleven ----
  { theme: "turf", q: "What is the name of the school soccer team Endou Mamoru starts on?", opts: ["Teikoku", "Raimon", "Zeus", "Occult"], a: 1, fact: "Raimon Eleven is the underdog team Endou fights to keep alive at the start of the series." },
  { theme: "turf", q: "What position does main character Endou Mamoru play?", opts: ["Striker", "Midfielder", "Goalkeeper", "Defender"], a: 2, fact: "Endou is a passionate goalkeeper who inherited his love of the position from his grandfather." },
  { theme: "turf", q: "What is the name of Endou’s signature inherited save technique?", opts: ["God Hand", "Fire Tornado", "Ice Ground", "Death Zone"], a: 0, fact: "God Hand was originally invented by his grandfather, a legendary goalkeeper." },
  { theme: "turf", q: "What is Gouenji Shuuya’s iconic fire-based shooting technique called?", opts: ["God Hand", "Fire Tornado", "Grand Fire", "Bakunetsu Screw"], a: 1, fact: "Fire Tornado is one of the first Hissatsu (special) shoot techniques shown in the series." },
  { theme: "turf", q: "What is the name of the strategist who leads with dreadlocks and goggles?", opts: ["Someoka Ryuugo", "Kidou Yuuto", "Kabeyama Heigorou", "Kazemaru Ichirouta"], a: 1, fact: 'Kidou Yuuto is famous for his "Emperor Penguin" formation and tactical mind.' },
  { theme: "turf", q: "What is the rival school secretly led by a coach with hidden motives in Season 1?", opts: ["Teikoku Gakuen", "Zeus Academy", "Alius Academy", "Little Gigant"], a: 0, fact: "Teikoku Gakuen is quietly manipulated by Coach Kudou for his own agenda." },
  { theme: "turf", q: "What is the name of the international tournament that unites Japan’s best players?", opts: ["World Cup Junior", "Football Frontier International", "Ares Federation Cup", "Chrono Stone League"], a: 1, fact: 'Football Frontier International (FFI) gathers Japan’s best into "Inazuma Japan."' },
  { theme: "turf", q: "Which studio developed the Inazuma Eleven game series?", opts: ["Level-5", "Game Freak", "Square Enix", "Bandai Namco"], a: 0, fact: "Level-5, also known for Professor Layton and Ni no Kuni, created the franchise." },
  { theme: "turf", q: "Who is the protagonist of the time-skip sequel Inazuma Eleven GO?", opts: ["Matsukaze Tenma", "Endou Mamoru", "Fubuki Shirou", "Tsurugi Kyousuke"], a: 0, fact: "Set years later, GO follows Matsukaze Tenma as he revives Raimon’s soccer club." },
  { theme: "turf", q: 'What does "Inazuma" mean in Japanese, referenced in many attack names?', opts: ["Flame", "Lightning", "Storm", "Blizzard"], a: 1, fact: '"Inazuma" means lightning — fitting for a series full of over-the-top electric shoot techniques.' },
];
