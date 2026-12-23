// Tanulómotor: kis online logisztikus regresszió + felejtési modell, minden a készüléken.
// - Minden feladatnak vannak jellemzői (pl. "4-es tábla", "4·7"). A modell ezek súlyát tanulja,
//   ezért egy jó válasz a rokon, még nem látott feladatokra is ad becslést.
// - A felezési idő azt becsüli, mennyi idő alatt halványul el, amit tud. Jó válasz nyújtja, hiba rövidíti.
// - A választó a ~75-80%-os sikeresélyű feladatokat szereti; a biztosan tudottat ritkán hozza elő.
const DAY = 864e5, MIN = 6e4;
const sig = z => 1 / (1 + Math.exp(-z));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

class Learner {
  constructor(state = {}, now = Date.now, rnd = Math.random) {
    this.s = Object.assign({ w: {}, items: {}, pace: {}, due: [], n: 0 }, state);
    this.now = now; this.rnd = rnd; this.recent = [];
  }
  // Mennyire valószínű, hogy tudja (felejtés nélkül)
  skill(it) {
    let z = it.base ?? 0.6;
    for (const f of [...it.f, '#' + it.id]) z += this.s.w[f] || 0;
    return sig(z);
  }
  // Most, a legutóbbi gyakorlás óta eltelt idővel
  recall(it) {
    const m = this.s.items[it.id], p = this.skill(it);
    if (!m) return p;
    return p * (0.4 + 0.6 * Math.pow(2, -(this.now() - m.t) / m.h));
  }
  seen(it) { return !!this.s.items[it.id]; }
  weight(it) {
    const p = this.recall(it), m = this.s.items[it.id];
    if (p >= 0.77) return 0.03 + Math.exp(-(((p - 0.77) / 0.1) ** 2));
    const w = Math.exp(-(((0.77 - p) / 0.3) ** 2));
    return m && m.miss ? Math.max(w, 0.9) : Math.max(w, 0.25);
  }
  pick(pool) {
    if (!pool.length) return null;
    const gap = Math.min(4, pool.length - 1);
    const fresh = pool.filter(it => !this.recent.slice(-gap || pool.length + 9).includes(it.id) || gap === 0);
    const use = fresh.length ? fresh : pool;
    // elrontott feladat néhány kérdés múlva visszatér
    const due = this.s.due.find(d => d.at <= this.s.n && use.some(it => it.id === d.id));
    let got;
    if (due) got = use.find(it => it.id === due.id);
    else {
      const ws = use.map(it => this.weight(it));
      let r = this.rnd() * ws.reduce((a, b) => a + b, 0);
      got = use[use.length - 1];
      for (let i = 0; i < use.length; i++) if ((r -= ws[i]) <= 0) { got = use[i]; break; }
    }
    this.recent.push(got.id);
    if (this.recent.length > 12) this.recent.shift();
    return got;
  }
  // score: 0..1 (első próbálkozás minősége), ms: válaszidő
  answer(it, score, ms, group = 'x') {
    const s = this.s, ok = score >= 0.6;
    const pace = s.pace[group], quick = !pace || ms <= pace * 1.15;
    if (ok && ms > 300) s.pace[group] = pace ? pace * 0.9 + clamp(ms, 500, 6e4) * 0.1 : clamp(ms, 500, 6e4);
    const y = ok ? score * (quick ? 1 : 0.85) : 0;
    const err = y - this.skill(it);
    for (const f of it.f) s.w[f] = clamp((s.w[f] || 0) + 0.25 * err, -4, 4);
    const own = '#' + it.id;
    s.w[own] = clamp((s.w[own] || 0) + 0.9 * err, -4, 4);
    const m = s.items[it.id] || { h: DAY / 2, n: 0, ok: 0, miss: 0, t: 0 };
    // azonnali ismétlés keveset bizonyít, ezért alig nyújtja a felezési időt
    const spaced = m.t ? clamp((this.now() - m.t) / m.h, 0, 1) : 1;
    m.h = ok ? clamp(m.h * (1 + (quick ? 1.3 : 0.5) * (0.15 + 0.85 * spaced)), 20 * MIN, 120 * DAY) : clamp(m.h * 0.3, 20 * MIN, DAY);
    m.n++; if (ok) m.ok++;
    m.miss = ok ? Math.max(0, m.miss - 1) : 2;
    m.t = this.now();
    s.items[it.id] = m;
    s.n++;
    s.due = s.due.filter(d => d.id !== it.id);
    if (!ok) s.due.push({ id: it.id, at: s.n + 3 });
  }
}

// ---- Feladatkészletek ----
const TABLE_ORDER = [2, 3, 4, 5, 6, 7, 8, 9, 10];
function timesPool(tables, learner) {
  const out = [], done = new Set();
  for (const t of tables) for (let n = 1; n <= 10; n++) {
    const a = Math.min(n, t), b = Math.max(n, t), id = `x${a}.${b}`;
    if (done.has(id)) continue;
    done.add(id);
    const base = n === 1 || n === 10 ? 2 : n === 2 || n === 5 ? 1.2 : 0.4;
    const mul = { id, n, t, op: 'x', base, f: ['times', 't' + a, 't' + b] };
    out.push(mul);
    // osztás akkor jön, ha a szorzás már jól megy
    if (n > 1 && learner && learner.seen(mul) && learner.skill(mul) > 0.75)
      out.push({ id: `d${a}.${b}`, n, t, op: ':', base: base - 0.5, f: ['div', 't' + a, 't' + b] });
  }
  return out;
}
// Új tábla nyílik, ha az utolsó nyitott táblát már végigpróbálta és átlagosan jól tudja
function nextTable(tables, learner) {
  const last = TABLE_ORDER.filter(t => tables.includes(t)).pop();
  const next = TABLE_ORDER.find(t => !tables.includes(t));
  if (!last || !next) return null;
  const facts = timesPool([last], null);
  const avg = facts.reduce((a, it) => a + learner.skill(it), 0) / facts.length;
  return facts.every(it => learner.seen(it)) && avg > 0.82 ? next : null;
}

