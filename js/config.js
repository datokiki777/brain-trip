// Brain Trip: თამაშის წესები. ლეველების, სიცოცხლეებისა და ადგილების შესაცვლელად მხოლოდ ეს ფაილია საჭირო.
window.BT = { lang: {} };

BT.config = {
  defaultLang: 'ka',          // ახალი ენა: დაამატე lang/xx.js და ჩართე index.html-ში
  levelsPerPlace: 5,          // ბოლო ლეველი ყოველთვის ბოსია
  pointsPerAnswer: 10,
  types: ['logic', 'riddle', 'odd', 'memory', 'math'],
  // lives: სიცოცხლე, need: რამდენი თავსატეხია ამოსახსნელი, back: რამდენი ლეველით ბრუნდები უკან,
  // tier: სირთულე (1-4), mathTime: წამები სწრაფ ანგარიშზე
  places: [
    { id: 'jungle',  lives: 1, need: 3, back: 1, tier: 1, mathTime: 30, boss: 'snake', friend: 'kiki',  dark: '#0b3b2a', main: '#1c7a4c' },
    { id: 'river',   lives: 2, need: 4, back: 1, tier: 2, mathTime: 35, boss: 'croc',  friend: 'turbo', dark: '#0a4257', main: '#14799a' },
    { id: 'village', lives: 3, need: 5, back: 2, tier: 3, mathTime: 40, boss: 'fox',   friend: 'bimi',  dark: '#6b3410', main: '#c0601a' },
    { id: 'city',    lives: 3, need: 5, back: 2, tier: 4, mathTime: 45, boss: 'robot', friend: 'mia',   dark: '#2b2260', main: '#5a46b8' }
  ]
};

BT.totalLevels = () => BT.config.places.length * BT.config.levelsPerPlace;
BT.placeOf = level => Math.min(BT.config.places.length - 1, Math.floor(level / BT.config.levelsPerPlace));
BT.isBoss = level => level % BT.config.levelsPerPlace === BT.config.levelsPerPlace - 1;
// წაგებისას: უკან back ლეველით, მაგრამ იმავე ადგილის პირველ ლეველს არ ვცდებით
BT.levelAfterLoss = level => {
  const p = BT.placeOf(level);
  return Math.max(p * BT.config.levelsPerPlace, level - BT.config.places[p].back);
};
