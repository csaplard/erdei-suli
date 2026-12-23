'use strict';
// ---------- Mentés (csak ezen a készüléken) ----------
const KEY = 'erdei-suli';
const blank = () => ({ name: '', learn: {}, flowers: 0, days: {}, used: 0, last: 0, sleep: 0 });
let S = { v: 1, set: { minutes: 10, sound: true }, misi: blank(), rozi: Object.assign(blank(), { tables: [2, 3, 4], read: {} }) };
try {
  const old = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (old) S = { ...S, ...old, set: { ...S.set, ...old.set }, misi: { ...S.misi, ...old.misi }, rozi: { ...S.rozi, ...old.rozi } };
} catch (e) { /* sérült vagy tiltott tároló: tiszta lappal indul */ }
let canSave = true;
function save() {
  for (const w of ['misi', 'rozi']) S[w].learn = L[w].s;
  try { localStorage.setItem(KEY, JSON.stringify(S)); canSave = true; } catch (e) { canSave = false; }
}
const L = { misi: new Learner(S.misi.learn), rozi: new Learner(S.rozi.learn) };

// ---------- Segédek ----------
const app = document.getElementById('app');
document.getElementById('bg').innerHTML = forest();
const $ = (s, r = app) => r.querySelector(s), $$ = (s, r = app) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const rnd = n => Math.floor(Math.random() * n), one = a => a[rnd(a.length)];
const mix = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = rnd(i--);[a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
// az a/az névelő a kimondott számhoz: az 1, az 5 és az ötvenes számok magánhangzóval kezdődnek
const az = n => (n === 1 || n === 5 || (n >= 50 && n < 60) ? 'az ' : 'a ') + n;
let scr = 0, who = null, playing = false, touched = 0;
function screen(cls, html) { scr++; hush(); app.className = cls; app.innerHTML = html; app.scrollTop = 0; }
function later(ms, fn) { const s = scr; setTimeout(() => s === scr && fn(), ms); }

// ---------- Hang ----------
const TEXT = Object.assign({}, ...Object.values(LINES), ...STORIES.map(s => ({ [s.id]: s.title + '. ' + s.text.flat().join(' ') })));
let sayId = 0, cur = null, last = [];
function hush() { sayId++; if (cur) { cur.pause(); cur = null; } if (window.speechSynthesis) speechSynthesis.cancel(); }
function clip(k) {
  return new Promise(done => {
    const a = new Audio(`audio/${k}.mp3`); cur = a;
    let over = false; const end = () => { if (!over) { over = true; done(); } };
    a.onended = end; a.onpause = end;
    // ha egy hangfájl hiányzik, a tablet saját magyar hangja mondja
    a.onerror = () => {
      if (over || cur !== a || !window.speechSynthesis) return end();
      const u = new SpeechSynthesisUtterance(TEXT[k] || ''); u.lang = 'hu-HU'; u.onend = u.onerror = end; speechSynthesis.speak(u);
    };
    a.play().catch(() => a.error || end());
  });
}
async function say(...keys) {
  hush(); const my = sayId;
  if (!S.set.sound) return;
  for (const k of keys) { if (my !== sayId) return; if (typeof k === 'function') k(); else await clip(k); }
}
const prompt = (...keys) => { last = keys; return say(...keys); };
let ac;
function tone(kind) {
  if (!S.set.sound) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    const seq = { ok: [523, 659, 784], no: [294, 262], tap: [660], end: [523, 659, 784, 1047] }[kind];
    seq.forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * 0.09;
      o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.13, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.26);
    });
  } catch (e) { /* hang nélkül is játszható */ }
}

// ---------- Játékidő ----------
const REST = 30 * MIN;
addEventListener('pointerdown', () => { touched = Date.now(); }, true);
setInterval(() => {
  if (!playing || document.hidden || Date.now() - touched > 60000) return;
  const p = S[who], now = Date.now();
  if (now - p.last > REST) p.used = 0;
  p.last = now; p.used += 1000; p.days[today()] = (p.days[today()] || 0) + 1000;
}, 1000);
addEventListener('visibilitychange', () => { if (document.hidden) { hush(); save(); } });
const tired = w => S.set.minutes > 0 && S[w].used >= S.set.minutes * MIN;
const asleep = w => S[w].sleep > Date.now();

// ---------- Főképernyő ----------
function meadow(n) {
  return `<div class="flowers">${Array.from({ length: Math.min(n, 70) }, (_, i) => {
    const x = (i * 61.8 + 7) % 97, y = (i * 37.3 + 5) % 62, z = 34 + y * 0.35;
    return `<span style="position:absolute;left:${x}%;top:${y}%">${flowerSVG(i, z)}</span>`;
  }).join('')}</div>`;
}
function home() {
  playing = false; who = null; save();
  const door = (w, n, sub) => `<button class="door ${w}" id="door-${w}"><span class="${asleep(w) ? '' : 'wave'}">${drawChar(w, asleep(w) ? 'sleep' : 'happy')}</span><span class="sign">${esc(S[w].name || n)}<small>${asleep(w) ? 'Most pihen' : sub}</small></span></button>`;
  screen('home', `${meadow(S.misi.flowers + S.rozi.flowers)}<div class="top"><h1>Erdei Suli</h1><button class="btn soft round" id="parent" aria-label="Szülőknek">${icon('parent')}</button></div>
    <div class="doors">${door('misi', 'Misi maci', 'Ovisoknak')}${door('rozi', 'Rozi róka', 'Másodikosoknak')}</div>`);
  for (const w of ['misi', 'rozi']) $('#door-' + w).onclick = () => { if (asleep(w)) { tone('tap'); say(w[0] + '_sleep'); } else { who = w; S[w].hi = false; menu(true); } };
  $('#parent').onclick = gate;
}
const GAMES = {
  misi: [['line', '<svg viewBox="0 0 70 40"><path d="M5 25C15 0 25 0 35 20S55 40 65 15" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>', 'Vonalak'],
    ['write', '1 2 3', 'Számírás'], ['count', '🐞🐞', 'Számolás'], ['more', '🍎 &gt; 🍎', 'Több, kevesebb'], ['pattern', '🍄🌻🍄', 'Minták'], ['sound', '🐻 🐷', 'Szavak eleje'],
    ['where', '🌳🐿️', 'Hol van?'], ['path', '🦔 → 🏠', 'Merre menjen?'], ['build', '<svg viewBox="0 0 60 60"><path d="M8 30L30 4 52 30z" fill="#e8563f"/><path d="M13 31H47V58H13z" fill="#f5b82e"/></svg>', 'Építsd meg!']],
  rozi: [['times', '4 · 7', 'Szorzótábla'], ['calc', '36 + 27', 'Számolás százig'], ['story', '🦔 📖', 'Mesék'], ['words', 'j vagy ly', 'Szavak']]
};
const RUN = { line: gLine, write: gWrite, count: gCount, more: gMore, pattern: gPattern, sound: gSound, where: gWhere, path: gPath, build: gBuild, times: gTimes, calc: gCalc, story: shelf, words: gWords };
function menu(hello) {
  playing = false; save();
  screen(`${who}`, `${meadow(S[who].flowers)}<div class="top"><button class="btn soft round" id="back" aria-label="Vissza">${icon('back')}</button></div>
    <div class="menu"><div class="who wave">${drawChar(who)}</div><div class="games">${GAMES[who].map(([id, pic, t]) => `<button class="game" id="g-${id}"><b>${pic}</b>${t}</button>`).join('')}</div></div>`);
  $('#back').onclick = home;
  GAMES[who].forEach(([id]) => { $('#g-' + id).onclick = () => { tone('tap'); playing = true; touched = Date.now(); RUN[id](); }; });
  // Misi felolvassa a játékok nevét, mert a kisebbek még nem olvasnak
  const lit = id => () => $$('.game').forEach(b => b.classList.toggle('lit', b.id === 'g-' + id));
  if (hello) say(who[0] + '_hello', ...(who === 'misi' ? GAMES.misi.flatMap(([id]) => [lit(id), 'm_menu_' + id]) : []), lit(''));
}