const CALC = [
  { id: 'c+tens', base: 1.4, f: ['add'], name: 'Kerek tízesek összeadása' },
  { id: 'c-tens', base: 1.2, f: ['sub'], name: 'Kerek tízesek kivonása' },
  { id: 'c+1', base: 1.2, f: ['add'], name: 'Egyjegyű hozzáadása' },
  { id: 'c-1', base: 1, f: ['sub'], name: 'Egyjegyű elvétele' },
  { id: 'c+1c', base: 0.6, f: ['add', 'carry'], name: 'Összeadás tízesátlépéssel' },
  { id: 'c-1c', base: 0.4, f: ['sub', 'carry'], name: 'Kivonás tízesátlépéssel' },
  { id: 'c+2', base: 0.3, f: ['add', 'two'], name: 'Két kétjegyű összeadása' },
  { id: 'c-2', base: 0.1, f: ['sub', 'two'], name: 'Két kétjegyű kivonása' },
  { id: 'c+2c', base: -0.3, f: ['add', 'two', 'carry'], name: 'Kétjegyűek összeadása átlépéssel' },
  { id: 'c-2c', base: -0.5, f: ['sub', 'two', 'carry'], name: 'Kétjegyűek kivonása átlépéssel' }
];
function makeCalc(id, rnd = Math.random) {
  const r = (a, b) => a + Math.floor(rnd() * (b - a + 1)), plus = id[1] === '+', kind = id.slice(2);
  for (;;) {
    let a, b;
    if (kind === 'tens') { a = 10 * r(1, 9); b = 10 * r(1, 9); }
    else if (kind[0] === '1') { a = r(11, 98); b = r(2, 9); }
    else { a = r(11, 98); b = r(11, 88); if (b % 10 === 0) continue; }
    const res = plus ? a + b : a - b;
    if (res < 1 || res > 100) continue;
    const cross = plus ? (a % 10) + (b % 10) > 10 : a % 10 < b % 10;
    const touch = plus && (a % 10) + (b % 10) === 10;
    if (kind !== 'tens' && (cross !== kind.endsWith('c') || touch)) continue;
    return { a, b, op: plus ? '+' : '−', res };
  }
}
// Lépések a számegyenesen: előbb a tízesek, aztán a kerek tízesig, végül a maradék
function jumps({ a, b, op }) {
  const s = op === '+' ? 1 : -1, out = []; let x = a;
  const go = d => { if (d) { out.push({ from: x, to: x + s * d, d }); x += s * d; } };
  go(b - b % 10);
  const u = b % 10, toTen = s > 0 ? (10 - x % 10) % 10 : x % 10;
  if (u && toTen && u > toTen) { go(toTen); go(u - toTen); } else go(u);
  return out;
}
// n·t kiszámolása könnyebb részekből
function splitTimes(n, t) {
  if (n <= 2 || n === 10) return null;
  if (n === 4) return { parts: [2, 2], sign: 1 };
  if (n === 8) return { parts: [4, 4], sign: 1 };
  if (n === 9) return { parts: [10, 1], sign: -1 };
  if (n === 3) return { parts: [2, 1], sign: 1 };
  if (n === 5) return { parts: [2, 3], sign: 1 };
  return { parts: [5, n - 5], sign: 1 };
}

// Merre menjen? Rácsos térkép, ahol a legrövidebb út pontosan n lépés.
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
function shortest(m, from = m.start) {
  const key = (x, y) => y * m.w + x, dist = { [key(...from)]: 0 }, q = [from];
  while (q.length) {
    const [x, y] = q.shift(), d = dist[key(x, y)];
    if (x === m.goal[0] && y === m.goal[1]) return d;
    for (const [dx, dy] of Object.values(DIRS)) { const a = x + dx, b = y + dy; if (free(m, a, b) && !(key(a, b) in dist)) { dist[key(a, b)] = d + 1; q.push([a, b]); } }
  }
  return Infinity;
}
const free = (m, x, y) => x >= 0 && y >= 0 && x < m.w && y < m.h && !m.trees.includes(y * m.w + x);
function makeMaze(n, trees, rnd = Math.random) {
  for (;;) {
    const w = 5, h = 4, at = () => [Math.floor(rnd() * w), Math.floor(rnd() * h)], m = { w, h, start: at(), goal: at(), trees: [] };
    while (m.trees.length < trees) { const [x, y] = at(), k = y * w + x; if (!m.trees.includes(k)) m.trees.push(k); }
    if (free(m, ...m.start) && free(m, ...m.goal) && shortest(m) === n) return m;
  }
}

if (typeof module !== 'undefined') module.exports = { DIRS, shortest, free, makeMaze, Learner, timesPool, nextTable, CALC, makeCalc, jumps, splitTimes, DAY, MIN, TABLE_ORDER };
