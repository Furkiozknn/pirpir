// Varsayımsal harcama senaryosu (_ortak\DEGERLENDIRME.md 2b): oyunda mağaza yok, yalnız burada simüle edilir.
// node test/harcama-sim.mjs   → üç düzey, aynı beceri ve aynı parkurlar; fark yalnız cüzdana eklenen "ışık paketi".
import fs from 'node:fs';
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
new Function(html.match(/<script id="core">([\s\S]*?)<\/script>/)[1])();
const C = globalThis.Core, K = C.K;
const SKILL = { depth: 8, decSteps: 8, miss: 0.07, blind: 0.11, coins: true }; // orta beceri, üç düzeyde aynı
const LIMIT_DK = 90, OTURUM_DK = 20, PAKET = 3000;
const items = pr => {
  const o = [];
  for (const k in C.UPG) if (pr.up[k] < C.UP_MAX) o.push({ n: 'yükseltme:' + k, cost: C.upCost(pr.up[k]), f: () => C.buyUpgrade(pr, k) });
  for (const c of C.COSTUMES) if (!c.secret && !c.gem && !c.hediye && !pr.owned.includes(c.id)) o.push({ n: 'kostüm:' + c.id, cost: c.cost, f: () => C.buyCostume(pr, c.id) });
  return o.sort((a, b) => a.cost - b.cost);
};
const TOTAL = items(C.defaultProfile()).length + 3 * (C.UP_MAX - 1); // her yükseltmenin 5 seviyesi ayrı açılım
const LEVELS = [
  { id: 'bedava', pay: () => 0 },
  // az harcayan: ilk sıkıcı beklemede (3 koşu üst üste hiçbir şey alınamadıysa) bir kez paket alır
  { id: 'az harcayan', pay: (pr, st) => (!st.paid && st.dry >= 3 && items(pr).length) ? (st.paid = 1, PAKET) : 0 },
  // bol harcayan: kaynak sınırı yok; açılan her şeyi hemen alır
  { id: 'bol harcayan', pay: (pr, st) => st.paid ? 0 : (st.paid = 1, 1e6) },
];
const rows = [];
for (const L of LEVELS) {
  const pr = C.defaultProfile(), rnd = C.mulberry32(4242), st = { paid: 0, dry: 0, spent: 0 };
  let t = 0, r = 0, bought = 0, lastBuy = 0, maxGap = 0, first = null, half = null, all = null, gapAt = '';
  const sps = { once: [], sonra: [] }, best = [], dist = { once: [], sonra: [] }, early = [];
  const buy = () => {
    const add = L.pay(pr, st); if (add) { pr.wallet += add; st.spent += add; }
    let any = false;
    for (;;) { const o = items(pr).filter(x => pr.wallet >= x.cost); if (!o.length) break; o[0].f(); bought++; any = true; }
    if (any) { const gap = t - lastBuy; if (gap > maxGap) { maxGap = gap; gapAt = bought + '. açılım öncesi'; } lastBuy = t; st.dry = 0; } else st.dry++;
    if (first === null && bought >= 1) first = t; if (half === null && bought >= TOTAL / 2) half = t; if (all === null && bought >= TOTAL) all = t;
  };
  buy(); // bol harcayan ilk koşudan önce her şeyi alır
  while (t < LIMIT_DK * 60) {
    const g = new C.Game(70000 + r * 131, pr), bot = new C.Bot(Object.assign({ rnd }, SKILL));
    let steps = 0;
    while (!g.over && g.dist() < 8000) { g.step(K.DT, bot.act(g)); steps++; g.events.length = 0; }
    if (!g.over) g.die('sınır');
    const s = steps / 60; t += s; r++;
    (bought < TOTAL ? sps.once : sps.sonra).push(g.score / s); best.push(g.score); (bought < TOTAL ? dist.once : dist.sonra).push(g.dist()); if (r <= 10) early.push(g.dist());
    buy();
  }
  if (all === null && t - lastBuy > maxGap) { maxGap = t - lastBuy; gapAt = 'son açılımdan sonra (bitmedi)'; }
  const dk = x => x === null ? '—' : +(x / 60).toFixed(0);
  const med = a => a.length ? a.slice().sort((x, y) => x - y)[Math.floor(a.length / 2)] : null;
  const ups = Object.values(pr.up);
  rows.push({ duzey: L.id, ilkAcilimDk: dk(first), yariDk: dk(half), hepsiDk: dk(all), enUzunBeklemeDk: dk(maxGap), bekleme: gapAt, kosu: r, oturum: Math.ceil(t / 60 / OTURUM_DK),
    acilim: bought + '/' + TOTAL, harcanan: L.id === 'bol harcayan' ? 'sınırsız' : st.spent + ' ışık',
    ilk10KosuOrtancaM: Math.round(med(early)), mAlimOncesi: dist.once.length ? Math.round(med(dist.once)) : null, mHepsiSonra: dist.sonra.length ? Math.round(med(dist.sonra)) : null, ortancaSkor: Math.round(med(best)), rutbe: C.rankOf(pr), yukseltme: ups.join('/'), isikDk: Math.round(pr.totalCoins / (t / 60)) });
}
for (const x of rows) console.log(JSON.stringify(x));
