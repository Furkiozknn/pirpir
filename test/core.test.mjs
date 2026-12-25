// Çekirdek mantık testleri: node test/core.test.mjs [hizli]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const html = fs.readFileSync(path.join(dir, '..', 'index.html'), 'utf8');
const m = html.match(/<script id="core">([\s\S]*?)<\/script>/);
if (!m) { console.error('core betiği bulunamadı'); process.exit(1); }
new Function(m[1])();
const C = globalThis.Core, K = C.K;
const quick = process.argv.includes('hizli');
let fails = 0;
const ok = (c, msg) => { if (!c) { fails++; console.log('  HATA: ' + msg); } };
const t0 = Date.now();

// 1) Yol: sınırlar ve aralık
{
  const w = new C.World(1234); w.genPathTo(30000);
  let minY = 1e9, maxY = -1e9, maxYaw = 0, maxStep = 0, minDz = 1e9;
  for (let i = 1; i < w.nx.length; i++) {
    minY = Math.min(minY, w.ny[i]); maxY = Math.max(maxY, w.ny[i]); maxYaw = Math.max(maxYaw, Math.abs(w.nyaw[i]));
    const d = Math.hypot(w.nx[i] - w.nx[i - 1], w.ny[i] - w.ny[i - 1], w.nz[i] - w.nz[i - 1]);
    maxStep = Math.max(maxStep, Math.abs(d - K.DS));
  }
  console.log(`yol: y ${minY.toFixed(1)}..${maxY.toFixed(1)}  |yaw|max ${maxYaw.toFixed(2)}  aralık sapması ${maxStep.toExponential(1)}`);
  ok(minY > 8 && maxY < 48, 'yol yüksekliği sınır dışı');
  ok(maxYaw < 1.9, 'yol kendi üstüne dönüyor olabilir');
  ok(maxStep < 1e-6, 'düğüm aralığı sabit değil');
}

// 2) Üretim değişmezleri
for (const seed of [1, 2, 3, 4, 5]) {
  const w = new C.World(seed); w.ensure(15000);
  const rows = new Map(); let maxWin = 0, maxCoinWin = 0;
  for (const o of w.obs) {
    if (o.type === 'gap') {
      const v = C.baseSpeed(o.s), jump = v * 2 * K.JUMP_V / K.GRAV;
      ok(o.len <= jump * 0.62, `boşluk çok uzun s=${o.s} len=${o.len} zıplama=${jump.toFixed(1)}`);
      ok(o.s % K.DS === 0 && o.len % K.DS === 0, 'boşluk segment sınırına oturmuyor');
      for (const b of w.obs) if (b !== o && b.type !== 'gap') ok(b.s < o.s - 2 || b.s > o.s + o.len + 4, `boşluk içinde/dibinde engel s=${o.s}`);
    } else if (o.type === 'full' || o.type === 'geyser') {
      const k = Math.round(o.s * 10); rows.set(k, (rows.get(k) || 0) + 1);
    }
  }
  for (const [k, n] of rows) ok(n < 3, `üç şerit de kapalı s=${k / 10}`);
  for (let s = 0; s < 15000; s += 100) {
    maxWin = Math.max(maxWin, w.obs.filter(o => o.s >= s && o.s < s + 284).length);
    maxCoinWin = Math.max(maxCoinWin, w.coins.filter(o => o.s >= s && o.s < s + 284).length);
  }
  ok(maxWin <= 60 && maxCoinWin <= 200, `pencere başına nesne fazla: engel ${maxWin}, ışık ${maxCoinWin}`);
  if (seed === 1) console.log(`üretim: 15 km'de ${w.obs.length} engel, ${w.coins.length} ışık, ${w.pups.length} güçlendirme; pencere en çok ${maxWin} engel / ${maxCoinWin} ışık`);
  // belirlenimcilik
  const w2 = new C.World(seed); w2.ensure(15000);
  ok(JSON.stringify(w.obs) === JSON.stringify(w2.obs), 'aynı tohum farklı parkur üretti');
}

