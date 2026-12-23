'use strict';
// Misi térbeli játékai: Hol van?, Merre menjen?, Építsd meg! (a közös segédek az app.js-ben vannak)

// ---------- Húzás ----------
const put = (g, x, y, s = g._s || 1) => { g._x = x; g._y = y; g._s = s; g.setAttribute('transform', `translate(${x} ${y}) scale(${s})`); };
function dragger(svg, can, onDrop) {
  let cur = null;
  const pt = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [p.x, p.y]; };
  svg.onpointerdown = e => {
    if (cur) return;
    const g = e.target.closest('[data-p]'); if (!g || !can(g)) return;
    const [x, y] = pt(e); cur = { g, id: e.pointerId, dx: g._x - x, dy: g._y - y }; g.classList.add('held');
    try { svg.setPointerCapture(e.pointerId); } catch (_) { }
  };
  svg.onpointermove = e => { if (cur && cur.id === e.pointerId) { const [x, y] = pt(e); put(cur.g, x + cur.dx, y + cur.dy); } };
  svg.onpointerup = svg.onpointercancel = e => { if (cur && cur.id === e.pointerId) { const g = cur.g; cur = null; g.classList.remove('held'); onDrop(g, g._x, g._y); } };
}
const wait = ms => new Promise(r => setTimeout(r, ms));
// 1 hibátlan, utána egyre kevesebb
const grade = bad => (bad === 0 ? 1 : bad === 1 ? 0.5 : 0);

// ---------- Hol van? ----------
const SCENE_ART = {
  table: '<rect x="262" y="185" width="20" height="172" fill="#8a5a36"/><rect x="518" y="185" width="20" height="172" fill="#74492a"/><rect x="225" y="164" width="350" height="26" rx="9" fill="#b0743f"/>',
  cloud: '<path d="M270 262q-50-6-46-50 6-42 54-40 14-46 66-44 34 2 52 28 26-30 66-20 38 10 42 46 50-4 60 34 4 42-48 46z" fill="#cfe6f2" stroke="#9cc5da" stroke-width="5"/>',
  basket: '<path d="M292 205H508L478 350Q400 368 322 350z" fill="#c48a4a"/><path d="M306 250H494M314 292H486M350 205l12 150M400 205v155M450 205l-12 150" stroke="#9c6630" stroke-width="6"/><rect x="280" y="192" width="240" height="24" rx="12" fill="#9c6630"/>',
  bush: '<circle cx="318" cy="288" r="72" fill="#3f8f4d"/><circle cx="482" cy="288" r="72" fill="#347a41"/><circle cx="400" cy="232" r="92" fill="#4aa35a"/><rect x="262" y="290" width="276" height="70" rx="34" fill="#3f8f4d"/><g fill="#e8563f"><circle cx="350" cy="225" r="9"/><circle cx="440" cy="205" r="9"/><circle cx="470" cy="275" r="9"/><circle cx="325" cy="295" r="9"/></g>',
  trees: [235, 565].map(x => `<rect x="${x - 15}" y="215" width="30" height="145" fill="#7a5034"/><circle cx="${x}" cy="150" r="92" fill="#3f8f4d"/><path d="M${x + 12} 59a92 92 0 0 1 0 182c44-44 44-138 0-182z" fill="#347a41"/>`).join(''),
  house: '<rect x="290" y="190" width="220" height="170" fill="#f0c987"/><path d="M262 200L400 72 538 200z" fill="#d9573f"/><rect x="372" y="262" width="58" height="98" rx="8" fill="#8a5a36"/><rect x="312" y="226" width="44" height="44" rx="5" fill="#9fd3e6"/><rect x="446" y="226" width="44" height="44" rx="5" fill="#9fd3e6"/>'
};
function gWhere() {
  curGame = gWhere;
  const pool = PLACES.map(([s, r, base]) => ({ id: `v:${s}_${r}`, s, r, base, f: ['space', 'rel' + r] }));
  rounds(6, (i, n, done) => {
    const it = L.misi.pick(pool), sc = SCENES[it.s], ask = `p_${it.s}_${it.r}`, t0 = Date.now(), home = [82, 72];
    const spot = ([r, x, y]) => `<circle class="spot" data-rel="${r}" cx="${x}" cy="${y}" r="50"/>`;
    frame(i, n, `<svg class="scene" viewBox="0 0 800 400"><rect y="${it.s === 'cloud' ? 400 : 352}" width="800" height="60" rx="20" fill="#b9dc8c"/>
      <g class="back">${sc.back.map(spot).join('')}</g>${SCENE_ART[it.s]}<g class="fore">${sc.front.map(spot).join('')}</g>
      <circle cx="${home[0]}" cy="${home[1]}" r="58" fill="#fff0b8"/><g class="top"><g data-p="1"><circle r="62" fill="transparent"/><text>${sc.who}</text></g></g></svg>`);
    const svg = $('.scene'), pet = $('[data-p]'); put(pet, ...home); let bad = 0, busy = false;
    prompt(ask); bubble(TEXT[ask]);
    dragger(svg, () => !busy, (g, x, y) => {
      const zone = $$('.spot', svg).map(c => ({ c, d: Math.hypot(c.cx.baseVal.value - x, c.cy.baseVal.value - y) })).sort((a, b) => a.d - b.d)[0];
      if (zone.d > 105) return put(pet, ...home);
      busy = true; const rel = zone.c.dataset.rel, me = scr, is = `i_${it.s}_${rel}`;
      zone.c.parentNode.append(pet); put(pet, zone.c.cx.baseVal.value, zone.c.cy.baseVal.value);
      bubble(TEXT[is]);
      if (rel === it.r) {
        L.misi.answer(it, grade(bad), Date.now() - t0, 'place'); svg.classList.add('done'); tone('ok');
        Promise.all([say(is), wait(1300)]).then(() => scr === me && praiseThen(done));
      } else {
        bad++; tone('no');
        Promise.all([say(is), wait(1500)]).then(() => {
          if (scr !== me) return;
          $('.top', svg).append(pet); put(pet, ...home); busy = false; bubble(TEXT[ask]); say(ask);
          if (bad > 1) $$('.spot', svg).forEach(c => c.classList.toggle('hint', c.dataset.rel === it.r));
        });
      }
    });
  });
}

