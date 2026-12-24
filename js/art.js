// ნახატები. პერსონაჟები და ბოსები 100×130 ჩარჩოშია, სცენები კი 600×300-ში.
BT.art = (() => {
  const eye = (x, y, r = 3.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1d1a2b"/><circle cx="${x - 1}" cy="${y - 1.2}" r="${r * .35}" fill="#fff"/>`;
  const smile = (x, y, w = 7) => `<path d="M${x - w} ${y}q${w} ${w} ${w * 2} 0" fill="none" stroke="#1d1a2b" stroke-width="2.4" stroke-linecap="round"/>`;
  const legs = (skin, shoe) => `<path d="M42 98v20M58 98v20" stroke="${skin}" stroke-width="8"/><path d="M34 124q0-8 9-8h4v8zM53 124v-8h4q9 0 9 8z" fill="${shoe}"/>`;

  const chars = {
    niko: `<path d="M24 66q-6 26 8 30l8-2V64z" fill="#a8371f"/>${legs('#f2b98c', '#5b2f1c')}
      <path d="M33 92h34l2 14H53l-3-6-3 6H31z" fill="#2c4a7c"/><path d="M34 64q16-8 32 0l3 32H31z" fill="#ffc531"/><path d="M56 61q7 1 10 3l3 32H57z" fill="#e79a12"/>
      <path d="M35 68L25 86M65 68l12-10" stroke="#f2b98c" stroke-width="7.5" stroke-linecap="round"/><path d="M40 62v30M60 62v30" stroke="#a8371f" stroke-width="4"/>
      <circle cx="50" cy="40" r="23" fill="#f8c79c"/><path d="M58 18.500a23 23 0 0 1 0 43q12-20 0-43z" fill="#e8a878"/><circle cx="27.500" cy="43" r="5" fill="#f2b98c"/><circle cx="72.500" cy="43" r="5" fill="#e8a878"/>
      <path d="M26 38q-2-24 24-24t24 24q-6-9-13-10-3 5-10 3-14-2-25 7z" fill="#5a3018"/><path d="M27 25q4-17 23-17t23 17q-23-8-46 0z" fill="#2f8f5b"/><path d="M20 27q30-12 60 0-30-5-60 0z" fill="#1f6a42"/>
      ${eye(41, 42)}${eye(59, 42)}${smile(50, 50)}<circle cx="35" cy="50" r="3.500" fill="#f29a7a"/><circle cx="65" cy="50" r="3.500" fill="#e58a6a"/>`,
    mia: `<path d="M24 40q-10 22-4 40l8-4 2-34zM76 40q10 22 4 40l-8-4-2-34z" fill="#7a2a1b"/><circle cx="23" cy="77" r="4" fill="#26c0c7"/><circle cx="77" cy="77" r="4" fill="#26c0c7"/>
      ${legs('#f2b98c', '#fff')}<path d="M37 64q13-6 26 0l11 40H26z" fill="#e8385f"/><path d="M56 61l7 3 11 40H60z" fill="#bd2148"/><path d="M36 68L25 84M64 68l13-8" stroke="#f2b98c" stroke-width="7" stroke-linecap="round"/>
      <circle cx="50" cy="40" r="23" fill="#f8c79c"/><path d="M58 18.500a23 23 0 0 1 0 43q12-20 0-43z" fill="#e8a878"/><path d="M26 44q-4-32 24-32t24 32q-4-14-16-18-14 10-32 18z" fill="#97371f"/>
      ${eye(41, 43)}${eye(59, 43)}${smile(50, 50)}<path d="M36 38l5-2M64 38l-5-2" stroke="#1d1a2b" stroke-width="1.800"/><circle cx="35" cy="51" r="3.500" fill="#f29a7a"/><circle cx="65" cy="51" r="3.500" fill="#e58a6a"/>`,
    kiki: `<path d="M66 104q26 4 22-20-2-10-10-6" fill="none" stroke="#6b3a1e" stroke-width="6" stroke-linecap="round"/><path d="M40 100l-4 20M60 100l4 20" stroke="#6b3a1e" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="50" cy="88" rx="20" ry="23" fill="#8a4d28"/><ellipse cx="49" cy="91" rx="12" ry="16" fill="#f0c491"/><path d="M34 78L20 62M66 78l12 14" stroke="#8a4d28" stroke-width="8" stroke-linecap="round"/>
      <circle cx="24" cy="46" r="10" fill="#8a4d28"/><circle cx="24" cy="46" r="5.500" fill="#f0c491"/><circle cx="76" cy="46" r="10" fill="#6b3a1e"/><circle cx="76" cy="46" r="5.500" fill="#dba873"/>
      <circle cx="50" cy="45" r="25" fill="#8a4d28"/><path d="M58 21a25 25 0 0 1 0 48q14-22 0-48z" fill="#6b3a1e"/><path d="M50 37q-6-9-14-3t0 16q-4 14 14 15 18-1 14-15 8-10 0-16t-14 3z" fill="#f0c491"/>
      <path d="M46 21q2-9 9-8-5 3-3 8z" fill="#6b3a1e"/>${eye(42, 43)}${eye(58, 43)}<path d="M41 54q9 11 18 0z" fill="#8c2230"/>`,
    turbo: `<path d="M32 104v14M66 104v14" stroke="#4f9a3b" stroke-width="13" stroke-linecap="round"/><path d="M80 98l10 5-11 3z" fill="#4f9a3b"/>
      <path d="M22 100q0-34 32-34t30 34z" fill="#c9721d"/><path d="M62 67q22 6 22 33H66q4-18-4-33z" fill="#9a4f10"/><path d="M38 72l-6 26M54 67v31M70 72l5 26M27 84h54" stroke="#7c3d0a" stroke-width="2.500"/><path d="M20 98h66v8H20z" fill="#f2d98f"/>
      <path d="M34 92q-14-4-12-30" stroke="#6bbf4e" stroke-width="13" fill="none"/><circle cx="30" cy="46" r="21" fill="#7dd05c"/><path d="M36 26a21 21 0 0 1 0 40q11-20 0-40z" fill="#4f9a3b"/>
      <path d="M9 42q0-22 21-22t21 22q-21-7-42 0z" fill="#e23b2e"/><path d="M25 21h9v18h-9z" fill="#fff"/><path d="M9 43q21-7 42 0" stroke="#8c1d14" stroke-width="3" fill="none"/>${eye(23, 49)}${eye(38, 49)}${smile(30, 56, 6)}`,
    bimi: `<path d="M72 92q18-4 16-22" stroke="#d98a3a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M38 96v24M62 96v24" stroke="#f0ad5c" stroke-width="11" stroke-linecap="round"/>
      <path d="M30 78q20-16 40 0l4 30H26z" fill="#f0ad5c"/><path d="M58 70q8 2 12 8l4 30H60z" fill="#d98a3a"/><path d="M40 74q10-5 20 0l-3 26H43z" fill="#fff4e2"/>
      <circle cx="50" cy="46" r="25" fill="#f0ad5c"/><path d="M58 22a25 25 0 0 1 0 48q14-22 0-48z" fill="#d98a3a"/><path d="M30 28q-18-4-16 18 2 16 12 14 2-18 4-32zM70 28q18-4 16 18-2 16-12 14-2-18-4-32z" fill="#7a4420"/>
      <ellipse cx="50" cy="56" rx="14" ry="11" fill="#fff4e2"/><path d="M44 50q6-4 12 0-2 7-6 7t-6-7z" fill="#1d1a2b"/><path d="M46 61q4 11 8 0z" fill="#ea5a6d"/>${eye(39, 42)}${eye(61, 42)}<path d="M33 71q17 8 34 0v7q-17 8-34 0z" fill="#1f8fc4"/><circle cx="50" cy="80" r="4.500" fill="#ffd23f"/>`,
    snake: `<path d="M14 116q0-20 36-20t36 20-36 12-36-12z" fill="#7a2fa0"/><path d="M22 100q0-16 28-16t28 16-28 11-28-11z" fill="#9a45c4"/><path d="M42 94Q22 74 44 56" stroke="#9a45c4" stroke-width="19" fill="none"/><path d="M47 92Q30 74 48 60" stroke="#f3d34a" stroke-width="6" fill="none"/>
      <path d="M24 38q0-26 30-26t32 24q0 20-30 22T24 38z" fill="#b25adb"/><path d="M60 12q26 2 26 24 0 18-22 21 14-24-4-45z" fill="#8a38b4"/><circle cx="43" cy="32" r="8" fill="#fff"/><circle cx="67" cy="32" r="8" fill="#fff"/><path d="M43 26v12M67 26v12" stroke="#1d1a2b" stroke-width="4" stroke-linecap="round"/>
      <path d="M32 21l17 6M78 21l-17 6" stroke="#4e1a6a" stroke-width="4" stroke-linecap="round"/><path d="M38 46q17 9 34 0" stroke="#4e1a6a" stroke-width="3" fill="none"/><path d="M55 50v14l-5 6M55 64l5 6" stroke="#e5324b" stroke-width="3" fill="none"/>`,
    croc: `<path d="M74 100q26 8 22-18-12 6-24 2z" fill="#2f7a3a"/><path d="M36 106v14M66 106v14" stroke="#2f7a3a" stroke-width="14" stroke-linecap="round"/><path d="M26 70q24-14 50 0l2 40H24z" fill="#45a04d"/><path d="M34 74q16-7 30 0l2 34H32z" fill="#d9e58a"/>
      <path d="M28 78L12 92M74 78l14 10" stroke="#45a04d" stroke-width="10" stroke-linecap="round"/><circle cx="34" cy="20" r="11" fill="#45a04d"/><circle cx="66" cy="20" r="11" fill="#2f7a3a"/><path d="M20 28q30-14 60 0l6 26q-36 20-72 0z" fill="#53b45b"/><path d="M62 22q12 1 18 6l6 26q-8 6-18 8 6-22-6-40z" fill="#368a43"/>
      <circle cx="34" cy="20" r="6" fill="#fff"/><circle cx="66" cy="20" r="6" fill="#fff"/>${eye(35, 21, 3)}${eye(65, 21, 3)}<path d="M24 9l18 6M76 9l-18 6" stroke="#174a22" stroke-width="4" stroke-linecap="round"/>
      <path d="M14 52q36 18 72 0-4 14-36 16-32-2-36-16z" fill="#7a1f2c"/><path d="M20 55l5 8 5-5 5 8 6-6 6 7 6-7 6 7 5-7 6 5 5-9" fill="#fff"/><circle cx="43" cy="38" r="2.500" fill="#174a22"/><circle cx="57" cy="38" r="2.500" fill="#174a22"/>`,
    fox: `<path d="M68 108q34 2 26-36-4 10-14 10-10 6-16 18z" fill="#e8641c"/><path d="M94 72q4 14 0 22-8-2-8-12z" fill="#fff"/><path d="M40 98v22M60 98v22" stroke="#5a2a14" stroke-width="10" stroke-linecap="round"/><path d="M32 70q18-10 36 0l5 38H27z" fill="#234a63"/><path d="M58 66q8 1 10 4l5 38H60z" fill="#15313f"/><path d="M42 68l8 12 8-12z" fill="#fff"/>
      <path d="M34 76L20 90M66 76l12-12" stroke="#e8641c" stroke-width="8" stroke-linecap="round"/><path d="M20 40L18 6l22 14h20L82 6l-2 34q-4 22-30 30-26-8-30-30z" fill="#f47a2a"/><path d="M60 20L82 6l-2 34q-4 22-30 30 18-22 10-50z" fill="#d25a12"/><path d="M23 14l2 14 8-7zM77 14l-2 14-8-7z" fill="#5a2a14"/>
      <path d="M21 44q18-2 29 14 11-16 29-14-6 19-29 26-23-7-29-26z" fill="#fff"/><path d="M30 40q8-8 14 1M56 41q6-9 14-1" stroke="#1d1a2b" stroke-width="3.500" fill="none" stroke-linecap="round"/><circle cx="38" cy="41" r="3" fill="#1d1a2b"/><circle cx="62" cy="41" r="3" fill="#1d1a2b"/><path d="M45 61h10l-5 6z" fill="#1d1a2b"/>`,
    robot: `<path d="M38 100v18M62 100v18" stroke="#5e6b85" stroke-width="9"/><path d="M26 118h20v8H26zM54 118h20v8H54z" fill="#39435a"/><rect x="26" y="62" width="48" height="42" rx="7" fill="#aab8d2"/><path d="M60 62h7q7 0 7 7v28q0 7-7 7h-7z" fill="#7d8ba8"/>
      <rect x="35" y="70" width="28" height="18" rx="3" fill="#1c2438"/><path d="M38 79h5l3-6 5 12 3-6h6" stroke="#43f0a8" stroke-width="2" fill="none"/><circle cx="39" cy="96" r="3" fill="#ff5470"/><circle cx="49" cy="96" r="3" fill="#ffd23f"/><path d="M26 72L10 84M74 72l16-10" stroke="#5e6b85" stroke-width="8" stroke-linecap="round"/><path d="M5 80l8-2 3 9-8 4zM86 54l10 2-1 10-8 1z" fill="#39435a"/>
      <path d="M50 20V8" stroke="#5e6b85" stroke-width="4"/><circle cx="50" cy="7" r="5" fill="#ff5470"/><rect x="20" y="18" width="60" height="40" rx="10" fill="#c5d1e6"/><path d="M64 18h6q10 0 10 10v20q0 10-10 10h-6z" fill="#93a2bf"/><rect x="26" y="26" width="48" height="17" rx="8" fill="#1c2438"/><path d="M33 31l12 5-12 4zM67 31l-12 5 12 4z" fill="#ff5470"/><path d="M34 51h32M42 48v6M50 48v6M58 48v6" stroke="#39435a" stroke-width="2.500"/>`
  };
  const svg = (id, cls = '') => `<svg class="ch ${cls}" viewBox="0 0 100 130" aria-hidden="true"><use href="#c-${id}"/></svg>`;

  // დეკორაციები (x, y მიწასთან; s ზომა)
  const at = (x, y, s, inner) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
  const deco = {
    palm: (x, y, s = 1) => at(x, y, s, `<ellipse cx="6" cy="2" rx="28" ry="6" fill="#000" opacity=".18"/><path d="M-6 0Q2-50-4-96l9-2Q14-50 8 0z" fill="#7a4a22"/><path d="M3 0Q9-50 2-98l3 0Q14-50 8 0z" fill="#573113"/><path d="M0-96Q-44-122-64-78-34-98 0-94zM2-96Q46-126 68-80 36-100 2-92zM0-98Q-22-146-56-128-20-122 0-94zM2-98Q22-148 58-128 22-122 2-94z" fill="#2ea35a"/><path d="M2-96Q46-126 68-80 40-104 2-96zM0-96Q-44-122-64-78-40-108 0-96z" fill="#14693a"/>`),
    leaf: (x, y, s = 1, c = '#1f8a4c', d = '#0f5a31') => at(x, y, s, `<path d="M0 0Q-50-20-46-70-8-60 0 0zM0 0Q50-20 46-70 8-60 0 0z" fill="${c}"/><path d="M0 0Q-18-50 0-92 20-50 0 0z" fill="${d}"/>`),
    tree: (x, y, s = 1, c = '#4aa84a', d = '#2f7f38') => at(x, y, s, `<ellipse cx="6" cy="2" rx="30" ry="6" fill="#000" opacity=".16"/><path d="M-6 0v-40h12V0z" fill="#7a4a22"/><circle cx="0" cy="-62" r="32" fill="${c}"/><path d="M12-92a32 32 0 0 1 0 60q14-30 0-60z" fill="${d}"/><circle cx="-10" cy="-72" r="7" fill="#fff" opacity=".18"/>`),
    house: (x, y, s = 1, c = '#fff0d2', r = '#c23b22') => at(x, y, s, `<ellipse cx="6" cy="2" rx="46" ry="6" fill="#000" opacity=".16"/><path d="M-34 0v-42h68V0z" fill="${c}"/><path d="M16-42h18V0H16z" fill="#000" opacity=".12"/><path d="M-44-40L0-78l44 38z" fill="${r}"/><path d="M0-78l44 38H18z" fill="#000" opacity=".18"/><path d="M-8 0v-24H8V0z" fill="#6b3a1e"/><path d="M-28-32h12v12h-12zM18-32h10v12H18z" fill="#6fc3e8"/>`),
    tower: (x, y, w, h, c, lit = '#ffd77a') => { let win = ''; for (let j = 0; j < Math.floor(h / 26) - 1; j++) for (let i = 0; i < Math.floor(w / 18); i++) if ((i * 7 + j * 5 + w) % 4) win += `<rect x="${x + 7 + i * 18}" y="${y - h + 14 + j * 26}" width="8" height="12" fill="${lit}"/>`; return `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${c}"/><rect x="${x + w * .72}" y="${y - h}" width="${w * .28}" height="${h}" fill="#000" opacity=".16"/>${win}`; },
    rock: (x, y, s = 1) => at(x, y, s, `<path d="M-26 0Q-24-24-4-26 22-24 26 0z" fill="#8d9aa3"/><path d="M-4-26Q22-24 26 0H8Q12-16-4-26z" fill="#66737c"/>`),
    reed: (x, y, s = 1) => at(x, y, s, `<path d="M-8 0q-2-30-8-46M0 0v-60M8 0q2-26 10-40" stroke="#3c8a45" stroke-width="4" fill="none"/><path d="M-3-74h6v20h-6zM-19-60h6v18h-6z" fill="#7a4420"/>`),
    lamp: (x, y, s = 1) => at(x, y, s, `<circle cx="0" cy="-76" r="24" fill="#ffe08a" opacity=".22"/><path d="M-3 0v-66h6V0z" fill="#1e1845"/><circle cx="0" cy="-76" r="10" fill="#ffe9a8"/>`),
    hay: (x, y, s = 1) => at(x, y, s, `<path d="M-24 0q-2-40 24-46 26 6 24 46z" fill="#f0c04a"/><path d="M0-46q26 6 24 46H10q4-28-10-46z" fill="#cc9422"/>`)
  };
  const D = deco;
  const cloud = (x, y, s, o = .8) => at(x, y, s, `<path d="M-40 0q-14-22 10-26 8-22 30-12 24-8 26 14 22 4 10 24z" fill="#fff" opacity="${o}"/>`);

  const scenes = {
    jungle: () => `<linearGradient id="sj" x2="0" y2="1"><stop stop-color="#fbe28a"/><stop offset="1" stop-color="#7fd08a"/></linearGradient><rect width="600" height="300" fill="url(#sj)"/><circle cx="430" cy="70" r="38" fill="#fff6cf"/>
      <path d="M0 170q80-70 160-30t170-20 270 30v150H0z" fill="#58b274"/><path d="M0 200q120-60 240-14t360-20v134H0z" fill="#2f8f55"/>${D.palm(70, 250, 1.3)}${D.palm(540, 252, 1.45)}${D.palm(170, 236, .8)}<path d="M0 244q300-26 600 0v56H0z" fill="#1c6b3f"/><path d="M0 262q300-20 600 0v38H0z" fill="#b98548"/>${D.leaf(8, 300, 1.1)}${D.leaf(596, 300, 1.1)}`,
    river: () => `<linearGradient id="sr" x2="0" y2="1"><stop stop-color="#8fdcf2"/><stop offset="1" stop-color="#e2f7ea"/></linearGradient><rect width="600" height="300" fill="url(#sr)"/>${cloud(130, 70, 1.2)}${cloud(430, 50, 1)}<path d="M0 150l90-70 80 60 90-90 110 100 90-50 140 60v90H0z" fill="#9accd6"/>
      <path d="M0 172q300-40 600 0v60H0z" fill="#5fb26a"/>${D.tree(60, 196, .9)}${D.tree(520, 194, 1)}<path d="M0 194h600v106H0z" fill="#1f9cc4"/><path d="M30 212h70M200 206h110M420 214h90M100 290h90M340 292h120" stroke="#8be0f2" stroke-width="4" stroke-linecap="round"/><path d="M0 244h600v24H0z" fill="#a8672e"/><path d="M0 268h600v8H0z" fill="#6f3e17"/>${Array.from({ length: 13 }, (_, i) => `<path d="M${i * 48 + 10} 244v24" stroke="#6f3e17" stroke-width="3"/>`).join('')}${D.reed(20, 300, 1)}${D.reed(575, 300, 1.1)}`,
    village: () => `<linearGradient id="sv" x2="0" y2="1"><stop stop-color="#ffb35c"/><stop offset="1" stop-color="#ffe9b0"/></linearGradient><rect width="600" height="300" fill="url(#sv)"/><circle cx="300" cy="120" r="44" fill="#fff3c4"/>${cloud(110, 60, 1, .6)}<path d="M0 170q150-70 300-20t300-20v170H0z" fill="#d9a441"/><path d="M0 204q160-40 320-8t280-14v118H0z" fill="#8fae3c"/>
      ${D.house(90, 236, 1.15)}${D.house(505, 232, 1.2, '#ffe1c4', '#2f6f8f')}${D.tree(180, 226, .7, '#7fae34', '#5c8a20')}${D.hay(420, 236, .7)}<path d="M0 240q300-22 600 0v60H0z" fill="#c98f4c"/><path d="M0 284q300-14 600 0v16H0z" fill="#9c6528"/>`,
    city: () => `<linearGradient id="sc" x2="0" y2="1"><stop stop-color="#3a2a86"/><stop offset="1" stop-color="#f0719a"/></linearGradient><rect width="600" height="300" fill="url(#sc)"/><circle cx="470" cy="60" r="28" fill="#fff1d0"/>${D.tower(20, 250, 60, 150, '#6a4aa8')}${D.tower(110, 250, 50, 200, '#5b3f9c')}${D.tower(400, 250, 60, 170, '#6a4aa8')}${D.tower(520, 250, 64, 210, '#5b3f9c')}
      ${D.tower(-10, 250, 54, 90, '#33246f')}${D.tower(70, 250, 72, 124, '#3d2c80')}${D.tower(170, 250, 54, 84, '#33246f')}${D.tower(450, 250, 72, 110, '#3d2c80')}${D.tower(560, 250, 60, 130, '#33246f')}<path d="M0 240h600v60H0z" fill="#241a54"/><path d="M0 240h600v8H0z" fill="#8a79c9"/>${D.lamp(230, 244, 1)}${D.lamp(400, 244, 1)}`
  };
  const scene = id => `<svg class="scene" viewBox="0 0 600 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${scenes[id]()}</svg>`;

  // მთავარი ეკრანი: ჯუნგლიდან შორს ქალაქი ჩანს
  const skyline = [[96, 40, 60], [128, 34, 104], [160, 30, 78], [186, 36, 140], [220, 30, 92], [248, 38, 116], [284, 30, 64]];
  const posterWide = () => `<svg class="scene wide" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <linearGradient id="hw" x2="0" y2="1"><stop stop-color="#ffcf4d"/><stop offset=".62" stop-color="#ff9d5c"/></linearGradient><rect width="1200" height="700" fill="url(#hw)"/><circle cx="800" cy="220" r="130" fill="#fff0b8"/>${cloud(150, 120, 1.3, .55)}${cloud(560, 90, 1, .55)}${cloud(1050, 150, 1.3, .55)}
    ${skyline.map(([x, w, h]) => `<rect x="${800 + (x - 205) * 1.5}" y="${330 - h * 1.1}" width="${w * 1.5}" height="${h * 1.4}" fill="${h > 90 ? '#c4577a' : '#a8416a'}"/>`).join('')}
    <path d="M0 330q300-60 600-10t600-14v394H0z" fill="#e0913f"/><path d="M0 380q280-60 600-12t600-20v352H0z" fill="#78a83c"/><path d="M-10 420q330 44 610-4t620-6v54q-330-30-610 8t-620 2z" fill="#29a5c8"/><path d="M0 468q300 30 600-6t600-2v240H0z" fill="#2f8f55"/>
    <path d="M790 458q70 40 0 90t-10 152h190q-90-80-60-140t-70-104z" fill="#d9a35c"/>${D.palm(610, 560, 1.5)}${D.palm(1100, 570, 1.8)}${D.palm(40, 560, 1.3)}<path d="M0 600q220-50 420 30t200 70H0zM1200 580q-150-20-190 40t-40 80h230z" fill="#14693a"/>
    ${[[30, 1.6], [180, 1.2], [420, 1], [1060, 1.2], [1180, 1.7]].map(([x, s], i) => D.leaf(x, 706, s, i % 2 ? '#26995c' : '#1c7a4c', i % 2 ? '#0f5a31' : '#0b4a2c')).join('')}</svg>`;
  const poster = () => posterWide() + `<svg class="scene tall" viewBox="0 0 400 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <linearGradient id="hp" x2="0" y2="1"><stop stop-color="#ffcf4d"/><stop offset=".62" stop-color="#ff9d5c"/></linearGradient><rect width="400" height="800" fill="url(#hp)"/><circle cx="200" cy="360" r="96" fill="#fff0b8"/>${cloud(70, 280, 1, .55)}${cloud(330, 250, .8, .55)}
    ${skyline.map(([x, w, h]) => `<rect x="${x}" y="${456 - h * .72}" width="${w}" height="${h}" fill="${h > 90 ? "#c4577a" : "#a8416a"}"/>`).join('')}
    <path d="M0 450q100-34 200-6t200-12v368H0z" fill="#e0913f"/><path d="M0 490q90-40 200-8t200-16v334H0z" fill="#78a83c"/><path d="M-10 540q120 24 210-6t210-6v44q-110-18-210 10t-210 0z" fill="#29a5c8"/><path d="M0 572q100 22 200-6t200 0v234H0z" fill="#2f8f55"/>
    <path d="M190 566q36 40-6 90t10 144h90q-60-70-26-140t-44-96z" fill="#d9a35c"/>${D.palm(50, 660, 1.5)}${D.palm(362, 650, 1.6)}<path d="M0 690q90-30 150 20t60 90H0zM400 690q-70-20-110 30t-30 80h140z" fill="#14693a"/>
    ${D.leaf(20, 800, 1.5, '#1c7a4c', '#0b4a2c')}${D.leaf(385, 800, 1.5, '#1c7a4c', '#0b4a2c')}${D.leaf(110, 812, 1, '#26995c', '#0f5a31')}${D.leaf(300, 812, 1, '#26995c', '#0f5a31')}</svg>`;

  // რუკა: 400 სიგანე, ქვემოდან (ჯუნგლი) ზემოთ (ქალაქი)
  const MAP = { w: 400, h: 2760, gap: 124, bottom: 2560 };
  const node = i => ({ x: 200 + 104 * Math.sin(i * 1.18 + .5), y: MAP.bottom - i * MAP.gap });
  const pathD = n => {
    const p = [{ x: 90, y: MAP.h - 20 }, { x: 170, y: MAP.bottom + 90 }];
    for (let i = 0; i < n; i++) p.push(node(i));
    p.push({ x: 200, y: node(n - 1).y - 80 });
    let d = `M${p[0].x} ${p[0].y}`;
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      d += `C${b.x + (c.x - a.x) / 6} ${b.y + (c.y - a.y) / 6} ${c.x - (e.x - b.x) / 6} ${c.y - (e.y - b.y) / 6} ${c.x} ${c.y}`;
    }
    return d;
  };
  const mapBg = () => {
    const edge = i => node(i).y + MAP.gap / 2; // სადაც i-ური ლეველის ზონა იწყება
    const r = edge(5), v = edge(10), c = edge(15);
    // ყველაფერი -1200-დან 1600-მდე იხატება, რომ ლეპტოპზე გვერდებიც სავსე იყოს
    const wave = (y, amp, back = '') => `M-1200 ${y}q100 ${-amp} 200 0${'t200 0'.repeat(13)}${back}`;
    const zone = (y, col, to) => `<path d="${wave(y, 34)}V${to}H-1200z" fill="${col}"/>`;
    const hill = (y, h, col, to) => `<path d="M-1200 ${y}q200 ${-h} 400 0${`q200 ${-h} 400 0`.repeat(6)}V${to}H-1200z" fill="${col}"/>`;
    const side = i => node(i).x > 200 ? 1 : -1;
    let out = `<rect x="-1200" y="-20" width="2800" height="${c + 60}" fill="#4a3a9e"/><rect x="-1200" y="-20" width="2800" height="${c - 180}" fill="#3a2c86"/>`;
    // ქალაქი
    for (let i = 19; i >= 15; i--) { const y = node(i).y + 40, s = side(i); out += s > 0 ? D.tower(8, y, 62, 96 + i % 3 * 22, '#2b2068') + D.tower(76, y + 8, 46, 64 + i % 2 * 24, '#5d48b8') : D.tower(330, y, 62, 96 + i % 3 * 22, '#2b2068') + D.tower(278, y + 8, 46, 64 + i % 2 * 24, '#5d48b8'); }
    // სოფელი
    out += zone(c, '#e0ae4e', v + 40) + hill(c + 210, 60, '#c9cf55', c + 330) + hill(c + 350, 60, '#e0ae4e', v + 40);
    for (let i = 14; i >= 10; i--) { const y = node(i).y + 36, x = side(i) > 0 ? 62 : 338; out += i % 2 ? D.house(x, y, 1, '#fff0d2', i % 3 ? '#c23b22' : '#2f6f8f') : D.tree(x, y, .95, '#7fae34', '#5c8a20') + D.hay(x + (x < 200 ? 56 : -56), y + 8, .6); }
    // მდინარე
    out += zone(v, '#79c26c', r + 40);
    const water = y => `<path d="${wave(y, -34)}v62${"q-100 34-200 0q-100-34-200 0".repeat(7)}z" fill="#1f9cc4"/><path d="M-330 ${y + 30}h60M-160 ${y + 36}h40M480 ${y + 30}h60M690 ${y + 36}h50M20 ${y + 30}h50M130 ${y + 34}h40M300 ${y + 40}h60" stroke="#8be0f2" stroke-width="4" stroke-linecap="round"/>`;
    const w1 = (node(6).y + node(5).y) / 2 - 31, w2 = (node(9).y + node(8).y) / 2 - 31;
    out += water(w1) + water(w2);
    for (const i of [5, 7, 9]) { const x = side(i) > 0 ? 58 : 342, y = node(i).y + 34; out += D.tree(x, y, .9) + D.rock(x + (x < 200 ? 50 : -50), y + 8, .6); }
    out += D.reed(30, w1 - 2, .8) + D.reed(370, w2 - 4, .8) + D.tree(side(6) > 0 ? 52 : 348, node(6).y + 20, .8) + D.tree(side(8) > 0 ? 52 : 348, node(8).y + 40, .8);
    // ჯუნგლი
    out += zone(r, '#1f8049', MAP.h) + hill(r + 250, 70, '#166a3a', MAP.h) + hill(MAP.h - 170, 60, '#0f5730', MAP.h);
    for (let i = 4; i >= 0; i--) { const s = side(i), x = s > 0 ? 56 : 344, y = node(i).y + 44; out += D.palm(x, y, 1) + D.leaf(s > 0 ? 116 : 284, y + 14, .5, '#2ea35a', '#0f5a31'); }
    out += D.leaf(20, MAP.h, 1.3, '#26995c', '#0b4a2c') + D.leaf(385, MAP.h, 1.4, '#26995c', '#0b4a2c') + D.palm(300, MAP.h - 60, 1);
    // გვერდები, რომლებიც მხოლოდ განიერ ეკრანზე ჩანს
    for (let i = 19; i >= 0; i--) for (const [k, x0] of [-60, -190, -330, -480, 460, 590, 730, 880].entries()) {
      const x = x0 + (i * 37 + k * 23) % 46 - 23, y = node(i).y + 30 + (i * 29 + k * 41) % 60, n = i + k;
      if ([w1, w2].some(w => y > w - 12 && y - 20 < w + 90)) continue;
      out += i >= 15 ? D.tower(x - 28, y, 56, 74 + n % 4 * 18, n % 2 ? '#2b2068' : '#5d48b8')
        : i >= 10 ? n % 4 === 0 ? D.house(x, y, .85, '#fff0d2', n % 3 ? '#c23b22' : '#2f6f8f') : n % 4 === 2 ? D.hay(x, y, .7) : D.tree(x, y, .8, '#7fae34', '#5c8a20')
        : i >= 5 ? n % 4 === 1 ? D.rock(x, y, .8) : D.tree(x, y, .75 + n % 3 * .1)
        : n % 3 ? D.palm(x, y, .8 + n % 3 * .15) : D.leaf(x, y, .7, '#2ea35a', '#0f5a31');
    }
    return { out, bridges: [w1, w2], zones: [r, v, c] };
  };
  const sprite = () => `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${Object.entries(chars).map(([k, v]) => `<symbol id="c-${k}" viewBox="0 0 100 130">${v}</symbol>`).join('')}</svg>`;
  return { svg, scene, poster, sprite, MAP, node, pathD, mapBg };
})();