// 3) Geçilebilirlik: paylı (şişirilmiş çarpışma kutusu + yavaş tepki) planlayıcı ölmemeli
function runBot(seed, km, cfg, noPower) {
  const g = new C.Game(seed, C.defaultProfile()), bot = new C.Bot(cfg);
  let steps = 0, maxObs = 0, maxCoins = 0, maxNodes = 0;
  while (!g.over && g.dist() < km * 1000) {
    if (noPower) for (const u of g.world.pups) u.taken = true;
    g.step(K.DT, bot.act(g)); g.events.length = 0; steps++;
    if (steps % 600 === 0) { maxObs = Math.max(maxObs, g.world.obs.length); maxCoins = Math.max(maxCoins, g.world.coins.length); maxNodes = Math.max(maxNodes, g.world.nx.length); }
  }
  return { g, bot, steps, maxObs, maxCoins, maxNodes };
}
{
  const seeds = quick ? [11, 12] : [11, 12, 13, 14, 15, 16, 17, 18, 19, 20], km = quick ? 5 : 12;
  let dead = 0;
  for (const seed of seeds) {
    const r = runBot(seed, km, { inflate: 0.35, decSteps: 12, depth: 8 }, true);
    if (r.g.over) { dead++; console.log(`  tohum ${seed}: ${r.g.dist().toFixed(0)} m'de öldü (${r.g.reason}), plan başarısız ${r.bot.fail}`); }
  }
  console.log(`geçilebilirlik (paylı bot, güçlendirmesiz): ${seeds.length} tohum × ${km} km, ölen ${dead}`);
  ok(dead === 0, 'paylı bot bazı parkurları geçemedi');
}

// 4) Tam oyun: normal bot, ışık toplama, güçlendirme, görev, bellek sınırı
{
  const seeds = quick ? [101] : [101, 102, 103, 104], km = quick ? 4 : 10;
  for (const seed of seeds) {
    const r = runBot(seed, km, { coins: true }, false), g = r.g;
    console.log(`  tohum ${seed}: ${g.dist().toFixed(0)} m, skor ${Math.floor(g.score)}, ışık ${g.coins}, kıl payı ${g.run.near}, güç ${g.run.powers}, parçalanan ${g.run.smash}, en iyi kombo ${g.bestCombo}, görev seviyesi ${g.profile.mlevel}, dizi en çok engel ${r.maxObs}/ışık ${r.maxCoins}/düğüm ${r.maxNodes}`);
    ok(!g.over, `normal bot öldü: tohum ${seed} ${g.dist().toFixed(0)} m (${g.reason})`);
    ok(g.coins > km * 100, 'bot çok az ışık topladı');
    ok(g.run.powers > 0, 'güçlendirme alınmadı');
    ok(g.profile.mlevel > 0, 'hiç görev tamamlanmadı');
    ok(r.maxObs < 80 && r.maxCoins < 260 && r.maxNodes < 500, 'diziler sınırsız büyüyor');
  }
}