// ---------- Merre menjen? ----------
const ARROW = { up: 'M12 20V5M5 12l7-7 7 7', down: 'M12 4v15M5 12l7 7 7-7', left: 'M20 12H5M12 5l-7 7 7 7', right: 'M4 12h15M12 5l7 7-7 7' };
const arrow = d => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ARROW[d]}"/></svg>`;
const ARROW_NAMES = { up: 'Föl', down: 'Le', left: 'Balra', right: 'Jobbra' };
function gPath() {
  curGame = gPath;
  const pool = [['step', 2, 2], ['step', 3, 1.6], ['step', 5, 1], ['plan', 2, 0.8], ['plan', 3, 0.3], ['plan', 4, -0.1], ['plan', 6, -0.6]].map(([k, n, base]) => ({ id: `r:${k}${n}`, k, n, base, f: ['path', k] }));
  rounds(4, (i, n, done) => {
    const it = L.misi.pick(pool), plan = it.k === 'plan', m = gPath.maze = makeMaze(it.n, it.n < 4 ? 3 : 5), t0 = Date.now(), ask = plan ? 'm_plan' : 'm_path';
    const c = ([x, y]) => [x * 100 + 50, y * 100 + 50]; let tiles = '';
    for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) tiles += `<rect x="${x * 100 + 4}" y="${y * 100 + 4}" width="92" height="92" rx="18" fill="${(x + y) % 2 ? '#dcefc0' : '#cfe7ae'}"/>${free(m, x, y) ? '' : `<text x="${x * 100 + 50}" y="${y * 100 + 50}">🌲</text>`}`;
    const key = (d, extra = '') => `<button class="key way ${d}" data-d="${d}" aria-label="${ARROW_NAMES[d]}" ${extra}>${arrow(d)}</button>`;
    frame(i, n, `<div class="calc"><svg class="scene map" viewBox="0 0 ${m.w * 100} ${m.h * 100}">${tiles}<text x="${c(m.goal)[0]}" y="${c(m.goal)[1]}">🏠</text><g class="walker" style="transform:translate(${c(m.start).join("px,")}px)"><text>🦔</text></g></svg>
      <div class="ctrl">${plan ? '<div class="queue"></div>' : ''}<div class="cross">${key('up')}${key('left')}${plan ? '<button class="key go mid" aria-label="Indulás">✓</button>' : ''}${key('right')}${key('down')}${plan ? '<button class="key undo" aria-label="Utolsó nyíl törlése">⌫</button>' : ''}</div></div></div>`);
    const walker = $('.walker'), box = $('.queue'); let at = [...m.start], q = [], bad = 0, steps = 0, busy = false;
    const go = () => { const [x, y] = c(at); walker.style.transform = `translate(${x}px,${y}px)`; }; go();
    const bump = () => { bad++; tone('no'); walker.firstElementChild.classList.remove('shake'); void walker.getBoundingClientRect(); walker.firstElementChild.classList.add('shake'); bubble(TEXT.m_bump); };
    const home = () => at[0] === m.goal[0] && at[1] === m.goal[1];
    const move = d => { const x = at[0] + DIRS[d][0], y = at[1] + DIRS[d][1]; if (!free(m, x, y)) return false; at = [x, y]; steps++; go(); return true; };
    const win = () => { busy = true; if (!plan && steps > it.n + 2) bad++; L.misi.answer(it, grade(bad), Date.now() - t0, 'path'); later(450, () => praiseThen(done)); };
    const draw = (now = -1) => { box.innerHTML = q.map((d, k) => `<i class="${k === now ? 'now' : ''}">${arrow(d)}</i>`).join(''); };
    prompt(ask); bubble(TEXT[ask]);
    $$('.way').forEach(b => {
      b.onclick = () => {
        if (busy) return; const d = b.dataset.d;
        if (plan) { if (q.length < 12) { q.push(d); draw(); tone('tap'); bubble(ARROW_NAMES[d]); say('m_' + d); } return; }
        if (!move(d)) { bump(); return say('m_bump'); }
        tone('tap'); bubble(ARROW_NAMES[d]);
        if (home()) { say('m_' + d); win(); } else say('m_' + d);
      };
    });
    if (!plan) return;
    $('.undo').onclick = () => { if (!busy) { q.pop(); draw(); tone('tap'); } };
    $('.mid').onclick = async () => {
      if (busy || !q.length) return; busy = true; hush(); const me = scr; let hit = -1;
      for (let k = 0; k < q.length && !home(); k++) { draw(k); if (!move(q[k])) { hit = k; break; } tone('tap'); await wait(520); if (scr !== me) return; }
      if (home()) return win();
      // a jó kezdet megmarad, csak a rossz nyíltól kell újra kirakni
      if (hit >= 0) { bump(); q = q.slice(0, hit); say('m_bump'); } else { bad++; tone('no'); bubble(TEXT.m_notyet); say('m_notyet'); }
      await wait(1500); if (scr !== me) return;
      at = [...m.start]; go(); draw(); busy = false;
    };
  });
}

