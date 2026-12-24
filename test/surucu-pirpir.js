(() => {
  const el = id => document.getElementById(id), now = performance.now();
  const S = window.__gg || (window.__gg = { lastToast: '', lastBanner: '', lastState: '', stT: now, drv: null, runStart: 0 });
  const notes = [];
  const st = window.__stats && window.__stats.state;
  if (!st) return null;
  for (const [id, key] of [['toast', 'lastToast'], ['banner', 'lastBanner']]) {
    const e = el(id), on = e.classList.contains('on');
    if (on && e.textContent !== S[key]) { S[key] = e.textContent; notes.push(id + ': ' + e.textContent); }
    if (!on) S[key] = '';
  }
  if (st !== S.lastState) {
    if (st === 'over') notes.push('BİTTİ: ' + el('oReason').textContent + ' | skor ' + el('oScore').textContent + ' | ' + el('oDist').textContent + ' | ışık ' + el('oCoins').textContent + ' | ' + el('oBest').textContent + ' | süre ' + ((now - S.runStart) / 1000).toFixed(0) + 'sn | görevler: ' + [...el('oMis').querySelectorAll('.mis')].map(m => m.textContent).join(' / '));
    else notes.push('durum: ' + st);
    if (st === 'play' && S.lastState !== 'pause') S.runStart = now;
    S.lastState = st; S.stT = now;
  }
  const ctr = e => { const r = e.getBoundingClientRect(); return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) }; };
  if (st === 'menu' && now - S.stT > 4000) { const c = ctr(el('bStart')); return { note: notes, a: 'click', x: c.x, y: c.y, log: 'tık: KOŞ' }; }
  if (st === 'over' && now - S.stT > 3500) { const c = ctr(el('bAgain')); return { note: notes, a: 'click', x: c.x, y: c.y, log: 'tık: TEKRAR' }; }
  if (st === 'devam' && now - S.stT > 1500) { const c = ctr(el('bBitir')); return { note: notes, a: 'click', x: c.x, y: c.y, log: 'tık: BİTİR' }; }
  const D = window.__ders && window.__ders();   // eğitim: istenen hareketi yapar
  if (st === 'play' && D) { if (D.goster && !D.yapti) return { note: notes, a: 'key', k: [, 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'][Core.DERS[D.i].a], log: 'eğitim: ' + Core.DERS[D.i].ad }; return notes.length ? { note: notes } : null; }
  if (st === 'play') {
    const g = window.__game();
    // İnsan modeli: 0,2 sn'lik karar aralığı (hamleyi son kareye bırakmaz), 1,2 sn ileri bakış,
    // yaklaşan engellerin %12'sini fark etmeme. Karar --delay kadar gecikmeyle gerçek tuş olayı olur.
    if (!S.blind) { S.blind = new Set(); S.judged = 0; }
    const look = g.p.s + g.v * 1.3;
    for (const o of g.world.obs) if (o.id > S.judged && o.s < look) { if (Math.random() < 0.12) S.blind.add(o.id); S.judged = o.id; }
    const obs = g.world.obs.filter(o => !S.blind.has(o.id));
    const c = { decSteps: 12, depth: 6, inflate: 0, safeT: g.boostT > 0 ? g.boostT + Core.K.T_GRACE : g.graceT, boost: g.boostT > 0, boostT: g.boostT };
    const r = Core.plan(g.p, obs, g.world.coins, c);
    const a = r.acts.length ? r.acts[0] : 0;
    const names = {}; for (const k in Core.A) names[Core.A[k]] = k;
    const map = { LEFT: 'ArrowLeft', RIGHT: 'ArrowRight', JUMP: 'ArrowUp', SLIDE: 'ArrowDown' };
    if (a && map[names[a]]) return { note: notes, a: 'key', k: map[names[a]] };
  }
  return notes.length ? { note: notes } : null;
})()