// 5) Ölüm ve profil: hiç tuşa basmayan oyuncu ölmeli, profil güncellenmeli
{
  const pr = C.defaultProfile(), g = new C.Game(7, pr);
  let n = 0; while (!g.over && n++ < 60 * 120) g.step(K.DT, 0);
  ok(g.over, 'eylemsiz oyuncu 2 dakikada ölmedi');
  ok(pr.runs === 1 && pr.best === g.score, 'profil güncellenmedi');
  ok(pr.wallet === g.coins + g.earned, 'cüzdan koşu sonunda güncellenmedi');
  pr.wallet = 700;
  ok(C.buyUpgrade(pr, 'magnet') && pr.up.magnet === 1 && pr.wallet === 500, 'yükseltme satın alınamadı');
  ok(C.buyCostume(pr, 'gece') && pr.costume === 'gece' && pr.wallet === 100, 'kostüm satın alınamadı');
  ok(!C.buyCostume(pr, 'kor') && !C.buyUpgrade(pr, 'x2') && !C.buyCostume(pr, 'altin') && pr.wallet === 100, 'yetersiz ışıkla / gizli kostüm satın alma engellenmedi');
  const g2 = new C.Game(7, pr); ok(Math.abs(g2.T.magnet - K.T_MAGNET * 1.15) < 1e-9, 'yükseltme süreye yansımadı');
  const d = C.makeDaily('2026-12-17'); ok(d.target > 0 && C.missionText(d).length > 3, 'günlük görev bozuk');
  ok(C.fixProfile(null).missions.length === 3 && C.fixProfile({ missions: [{ type: 'yok' }] }).missions.length === 3, 'profil onarımı bozuk');
  // bozuk kayıt türleri: hiçbiri istisna atmamalı ve oynanabilir profil vermeli
  const bad = [undefined, 5, 'metin', [], { up: null, missions: [] }, { wallet: NaN, best: -3, totalCoins: 'çok', owned: 'mint', costume: 'yok', ach: [1], up: { magnet: 99, x2: 'a' } },
    { missions: 7, daily: { type: 'jumps' }, dayRun: 3, mute: 'evet' }, { missions: [null, { type: 'jumps', target: -1 }, { type: 'jumps', target: 10, prog: 'x' }] }];
  for (const b of bad) {
    let fp = null, err = '';
    try { fp = C.fixProfile(b === undefined ? b : JSON.parse(JSON.stringify(b))); const gg = new C.Game(3, fp); for (let i = 0; i < 300; i++) gg.step(K.DT, 0); gg.die('test'); } catch (e) { err = e.message; }
    ok(!err && fp && fp.missions.length === 3 && fp.up.magnet <= C.UP_MAX && Array.isArray(fp.owned) && fp.owned.includes(fp.costume) && Number.isFinite(fp.wallet) && fp.wallet >= 0,
      `bozuk kayıt onarılamadı: ${JSON.stringify(b)} ${err}`);
  }
  // günün parkuru: aynı gün aynı parkur, farklı gün farklı
  const ds = C.daySeed('2026-12-18'), wa = new C.World(ds), wb = new C.World(C.daySeed('2026-12-18')), wc = new C.World(C.daySeed('2026-12-19'));
  wa.ensure(3000); wb.ensure(3000); wc.ensure(3000);
  ok(JSON.stringify(wa.obs) === JSON.stringify(wb.obs) && JSON.stringify(wa.obs) !== JSON.stringify(wc.obs), 'günün parkuru belirlenimci değil');
  const pd = C.defaultProfile(), gd = new C.Game(ds, pd); gd.dayKey = '2026-12-18'; gd.score = 500; gd.die('test');
  ok(pd.dayRun && pd.dayRun.best === 500 && pd.dayRun.tries === 1, 'günün parkuru sonucu kaydedilmedi');
  // rekor kapısı olayı
  const pr2 = C.defaultProfile(); pr2.bestDist = 150;
  const g3 = new C.Game(4, pr2), bot3 = new C.Bot({}); let rec = false;
  while (!g3.over && g3.dist() < 200) { g3.step(K.DT, bot3.act(g3)); if (g3.events.some(e => e.type === 'record')) rec = true; g3.events.length = 0; }
  ok(rec, 'rekor mesafesi geçilince olay gelmedi');
  // boşluk: denge yerindeyse ilk düşüş affedilir (sıçrar, denge gider), denge yokken ölür
  const gg = new C.Game(9, C.defaultProfile()), mine = new Set();
  const addGap = s => { const o = gg.world.addOb('gap', s, 0); o.len = 6; mine.add(o); };
  const runTo = s => { while (!gg.over && gg.p.s < s) { gg.world.obs = gg.world.obs.filter(o => mine.has(o)); gg.step(K.DT, 0); } };
  addGap(gg.p.s + 30); runTo(gg.p.s + 50);
  ok(!gg.over && gg.run.stumbles === 1 && gg.stumbleT > 0, 'denge yerindeyken boşluk affedilmedi');
  addGap(gg.p.s + 20); runTo(gg.p.s + 40);
  ok(gg.over && gg.reason === 'gap', 'denge yokken boşluk öldürmedi');
}

// 6) Fıskiye: 600 m'den sonra çıkar; açıkken çarpar, kapalıyken geçilir; kapalı geçiş kıl payı sayılır
{
  const w = new C.World(3); w.ensure(8000); const gs = w.obs.filter(o => o.type === 'geyser');
  ok(gs.length > 10, 'fıskiye üretilmedi (' + gs.length + ')'); ok(gs.every(o => o.s > 600), '600 m öncesi fıskiye');
  const o = { type: 'geyser', s: 50, lane: 0, ph: 0, id: 1 }, p = C.newPlayer(); p.s = 50; p.x = 0; p.y = 0;
  p.t = 0.1; ok(C.hitTest(p, [o], 0) === o, 'açık fıskiye çarpmadı'); p.t = 1.2; ok(C.hitTest(p, [o], 0) === null, 'kapalı fıskiye çarptı');
  console.log(`fıskiye: 8 km'de ${gs.length} adet, ilk ${gs[0] && gs[0].s.toFixed(0)} m`);
}