// ---------- Építsd meg! ----------
const SHAPE = {
  sq: 'M-50-50H50V50H-50z', ci: 'M-50 0a50 50 0 1 0 100 0a50 50 0 1 0-100 0z', up: 'M-50 50L0-50 50 50z', dn: 'M-50-50H50L0 50z',
  bl: 'M-50-50V50H50z', br: 'M50-50V50H-50z', tl: 'M-50 50V-50H50z', tr: 'M-50-50H50V50z'
};
const PAINT = { r: '#e8563f', y: '#f5b82e', g: '#4f9d4a', b: '#8d5733', k: '#3b8ec2' };
const shape = (code, fill) => { const [s, c] = code.split(':'); return `<path d="${SHAPE[s]}" fill="${fill || PAINT[c]}" stroke="#fffaf0" stroke-width="3" stroke-linejoin="round"/>`; };
const TWIN = { bl: 'br', br: 'bl', tl: 'tr', tr: 'tl', up: 'dn', dn: 'up', sq: 'ci', ci: 'sq' };
function gBuild() {
  curGame = gBuild;
  const pool = BUILDS.flatMap(b => { const k = b.cells.filter(Boolean).length; return [{ id: `b:${b.id}_s`, b, base: 2.4 - k * 0.25, f: ['build', 'shade'] }, { id: `b:${b.id}_c`, b, copy: true, base: 1.3 - k * 0.3, f: ['build', 'copy'] }]; });
  rounds(3, (i, n, done) => {
    const it = L.misi.pick(pool), { cells } = it.b, copy = !!it.copy, t0 = Date.now(), ask = copy ? 'm_copy' : 'm_build';
    const need = cells.map((c, k) => [c, k]).filter(([c]) => c), codes = need.map(([c]) => c);
    // másolásnál egy tükrözött, felesleges darab is van a tálcán
    if (copy) { const twins = codes.map(c => c.replace(/^../, s => TWIN[s])).filter(c => !codes.includes(c)); if (twins.length) codes.push(one(twins)); }
    const G = copy ? { x: 290, y: 57, c: 95 } : { x: 60, y: 50, c: 100 }, pos = (g, k) => [g.x + (k % 3 + 0.5) * g.c, g.y + (Math.floor(k / 3) + 0.5) * g.c];
    const T = copy ? k => [650 + (k % 2) * 95, 58 + Math.floor(k / 2) * 95] : k => [492 + (k % 3) * 116, 82 + Math.floor(k / 3) * 118], small = copy ? 0.78 : 0.9;
    const grid = g => cells.map((_, k) => { const [x, y] = pos(g, k); return `<rect x="${x - g.c / 2}" y="${y - g.c / 2}" width="${g.c}" height="${g.c}" fill="#fff" stroke="#d9cba8" stroke-width="3"/>`; }).join('');
    const at = (g, c, k, fill) => { const [x, y] = pos(g, k); return `<g transform="translate(${x} ${y}) scale(${g.c / 100})">${shape(c, fill)}</g>`; };
    const M = { x: 22, y: 95, c: 70 };
    frame(i, n, `<svg class="scene" viewBox="0 0 800 400">${copy ? `<rect x="8" y="80" width="238" height="240" rx="18" fill="#fff0b8"/>${grid(M)}${need.map(([c, k]) => at(M, c, k)).join('')}` : ''}
      ${grid(G)}${copy ? '' : need.map(([c, k]) => at(G, c, k, '#c9bfa8')).join('')}<g class="tray">${mix(codes).map(c => `<g data-p="${c}"><rect x="-56" y="-56" width="112" height="112" fill="transparent"/>${shape(c)}</g>`).join('')}</g></svg>`);
    const svg = $('.scene'), parts = $$('[data-p]', svg), left = new Map(need.map(([c, k]) => [k, c])); let bad = 0;
    gBuild.now = { left, pos: k => pos(G, k), copy };
    parts.forEach((g, k) => { g._home = T(k); put(g, ...g._home, small); });
    prompt(ask); bubble(TEXT[ask]);
    dragger(svg, g => !g._set, (g, x, y) => {
      const back = () => put(g, ...g._home, small), k = cells.map((_, j) => j).find(j => { const [a, b] = pos(G, j); return Math.abs(a - x) <= G.c / 2 && Math.abs(b - y) <= G.c / 2; });
      if (k === undefined || (!left.has(k) && cells[k])) return back();
      const want = left.get(k), same = want && (copy ? want === g.dataset.p : want.slice(0, 2) === g.dataset.p.slice(0, 2));
      if (!same) { bad++; back(); tone('no'); bubble(TEXT.m_misfit); return say('m_misfit'); }
      g._set = true; put(g, ...pos(G, k), G.c / 100); left.delete(k); tone('tap');
      if (left.size) return;
      parts.filter(p => !p._set).forEach(p => p.remove()); L.misi.answer(it, grade(bad), Date.now() - t0, 'build');
      if (copy) praiseThen(done, 'm_built', 1200); else praiseThen(done, null, 1200);
    });
  });
}
