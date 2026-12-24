// ეკრანები და თამაშის მსვლელობა
{
  const app = document.getElementById('app');
  const { t, config: cfg, art, puzzles } = BT;
  const KEY = 'braintrip.v1', PER = cfg.levelsPerPlace;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

  // ---------- შენახვა ----------
  const fresh = () => ({ level: 0, shown: 0, score: 0, friends: [], used: [], seenStory: false, done: false, sound: true, lang: cfg.defaultLang });
  let S = fresh();
  try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
  BT.setLang(S.lang);

  // ---------- ხმა ----------
  let ac;
  const tone = (notes, type = 'triangle') => {
    if (!S.sound) return;
    try {
      ac ||= new (window.AudioContext || window.webkitAudioContext)();
      ac.resume();
      notes.forEach(([f, at, len]) => {
        const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + at;
        o.type = type; o.frequency.value = f; o.connect(g).connect(ac.destination);
        g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(.16, s + .02); g.gain.exponentialRampToValueAtTime(.0001, s + len);
        o.start(s); o.stop(s + len);
      });
    } catch {}
  };
  const sfx = {
    good: () => tone([[523, 0, .14], [659, .1, .14], [784, .2, .25]]),
    bad: () => tone([[220, 0, .22], [165, .16, .35]], 'sawtooth'),
    win: () => tone([[523, 0, .15], [659, .13, .15], [784, .26, .15], [1047, .39, .45]]),
    tap: () => tone([[440, 0, .07]])
  };

  // ---------- დამხმარეები ----------
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const $ = q => app.querySelector(q);
  let timer = 0, walk = 0;
  const stop = () => { clearTimeout(timer); cancelAnimationFrame(walk); };
  const paint = level => {
    const p = cfg.places[BT.placeOf(level)];
    document.documentElement.style.setProperty('--dark', p.dark);
    document.documentElement.style.setProperty('--main', p.main);
    return p;
  };
  const screen = (cls, html) => { stop(); app.innerHTML = `<main class="screen ${cls}">${html}</main>`; };
  const on = (q, fn) => app.querySelectorAll(q).forEach(el => el.addEventListener('click', e => { sfx.tap(); fn(e); }));
  const icon = {
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.700"/><circle cx="8" cy="17" r="2.700"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    heart: off => `<svg class="${off ? 'off' : ''}" viewBox="0 0 24 24"><path d="M12 21C2 14 2 9 3 7c2-5 7-4 9 0 2-4 7-5 9 0 1 2 1 7-9 14z" fill="#e5324b"/><path d="M6 8q1-2 3-1" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`
  };
  const confetti = () => {
    if (calm) return;
    const cols = ['#ffd23f', '#ff5470', '#26c0c7', '#7dd05c', '#b25adb'];
    for (let i = 0; i < 46; i++) {
      const b = document.createElement('i');
      b.className = 'bit';
      b.style.cssText = `left:${Math.random() * 100}%;background:${cols[i % 5]};animation-delay:${Math.random() * .9}s`;
      app.firstChild.append(b);
      setTimeout(() => b.remove(), 3900);
    }
  };
  const team = () => ['niko', ...S.friends];
  const modal = html => {
    const m = document.createElement('div');
    m.className = 'modal';
    m.innerHTML = `<div class="box" role="dialog" aria-modal="true">${html}</div>`;
    app.append(m);
    m.querySelector('button')?.focus({ preventScroll: true });
    return { el: m, on: (q, fn) => m.querySelectorAll(q).forEach(b => b.addEventListener('click', e => { sfx.tap(); fn(e); })) };
  };

  // ---------- მთავარი ----------
  const home = () => {
    paint(0);
    const begun = S.seenStory;
    screen('home', `${art.poster()}<button class="round" id="set" aria-label="${t('settings')}">${icon.gear}</button>
      <h1>Brain <br>Trip</h1><p>${t('tagline')}</p>${art.svg('niko')}
      <button class="big" id="go">${t(begun ? 'resume' : 'play')}</button>`);
    on('#set', settings);
    on('#go', () => S.done ? finale() : begun ? map() : story(0));
  };

  const settings = () => {
    const langs = Object.values(BT.lang), standalone = window.self === window.top;
    const m = modal(`<h2>${t('settings')}</h2>
      <div class="row"><span>${t('sound')}</span><button class="plain" id="snd">${t(S.sound ? 'on' : 'off')}</button></div>
      ${langs.length > 1 ? `<div class="row"><span>${t('language')}</span><span>${langs.map(l => `<button class="plain" data-l="${l.code}">${l.name}</button>`).join(' ')}</span></div>` : ''}
      ${standalone ? `<div><b>${t('install')}</b><p>${t('installText')}</p></div>` : ''}
      <button class="plain danger" id="rst">${t('reset')}</button><button class="plain" id="x">${t('close')}</button>`);
    m.on('#snd', () => { S.sound = !S.sound; save(); m.el.querySelector('#snd').textContent = t(S.sound ? 'on' : 'off'); });
    m.on('[data-l]', e => { S.lang = e.currentTarget.dataset.l; save(); BT.setLang(S.lang); home(); });
    m.on('#x', () => m.el.remove());
    m.on('#rst', () => {
      m.el.remove();
      const q = modal(`<h2>${t('reset')}</h2><p>${t('resetAsk')}</p><button class="plain" id="n">${t('no')}</button><button class="plain danger" id="y">${t('yesReset')}</button>`);
      q.on('#n', () => q.el.remove());
      q.on('#y', restart);
    });
  };
  const restart = () => { S = { ...fresh(), sound: S.sound, lang: S.lang }; save(); home(); };

  // ---------- ამბავი ----------
  const tale = (place, cast, title, text, button, next, party) => {
    screen('tale', `<div class="stage">${art.scene(place)}<div class="cast ${cast.length > 3 ? 'many' : ''}">${cast.map(c => art.svg(c)).join('')}</div></div>
      <div class="words">${title ? `<h2>${title}</h2>` : ''}<p>${text}</p><button class="big" id="n">${button}</button></div>`);
    on('#n', next);
    if (party) { sfx.win(); confetti(); }
  };
  const story = i => {
    const steps = [['city', ['mia']], ['jungle', ['niko']], ['village', ['niko']]];
    if (i === steps.length) { S.seenStory = true; save(); return map(); }
    paint(0);
    tale(steps[i][0], steps[i][1], '', t('story' + (i + 1)), t('next'), () => story(i + 1));
  };
  const finale = () => {
    paint(19);
    tale('city', ['kiki', 'turbo', 'niko', 'mia', 'bimi'], t('endTitle'), `${t('endText')}<br><b>${t('points', { n: S.score })}</b>`, t('again'), restart, true);
  };

  // ---------- რუკა ----------
  const map = () => {
    const { MAP, node } = art, total = BT.totalLevels(), bg = art.mapBg(), place = paint(S.level);
    let nodes = '';
    for (let i = 0; i < total; i++) {
      const { x, y } = node(i), boss = BT.isBoss(i), done = i < S.level, now = i === S.level, r = boss ? 36 : 27;
      nodes += `<g class="nd" transform="translate(${x} ${y})"><g class="${now ? 'now' : ''}"><ellipse cy="6" rx="${r}" ry="${r * .92}" fill="#000" opacity=".3"/><circle r="${r}" fill="${done ? '#ffd23f' : now ? '#ff5470' : '#f3ead6'}" stroke="#fff" stroke-width="5"/>
        ${boss && !done ? `<svg x="-26" y="-40" width="52" height="68" viewBox="0 0 100 130"><use href="#c-${cfg.places[BT.placeOf(i)].boss}"/></svg>` : done ? '<path d="M-11 0l8 9 14-17" fill="none" stroke="#6b4300" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' : `<text y="8" fill="${now ? '#fff' : '#5c5340'}">${i + 1}</text>`}</g></g>`;
    }
    const signs = [MAP.h - 214, ...bg.zones].map((y, i) => { const w = t(cfg.places[i].id).length * 13 + 40, x = node(i * PER).x > 200 ? 16 : 384 - w; return `<g transform="translate(${x} ${i ? y - 6 : y + 50})"><rect y="5" width="${w}" height="38" rx="10" fill="#4a2810"/><rect width="${w}" height="38" rx="10" fill="#b0703a"/><text x="${w / 2}" y="26" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">${t(cfg.places[i].id)}</text></g>`; }).join('');
    const d = art.pathD(total);
    screen('', `<div class="map screen"><svg viewBox="0 0 ${MAP.w} ${MAP.h}">${bg.out}
        <path d="${d}" fill="none" stroke="#00000033" stroke-width="34" transform="translate(0 6)"/><path id="road" d="${d}" fill="none" stroke="#e9c98c" stroke-width="28" stroke-linecap="round"/><g id="br"></g>
        <path d="${d}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-dasharray="3 14" stroke-linecap="round"/>${signs}${nodes}<g id="walkers"></g></svg></div>
      <div class="top"><button class="round" id="h" aria-label="${t('close')}">${icon.back}</button><span class="sp"></span><span class="chip">${t('points', { n: S.score })}</span></div>
      <div class="go"><button class="big" id="go">${BT.isBoss(S.level) ? t('boss') : t('level', { n: S.level + 1 })}</button></div>`);
    on('#h', home);
    on('#go', brief);

    const road = $('#road'), len = road.getTotalLength(), box = $('.map'), svgEl = $('.map>svg');
    // გზის წერტილი y სიმაღლეზე (გზა ყოველთვის ზემოთ მიდის)
    const atY = y => { let a = 0, b = len; for (let i = 0; i < 22; i++) { const m = (a + b) / 2; road.getPointAtLength(m).y > y ? a = m : b = m; } return a; };
    $('#br').innerHTML = bg.bridges.map(y => {
      const a = atY(y + 84), b = atY(y - 22), pts = [];
      for (let s = a; s <= b; s += 4) { const p = road.getPointAtLength(s); pts.push(`${p.x.toFixed(1)} ${p.y.toFixed(1)}`); }
      const line = 'M' + pts.join('L');
      return `<path d="${line}" fill="none" stroke="#6f3e17" stroke-width="44"/><path d="${line}" fill="none" stroke="#b9783c" stroke-width="36"/><path d="${line}" fill="none" stroke="#6f3e17" stroke-width="36" stroke-dasharray="2 10"/>`;
    }).join('');

    const who = team(), g = $('#walkers');
    g.innerHTML = who.map(c => `<g><ellipse cx="0" cy="0" rx="15" ry="5" fill="#000" opacity=".3"/><svg x="-27" y="-68" width="54" height="70" viewBox="0 0 100 130"><use href="#c-${c}"/></svg></g>`).reverse().join('');
    const els = [...g.children].reverse();
    const put = (s, hop) => els.forEach((el, i) => {
      const p = road.getPointAtLength(Math.max(0, s - i * 40));
      el.setAttribute('transform', `translate(${p.x + (i ? 0 : 0)} ${p.y - 14 - (hop ? Math.abs(Math.sin(s / 11 + i)) * 7 : 0)})`);
    });
    const look = s => { const k = svgEl.getBoundingClientRect().width / MAP.w; box.scrollTop = road.getPointAtLength(s).y * k - box.clientHeight * .58; };
    const from = atY(node(S.shown).y), to = atY(node(S.level).y);
    put(from); look(from);
    if (S.shown !== S.level) {
      const ms = calm ? 1 : Math.min(2600, 700 + Math.abs(to - from) * 6);
      let t0;
      const step = now => {
        t0 ??= now;
        const k = Math.min(1, (now - t0) / ms), s = from + (to - from) * (k < .5 ? 2 * k * k : 1 - 2 * (1 - k) ** 2);
        put(s, k < 1); look(s);
        if (k < 1) walk = requestAnimationFrame(step);
      };
      walk = requestAnimationFrame(step);
      S.shown = S.level; save();
    }
  };

  const brief = () => {
    const p = cfg.places[BT.placeOf(S.level)], boss = BT.isBoss(S.level);
    const m = modal(`${boss ? `<div style="height:150px;display:grid;place-items:center"><div style="width:112px">${art.svg(p.boss)}</div></div><h2>${t(p.boss)}</h2><p><b>„${t(p.boss + 'Says')}“</b></p>` : `<h2>${t('level', { n: S.level + 1 })}</h2>`}
      <div class="hearts" aria-label="${t('lives', { n: p.lives })}">${icon.heart().repeat(p.lives)}</div><p>${t('levelInfo', { n: p.need, l: p.lives })}${S.level % PER ? ' ' + t('lossInfo', { b: Math.min(p.back, S.level % PER) }) : ''}</p>
      <button class="big" id="s">${t('start')}</button><button class="plain" id="x">${t('close')}</button>`);
    m.on('#s', () => play());
    m.on('#x', () => m.el.remove());
  };

  // ---------- ლეველი ----------
  const play = () => {
    const level = S.level, p = paint(level), boss = BT.isBoss(level);
    let lives = p.lives, solved = 0, queue = [];
    const nextType = () => { if (!queue.length) queue = puzzles.shuffle(cfg.types); return queue.pop(); };

    screen('play', `<div class="stage">${art.scene(p.id)}<div class="team">${team().map(c => art.svg(c)).join('')}</div>${boss ? `<div class="foe"><div class="hp"><i></i></div>${art.svg(p.boss)}</div>` : ''}</div>
      <div class="top"><button class="round" id="q" aria-label="${t('toMap')}">${icon.back}</button><span class="sp"></span><span class="chip hearts" id="hh"></span></div><section class="card" id="card"></section>`);
    let paused = null; // გასვლის კითხვისას ტაიმერი ჩერდება
    on('#q', () => {
      if ($('.sheet')) return;
      const resume = paused?.();
      const m = modal(`<h2>${t('leaveAsk')}</h2><button class="plain" id="n">${t('stay')}</button><button class="plain danger" id="y">${t('leave')}</button>`);
      m.on('#n', () => { m.el.remove(); resume?.(); });
      m.on('#y', map);
    });
    const hud = () => {
      $('#hh').innerHTML = Array.from({ length: p.lives }, (_, i) => icon.heart(i >= lives)).join('');
      $('#hh').setAttribute('aria-label', t('lives', { n: lives }));
      if (boss) $('.hp i').style.width = (1 - solved / p.need) * 100 + '%';
    };
    // დროის ზოლი, რომლის შეჩერებაც შეიძლება
    const countdown = (secs, end) => {
      const bar = $('.bar i');
      let left = secs * 1000, t0, id;
      const run = () => {
        t0 = performance.now();
        bar.style.transition = 'none'; bar.style.transform = `scaleX(${left / secs / 1000})`; bar.offsetWidth;
        bar.style.transition = `transform ${left}ms linear`; bar.style.transform = 'scaleX(0)';
        id = timer = setTimeout(() => { paused = null; end(); }, left);
      };
      paused = () => { clearTimeout(id); left = Math.max(300, left - (performance.now() - t0)); bar.style.transform = getComputedStyle(bar).transform; bar.style.transition = 'none'; return run; };
      run();
    };

    const ask = () => {
      const type = nextType(), z = puzzles.make(type, p.tier, S.used);
      save(); hud();
      const card = $('#card');
      card.scrollTop = 0;
      const meta = `<div class="meta"><span>${t('t_' + type)}</span><span>${t('solved', { n: solved, m: p.need })}</span></div>`;
      const question = () => {
        const long = z.options.some(o => o.length > 7);
        card.innerHTML = `${meta}${type === 'math' ? '<div class="bar"><i></i></div>' : ''}<h2>${esc(z.q)}</h2>${z.show ? `<div class="show ${z.text ? 'txt' : ''}">${esc(z.show)}</div>` : ''}
          <div class="opts">${z.options.map((o, i) => `<button data-i="${i}" class="${long ? '' : 'xl'}">${esc(o)}</button>`).join('')}</div>`;
        on('.opts button', e => reply(+e.currentTarget.dataset.i));
        if (type === 'math') countdown(p.mathTime, () => reply(-1));
      };
      const reply = i => {
        clearTimeout(timer);
        if (i >= 0) paused?.();
        paused = null;
        $('.modal')?.remove();
        const ok = i === z.answer, btns = app.querySelectorAll('.opts button');
        btns.forEach(b => b.disabled = true);
        btns[z.answer].classList.add('ok');
        if (ok) {
          solved++; S.score += cfg.pointsPerAnswer; sfx.good();
          $('.team').classList.add('joy');
          $('.foe .ch')?.classList.add('hit');
          $('.stage').insertAdjacentHTML('beforeend', `<b class="plus">+${cfg.pointsPerAnswer}</b>`);
        } else {
          if (i >= 0) btns[i].classList.add('no');
          lives--; sfx.bad(); $('.team').classList.add('hit');
        }
        const won = solved === p.need, dead = lives === 0;
        // შედეგი მაშინვე ინახება, რომ გვერდის განახლებამ არაფერი შეცვალოს
        if (won) S.level = Math.min(level + 1, BT.totalLevels() - 1);
        if (won && boss && !S.friends.includes(p.friend)) S.friends.push(p.friend);
        if (won && level === BT.totalLevels() - 1) S.done = true;
        if (dead) S.level = BT.levelAfterLoss(level);
        save(); hud();
        app.firstChild.classList.add('answered');
        btns.forEach((b, j) => { if (j !== z.answer && j !== i) b.hidden = true; });
        // შედეგი შეკითხვის ქვემოთ ჩნდება და არაფერს ფარავს
        $('#card').insertAdjacentHTML('beforeend', `<div class="sheet ${ok ? '' : 'bad'}" role="status"><h2>${t(ok ? 'right' : i < 0 ? 'timeout' : 'wrong')}</h2>
          ${ok ? '' : `<p><b>${esc(t('answerIs', { a: z.options[z.answer] }))}</b></p>`}<p>${esc(z.why)}</p><button class="big" id="nx">${t('next')}</button></div>`);
        $('#nx').focus({ preventScroll: true });
        on('#nx', () => {
          app.firstChild.classList.remove('answered'); $('.sheet').remove(); $('.plus')?.remove();
          $('.team').className = 'team'; $('.foe .ch')?.classList.remove('hit');
          won ? victory() : dead ? defeat() : ask();
        });
      };
      if (!z.look) return question();
      card.innerHTML = `${meta}<h2>${t('qLook')}</h2><button class="big" id="rd">${t('ready')}</button>`;
      on('#rd', () => {
        card.innerHTML = `${meta}<div class="bar"><i></i></div><h2>${t('qLook')}</h2><div class="look">${z.look.map((e, i) => `<span style="animation-delay:${i * .08}s">${e}</span>`).join('')}</div>`;
        countdown(z.seconds, question);
      });
    };

    const victory = () => {
      const pts = t('gained', { n: p.need * cfg.pointsPerAnswer });
      if (!boss) return tale(p.id, team(), t('levelWon'), pts, t('toMap'), map, true);
      if (S.done) return tale(p.id, team().filter(c => c !== 'mia'), t('bossWon'), pts, t('next'), finale, true);
      tale(p.id, team().filter(c => c !== p.friend), t('bossWon'), pts, t('next'), () =>
        tale(p.id, ['niko', p.friend], t('newFriend', { n: t(p.friend) }), t(p.friend + 'Meets'), t('toMap'), map, true), true);
    };
    const defeat = () => tale(p.id, team(), t('lost'), S.level === level ? t('lostSame') : S.level === 0 ? t('lostFirst') : t('lostText', { n: S.level + 1 }), t('toMap'), map);
    ask();
  };

  document.body.insertAdjacentHTML('afterbegin', art.sprite());
  home();
  if ('serviceWorker' in navigator && window.self === window.top && /^https?:$/.test(location.protocol))
    navigator.serviceWorker.register('sw.js').catch(() => {});
}