// 7) Coşku: kıl payı artırır, hız ve puan yükselir, taşınca ışık çift; sendeleme söndürür ve yolu yavaşlatır
{
  const CO = C.CO, mk = pr => { const g = new C.Game(21, pr || C.defaultProfile()); g.world.obs = []; g.world.coins = []; g.world.ensure = () => {}; return g; };
  const pr = C.defaultProfile(); pr.recent = [2000, 2000, 2000]; const g = mk(pr);
  ok(g.ease === 1 && g.vm === 1, 'usta oyuncuya kolaylık uygulandı');
  g.addHeat(CO.near); ok(g.cosku() === 0, 'tek kıl payı basamak atlattı'); g.addHeat(CO.near); g.addHeat(CO.near); ok(g.cosku() === 1 && g.events.some(e => e.type === 'cosku'), 'coşku basamağı gelmedi');
  for (let i = 0; i < 120; i++) g.step(K.DT, 0); ok(g.vm > 1.03 && g.coMul() === 1 + CO.score || g.cosku() === 0, 'coşku hızı artırmadı');
  for (let i = 0; i < 12; i++) g.addHeat(CO.near); ok(g.tasT === CO.tasT && g.run.tas === 1, 'taşkın başlamadı');
  const c0 = g.coins; g.world.coins = [{ s: g.p.s + 0.5, x: g.p.x, y: 0.9, taken: false }]; g.step(K.DT, 0); ok(g.coins === c0 + 2, 'taşkında ışık çift sayılmadı');
  for (let i = 0; i < 60 * (CO.tasT + 0.2); i++) g.step(K.DT, 0); ok(g.tasT === 0 && g.cosku() <= CO.sonra && g.cosku() >= CO.sonra - 1, 'taşkın bitince basamak yanlış');
  const v0 = g.vm; g.world.obs = [{ id: 1e6, type: 'full', s: g.p.s + 3, lane: g.p.lane, len: 0, dead: false, passed: false }]; for (let i = 0; i < 40; i++) g.step(K.DT, 0);
  ok(g.run.stumbles === 1 && g.cosku() === 0 && g.vm < v0 - 0.1 && g.vm < 0.95, 'sendeleme yolu yavaşlatmadı (' + g.vm.toFixed(2) + ')');
  ok(mk().ease < 1, 'ilk koşuda kolaylık yok'); const zor = C.defaultProfile(); zor.recent = [150, 200, 300]; zor.runs = 3; ok(mk(zor).ease === 0.88, 'kısa koşan oyuncuya kolaylık yok');
  const gd = mk(zor); gd.dayKey = 'x'; for (let i = 0; i < 180; i++) gd.step(K.DT, 0); ok(Math.abs(gd.vm - 1) < 1e-6, 'günün parkurunda kolaylık uygulandı');
  ok(JSON.stringify(C.fixProfile({ recent: ['a', -1, 5, 6, 7, 8] }).recent) === '[6,7,8]', 'son koşular onarılmadı');
}
// 8) En yüksek coşkuda da her parkur geçilebilir olmalı
{
  let dead = 0, tas = 0; const seeds = quick ? [31] : [31, 32, 33], km = quick ? 4 : 8;
  for (const seed of seeds) { const pr = C.defaultProfile(); pr.recent = [5000]; const g = new C.Game(seed, pr), bot = new C.Bot({ inflate: 0.3, decSteps: 10, depth: 9 });
    while (!g.over && g.dist() < km * 1000) { for (const u of g.world.pups) u.taken = true; if (g.dist() > 200) { g.heat = C.CO.max; g.tasT = 5; } g.step(K.DT, bot.act(g)); g.events.length = 0; }
    if (g.over) { dead++; console.log(`  tohum ${seed}: coşkuda ${g.dist().toFixed(0)} m'de öldü (${g.reason})`); } }
  console.log(`tam coşkuda geçilebilirlik: ${seeds.length} tohum × ${km} km, ölen ${dead}`); ok(dead === 0, 'tam coşkuda parkur geçilemedi');
}
{ const pr = C.defaultProfile(), sira = [];
  for (const s of [100, 500, 300, 0, 200, 400, 50, 450]) { const g = new C.Game(3, pr); g.score = s; g.die('test'); sira.push(g.topRank); }
  ok(pr.top.map(x => x.s).join() === '500,450,400,300,200' && sira[7] === 1 && sira[6] >= 5, 'en iyi 5 koşu listesi: ' + pr.top.map(x => x.s).join());
  ok(C.fixProfile({ top: [{ s: 5 }, null, { s: 'x' }, { s: 9, m: 3 }] }).top.map(x => x.s).join() === '9,5', 'bozuk liste onarılmadı'); }
