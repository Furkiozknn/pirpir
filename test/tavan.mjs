// "Hırslı" modelin sınırsız koşuda nereye kadar gittiğini ölçer: node test/tavan.mjs [koşu] [sınırKm]
import fs from 'node:fs';
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
new Function(html.match(/<script id="core">([\s\S]*?)<\/script>/)[1])();
const C = globalThis.Core, K = C.K, N = parseInt(process.argv[2] || '4', 10), CAP = parseFloat(process.argv[3] || '40') * 1000;
for (let r = 0; r < N; r++) {
  const rnd = C.mulberry32(500 + r), g = new C.Game(9000 + r, C.defaultProfile()), bot = new C.Bot(Object.assign({ rnd }, C.BOT_PROFILES.hirsli));
  let steps = 0; while (!g.over && g.dist() < CAP) { g.step(K.DT, bot.act(g)); g.events.length = 0; steps++; }
  console.log(`koşu ${r + 1}: ${Math.floor(g.dist())} m, ${(steps / 3600).toFixed(1)} dk, hız ${g.v.toFixed(1)} m/sn, skor ${Math.floor(g.score)}, sendeleme ${g.run.stumbles}, bitiş: ${g.over ? g.reason : 'sınır'}`);
}