// ---------- Közös feladatkeret ----------
function frame(i, n, html, cls = '') {
  screen(who, `<div class="top"><button class="btn soft round" id="back" aria-label="Vissza">${icon('back')}</button><div class="dots">${Array.from({ length: n }, (_, k) => `<i class="${k < i ? 'on' : ''}"></i>`).join('')}</div>
    <button class="btn soft round" id="speak" aria-label="Mondd újra">${icon('speak')}</button></div><section class="stage ${cls}">${html}</section>
    <div class="foot"><div class="who">${drawChar(who)}</div><p class="bubble" id="bub" aria-live="polite"></p></div>`);
  $('#back').onclick = () => menu();
  $('#speak').onclick = () => say(...last);
}
const bubble = (t, mood) => { const b = $('#bub'); if (b) { b.textContent = t; b.hidden = !t; } const w = $('.foot .who'); if (mood && w) w.innerHTML = drawChar(who, mood); };
function rounds(n, task, onEnd) {
  let i = 0;
  const next = () => { if (i >= n) { if (onEnd) onEnd(); return roundEnd(); } const k = i++; task(k, n, () => { save(); next(); }); };
  next();
}
let lastPraise = '';
function praise(key) {
  const k = key || one(PRAISE[who].filter(x => x !== lastPraise)); lastPraise = k;
  tone('ok'); bubble(TEXT[k], 'wow'); return say(k);
}
// Megvárja a dicséret végét, de legfeljebb ennyi ideig
function praiseThen(fn, key, wait = 700) { const s = scr; Promise.all([Promise.race([praise(key), new Promise(r => setTimeout(r, 4500))]), new Promise(r => setTimeout(r, wait))]).then(() => s === scr && fn()); }

let extra = null;
function roundEnd() {
  const p = S[who], again = curGame; p.flowers++; const sleepy = tired(who), k = who[0]; save();
  const fresh = extra; extra = null; playing = false;
  screen(who, `${meadow(p.flowers)}<div class="end"><div class="who wave">${drawChar(who, 'wow')}</div><section class="stage"><div class="pop">${flowerSVG(p.flowers - 1, 90)}</div><h2>Kész a kör!</h2>
    <p>${fresh ? `Jöhet egy új szorzótábla: ${az(fresh)}-${suffix(fresh)}!` : 'Nőtt egy új virág a réteden.'}</p>
    <div class="acts">${sleepy ? `<button class="btn" id="go">${icon('next')}Tovább</button>` : `<button class="btn soft" id="menu">${icon('back')}Játékok</button><button class="btn" id="go">${icon('again')}Még egy kör</button>`}</div></section></div>`);
  tone('end'); later(500, () => say(...(fresh ? ['r_newtable'] : []), k + '_round'));
  $('#go').onclick = () => { if (sleepy) return bye(); playing = true; touched = Date.now(); again(); };
  if (!sleepy) $('#menu').onclick = () => menu();
}
const suffix = n => ({ 2: 'es', 3: 'as', 4: 'es', 5: 'ös', 6: 'os', 7: 'es', 8: 'as', 9: 'es', 10: 'es' })[n];
let curGame = null;
function bye() {
  const w = who, k = w[0], off = one(Object.keys(LINES[w]).filter(x => x.startsWith(k + '_off') && !(x === 'r_off1' && !Object.keys(S.rozi.read).length)));
  S[w].sleep = Date.now() + REST; S[w].used = 0; playing = false; save();
  screen(w, `<div class="end"><div class="who">${drawChar(w, 'sleep')}</div><section class="stage"><h2>${w === 'misi' ? 'Jó éjt, Misi!' : 'Mára elég ennyi!'}</h2><p class="big" style="font-size:clamp(24px,3.6vw,36px)">${TEXT[off]}</p><button class="btn" id="go">${icon('next')}Rendben</button></section></div>`);
  later(300, () => say(k + '_bye', off)); $('#go').onclick = home;
}