// market: eski kayıtta mücevher cüzdanı, mücevherli kostüm yalnız marketten, ikinci nefes koşuda bir kez kurtarır
{ const pr = C.fixProfile({ gems: 7, owned: ['mint'] }); ok(pr.mucevher === 7 && C.fixProfile({ gems: 7, mucevher: 2 }).mucevher === 2, 'mücevher cüzdanı'); pr.wallet = 9999; ok(!C.buyCostume(pr, 'firtina'), 'mücevherli kostüm ışıkla alındı');
  const son = kurtar => { const g = new C.Game(11, C.defaultProfile()); g.kurtar = kurtar; let n = 0; for (let i = 0; i < 60 * 240 && !g.over; i++) { g.events.length = 0; g.step(K.DT, 0); n += g.events.filter(e => e.type === 'kurtar').length; } return { n, m: g.dist() }; };
  const a = son(0), b = son(1); ok(a.n === 0 && b.n === 1 && b.m > a.m, `ikinci nefes ${JSON.stringify([a, b])}`); console.log(`market: hareketsiz koşu ${a.m.toFixed(0)} m, ikinci nefesle ${b.m.toFixed(0)} m`); }
// kazanç aktarma: menüye çıkış ve arka plan ışığı kaydeder, koşu bitince aynı ışık ikinci kez sayılmaz
{ const pr = C.defaultProfile(), g = new C.Game(5, pr); pr.wallet = 10; pr.best = 50; const g2 = new C.Game(5, pr);
  g2.coins = 25; g2.earned = 5; g2.score = 80.7; g2.aktar(); ok(pr.wallet === 40 && pr.totalCoins === 30 && pr.best === 80, 'arka planda aktarılmadı'); g2.aktar(); ok(pr.wallet === 40, 'ışık iki kez sayıldı');
  g2.coins = 30; g2.score = 90; const ach = g2.earned; g2.die('low'); ok(pr.wallet === 10 + 30 + g2.earned && g2.newBest && pr.best === 90 && pr.runs === 1 && pr.recent.length === 1, `bitişte ${pr.wallet} ${g2.earned} ${ach}`);
  const g3 = new C.Game(6, pr), w = pr.wallet; g3.p.s = 400; g3.coins = 7; g3.die('cikis'); ok(pr.wallet === w + 7 + g3.earned && pr.recent.length === 1 && !g3.newBest, 'menüye çıkış'); ok(!!g, ''); }
