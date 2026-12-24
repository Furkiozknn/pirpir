// Sekiz oyuncu profili simülasyonu (penceresiz, hızlandırılmış, oyunun kendi çekirdeğiyle).
// node test/profil-sim.mjs [süreÇarpanı]    → her profil için bir JSON satırı
// Her profilin hedefi, oturum süresi, becerisi, risk tercihi ve koşular arası kararları farklıdır.
import fs from 'node:fs';
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
new Function(html.match(/<script id="core">([\s\S]*?)<\/script>/)[1])();
const C = globalThis.Core, K = C.K;
const SC = parseFloat(process.argv[2] || '1');
const DAY = '2026-12-18';
const BP = C.BOT_PROFILES;
const med = a => { if (!a.length) return 0; const s = a.slice().sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
const SPECTACLE = { near: 1, smash: 1, roar: 1, record: 1, stumble: 1, power: 1, gem: 1, mile: 1, shieldbreak: 1 };

// Mağaza kararları
function buyMostExpensive(pr, log) { // çok harcayan: her koşudan sonra alabildiği en pahalıyı alır
  for (;;) {
    const opts = [];
    for (const c of C.COSTUMES) if (!c.secret && !c.gem && !c.hediye && pr.owned.indexOf(c.id) < 0 && pr.wallet >= c.cost) opts.push({ cost: c.cost, f: () => C.buyCostume(pr, c.id), n: 'kostüm:' + c.id });
    for (const k in C.UPG) if (pr.up[k] < C.UP_MAX && pr.wallet >= C.upCost(pr.up[k])) opts.push({ cost: C.upCost(pr.up[k]), f: () => C.buyUpgrade(pr, k), n: 'yükseltme:' + k });
    if (!opts.length) return;
    opts.sort((a, b) => b.cost - a.cost); opts[0].f(); log.push(opts[0].n);
  }
}
function buySaver(pr, log) { // idareli: önce hedef kostüm (Mor Sis, 3000), sonra yalnız en ucuz yükseltme
  if (pr.owned.indexOf('mor') < 0) { if (pr.wallet >= 3000) { C.buyCostume(pr, 'mor'); log.push('kostüm:mor'); } return; }
  let best = null; for (const k in C.UPG) if (pr.up[k] < C.UP_MAX && (!best || pr.up[k] < pr.up[best])) best = k;
  if (best && pr.wallet >= C.upCost(pr.up[best]) * 1.5) { C.buyUpgrade(pr, best); log.push('yükseltme:' + best); }
}
function buyExplorer(pr, log) { // keşifçi: her sistemi bir kez dener: en ucuz yeni kostüm, sonra her yükseltmeden birer seviye
  const c = C.COSTUMES.filter(c => !c.secret && !c.gem && !c.hediye && pr.owned.indexOf(c.id) < 0).sort((a, b) => a.cost - b.cost)[0];
  if (c && pr.wallet >= c.cost) { C.buyCostume(pr, c.id); log.push('kostüm:' + c.id); return; }
  for (const k in C.UPG) if (pr.up[k] === 0 && pr.wallet >= C.upCost(0)) { C.buyUpgrade(pr, k); log.push('yükseltme:' + k); return; }
}

const PROFILES = [
  { id: 'sıradan', hedef: 'kısa molada birkaç koşu', dk: 12, oturum: 3, bot: () => BP.siradan, capKm: 4, shop: null },
  { id: 'acemi', hedef: 'oyunu öğrenmek', dk: 15, oturum: 5, bot: r => ({ depth: 5 + Math.min(3, Math.floor(r / 4)), decSteps: 10, miss: 0.15, fidget: 0.03, blind: Math.max(0.12, 0.3 - 0.01 * r) }), capKm: 3, shop: null },
  { id: 'hırslı', hedef: 'rekor ve günün parkurunda ustalık', dk: 60, oturum: 10, bot: () => BP.hirsli, capKm: 15, shop: buyMostExpensive, daily: r => r % 2 === 1 },
  { id: 'hikâye', hedef: 'bütün bölgeleri ve olayları görmek', dk: 30, oturum: 4, bot: () => ({ depth: 9, decSteps: 7, miss: 0.05, blind: 0.1, coins: false }), capKm: 6, shop: null },
  { id: 'keşifçi', hedef: 'her sistemi, gizli içeriği bulmak', dk: 30, oturum: 6, bot: () => ({ depth: 9, decSteps: 7, miss: 0.06, fidget: 0.02, blind: 0.12, coins: true }), capKm: 7, shop: buyExplorer, daily: r => r % 3 === 2 },
  { id: 'çok harcayan', hedef: 'her şeyi hemen satın almak', dk: 40, oturum: 5, bot: () => ({ depth: 8, decSteps: 8, miss: 0.07, blind: 0.11, coins: true }), capKm: 6, shop: buyMostExpensive },
  { id: 'ücretsiz/idareli', hedef: 'biriktirip en pahalı kostümü almak', dk: 40, oturum: 5, bot: () => ({ depth: 8, decSteps: 8, miss: 0.07, blind: 0.11, coins: true }), capKm: 6, shop: buySaver },
  { id: 'yayıncı', hedef: 'izlenesi anlar, kıl payları', dk: 30, oturum: 6, bot: () => BP.gosteris, capKm: 8, shop: null },
];

for (const P of PROFILES) {
  const rnd = C.mulberry32(P.id.length * 977 + P.dk), pr = C.defaultProfile();
  pr.daily = C.makeDaily(DAY);
  const budget = P.dk * SC * 60;
  let t = 0, r = 0;
  const dist = [], secs = [], scores = [], coins = [], why = {}, shop = [], seen = new Set(), sys = new Set(), dayTries = [];
  let first = null, firstPower = null, firstMission = null, spect = 0, near = 0, stumbles = 0, under30 = 0, runsTo500 = null, upgradeAt = null, scoreBeforeUp = [], scoreAfterUp = [];
  const unlock = {};
  while (t < budget) {
    const daily = P.daily && P.daily(r);
    const g = new C.Game(daily ? C.daySeed(DAY) : 40000 + r * 131 + P.dk, pr);
    if (daily) { g.dayKey = DAY; sys.add('günün parkuru'); }
    const bot = new C.Bot(Object.assign({ rnd }, P.bot(r)));
    let steps = 0;
    while (!g.over && g.dist() < P.capKm * 1000) {
      g.step(K.DT, bot.act(g)); steps++;
      for (const e of g.events) {
        if (SPECTACLE[e.type]) spect++;
        if (e.type === 'power') { sys.add('güç:' + e.a); if (firstPower === null) firstPower = +(t + steps / 60).toFixed(0); }
        if (e.type === 'mission' && firstMission === null) firstMission = +(t + steps / 60).toFixed(0);
        if (e.type === 'jump' || e.type === 'slide' || e.type === 'lane' || e.type === 'gem' || e.type === 'roar' || e.type === 'record' || e.type === 'stumble' || e.type === 'smash' || e.type === 'mission') sys.add(e.type);
      }
      g.events.length = 0;
      const z = Math.floor(g.dist() / K.THEME_LEN) % 3; if (!seen.has(z)) { seen.add(z); unlock['bölge' + (z + 1)] = { kosu: r + 1, dk: +((t + steps / 60) / 60).toFixed(1) }; }
    }
    if (!g.over) g.die('sınır');
    const s = steps / 60; t += s; r++;
    dist.push(Math.floor(g.dist())); secs.push(s); scores.push(g.score); coins.push(g.coins);
    why[g.reason] = (why[g.reason] || 0) + 1; near += g.run.near; stumbles += g.run.stumbles;
    if (s < 30) under30++;
    if (runsTo500 === null && g.dist() >= 500) runsTo500 = r;
    if (first === null) first = { m: Math.floor(g.dist()), sn: +s.toFixed(0), olum: g.reason };
    if (daily) dayTries.push(g.score);
    if (g.newAch && g.newAch.length) for (const a of g.newAch) sys.add('başarım');
    const anyUp = Object.values(pr.up).some(v => v > 0);
    (anyUp ? scoreAfterUp : scoreBeforeUp).push(g.score / Math.max(1, s));
    if (P.shop) { const before = shop.length; P.shop(pr, shop); if (shop.length > before) { sys.add('mağaza'); if (upgradeAt === null && shop.slice(before).some(x => x.startsWith('yükseltme'))) upgradeAt = r; } }
    for (const c of C.COSTUMES) if (c.id !== 'mint' && !unlock[c.id] && pr.owned.indexOf(c.id) >= 0) unlock[c.id] = { kosu: r, dk: +(t / 60).toFixed(1) };
  }
  const allMax = Object.values(pr.up).every(v => v >= C.UP_MAX) && C.COSTUMES.every(c => c.secret || c.hediye || pr.owned.includes(c.id));
  const out = {
    hedef: P.hedef, kosu: r, oturumBasiDk: +((t / 60) / Math.max(1, Math.ceil(r / P.oturum))).toFixed(1), toplamDk: +(t / 60).toFixed(1),
    ilkKosu: first, ortancaM: med(dist), enIyiM: Math.max(...dist), ortancaSn: +med(secs).toFixed(0), kisaKosuYuzde: Math.round(100 * under30 / r),
    ilk500mKosu: runsTo500, ilkGucSn: firstPower, ilkGorevSn: firstMission,
    isikDk: Math.round((pr.totalCoins) / (t / 60)), cuzdan: pr.wallet, gorev: pr.mlevel, rutbe: C.rankOf(pr), basarim: Object.keys(pr.ach).length + '/' + C.ACH.length,
    gosteriDk: +(spect / (t / 60)).toFixed(1), kilPayi: near, sendeleme: stumbles, olum: why,
    acilan: unlock, magaza: shop.length ? shop.join(',') : '-', yukseltme: pr.up, hepsiAlindi: allMax,
    sistem: sys.size, gunlukDenemeler: dayTries.length ? dayTries.map(x => Math.round(x / 1000) + 'k').join(' ') : '-',
    puanSnOnce: Math.round(med(scoreBeforeUp)), puanSnSonra: scoreAfterUp.length ? Math.round(med(scoreAfterUp)) : null, rekor: pr.best,
  };
  console.log(P.id + ': ' + JSON.stringify(out));
}
