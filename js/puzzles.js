// თავსატეხების შექმნა. ყოველი აბრუნებს: { type, q, show?, look?, options[4], answer, why }
// show: რა ჩანს შეკითხვასთან ერთად; look: რა უნდა დაიმახსოვრო მანამდე
BT.puzzles = (() => {
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[rnd(0, a.length - 1)];
  const shuffle = a => {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const t = (...a) => BT.t(...a);
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const make = (type, q, right, wrongs, why, extra = {}) => {
    const options = shuffle([right, ...wrongs].map(String));
    return { type, q, options, answer: options.indexOf(String(right)), why, ...extra };
  };
  // სამი დამაჯერებელი არასწორი რიცხვი სწორის გვერდით
  const near = (right, prefer = []) => {
    const out = [];
    const add = v => { if (v !== right && v >= 0 && !out.includes(v)) out.push(v); };
    prefer.forEach(add);
    const steps = shuffle([1, -1, 2, -2, 10, -10, 3, -3]);
    while (out.length < 3) add(right + (steps.pop() ?? rnd(4, 15)));
    return out.slice(0, 3);
  };
  const FOOD = ['🍌', '🍎', '🥥', '🍇', '🍓', '🍍'];
  const THINGS = ['🍌', '🐸', '⭐', '🚲', '🎈', '🔑', '🌵', '🐟', '🎩', '🍄', '⚽', '🦋', '🥁', '🍉', '🚀', '🐘'];

  const seqs = {
    step(lo, hi) { const k = rnd(lo, hi), a = rnd(1, 20); return [[0, 1, 2, 3, 4].map(i => a + i * k), t('eStep', { k }), []]; },
    down() { const k = rnd(3, 9), a = rnd(50, 90); return [[0, 1, 2, 3, 4].map(i => a - i * k), t('eStepDown', { k }), []]; },
    times() { const k = pick([2, 3]), a = rnd(2, 4); return [[0, 1, 2, 3, 4].map(i => a * k ** i), t('eTimes', { k }), []]; },
    grow() { const a = rnd(1, 12), d = rnd(1, 4), s = [a]; for (let i = 0; i < 4; i++) s.push(s[i] + d + i); return [s, t('eGrow', { l: [0, 1, 2, 3].map(i => '+' + (d + i)).join(', ') }), [s[3] + d + 2]]; },
    fib() { const s = [rnd(1, 4), rnd(3, 7)]; while (s.length < 6) s.push(s.at(-1) + s.at(-2)); return [s, t('eFib', { a: s[3], b: s[4], r: s[5] }), []]; },
    two() { const a = rnd(1, 9), b = rnd(20, 40), x = rnd(2, 4), y = rnd(5, 9); return [[a, b, a + x, b + y, a + 2 * x, b + 2 * y, a + 3 * x], t('eTwo', { a: x, b: y }), [b + 3 * y]]; },
    dbl() { const s = [rnd(1, 5)]; while (s.length < 5) s.push(s.at(-1) * 2 + 1); return [s, t('eDouble1'), [s[3] * 2, s[4] + 1]]; }
  };
  const sequence = kind => {
    const [s, why, prefer] = seqs[kind](...(kind === 'step' ? [2, 9] : []));
    const right = s.at(-1);
    return make('logic', t('qNext'), right, near(right, prefer), why, { show: [...s.slice(0, -1), '?'].join('   ') });
  };
  const pattern = () => {
    const p = shuffle(THINGS).slice(0, 4), unit = rnd(2, 3), s = [];
    while (s.length < unit * 2 + 1) s.push(p[s.length % unit]);
    const right = p[s.length % unit];
    return make('logic', t('qNext'), right, p.filter(x => x !== right), t('ePattern'), { show: s.join(' ') + ' ?' });
  };
  const order = n => {
    const who = shuffle(['niko', 'mia', 'kiki', 'turbo', 'bimi']).slice(0, n).map(k => t(k));
    const facts = shuffle(who.slice(1).map((b, i) => t('faster', { a: who[i], b })));
    const second = n > 3, right = who[second ? 1 : 0];
    const wrongs = who.filter(x => x !== right);
    if (n === 3) wrongs.push(t('cantKnow'));
    return make('logic', t(second ? 'qSecond' : 'qFastest'), right, wrongs, t('eOrder', { l: who.join(', ') }), { show: facts.join('\n'), text: true });
  };
  const emojiSum = n => {
    const e = shuffle(FOOD), a = rnd(2, 9), b = rnd(2, 9), c = rnd(2, 9);
    const rows = [`${e[0]} + ${e[0]} = ${2 * a}`, `${e[0]} + ${e[1]} = ${a + b}`];
    let right = b, ask = e[1], why = `${e[0]} = ${a}, ${e[1]} = ${b}`;
    if (n === 3) { rows.push(`${e[1]} + ${e[2]} = ${b + c}`); right = c; ask = e[2]; why += `, ${e[2]} = ${c}`; }
    return make('logic', t('qEmoji', { e: ask }), right, near(right), why, { show: rows.join('\n') });
  };

  const gens = {
    logic(tier) {
      return pick({
        1: [() => sequence('step'), pattern],
        2: [() => sequence('down'), () => sequence('times'), () => order(3), () => emojiSum(2)],
        3: [() => sequence('grow'), () => order(4), () => emojiSum(3)],
        4: [() => sequence('fib'), () => sequence('two'), () => sequence('dbl'), () => emojiSum(3)]
      }[tier])();
    },
    math(tier) {
      const m = (s, r, prefer, why = `${s} = ${r}`, q = t('qCalc')) =>
        make('math', q, r, near(r, prefer), why, { show: s.includes('?') ? s : s + ' = ?' });
      return pick({
        1: [
          () => { const a = rnd(12, 45), b = rnd(6, 38); return m(`${a} + ${b}`, a + b); },
          () => { const a = rnd(30, 80), b = rnd(6, 28); return m(`${a} − ${b}`, a - b); },
          () => { const a = rnd(2, 5), b = rnd(3, 9); return m(`${a} × ${b}`, a * b, [a * (b + 1)]); }
        ],
        2: [
          () => { const a = rnd(4, 9), b = rnd(6, 9); return m(`${a} × ${b}`, a * b, [a * (b + 1), a * (b - 1)]); },
          () => { const a = rnd(3, 9), b = rnd(3, 9), c = rnd(5, 20); return m(`${a} × ${b} + ${c}`, a * b + c); },
          () => { const a = rnd(120, 390), b = rnd(45, 180); return m(`${a} + ${b}`, a + b); }
        ],
        3: [
          () => { const a = rnd(4, 9), b = rnd(4, 12); return m(`${a} × ? = ${a * b}`, b, [], `${a} × ${b} = ${a * b}`, t('qMissing')); },
          () => { const a = rnd(4, 9), b = rnd(6, 15); return m(`${a * b} ÷ ${a}`, b); },
          () => { const a = rnd(6, 9), b = rnd(6, 12), c = rnd(8, 29); return m(`${a} × ${b} − ${c}`, a * b - c); }
        ],
        4: [
          () => { const a = rnd(5, 20), b = rnd(3, 9), c = rnd(3, 9), r = a + b * c; return m(`${a} + ${b} × ${c}`, r, [(a + b) * c], t('eFirstMul', { s: `${a} + ${b * c} = ${r}` })); },
          () => { const a = rnd(4, 12), b = rnd(3, 9), c = rnd(3, 7), r = (a + b) * c; return m(`(${a} + ${b}) × ${c}`, r, [a + b * c], t('eBracket', { s: `${a + b} × ${c} = ${r}` })); },
          () => { const a = rnd(12, 25), b = rnd(4, 9); return m(`${a} × ${b}`, a * b, [a * b + 10, a * b - 10]); }
        ]
      }[tier])();
    },
    odd(tier) {
      if (tier === 4) {
        for (;;) {
          const k = rnd(3, 9), three = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 3).map(x => x * k), o = rnd(10, 99);
          const g = (a, b, c) => gcd(gcd(a, b), c), [a, b, c] = three;
          // პასუხი ერთადერთი უნდა იყოს: სხვა სამეულს საერთო გამყოფი არ აქვს
          if (o % k && !three.includes(o) && g(a, b, c) === k && g(a, b, o) === 1 && g(a, c, o) === 1 && g(b, c, o) === 1)
            return make('odd', t('qOddNum'), o, three, t('eOddNum', { k, o }));
        }
      }
      const [g, same, odd] = pick(BT.L.odd[tier]), o = pick(odd.split(' '));
      return make('odd', t('qOdd'), o, shuffle(same.split(' ')).slice(0, 3), t('eOdd', { g, o }));
    },
    memory(tier) {
      const n = tier + 2, all = shuffle(THINGS), seen = all.slice(0, n), why = t('eMemory', { l: seen.join(' ') });
      const extra = { look: seen, seconds: 2 + n };
      if (tier === 1 || Math.random() < 0.4) return make('memory', t('qNotSeen'), all[n], shuffle(seen).slice(0, 3), why, extra);
      const i = rnd(0, n - 1);
      return make('memory', t('qPlace', { n: t('ord' + (i + 1)) }), seen[i], shuffle(seen.filter((_, j) => j !== i)).slice(0, 3), why, extra);
    },
    riddle(tier, used) {
      const list = BT.L.riddles[tier];
      let free = list.map((_, i) => i).filter(i => !used.includes(tier + ':' + i));
      if (!free.length) { // ყველა ნანახია: თავიდან ვიწყებთ
        for (let i = used.length - 1; i >= 0; i--) if (used[i].startsWith(tier + ':')) used.splice(i, 1);
        free = list.map((_, i) => i);
      }
      const i = pick(free), [q, a, b, c, d, why] = list[i];
      used.push(tier + ':' + i);
      return make('riddle', q, a, [b, c, d], why, { text: true });
    }
  };
  return { make: (type, tier, used) => gens[type](tier, used), shuffle };
})();