// eğitim: dört hareket, yanlışta engel yeniden gelir, beklerken kimse çarpılmaz; geçilince önü boşalır
{ const ders = (gecikme, yanlis, gecSn) => {
    const g = new C.Game(7, C.defaultProfile()), d = new C.Ders(g); let t = 0, acc = 0, ilk = -1, sonra = 0, n = 0, bitis = 0, gecti = null; const sira = [], yan = [];
    for (let i = 0; i < 60 * 90 && !g.over && !(bitis && t > bitis + 1); i++) {
      t += K.DT; acc += K.DT * d.kare(K.DT); let a = 0;
      if (!d.bitti && d.goster && !d.yapti) { if (ilk < 0) ilk = t; if (t - ilk >= gecikme) { const w = C.DERS[d.i].a; a = yanlis && n++ % 2 === 0 ? w % 4 + 1 : w; ilk = -1; } } else ilk = -1;
      if (gecSn && t > gecSn) d.son(true);
      a = d.suz(a); if (a) sonra = a;
      while (acc >= K.DT && !g.over) { g.step(K.DT, sonra); sonra = 0; acc -= K.DT; }
      for (const e of g.events) { if (e.type === 'dersok') sira.push(e.a); if (e.type === 'dersyanlis') yan.push(e.a); if (e.type === 'dersbitti') { bitis = t; gecti = e.a; } } g.events.length = 0;
    }
    return { sira: sira.join(), yan: yan.length, bitis, gecti, olu: g.over, sendeleme: g.run.stumbles };
  };
  const D4 = 'sag,sol,yukari,asagi', h = ders(0.05), o = ders(0.8), y = ders(6), w = ders(0.5, true), u = ders(999), gec = ders(999, false, 3);
  console.log(`eğitim: hızlı ${h.bitis.toFixed(1)} sn, orta ${o.bitis.toFixed(1)} sn, yavaş ${y.bitis.toFixed(1)} sn, yanlışlı ${w.bitis.toFixed(1)} sn (${w.yan} yanlış)`);
  for (const [ad, r] of [['hızlı', h], ['orta', o], ['yavaş', y], ['yanlışlı', w]]) ok(r.sira === D4 && !r.olu && !r.sendeleme && r.gecti === false, `eğitim ${ad}: ${JSON.stringify(r)}`);
  ok(h.bitis > 5 && o.bitis < 15 && w.yan === 4, `eğitim süresi ${h.bitis.toFixed(1)} / ${o.bitis.toFixed(1)}, yanlış ${w.yan}`); ok(!u.olu && !u.sendeleme && !u.bitis && u.sira === '', 'hareketsiz oyuncu eğitimde çarpıldı'); ok(gec.gecti === true && !gec.olu && gec.sira === '', 'eğitim geçilemedi');
  const g = new C.Game(9, C.defaultProfile()), d = new C.Ders(g); d.son(true); g.world.ensure(g.p.s + 200); ok(!g.world.obs.some(q => q.s < g.p.s + g.v), 'geçince önünde engel kaldı'); }
// devam et: çarpınca sonuç yazılmaz; dönünce sürer, vazgeçince aynı koşu bir kez yazılır; menüye çıkışta teklif yok
{ const mk = () => { const g = new C.Game(12, C.defaultProfile()); g.teklif = true; g.world.ensure(400); g.p.s = 150; g.coins = 9; g.score = 777.6; g.die('low'); return g; };
  const a = mk(); ok(a.over && a.askida === 'low' && a.profile.runs === 0 && a.profile.best === 0 && a.events.some(e => e.type === 'askida'), 'askıda sonuç yazıldı');
  ok(a.surdur() && !a.over && a.devam && a.graceT > 1.5 && !a.surdur(), 'koşu sürmedi'); const s0 = a.p.s; for (let i = 0; i < 90; i++) a.step(K.DT, 0); ok(!a.over && a.p.s > s0 + 10, 'devamda hemen öldü');
  a.die('high'); ok(a.over && !a.askida && a.profile.runs === 1 && a.profile.best >= 777, 'ikinci çarpışta koşu yazılmadı');
  const b = mk(); b.bitir(); ok(b.over && b.profile.runs === 1 && b.profile.best === 777 && b.score === 777 && b.profile.top.length === 1, `vazgeçince ${b.profile.runs} ${b.profile.best} ${b.score}`); b.bitir(); ok(b.profile.runs === 1, 'koşu iki kez yazıldı');
  const e = new C.Game(12, C.defaultProfile()); e.teklif = true; e.p.s = 90; e.die('cikis'); ok(!e.askida && e.over, 'menüye çıkışta teklif açıldı');
  const f = new C.Game(12, C.defaultProfile()); f.teklif = true; f.world.ensure(200); f.world.obs = [{ id: 1, type: 'gap', s: 100, len: 8, lane: 0 }]; f.p.s = 103; f.die('gap'); ok(f.surdur() && f.p.s >= 110 && f.p.ground, 'boşluğun karşı kıyısına geçmedi'); }