// ---------- Misi: vonalak és számírás ----------
// Az ujjnak a vonal mentén, sorrendben kell haladnia; felemelés után onnan folytatható.
function tracer(svg, paths, { tol, onStroke, onDone }) {
  const NS = 'http://www.w3.org/2000/svg'; let si = 0, idx = 0, down = null, prev = null, off = 0, pts = [], total = 0;
  const live = svg.querySelector('.live'), dot = svg.querySelector('.dot'), mover = svg.querySelector('.mover');
  function start() {
    const p = document.createElementNS(NS, 'path'); p.setAttribute('d', paths[si]); total = p.getTotalLength();
    const n = Math.ceil(total / 5); pts = Array.from({ length: n + 1 }, (_, i) => { const q = p.getPointAtLength(total * i / n); return [q.x, q.y]; });
    idx = 0; const l = live.children[si]; l.style.strokeDasharray = `${total} ${total + 50}`; draw();
  }
  function draw() {
    const l = live.children[si]; l.style.strokeDashoffset = total * (1 - idx / (pts.length - 1)); l.style.visibility = idx ? 'visible' : 'hidden';
    const [x, y] = pts[idx]; dot.setAttribute('transform', `translate(${x} ${y})`); if (mover) mover.setAttribute('transform', `translate(${x} ${y - 6})`);
    const [ax, ay] = pts[Math.min(idx + 9, pts.length - 1)]; dot.querySelector('.arrow').setAttribute('transform', `rotate(${Math.atan2(ay - y, ax - x) * 180 / Math.PI})`);
  }
  const at = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [p.x, p.y]; };
  function move(e) {
    if (down !== e.pointerId) return;
    for (const ev of (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e])) {
      const to = at(ev), from = prev || to, n = Math.max(1, Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]) / 12)); prev = to;
      for (let k = 1; k <= n; k++) if (step(from[0] + (to[0] - from[0]) * k / n, from[1] + (to[1] - from[1]) * k / n, k === n)) return;
    }
    draw();
  }
  // egy pont feldolgozása; igaz, ha a vonal elkészült
  function step(x, y, real) {
      let best = -1;
      for (let i = idx + 1; i <= Math.min(idx + 14, pts.length - 1); i++) { const d = Math.hypot(pts[i][0] - x, pts[i][1] - y); if (d < tol && (best < 0 || d <= best.d)) best = { d, i }; }
      if (best !== -1) idx = best.i; else if (real && Math.hypot(pts[idx][0] - x, pts[idx][1] - y) > tol * 1.6) off++;
      if (idx >= pts.length - 3) { idx = pts.length - 1; draw(); down = null; si++; if (si < paths.length) { onStroke(si); start(); } else { svg.onpointerdown = svg.onpointermove = null; dot.style.display = 'none'; onDone(off); } return true; }
      return false;
  }
  svg.onpointerdown = e => {
    if (down !== null) return; const [x, y] = at(e);
    if (Math.hypot(pts[idx][0] - x, pts[idx][1] - y) < tol * 2) { down = e.pointerId; prev = null; try { svg.setPointerCapture(e.pointerId); } catch (_) { } move(e); }
    else { off++; bubble(TEXT.m_back); say('m_back'); dot.classList.remove('pop'); void dot.getBoundingClientRect(); }
  };
  svg.onpointermove = move; svg.onpointerup = svg.onpointercancel = e => { if (down === e.pointerId) down = null; };
  start();
}
function traceSVG(vb, paths, wide, extraSvg = '', mover = '') {
  const all = (c, w, more = '') => paths.map(d => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`).join('');
  return `<svg class="trace" viewBox="${vb}">${all('#ecdfc4', wide)}${all('#b59f74', 4, 'stroke-dasharray="2 14"')}<g class="live">${all('#2f8f86', wide * 0.62)}</g>${extraSvg}
    <g class="dot"><circle r="${wide * 0.42}" fill="#3fae49" stroke="#fff" stroke-width="5"/><path class="arrow" d="M-8 0H8M1-8l8 8-8 8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>${mover ? `<g class="mover"><text y="-34">${mover}</text></g>` : ''}</svg>`;
}
function gLine() {
  curGame = gLine; const pool = LINE_SHAPES.map(s => ({ ...s, id: 'l:' + s.id, base: 2.2 - s.lvl * 0.75, f: ['line', 'lv' + s.lvl] }));
  rounds(5, (i, n, done) => {
    const it = L.misi.pick(pool), tr = one(TRAVELLERS), t0 = Date.now(), end = it.d.trim().split(/[ LC]+/).slice(-2).map(Number);
    frame(i, n, traceSVG('0 0 800 400', [it.d], 46, `<text x="${it.id === 'l:spiral' ? end[0] : Math.min(end[0] + 56, 762)}" y="${end[1]}">${tr.goal}</text>`, tr.who));
    prompt(tr.line); bubble(TEXT[tr.line]);
    tracer($('.trace'), [it.d], {
      tol: L.misi.skill(it) > 0.85 ? 30 : 40, onStroke() { },
      onDone(off) { L.misi.answer(it, off < 4 ? 1 : off < 12 ? 0.7 : 0.4, Date.now() - t0, 'line'); praiseThen(done, off < 4 ? 'm_good_line' : 'm_good1'); }
    });
  });
}
function gWrite() {
  curGame = gWrite; const pool = Object.keys(DIGITS).map(d => ({ id: 'w:' + d, d: +d, base: d === '1' || d === '0' ? 1.2 : 0.6, f: ['write'] }));
  rounds(5, (i, n, done) => {
    const it = L.misi.pick(pool), t0 = Date.now(), pic = one(COUNT_PICS);
    frame(i, n, traceSVG('0 0 300 400', DIGITS[it.d], 40) + `<div class="herd" id="many" style="min-height:44px;font-size:34px">${it.d ? pic.repeat(it.d) : ''}</div>`);
    prompt('m_write', 'n' + it.d); bubble(`${TEXT.m_write} ${it.d}`);
    tracer($('.trace'), DIGITS[it.d], {
      tol: L.misi.skill(it) > 0.85 ? 26 : 34, onStroke() { say('m_second'); bubble(TEXT.m_second); },
      onDone(off) { L.misi.answer(it, off < 4 ? 1 : off < 12 ? 0.7 : 0.4, Date.now() - t0, 'write'); tone('ok'); bubble(TEXT['n' + it.d], 'wow'); $('#many').classList.add('pop'); say('n' + it.d); later(1500, () => praiseThen(done)); }
    });
  });
}

// ---------- Választós feladat közös logikája ----------
function choose(btns, right, { it, group, onWrong, onRight, key }) {
  const t0 = Date.now(); let first = true, over = false;
  btns.forEach((b, k) => {
    b.onclick = () => {
      if (over || b.classList.contains('no')) return;
      if (k === right) {
        over = true; b.classList.add('yes', 'pop'); if (first) L[who].answer(it, 1, Date.now() - t0, group);
        if (onRight) onRight(); else praiseThen(choose.done, key);
      } else {
        if (first) L[who].answer(it, 0, Date.now() - t0, group);
        first = false; tone('no'); b.classList.add('no', 'shake'); onWrong(k);
      }
    };
  });
}
function gCount() {
  curGame = gCount; const pool = Array.from({ length: 10 }, (_, i) => ({ id: 'c:' + (i + 1), n: i + 1, base: 2.2 - i * 0.28, f: ['count', i < 5 ? 'small' : 'big'] }));
  rounds(6, (i, n, done) => {
    const it = L.misi.pick(pool), pic = one(COUNT_PICS), near = mix([it.n - 2, it.n - 1, it.n + 1, it.n + 2].filter(x => x > 0 && x <= 10)).slice(0, 2), opts = [it.n, ...near].sort((a, b) => a - b);
    frame(i, n, `<div class="herd">${`<button>${pic}</button>`.repeat(it.n)}</div><div class="opts">${opts.map(o => `<button class="opt">${o}</button>`).join('')}</div>`);
    prompt('m_count'); bubble(TEXT.m_count);
    const herd = $$('.herd button'); let c = 0, busy = false;
    const mark = b => { c++; b.classList.add('on', 'pop'); b.insertAdjacentHTML('beforeend', `<i>${c}</i>`); };
    herd.forEach(b => { b.onclick = () => { if (busy || b.classList.contains('on')) return; mark(b); tone('tap'); if (c === it.n) { bubble(TEXT.m_which); say('n' + c, 'm_which'); } else say('n' + c); }; });
    choose.done = done;
    choose($$('.opt'), opts.indexOf(it.n), {
      it, group: 'count', key: 'm_good_count', onWrong() {
        busy = true; c = 0; herd.forEach(b => { b.className = ''; const x = b.querySelector('i'); if (x) x.remove(); }); bubble(TEXT.m_together);
        say('m_together', ...herd.flatMap((b, k) => [() => mark(b), 'n' + (k + 1)]), () => { bubble(TEXT.m_which); }, 'm_which');
        if (!S.set.sound) herd.forEach(mark);
      }
    });
  });
}
function gMore() {
  curGame = gMore; const pool = ['more', 'less'].flatMap(k => [[4, 1.6], [2, 1], [1, 0.4]].map(([d, base]) => ({ id: `m:${k}${d}`, k, d, base: base - (k === 'less' ? 0.3 : 0), f: ['cmp', k] })));
  rounds(6, (i, n, done) => {
    const it = L.misi.pick(pool), lo = 1 + rnd(10 - it.d), hi = lo + it.d, sides = mix([lo, hi]), pics = mix(['🍎', '🍓', '🌰', '🍄']);
    frame(i, n, `<div class="two">${sides.map((c, k) => `<button class="pile">${`<span>${pics[k]}</span>`.repeat(c)}</button>`).join('')}</div>`);
    prompt('m_' + it.k); bubble(TEXT['m_' + it.k]); choose.done = done;
    const piles = $$('.pile'), show = () => piles.forEach((p, k) => { if (!p.querySelector('em')) p.insertAdjacentHTML('beforeend', `<em>${sides[k]}</em>`); });
    choose(piles, sides.indexOf(it.k === 'more' ? hi : lo), { it, group: 'cmp', onWrong() { show(); bubble(TEXT.m_again); say('m_again', 'm_' + it.k); }, onRight() { show(); praiseThen(done, null, 1500); } });
  });
}
function gPattern() {
  curGame = gPattern; const pool = PATTERNS.map(p => ({ ...p, id: 'p:' + p.id, base: 2 - p.lvl * 0.6, f: ['pattern'] }));
  rounds(6, (i, n, done) => {
    const it = L.misi.pick(pool), pics = mix(PATTERN_PICS), of = ch => pics['ABC'.indexOf(ch)], unit = it.id.length - 2, len = unit * 2 + rnd(Math.min(unit, it.s.length - unit * 2));
    const seq = [...it.s.slice(0, len)].map(of), right = of(it.s[len]), opts = mix(pics.slice(0, 3));
    frame(i, n, `<div class="row">${seq.map(s => `<span>${s}</span>`).join('')}<span class="q">?</span></div><div class="opts">${opts.map(o => `<button class="opt">${o}</button>`).join('')}</div>`);
    prompt('m_pattern'); bubble(TEXT.m_pattern); choose.done = done;
    choose($$('.opt'), opts.indexOf(right), {
      it, group: 'pattern', onWrong() { bubble(TEXT.m_again); say('m_again'); $$('.row span').forEach((s, k) => later(300 + k * 260, () => { s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop'); })); },
      onRight() { const q = $('.q'); q.textContent = right; q.className = 'pop'; praiseThen(done); }
    });
  });
}
function gSound() {
  curGame = gSound; const letters = [...new Set(SOUND_WORDS.map(w => w.s))], pool = letters.map(s => ({ id: 's:' + s, s, base: 0.5, f: ['sound'] }));
  rounds(6, (i, n, done) => {
    const it = L.misi.pick(pool), [target, good] = mix(SOUND_WORDS.filter(w => w.s === it.s)), others = mix(letters.filter(s => s !== it.s)).slice(0, 2).map(s => one(SOUND_WORDS.filter(w => w.s === s)));
    const opts = mix([good, ...others]);
    frame(i, n, `<div class="big" style="font-size:clamp(70px,16vh,120px)">${target.pic}</div><div class="opts">${opts.map(o => `<button class="opt" style="font-size:64px" aria-label="${o.text}">${o.pic}</button>`).join('')}</div>`);
    const btn = $$('.opt'), hl = k => () => btn.forEach((b, j) => b.classList.toggle('say', j === k));
    prompt('m_sound', 'w_' + target.id, ...opts.flatMap((o, k) => [hl(k), 'w_' + o.id]), hl(-1)); bubble(`${TEXT.m_sound} ${target.text}`); choose.done = done;
    choose(btn, opts.indexOf(good), {
      it, group: 'sound', onWrong(k) { hl(-1)(); bubble(`${target.text}, ${opts[k].text}. ${TEXT.m_again}`); say('w_' + target.id, 'w_' + opts[k].id, 'm_again'); },
      onRight() { hl(-1)(); const s = scr; tone('ok'); bubble(`${target.text}, ${good.text}`, 'wow'); say('w_' + target.id, 'w_' + good.id).then(() => s === scr && praiseThen(done)); }
    });
  });
}

// ---------- Rozi: számolás ----------
function calcTask({ i, n, done, text, res, it, group, explain, good }) {
  const L0 = L.rozi, t0 = Date.now(); let val = '', first = true, over = false;
  frame(i, n, `<div class="calc"><div class="left"><div class="sum"><span>${text} =</span><output></output></div><div class="show" id="show"></div></div>
    <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => `<button class="key" data-k="${k}">${k}</button>`).join('')}<button class="key" data-k="x" aria-label="Törlés">⌫</button><button class="key" data-k="0">0</button><button class="key go" data-k="ok" aria-label="Kész">✓</button>
    <button class="btn soft" id="hint" style="grid-column:1/-1">${icon('help')}Mutasd meg!</button></div></div>`);
  const out = $('.sum output');
  const reveal = () => { $('#show').innerHTML = explain(); $('#hint').hidden = true; };
  const miss = ms => { if (first) { L0.answer(it, 0, ms, group); first = false; } };
  const press = k => {
    if (over) return;
    if (k === 'x') val = val.slice(0, -1); else if (k !== 'ok') { if (val.length < 3) val += k; } else if (val) {
      if (+val === res) {
        over = true; out.classList.add('yes', 'pop'); if (first) L0.answer(it, 1, Date.now() - t0, group);
        return praiseThen(done, good && good());
      }
      miss(Date.now() - t0); tone('no'); out.classList.remove('shake'); void out.offsetWidth; out.classList.add('shake'); reveal(); bubble(TEXT.r_show); say('r_show'); val = '';
    }
    out.textContent = val;
  };
  $$('.key').forEach(b => { b.onclick = () => press(b.dataset.k); });
  $('#hint').onclick = () => { miss(Date.now() - t0); reveal(); bubble('Nézd meg a rajzot, és írd be az eredményt!'); };
  calcTask.press = press;
}
addEventListener('keydown', e => { if ($('.pad') && calcTask.press) { if (/^\d$/.test(e.key)) calcTask.press(e.key); else if (e.key === 'Backspace') calcTask.press('x'); else if (e.key === 'Enter' && document.activeElement.tagName !== 'BUTTON') calcTask.press('ok'); } });

function dots(n, t) {
  const sp = splitTimes(n, t), g = Math.min(34, 340 / Math.max(n, 5)), W = 10 * g + 20, first = sp ? (sp.sign > 0 ? sp.parts[0] : n) : n, rows = sp && sp.sign < 0 ? 10 : n;
  let c = '';
  for (let r = 0; r < rows; r++) for (let k = 0; k < t; k++) c += `<circle cx="${(W - t * g) / 2 + (k + .5) * g}" cy="${(r + .5) * g + (r >= first ? 8 : 0)}" r="${g * .36}" ${r < first ? 'fill="#ee7b33"' : sp.sign > 0 ? 'fill="#2f8f86"' : 'fill="none" stroke="#2f8f86" stroke-width="2.500" stroke-dasharray="4 3"'}/>`;
  return `<svg viewBox="0 0 ${W} ${rows * g + 12}" role="img" aria-label="${n} sor, soronként ${t} pötty">${c}</svg>`;
}
function explainTimes(n, t) {
  const sp = splitTimes(n, t); let s;
  if (!sp) s = `${n} sor, mindegyikben ${t}. Számold össze!`;
  else { const [a, b] = sp.parts; s = `<b class="a">${a} · ${t} = ${a * t}</b>, <b class="b">${b} · ${t} = ${b * t}</b>. ${sp.sign > 0 ? `Add össze: ${a * t} + ${b * t}` : `Vedd el: ${a * t} − ${b * t}`}`; }
  return dots(n, t) + `<p>${s}</p>`;
}
function gTimes() {
  curGame = gTimes;
  rounds(10, (i, n, done) => {
    const it = L.rozi.pick(timesPool(S.rozi.tables, L.rozi)); let { n: a, t: b } = it; const flip = Math.random() < 0.3;
    if (it.op === 'x' && flip) [a, b] = [b, a];
    const div = it.op === ':';
    calcTask({
      i, n, done, it, group: div ? 'div' : 'times', text: div ? `${a * b} : ${b}` : `${a} · ${b}`, res: div ? a : a * b,
      explain: () => div ? dotsDiv(a, b) : explainTimes(a, b),
      good: () => L.rozi.skill(it) > 0.9 ? 'r_good3' : null
    });
    if (i === 0) { prompt('r_times'); bubble(TEXT.r_times); } else { last = ['r_times']; bubble(div ? `Hányszor van meg ${az(b)} ${az(a * b)} számban?` : ''); }
  }, () => { const t = nextTable(S.rozi.tables, L.rozi); if (t) { S.rozi.tables.push(t); extra = t; } });
}
const dotsDiv = (n, t) => {
  const g = Math.min(34, 340 / Math.max(n, 5)), W = 10 * g + 20;
  return `<svg viewBox="0 0 ${W} ${n * g + 6}" role="img" aria-label="Soronként ${t} pötty">${Array.from({ length: n * t }, (_, k) => `<circle cx="${(W - t * g) / 2 + (k % t + .5) * g}" cy="${(Math.floor(k / t) + .5) * g}" r="${g * .36}" fill="${Math.floor(k / t) % 2 ? '#2f8f86' : '#ee7b33'}"/>`).join('')}</svg><p>Összesen ${n * t} pötty, minden sorban ${t}. Hány sor van?</p><p>Gondolj a szorzásra: <b class="a">? · ${t} = ${n * t}</b></p>`;
};
function explainCalc(q) {
  const js = jumps(q), xs = [q.a, ...js.map(j => j.to)], lo = Math.floor((Math.min(...xs) - 1) / 10) * 10, hi = Math.max(lo + 20, Math.ceil((Math.max(...xs) + 1) / 10) * 10), X = v => 30 + (v - lo) / (hi - lo) * 640;
  let s = `<path d="M20 110H680" stroke="#7d6c4a" stroke-width="4"/>`;
  for (let v = lo; v <= hi; v += hi - lo > 60 ? 5 : 1) s += `<path d="M${X(v)} ${v % 10 ? 104 : 96}V${v % 10 ? 116 : 124}" stroke="#7d6c4a" stroke-width="${v % 10 ? 2 : 4}"/>`;
  for (let v = lo; v <= hi; v += 10) s += `<text x="${X(v)}" y="150" text-anchor="middle" font-size="20" fill="#5e5238">${v}</text>`;
  js.forEach((j, k) => { const a = X(j.from), b = X(j.to), h = Math.min(74, 24 + Math.abs(b - a) * .5); s += `<path d="M${a} 104Q${(a + b) / 2} ${104 - 2 * h} ${b} 104" fill="none" stroke="${k % 2 ? '#2f8f86' : '#ee7b33'}" stroke-width="5"/><text x="${(a + b) / 2}" y="${Math.max(18, 98 - h)}" text-anchor="middle" font-size="22" font-weight="900" fill="${k % 2 ? '#17706a' : '#b3480d'}">${q.op}${j.d}</text>`; });
  s += `<circle cx="${X(q.a)}" cy="110" r="9" fill="#1f4b43"/>`;
  return `<svg viewBox="0 0 700 160" role="img" aria-label="Számegyenes">${s}</svg><p>${js.map((j, k) => `<b class="${k % 2 ? 'b' : 'a'}">${j.from} ${q.op} ${j.d}${k < js.length - 1 ? ` = ${j.to}` : ' = ?'}</b>`).join(', aztán ')}</p>`;
}
function gCalc() {
  curGame = gCalc;
  rounds(8, (i, n, done) => {
    const it = L.rozi.pick(CALC), q = makeCalc(it.id);
    calcTask({ i, n, done, it, group: 'calc', text: `${q.a} ${q.op} ${q.b}`, res: q.res, explain: () => explainCalc(q), good: () => 'r_good4' });
    if (i === 0) { prompt('r_calc'); bubble(TEXT.r_calc); } else { last = ['r_calc']; bubble(''); }
  });
}

// ---------- Rozi: mesék ----------
function shelf() {
  curGame = shelf;
  frame(0, 0, `<h2>Melyik mesét olvassuk?</h2><div class="shelf">${STORIES.map(s => { const r = S.rozi.read[s.id]; return `<button id="${s.id}"><b>${s.pic}</b>${s.title}${r ? `<small>${r.ok} / ${s.q.length} elsőre jó</small>` : ''}</button>`; }).join('')}</div>`);
  prompt('r_story'); bubble(TEXT.r_story); STORIES.forEach(s => { $('#' + s.id).onclick = () => story(s); });
}
const storyHTML = (s, mark = -1) => { let k = 0; return `<article><h2>${s.title}</h2>${s.text.map(p => `<p>${p.map(x => { const h = k++ === mark ? `<mark>${x}</mark>` : x; return h; }).join(' ')}</p>`).join('')}</article>`; };
function story(s) {
  frame(0, s.q.length, `${storyHTML(s)}<div class="acts"><button class="btn soft" id="hear">${icon('speak')}Olvasd fel nekem</button><button class="btn" id="ready">${icon('next')}Elolvastam</button></div>`, 'read');
  last = [s.id]; bubble('Olvasd el figyelmesen! Ha szeretnéd, felolvasom.');
  $('#hear').onclick = () => say(s.id); $('#ready').onclick = () => { tone('tap'); quiz(s); };
}
const qKind = q => q.t === 'order' ? 'order' : /Mit jelent/.test(q.q) ? 'word' : /^Miért|illik/.test(q.q) ? 'why' : 'fact';
function quiz(s) {
  let good = 0;
  rounds(s.q.length, (i, n, done) => {
    const q = s.q[i], opts = mix(q.o), it = { id: `q:${s.id}${i}`, base: 0.6, f: ['read', 'q' + qKind(q)] };
    frame(i, n, `<div class="ask ${q.t}"><h2>${q.q}</h2>${opts.map(o => `<button class="opt text">${q.t === 'order' ? '<i></i>' : ''}<span>${o}</span></button>`).join('')}</div><div class="acts"><button class="btn soft" id="peek">${icon('book')}Megnézem a mesét</button></div><div id="txt"></div>`);
    bubble(q.t === 'order' ? 'Koppints rájuk a helyes sorrendben!' : 'Válaszd ki a jó választ!'); last = [s.id];
    const open = m => { $('#txt').innerHTML = storyHTML(s, m); $('#txt').className = 'read'; const k = $('#txt mark'); (k || $('#txt')).scrollIntoView({ block: 'center', behavior: 'smooth' }); };
    $('#peek').onclick = () => $('#txt').innerHTML ? ($('#txt').innerHTML = '') : open(-1);
    const btn = $$('.opt'); choose.done = done;
    if (q.t === 'pick') choose(btn, opts.indexOf(q.o[0]), {
      it, group: 'read', onWrong() { good -= 1; bubble(TEXT.r_look); say('r_look'); open(q.at); $('.stage').scrollTop = $('.stage').scrollTop; },
      onRight() { good += 1; $('#txt').innerHTML = ''; praiseThen(done); }
    }); else {
      let k = 0, first = true; const t0 = Date.now();
      btn.forEach((b, j) => {
        b.onclick = () => {
          if (b.classList.contains('yes') || k > 2) return;
          if (opts[j] === q.o[k]) {
            b.classList.add('yes'); b.querySelector('i').textContent = ++k; tone('tap');
            if (k === 3) { if (first) { good++; L.rozi.answer(it, 1, Date.now() - t0, 'read'); } praiseThen(done); }
          } else { if (first) L.rozi.answer(it, 0, Date.now() - t0, 'read'); first = false; tone('no'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); bubble(k ? 'Mi történt ezután?' : 'Mi történt a legelején?'); }
        };
      });
    }
  }, () => { S.rozi.read[s.id] = { ok: Math.max(0, good), t: Date.now() }; });
}

// ---------- Rozi: szavak ----------
function gWords() {
  curGame = gWords;
  const pool = [...JLY.map(([w, a]) => ({ k: 'jly', id: 'j:' + w, w, a, base: a === 'ly' ? 0.3 : 0.8, f: ['jly', 'jly' + a] })),
    ...SYLL.map(w => ({ k: 'syl', id: 'y:' + w, w, base: 0.9, f: ['syl'] })), ...SPELL.map(([a, b]) => ({ k: 'spell', id: 'h:' + a, a, b, base: 0.6, f: ['spell'] }))];
  rounds(8, (i, n, done) => {
    const it = L.rozi.pick(pool); let q, opts, right, full;
    if (it.k === 'jly') { full = it.w.replace('_', it.a); q = `<div class="big">${it.w.replace('_', '<span style="color:var(--rozi)">__</span>')}</div>`; opts = ['j', 'ly']; right = opts.indexOf(it.a); }
    else if (it.k === 'syl') { const c = it.w.split('-').length; full = it.w; q = `<div class="big">${it.w.replaceAll('-', '')}</div>`; opts = [1, 2, 3, 4, 5]; right = c - 1; }
    else { full = it.a; q = ''; opts = mix([it.a, it.b]); right = opts.indexOf(it.a); }
    const ask = { jly: 'Melyik betű hiányzik?', syl: 'Hány szótagból áll a szó?', spell: 'Melyik szó van helyesen leírva?' }[it.k];
    frame(i, n, `<h2>${ask}</h2>${q}<div class="opts">${opts.map(o => `<button class="opt ${it.k === 'spell' ? 'word' : ''}">${o}</button>`).join('')}</div><p class="big" id="full" style="font-size:36px;min-height:1.2em;color:var(--ok)"></p>`);
    if (i === 0) { prompt('r_words'); bubble(TEXT.r_words); } else { last = ['r_words']; bubble(''); } choose.done = done;
    choose($$('.opt'), right, {
      it, group: it.k, onWrong() { bubble(it.k === 'jly' ? `Jegyezd meg: ${full}. Itt ${it.a}-t írunk.` : it.k === 'syl' ? `Tapsold el: ${full.split('-').join(' - ')}. Hányat tapsoltál?` : 'Mondd ki hangosan, és figyeld a hosszú hangokat!'); },
      onRight() { $('#full').textContent = full; praiseThen(done, null, 1300); }
    });
  });
}

// ---------- Szülői oldal ----------
function gate() {
  const a = 12 + rnd(7), b = 6 + rnd(4);
  screen('', `<div class="top"><button class="btn soft round" id="back" aria-label="Vissza">${icon('back')}</button></div><form class="sheet gate"><h2>Szülőknek</h2><label for="ans">Mennyi ${a} · ${b}?</label><div class="field"><input id="ans" inputmode="numeric" autocomplete="off"></div><button class="btn">Belépés</button><p id="bad" role="alert"></p></form>`);
  $('#back').onclick = home; $('form').onsubmit = e => { e.preventDefault(); if (+$('#ans').value === a * b) parent(); else { $('#bad').textContent = 'Ez nem jó, próbáld újra.'; $('#ans').value = ''; } };
}
const color = p => `hsl(${Math.round(8 + p * 112)} 55% ${Math.round(80 - p * 18)}%)`;
function group(l, prefix, names) {
  return names.map(([pre, name, tot]) => {
    const ids = Object.entries(l.s.items).filter(([k]) => k.startsWith(prefix + pre)); if (!ids.length) return `<div class="bar"><span>${name}</span><div></div><span>még nem próbálta</span></div>`;
    const n = ids.reduce((a, [, m]) => a + m.n, 0), ok = ids.reduce((a, [, m]) => a + m.ok, 0), pc = Math.round(ok / n * 100);
    return `<div class="bar"><span>${name}</span><div><i style="width:${pc}%"></i></div><span>${pc}% (${n} feladat)</span></div>`;
  }).join('');
}
function weakPlaces() {
  const l = L.misi, w = PLACES.map(([s, r, base]) => ({ id: `v:${s}_${r}`, r, base, f: ['space', 'rel' + r] })).filter(x => l.seen(x) && l.recall(x) < 0.65);
  return w.length ? `<p><b>Ezeket a térbeli szavakat érdemes otthon is használni:</b> ${[...new Set(w.map(x => REL_NAMES[x.r]))].join(', ')}.</p>` : '';
}
function parent() {
  const p = S.rozi, m = S.misi, lr = L.rozi, pool = Object.fromEntries(timesPool([2, 3, 4, 5, 6, 7, 8, 9, 10], null).map(x => [x.id, x]));
  const mins = w => Math.round((S[w].days[today()] || 0) / MIN), week = w => Math.round(Object.entries(S[w].days).filter(([d]) => Date.now() - new Date(d + 'T12:00') < 7.5 * DAY).reduce((a, [, v]) => a + v, 0) / MIN);
  const cell = (a, b) => { const it = pool[`x${Math.min(a, b)}.${Math.max(a, b)}`]; if (!it || !lr.seen(it)) return `<td>${a * b}</td>`; const r = lr.recall(it); return `<td style="background:${color(r)};color:#1d3530" title="${a} · ${b}: ${Math.round(r * 100)}%">${a * b}</td>`; };
  const hard = Object.entries(lr.s.items).filter(([k, x]) => k[0] === 'x' && pool[k] && x.n > 1).map(([k]) => pool[k]).sort((a, b) => lr.recall(a) - lr.recall(b)).slice(0, 5).filter(x => lr.recall(x) < 0.75);
  const kinds = { fact: 'Információ megkeresése', why: 'Ok-okozat, következtetés', word: 'Szavak jelentése', order: 'Események sorrendje' };
  const readBars = Object.entries(kinds).map(([k, name]) => { let n = 0, ok = 0; STORIES.forEach(s => s.q.forEach((q, i) => { const x = lr.s.items[`q:${s.id}${i}`]; if (x && qKind(q) === k) { n += x.n; ok += x.ok; } })); return `<div class="bar"><span>${name}</span><div><i style="width:${n ? ok / n * 100 : 0}%"></i></div><span>${n ? `${Math.round(ok / n * 100)}% (${n} kérdés)` : 'még nem próbálta'}</span></div>`; }).join('');
  screen('parent', `<div class="top"><button class="btn soft round" id="back" aria-label="Vissza">${icon('back')}</button><h2>Szülőknek</h2></div>
  ${canSave ? '' : '<div class="sheet danger">Ez a böngésző nem engedi a mentést, ezért az eredmények kilépéskor elvesznek.</div>'}
  <section class="sheet rz"><h2>${esc(p.name || 'Rozi világa')}</h2><p>Ma ${mins('rozi')} perc, az elmúlt 7 napban ${week('rozi')} perc.</p>
    <h3>Szorzótábla: mennyire tudja most?</h3><div class="scroll"><table class="grid"><tr><th></th>${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(b => `<th>${b}</th>`).join('')}</tr>${[2, 3, 4, 5, 6, 7, 8, 9, 10].map(a => `<tr><th>${a}</th>${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(b => cell(a, b)).join('')}</tr>`).join('')}</table></div>
    <p>Zöld: megy. Piros: gyakorolni kell. Szürke: még nem volt. Ha rég nem gyakorolta, a zöld lassan pirosodik. Ez becslés, nem osztályzat.</p>
    ${hard.length ? `<p><b>Most ezeket érdemes átnézni:</b> ${hard.map(x => `${x.n} · ${x.t}`).join(', ')}.</p>` : ''}
    <div class="field"><label>Gyakorolt szorzótáblák</label>${TABLE_ORDER.map(t => `<button class="chip ${p.tables.includes(t) ? 'on' : ''}" data-t="${t}" aria-pressed="${p.tables.includes(t)}">${t}</button>`).join('')}</div><p>Ha az utolsó tábla már jól megy, az app magától megnyitja a következőt.</p>
    <h3>Számolás százig, első próbálkozásra</h3>${group(lr, '', CALC.map(c => [c.id, c.name])).replace(/<div class="bar">/g, '<div class="bar">')}
    <h3>Szövegértés, első próbálkozásra</h3>${readBars}<h3>Szavak, első próbálkozásra</h3>${group(lr, '', [['j:', 'j vagy ly'], ['y:', 'Szótagolás'], ['h:', 'Hosszú és rövid hangok']])}</section>
  <section class="sheet"><h2>${esc(m.name || 'Misi világa')}</h2><p>Ma ${mins('misi')} perc, az elmúlt 7 napban ${week('misi')} perc.</p><h3>Első próbálkozásra sikerült</h3>${group(L.misi, '', [['l:', 'Vonalvezetés'], ['w:', 'Számok írása'], ['c:', 'Számlálás 10-ig'], ['m:', 'Több vagy kevesebb'], ['p:', 'Minták folytatása'], ['s:', 'Szavak első hangja'], ['v:', 'Hol van? (térbeli szavak)'], ['r:', 'Merre menjen? (útvonal)'], ['b:', 'Építsd meg! (formák)']])}${weakPlaces()}</section>
  <section class="sheet"><h2>Beállítások</h2>
    <div class="field"><label for="nm">Név Misinél</label><input id="nm" maxlength="14" value="${esc(m.name)}" placeholder="Misi maci" autocomplete="off"></div><div class="field"><label for="nr">Név Rozinál</label><input id="nr" maxlength="14" value="${esc(p.name)}" placeholder="Rozi róka" autocomplete="off"></div>
    <div class="field"><label>Játékidő egyszerre</label>${[5, 10, 15, 20, 0].map(v => `<button class="chip ${S.set.minutes === v ? 'on' : ''}" data-m="${v}">${v ? v + ' perc' : 'nincs korlát'}</button>`).join('')}</div><p>Az idő leteltekor a kör végén a segítő elköszön, és 30 percig pihen.</p>
    <div class="field"><label>Hang</label><button class="chip ${S.set.sound ? 'on' : ''}" id="snd">${S.set.sound ? 'Bekapcsolva' : 'Kikapcsolva'}</button>${asleep('misi') || asleep('rozi') ? '<button class="chip" id="wake">Segítők felébresztése</button>' : ''}</div>
    <div class="field"><label>Eredmények törlése</label><button class="chip danger" data-r="misi">Misi világa</button><button class="chip danger" data-r="rozi">Rozi világa</button></div><p id="rmsg" role="status"></p><p>Minden adat csak ezen a tableten van, az app sehová nem küldi el.</p></section>`);
  const re = () => { const y = app.scrollTop; save(); parent(); app.scrollTop = y; };
  $('#back').onclick = home;
  $('#nm').oninput = e => { m.name = e.target.value.trim(); save(); }; $('#nr').oninput = e => { p.name = e.target.value.trim(); save(); };
  $$('[data-t]').forEach(b => { b.onclick = () => { const t = +b.dataset.t; if (!p.tables.includes(t)) p.tables.push(t); else if (p.tables.length > 1) p.tables = p.tables.filter(x => x !== t); re(); }; });
  $$('[data-m]').forEach(b => { b.onclick = () => { S.set.minutes = +b.dataset.m; re(); }; });
  $('#snd').onclick = () => { S.set.sound = !S.set.sound; re(); };
  if ($('#wake')) $('#wake').onclick = () => { for (const w of ['misi', 'rozi']) { S[w].sleep = 0; S[w].used = 0; } re(); };
  $$('[data-r]').forEach(b => { b.onclick = () => { const w = b.dataset.r; if (b.dataset.sure) { const name = S[w].name; S[w] = w === 'rozi' ? Object.assign(blank(), { name, tables: [2, 3, 4], read: {} }) : Object.assign(blank(), { name }); L[w] = new Learner(); re(); } else { b.dataset.sure = 1; b.textContent = 'Biztosan törlöm'; $('#rmsg').textContent = 'A törlés nem vonható vissza. Koppints még egyszer, ha biztos vagy benne.'; } }; });
}

document.addEventListener('contextmenu', e => { if (!app.classList.contains('parent')) e.preventDefault(); });
if ('serviceWorker' in navigator && window.isSecureContext) navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => { });
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
home();