// günlük hediye: yedi gün sırayla, günde bir; kaçan gün sırayı sıfırlamaz, bozuk kayıt onarılır
{ const pr = C.defaultProfile(), gun = i => new Date(Date.UTC(2026, 11, 1 + i)).toISOString().slice(0, 10), al = [];
  for (const i of [0, 1, 5, 6, 20, 21, 22, 23]) { ok(C.hediyeVar(pr, gun(i)), 'hediye yok ' + i); const h = C.hediyeAl(pr, gun(i)); al.push(h.isik || 'm' + h.mucevher); ok(!C.hediyeVar(pr, gun(i)) && C.hediyeAl(pr, gun(i)) === null, 'aynı gün iki hediye'); }
  ok(al.join() === '15,20,25,30,35,40,m1,15' && pr.wallet === 180 && pr.mucevher === 1, `hediye sırası ${al} ${pr.wallet} ${pr.mucevher}`);
  const b = C.fixProfile({ hd: { sira: 'x', tarih: 5 } }), c = C.fixProfile({ hd: { sira: 9, tarih: '2026-12-24' } }); ok(C.hediyeVar(b, gun(3)) && C.HEDIYE[b.hd.sira] && C.HEDIYE[c.hd.sira] && !C.hediyeVar(c, '2026-12-24'), 'bozuk hediye kaydı');
  ok(!C.buyCostume(Object.assign(C.defaultProfile(), { wallet: 99999 }), 'pilot'), 'hediye kostümü satın alındı'); }
// çözünürlük: yavaşta iner, akıcıda çıkar, tutunamadıkça seyrek dener, sabit 30 karede bulanık bırakmaz
{ const cihaz = (taban, hiz, sn) => { const o = new C.Olcek(taban); let n = 0; const iz = []; for (let i = 0; i < sn; i++) { if (o.kare(hiz(o.o, i))) n++; iz.push(o.o); } return { o, n, iz }; };
  const guclu = cihaz(2, () => 60, 60); ok(guclu.o.o === 2 && guclu.n === 0, 'güçlü cihazda keskin kalmadı');
  const orta = cihaz(2, o => Math.min(60, 60 * 1.3 ** 2 / (o * o)), 600); ok(orta.iz.slice(20).every(x => x > 0.95 && x < 1.75) && orta.n < 24, `orta cihaz ${orta.n} değişim, son ${orta.o.o.toFixed(2)}`);
  const zayif = cihaz(1.5, o => Math.min(60, 26 / (o * o)), 120); ok(zayif.iz[8] < 0.95 && zayif.o.o >= 0.5, `zayıf cihaz ${zayif.o.o.toFixed(2)}`);
  const pil = cihaz(2, () => 30, 60); ok(pil.o.o === 1 && pil.o.sabit, `sabit 30 kare ${pil.o.o}`); ok(new C.Olcek(2, 0.9).o === 0.9 && new C.Olcek(1, 1.8).o === 1, 'son ölçek'); }
// aynı koşuda kazanılan başarımların yazısı İngilizcede bütünüyle çevrilir
{ const oku = f => fs.readFileSync(path.join(dir, '..', f), 'utf8').replace(/\r\n/g, '\n'), w = {}, ortak = oku('ortak.js'), son = ortak.indexOf('  const P = CanvasRenderingContext2D');
  ok(son > 0, 'ortak.js içinde çeviri bölümü bulunamadı');
  new Function('window', oku('ceviri.js'))(w);
  const T = dokunma => new Function('window', 'document', 'localStorage', 'matchMedia', 'navigator', ortak.slice(0, son).replace(/^\(function \(\) \{$/m, 'return (function () {') + ' return T; })()')(w, {}, { getItem: k => k === 'fo_dil' ? 'en' : null }, () => ({ matches: dokunma }), { language: 'en-US' });
  const yazi = [...html.matchAll(/toast\(('Başarım: ' \+ (\w+)\.newAch\.join\([^)]*\))\)/g)], adlar = C.ACH.map(a => a.name), ing = Object.fromEntries(w.CEVIRI);
  ok(yazi.length === 2, 'başarım yazısı ' + yazi.length + ' yerde');
  for (const [, ifade, ad] of yazi) for (const n of [1, 2, adlar.length]) for (const d of [false, true]) {
    const s = T(d)(new Function(ad, 'return ' + ifade)({ newAch: adlar.slice(0, n) }));
    ok(s.startsWith('Achievement: ') && adlar.slice(0, n).every(a => ing[a] && s.includes(ing[a]) && !s.includes(a)), `${n} başarım İngilizcede: ${s}`); } }
console.log(`${fails === 0 ? 'TÜM TESTLER GEÇTİ' : fails + ' HATA'}  (${((Date.now() - t0) / 1000).toFixed(1)} sn)`);
process.exit(fails ? 1 : 0);
