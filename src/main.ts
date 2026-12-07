import './style.css';

const app = document.querySelector<HTMLElement>('#app');
if (app === null) throw new Error('Missing #app in index.html');

type Month = {
  name: string; short: string; caption: string; fact: string; walk: string; weather: string;
  high: number; low: number; daylight: number; precip: number;
  skyTop: string; skyBot: string; grass: string; leafCol: string;
  leaf: number; flower: number; husk: number; ripe: number; ice: number; snowCover: number;
  rain: number; snowFall: number; sun: number; brown: number; litter: number; groundConkers: number;
};

// Warsaw (IMGW 1991-2020 normals, Warszawa-Okecie) + horse-chestnut phenology at 52N.
// Flowers ONLY in May, green spiky husks in summer, ripe shiny conkers ONLY late Sep-Oct.
const MONTHS: Month[] = [
  { name:'January', short:'Jan', caption:'Bare bones and big, sticky buds.', fact:'The tree is fully dormant. Its large, dark, resin-sticky buds — set last autumn — wait out winter above horseshoe-shaped leaf scars. No leaves, no flowers, no conkers.', walk:'A short, bright walk between frosts. In a hard frost the Glinianki ponds skin with ice — admire it from the bank, never walk on it. Daylight is only about 8 hours.', weather:'Cold, often snowy, lowest sun of the year', high:1, low:-4, daylight:8.3, precip:31, skyTop:'#8fa8bf', skyBot:'#e6edf2', grass:'#dfe7ea', leafCol:'#7a6248', leaf:0, flower:0, husk:0, ripe:0, ice:1, snowCover:1, rain:0, snowFall:1, sun:0.18, brown:0, litter:0.15, groundConkers:0.05 },
  { name:'February', short:'Feb', caption:'Still sleeping — buds quietly swelling.', fact:'Buds may fatten in mild, sunny spells, fuelled by sugars stored in the trunk. Under last year\u2019s fallen leaves, leaf-miner pupae are overwintering.', walk:'Snow still covers the ground on roughly 12 days this month. The G\u00f3rka Szcz\u0119\u015bliwicka hill catches what sun there is; days stretch past 10 hours by month\u2019s end.', weather:'Wintry, thaw-and-freeze spells late on', high:3, low:-3, daylight:10.0, precip:30, skyTop:'#93aec6', skyBot:'#eef0ea', grass:'#dde6e2', leafCol:'#7a6248', leaf:0, flower:0, husk:0, ripe:0, ice:0.9, snowCover:0.8, rain:0.05, snowFall:0.7, sun:0.3, brown:0, litter:0.12, groundConkers:0.03 },
  { name:'March', short:'Mar', caption:'Bud scales peel back — the green switch flips.', fact:'Sticky bud scales loosen and green leaf tips show late in the month in a warm spring. A chestnut can go from bare to leafing out in barely two weeks.', walk:'Snow retreats (about 5 snowy days, mostly early on), the ponds thaw from the edges, and the first returning birds sing. Equinox on 20 March: day and night are equal.', weather:'Thaw, showers, fast-brightening light', high:7, low:-1, daylight:12.0, precip:29, skyTop:'#7fa8cc', skyBot:'#e8f0e8', grass:'#9fbf7d', leafCol:'#8fce62', leaf:0.12, flower:0, husk:0, ripe:0, ice:0.3, snowCover:0.25, rain:0.4, snowFall:0.15, sun:0.45, brown:0, litter:0.08, groundConkers:0 },
  { name:'April', short:'Apr', caption:'Umbrellas opening: palmate leaves unfurl.', fact:'Each leaf is palmate — 5 to 7 pointed leaflets radiating from one stalk tip, like an open hand. They unfold soft and drooping, then flatten into a dense, shady canopy.', walk:'Fresh green everywhere, ducks back on the open ponds, paths busy again. A late frost is still possible, so the tree\u2019s timing is a gamble every spring.', weather:'Mild, spring rain, rare late frost', high:15, low:4, daylight:14.0, precip:35, skyTop:'#6fa5d8', skyBot:'#e6f3e2', grass:'#79b95e', leafCol:'#69b44c', leaf:0.68, flower:0, husk:0, ripe:0, ice:0, snowCover:0, rain:0.4, snowFall:0, sun:0.62, brown:0, litter:0.03, groundConkers:0 },
  { name:'May', short:'May', caption:'The candles are lit!', fact:'For only two to three weeks, upright white flower spikes — the famous \u201ccandles\u201d, 20-30 cm tall — cover the crown. Their yellow blotches turn pink-red after pollination, guiding bumblebees. No conkers yet: fertilised ovaries are only just forming.', walk:'The park\u2019s signature month: hundreds of white horse chestnuts bloom across Szcz\u0119\u015bliwice. Petals speckle the paths; the outdoor pools next door open at the end of May.', weather:'Warm, bright, the greenest month', high:20, low:9, daylight:15.8, precip:56, skyTop:'#5f9ede', skyBot:'#eef6df', grass:'#68b457', leafCol:'#4da244', leaf:1, flower:1, husk:0.02, ripe:0, ice:0, snowCover:0, rain:0.3, snowFall:0, sun:0.78, brown:0, litter:0, groundConkers:0 },
  { name:'June', short:'Jun', caption:'Candles out — green, spiky husks on.', fact:'Fertilised flowers swell into small green husks covered in sparse spikes, each hiding one or two young conkers. Most flowers simply drop. Tiny pale blotches may appear: the first leaf-miner mines.', walk:'The longest days of the year — 16 h 47 min on 21 June, sunset after 21:00. Thunderstorms begin; anglers and picnickers take over the pond banks (no swimming in the ponds).', weather:'Warm, long days, first thunderstorms', high:23, low:12, daylight:16.7, precip:64, skyTop:'#5498dc', skyBot:'#f2f7dc', grass:'#5faf52', leafCol:'#419441', leaf:1, flower:0, husk:0.4, ripe:0, ice:0, snowCover:0, rain:0.35, snowFall:0, sun:0.92, brown:0.05, litter:0, groundConkers:0 },
  { name:'July', short:'Jul', caption:'Peak shade in the hottest month.', fact:'A mature horse chestnut shades well over 100 m\u00b2 — the coolest bench in the park is under one. Green husks reach near full size, but the conkers inside are still soft and pale. Not ripe. Not yet.', walk:'Warsaw\u2019s warmest and wettest month: heat, glassy ponds and sudden afternoon thunderstorms. The pools are full; the chestnut\u2019s shade is prime real estate.', weather:'Hottest month, heavy afternoon storms', high:25, low:15, daylight:16.2, precip:82, skyTop:'#4f97dd', skyBot:'#f7f3d8', grass:'#5aa64e', leafCol:'#3d8f3a', leaf:1, flower:0, husk:0.7, ripe:0, ice:0, snowCover:0, rain:0.5, snowFall:0, sun:1, brown:0.18, litter:0, groundConkers:0 },
  { name:'August', short:'Aug', caption:'A tired green: the leaf miner strikes.', fact:'Brown, scorched-looking blotches now are usually the horse-chestnut leaf miner (Cameraria ohridella), a tiny moth with up to three generations a year in Poland. Heavily mined trees can turn autumn-brown a month early. Husks are large but still green.', walk:'High summer eases off late in the month. The pools close on 31 August, evenings shorten noticeably, and the canopy already rustles a little drier.', weather:'Hot, hazy, storms easing late on', high:25, low:14, daylight:14.6, precip:61, skyTop:'#5b9bda', skyBot:'#f5eed6', grass:'#63a653', leafCol:'#5d9440', leaf:0.97, flower:0, husk:0.9, ripe:0.02, ice:0, snowCover:0, rain:0.35, snowFall:0, sun:0.95, brown:0.45, litter:0.05, groundConkers:0 },
  { name:'September', short:'Sep', caption:'First treasure drops: husks split open.', fact:'Late in the month the green husks yellow, split into two or three parts, and the first shiny, mahogany-brown conkers (kasztany) fall. Children across Poland start collecting them for school crafts. Horse chestnuts are NOT edible for people — they are for looking, collecting and playing conkers.', walk:'Equinox on 23 September. Cooler, golden light, first fallen leaves under the tree — and the first conkers to pocket. Click the tree to shake a few down.', weather:'Mild, golden, first leaf fall', high:19, low:10, daylight:12.6, precip:50, skyTop:'#6da0d4', skyBot:'#f3ecd4', grass:'#6da657', leafCol:'#8aa04a', leaf:0.88, flower:0, husk:1, ripe:0.45, ice:0, snowCover:0, rain:0.3, snowFall:0, sun:0.72, brown:0.5, litter:0.3, groundConkers:0.35 },
  { name:'October', short:'Oct', caption:'Conker season! Treasure on the ground.', fact:'Peak conker fall. Wind gusts shake split husks and glossy kasztany down; the ground under the tree is littered with them. Note the colour honestly: the chestnut itself turns dull yellow-brown and russet — the fiery oranges in the park come from its maple and oak neighbours.', walk:'The best collecting walk of the year. First frosts are possible late on, sun drops to a few hours a day, and leaf litter thickens fast. Click the tree for a gust.', weather:'Cool, windy, first frosts', high:13, low:5, daylight:10.6, precip:40, skyTop:'#7d9ec2', skyBot:'#efe6cf', grass:'#7ba05c', leafCol:'#b08a3e', leaf:0.55, flower:0, husk:0.8, ripe:1, ice:0, snowCover:0, rain:0.38, snowFall:0, sun:0.5, brown:0.35, litter:0.85, groundConkers:1 },
  { name:'November', short:'Nov', caption:'The big undressing.', fact:'Chestnuts shed leaves early and fast, miner-browned foliage first. Bare twigs show off next year\u2019s sticky buds — and the horseshoe leaf scars, complete with \u201cnail\u201d dots, that give the tree its name.', walk:'Grey and quiet: only about 51 hours of sunshine all month. Last conkers darken and rot on the ground — clearing fallen leaves helps reduce next year\u2019s leaf miner.', weather:'Grey, raw, occasional first snow', high:7, low:1, daylight:8.7, precip:36, skyTop:'#8799ad', skyBot:'#dedbd2', grass:'#8a9a72', leafCol:'#9a7c46', leaf:0.1, flower:0, husk:0.25, ripe:0.3, ice:0.1, snowCover:0.12, rain:0.55, snowFall:0.15, sun:0.25, brown:0.2, litter:0.8, groundConkers:0.55 },
  { name:'December', short:'Dec', caption:'Buds again. Full circle.', fact:'Fully dormant once more. Inside each sticky bud, next May\u2019s candles already exist in miniature. The year is a loop — and so is this page.', walk:'The darkest month: 7 h 42 min of daylight on 21 December, sunset at 15:25. Snow returns on about 7 days; the hill and frozen pond edges are for looking at, wrapped up warm.', weather:'Dark, cold, snow returns', high:2, low:-3, daylight:7.8, precip:36, skyTop:'#829ab2', skyBot:'#e2e7eb', grass:'#cfdadd', leafCol:'#7a6248', leaf:0, flower:0, husk:0, ripe:0, ice:0.7, snowCover:0.7, rain:0.05, snowFall:0.8, sun:0.14, brown:0, litter:0.25, groundConkers:0.12 },
];

app.innerHTML = `
  <header>
    <p class="hint">Advent of AI Slop · Day 7 · Seasonal foliage</p>
    <h1>A Year Under the Chestnut</h1>
    <p class="sub">One horse chestnut — <i>kasztanowiec pospolity</i> (<i>Aesculus hippocastanum</i>) — in Park Szcz\u0119\u015bliwice, Ochota, Warsaw. Twelve monthly walks, one timelapse. Drag the year. Catch the conkers.</p>
  </header>
  <div class="stage"><canvas id="scene" width="900" height="540" role="img" aria-label="Illustrated timelapse of a horse chestnut tree in Park Szczesliwice through the year"></canvas></div>
  <section class="controls" aria-label="Timelapse controls">
    <div class="monthline"><span id="monthName">January</span><span id="caption"></span></div>
    <input id="slider" type="range" min="0" max="11.99" step="0.01" value="0" aria-label="Time of year" />
    <div class="ticks" id="ticks">${MONTHS.map((m, i) => `<button type="button" data-m="${i}">${m.short}</button>`).join('')}</div>
    <div class="row">
      <button class="btn" id="playBtn" type="button" aria-pressed="true">\u23f8 Pause</button>
      <button class="btn speed" type="button" data-s="0.5" aria-pressed="false">0.5\u00d7</button>
      <button class="btn speed" type="button" data-s="1" aria-pressed="true">1\u00d7</button>
      <button class="btn speed" type="button" data-s="2" aria-pressed="false">2\u00d7</button>
      <button class="btn" id="shakeBtn" type="button">\ud83c\udf30 Shake the tree</button>
      <span class="basket">\ud83e\uddfa Basket: <span id="basket">0</span> <button class="btn" id="resetBtn" type="button">Empty</button></span>
    </div>
    <p class="hint" id="hint">Tip: in September and October, click the tree (or press Shake) to knock conkers down.</p>
    <p class="hint" aria-live="polite" id="live"></p>
  </section>
  <section class="grid">
    <article class="card"><h2>\ud83c\udf33 The tree this month</h2><p id="fact"></p></article>
    <article class="card"><h2>\ud83c\udf24 Warsaw weather</h2><p><span class="big" id="temps"></span></p><p id="weather"></p><p id="daylight"></p></article>
    <article class="card"><h2>\ud83e\udd7e This month\u2019s walk</h2><p id="walk"></p></article>
  </section>
  <section class="card warn" style="margin-top:1rem"><h2>\u26a0\ufe0f Do not eat the conkers</h2><p><i>Kasztany</i> from the horse chestnut are toxic to people (they contain aescin). They are not sweet chestnuts. Collect them, make little figures from them, carry one for luck — just do not roast them.</p></section>
  <footer>
    <p>An illustrated timelapse, not a photograph. One of the roughly 400 white horse chestnuts counted in Park Szcz\u0119\u015bliwice stands in for all of them. Seasonal timing follows Warsaw\u2019s climate: flowers only in May, green husks through summer, ripe conkers only from late September, leaf-miner browning from July.</p>
    <p>Sources: <a href="https://en.wikipedia.org/wiki/Aesculus_hippocastanum">horse chestnut (Wikipedia)</a> · <a href="https://en.wikipedia.org/wiki/Cameraria_ohridella">horse-chestnut leaf miner</a> · <a href="https://klimat.imgw.pl/pl/climate-normals/">IMGW-PIB climate normals for Warsaw</a> · <a href="https://ochota.um.warszawa.pl/-/park-szczesliwicki">Park Szcz\u0119\u015bliwice, Ochota district</a></p>
  </footer>
`;

const canvas = document.querySelector<HTMLCanvasElement>('#scene')!;
const ctx = canvas.getContext('2d')!;
const slider = document.querySelector<HTMLInputElement>('#slider')!;
const playBtn = document.querySelector<HTMLButtonElement>('#playBtn')!;
const monthName = document.querySelector<HTMLElement>('#monthName')!;
const captionEl = document.querySelector<HTMLElement>('#caption')!;
const factEl = document.querySelector<HTMLElement>('#fact')!;
const walkEl = document.querySelector<HTMLElement>('#walk')!;
const weatherEl = document.querySelector<HTMLElement>('#weather')!;
const tempsEl = document.querySelector<HTMLElement>('#temps')!;
const daylightEl = document.querySelector<HTMLElement>('#daylight')!;
const liveEl = document.querySelector<HTMLElement>('#live')!;
const basketEl = document.querySelector<HTMLElement>('#basket')!;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const W = 900, H = 540, GROUND = 452;
const startMonth = Number(new URLSearchParams(location.search).get('month')); let t = Number.isFinite(startMonth) && startMonth >= 0 && startMonth < 12 ? startMonth : 0, playing = !reduced, speed = 1, basket = 0, shake = 0, shownMonth = -1;
playBtn.textContent = playing ? '\u23f8 Pause' : '\u25b6 Play the year';
playBtn.setAttribute('aria-pressed', String(playing));

// deterministic pseudo-random
let seed = 42;
const rnd = (): number => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

type Cluster = { x: number; y: number; r: number; rot: number };
const clusters: Cluster[] = [];
for (let i = 0; i < 120; i++) {
  const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd());
  clusters.push({ x: 470 + Math.cos(a) * d * 165, y: 195 + Math.sin(a) * d * 105, r: 17 + rnd() * 17, rot: rnd() * Math.PI });
}
const groundSpots = Array.from({ length: 48 }, () => ({ x: 300 + rnd() * 340, y: GROUND + 8 + rnd() * 62, r: 3 + rnd() * 4, a: rnd() * 6.28 }));
const litterSpots = Array.from({ length: 110 }, () => ({ x: 280 + rnd() * 380, y: GROUND + 4 + rnd() * 70, r: 4 + rnd() * 7, a: rnd() * 6.28 }));

type Branch = { x1: number; y1: number; x2: number; y2: number; w: number };
const branches: Branch[] = [];
const grow = (x: number, y: number, ang: number, len: number, w: number, depth: number): void => {
  const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
  branches.push({ x1: x, y1: y, x2, y2, w });
  if (depth <= 0) return;
  grow(x2, y2, ang - 0.28 - rnd() * 0.3, len * 0.72, w * 0.65, depth - 1);
  grow(x2, y2, ang + 0.22 + rnd() * 0.3, len * 0.74, w * 0.65, depth - 1);
  if (depth > 2) grow(x2, y2, ang + (rnd() - 0.5) * 0.2, len * 0.68, w * 0.6, depth - 1);
};
grow(470, GROUND, -Math.PI / 2, 78, 17, 5);

type Particle = { x: number; y: number; vx: number; vy: number; r: number; rot: number; vr: number; kind: 'snow'|'rain'|'leaf'|'conker'; counted: boolean };
let particles: Particle[] = [];

const hex = (c: string): [number, number, number] => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
const mix = (a: number, b: number, f: number): number => a + (b - a) * f;
const mixCol = (a: string, b: string, f: number): string => {
  const A = hex(a), B = hex(b);
  return `rgb(${Math.round(mix(A[0]!, B[0]!, f))},${Math.round(mix(A[1]!, B[1]!, f))},${Math.round(mix(A[2]!, B[2]!, f))})`;
};
type P = Omit<Month, 'name'|'short'|'caption'|'fact'|'walk'|'weather'|'skyTop'|'skyBot'|'grass'|'leafCol'> & { skyTop: string; skyBot: string; grass: string; leafCol: string };
const params = (tt: number): P => {
  const i = Math.floor(tt) % 12, f = tt - Math.floor(tt), a = MONTHS[i]!, b = MONTHS[(i + 1) % 12]!;
  const n = (k: 'high'|'low'|'daylight'|'precip'|'leaf'|'flower'|'husk'|'ripe'|'ice'|'snowCover'|'rain'|'snowFall'|'sun'|'brown'|'litter'|'groundConkers'): number => mix(a[k], b[k], f);
  return { high:n('high'), low:n('low'), daylight:n('daylight'), precip:n('precip'), leaf:n('leaf'), flower:n('flower'), husk:n('husk'), ripe:n('ripe'), ice:n('ice'), snowCover:n('snowCover'), rain:n('rain'), snowFall:n('snowFall'), sun:n('sun'), brown:n('brown'), litter:n('litter'), groundConkers:n('groundConkers'), skyTop:mixCol(a.skyTop, b.skyTop, f), skyBot:mixCol(a.skyBot, b.skyBot, f), grass:mixCol(a.grass, b.grass, f), leafCol:mixCol(a.leafCol, b.leafCol, f) };
};

const spawnConker = (x?: number): void => {
  particles.push({ x: x ?? 340 + Math.random() * 260, y: 150 + Math.random() * 90, vx: (Math.random() - 0.5) * 30, vy: 10, r: 7, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 4, kind: 'conker', counted: false });
};
const doShake = (): void => {
  shake = 1;
  const mi = Math.floor(t) % 12;
  if (mi === 8 || mi === 9) { for (let i = 0; i < 5; i++) spawnConker(); }
  else if (params(t).leaf > 0.2) { for (let i = 0; i < 6; i++) particles.push({ x: 340 + Math.random() * 260, y: 140 + Math.random() * 110, vx: (Math.random() - 0.5) * 25, vy: 5, r: 6, rot: Math.random() * 6, vr: 2, kind: 'leaf', counted: true }); }
};

const draw = (now: number): void => {
  const p = params(t);
  const mi = Math.floor(t) % 12;
  // sky
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, p.skyTop); g.addColorStop(1, p.skyBot);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // sun: height follows daylight, low and pale in winter
  const sunX = 120 + p.sun * 90, sunY = 120 - p.sun * 55;
  ctx.fillStyle = `rgba(255,214,110,${0.25 + p.sun * 0.65})`;
  ctx.beginPath(); ctx.arc(sunX, sunY, 26 + p.sun * 10, 0, 6.29); ctx.fill();
  // clouds
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  for (let i = 0; i < 3; i++) {
    const cx = ((now * 0.006 * (i + 1)) % (W + 240)) - 120, cy = 52 + i * 36;
    ctx.beginPath(); ctx.ellipse(cx, cy, 62, 17, 0, 0, 6.29); ctx.ellipse(cx + 32, cy + 5, 42, 13, 0, 0, 6.29); ctx.fill();
  }
  // Gorka Szczesliwicka hill (44 m) with its slope, left
  ctx.fillStyle = mixCol('#7d9a72', '#e8edef', p.snowCover * 0.75);
  ctx.beginPath(); ctx.moveTo(0, GROUND); ctx.quadraticCurveTo(105, 268, 235, GROUND); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = `rgba(255,255,255,${0.03 + p.snowCover * 0.82})`; ctx.lineWidth = 20; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(112, 308); ctx.quadraticCurveTo(84, 372, 62, 438); ctx.stroke();
  ctx.fillStyle = 'rgba(30,45,30,0.65)'; ctx.font = '12px system-ui'; ctx.fillText('G\u00f3rka Szcz\u0119\u015bliwicka', 22, 300);
  // distant park trees (maples/oaks give the fiery autumn colour, not the chestnut)
  for (let i = 0; i < 9; i++) {
    const x = 620 + i * 34, y = GROUND - 58 - (i % 3) * 10;
    ctx.fillStyle = mi >= 8 && mi <= 9 ? ['#c96a2e', '#d99a35', '#a84f28'][i % 3]! : mixCol(p.leafCol, '#5d7d55', 0.4);
    if (p.leaf > 0.05) { ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(x, y, 24, 0, 6.29); ctx.fill(); }
    else { ctx.strokeStyle = '#5d4a38'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x, GROUND); ctx.lineTo(x, y + 12); ctx.moveTo(x, y + 22); ctx.lineTo(x - 10, y + 4); ctx.moveTo(x, y + 22); ctx.lineTo(x + 10, y + 2); ctx.stroke(); }
  }
  ctx.globalAlpha = 1;
  // ground
  ctx.fillStyle = p.grass; ctx.fillRect(0, GROUND, W, H - GROUND);
  if (p.snowCover > 0.03) { ctx.fillStyle = `rgba(248,250,252,${p.snowCover * 0.9})`; ctx.fillRect(0, GROUND, W, H - GROUND); }
  // Glinianki pond, bottom-left
  ctx.save();
  ctx.beginPath(); ctx.ellipse(150, 492, 138, 36, 0, 0, 6.29); ctx.clip();
  ctx.fillStyle = p.ice > 0.5 ? '#cfdde6' : mixCol('#7db3d9', '#4d84b5', p.sun * 0.4); ctx.fillRect(0, 450, 300, 90);
  if (p.ice > 0.1) { ctx.fillStyle = `rgba(240,247,250,${p.ice})`; ctx.fillRect(0, 450, 300, 90); ctx.strokeStyle = 'rgba(120,150,170,0.7)'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(30 + i * 60, 468); ctx.lineTo(70 + i * 55, 492); ctx.stroke(); } }
  else { ctx.strokeStyle = 'rgba(255,255,255,0.55)'; for (let i = 0; i < 4; i++) { const y = 472 + i * 11 + Math.sin(now * 0.001 + i) * 2; ctx.beginPath(); ctx.moveTo(38, y); ctx.lineTo(250, y); ctx.stroke(); } }
  ctx.restore();
  ctx.fillStyle = 'rgba(30,45,30,0.6)'; ctx.font = '11px system-ui'; ctx.fillText('Glinianki ponds', 88, 536);
  // ducks Apr-Sep
  if (mi >= 3 && mi <= 8 && p.ice < 0.3) {
    for (let d = 0; d < 2; d++) {
      const dx = 105 + d * 52 + Math.sin(now * 0.0004 + d * 2) * 16, dy = 488 + d * 9;
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(dx, dy, 11, 6, 0, 0, 6.29); ctx.fill();
      ctx.fillStyle = '#3d7a37'; ctx.beginPath(); ctx.arc(dx + 10, dy - 5, 4.2, 0, 6.29); ctx.fill();
      ctx.fillStyle = '#e8a51c'; ctx.beginPath(); ctx.moveTo(dx + 14, dy - 5); ctx.lineTo(dx + 19, dy - 3); ctx.lineTo(dx + 14, dy - 2); ctx.fill();
    }
  }
  // path + bench
  ctx.strokeStyle = '#cbb98f'; ctx.lineWidth = 20; ctx.beginPath(); ctx.moveTo(300, 538); ctx.quadraticCurveTo(520, 486, 900, 500); ctx.stroke();
  ctx.strokeStyle = '#6d5433'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(700, 462); ctx.lineTo(748, 462); ctx.moveTo(706, 462); ctx.lineTo(706, 478); ctx.moveTo(742, 462); ctx.lineTo(742, 478); ctx.stroke();
  // litter + ground conkers
  for (const s of litterSpots) { ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.a); ctx.fillStyle = `rgba(150,105,45,${p.litter * 0.65})`; ctx.beginPath(); ctx.ellipse(0, 0, s.r, s.r * 0.5, 0, 0, 6.29); ctx.fill(); ctx.restore(); }
  const gc = Math.floor(p.groundConkers * groundSpots.length);
  for (let i = 0; i < gc; i++) { const s = groundSpots[i]!; ctx.fillStyle = '#6d3d1c'; ctx.beginPath(); ctx.arc(s.x, s.y, 4.6, 0, 6.29); ctx.fill(); ctx.fillStyle = '#caa06a'; ctx.beginPath(); ctx.arc(s.x - 1, s.y - 1.4, 1.7, 0, 6.29); ctx.fill(); }
  // tree trunk + branches
  ctx.strokeStyle = '#5d4a38'; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(452, GROUND + 4); ctx.quadraticCurveTo(466, 392, 470, 374); ctx.quadraticCurveTo(474, 392, 490, GROUND + 4); ctx.closePath(); ctx.fillStyle = '#6b5744'; ctx.fill();
  for (const b of branches) { ctx.lineWidth = Math.max(1.2, b.w); ctx.beginPath(); ctx.moveTo(b.x1, b.y1); ctx.lineTo(b.x2, b.y2); ctx.stroke(); }
  // foliage / flowers / husks, with shake
  const shX = shake > 0.01 ? Math.sin(now * 0.045) * 5 * shake : 0;
  ctx.save(); ctx.translate(shX, 0);
  for (const c of clusters) {
    if (p.leaf > 0.03) {
      ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.rot);
      ctx.fillStyle = p.brown > 0.08 && ((c.x * 7 + c.y) % 5 < p.brown * 5) ? '#8a6b35' : p.leafCol;
      ctx.globalAlpha = Math.min(1, p.leaf * 1.4);
      for (let k = 0; k < 3; k++) { ctx.save(); ctx.rotate((k * 2.1) + c.rot); ctx.beginPath(); ctx.ellipse(c.r * 0.55, 0, c.r * 0.62, c.r * 0.3, 0, 0, 6.29); ctx.fill(); ctx.restore(); }
      ctx.restore(); ctx.globalAlpha = 1;
    } else {
      // fat sticky winter buds, only at some branch tips
      if (((c.x * 13 + c.y * 7) | 0) % 6 === 0) { ctx.fillStyle = '#6e4525'; ctx.beginPath(); ctx.ellipse(c.x, c.y, 1.9, 3.4, c.rot, 0, 6.29); ctx.fill(); }
    }
    if (p.flower > 0.05) {
      ctx.save(); ctx.translate(c.x, c.y - c.r * 0.4); ctx.globalAlpha = p.flower;
      ctx.fillStyle = '#fff8ec'; ctx.beginPath(); ctx.moveTo(-6, 8); ctx.lineTo(0, -20); ctx.lineTo(6, 8); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e9a7b8'; ctx.beginPath(); ctx.arc(0, -4, 3, 0, 6.29); ctx.fill(); ctx.restore(); ctx.globalAlpha = 1;
    }
    if (p.husk > 0.08) {
      ctx.save(); ctx.translate(c.x + 8, c.y + 8);
      ctx.strokeStyle = '#5d8f3e'; ctx.lineWidth = 1.4;
      for (let sIdx = 0; sIdx < 6; sIdx++) { const a = sIdx * 1.05; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 6, Math.sin(a) * 6); ctx.lineTo(Math.cos(a) * 9.5, Math.sin(a) * 9.5); ctx.stroke(); }
      ctx.fillStyle = p.ripe > 0.4 ? '#a98a4a' : '#79b34f'; ctx.beginPath(); ctx.arc(0, 0, 7, 0, 6.29); ctx.fill();
      if (p.ripe > 0.35) { ctx.fillStyle = '#7a451a'; ctx.beginPath(); ctx.arc(0, 2, 4.6, 0, 6.29); ctx.fill(); ctx.fillStyle = '#d9b77c'; ctx.beginPath(); ctx.arc(-1, 0.5, 1.6, 0, 6.29); ctx.fill(); }
      ctx.restore();
    }
  }
  ctx.restore();
  // bees in May
  if (p.flower > 0.3 && !reduced) {
    ctx.fillStyle = '#3a2c10';
    for (let i = 0; i < 3; i++) { const bx = 470 + Math.cos(now * 0.0012 + i * 2.1) * 105, by = 175 + Math.sin(now * 0.002 + i * 2.1) * 55; ctx.beginPath(); ctx.ellipse(bx, by, 4, 2.6, 0, 0, 6.29); ctx.fill(); }
  }
  // a walker on the monthly walk: coat colour follows the temperature
  const walkX = 560 + Math.sin(now * (playing && !reduced ? 0.00035 : 0)) * 120;
  const bob = playing && !reduced ? Math.abs(Math.sin(now * 0.008)) * 3 : 0;
  const wy = 492 - bob;
  ctx.strokeStyle = '#333'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(walkX, wy - 26, 6, 0, 6.29); ctx.stroke();
  ctx.strokeStyle = p.high < 6 ? '#31598c' : p.high < 16 ? '#b3543a' : '#e0a51f'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(walkX, wy - 20); ctx.lineTo(walkX, wy - 6); ctx.stroke();
  ctx.strokeStyle = '#333'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(walkX, wy - 6); ctx.lineTo(walkX - 6, wy + 8); ctx.moveTo(walkX, wy - 6); ctx.lineTo(walkX + 6, wy + 8); ctx.stroke();
  if (p.rain > 0.45) { ctx.strokeStyle = '#28418c'; ctx.beginPath(); ctx.arc(walkX, wy - 30, 15, Math.PI, 0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(walkX, wy - 30); ctx.lineTo(walkX, wy - 18); ctx.stroke(); }
  // falling objects + weather particles
  if (!reduced) {
    if (p.snowFall > 0.15 && Math.random() < p.snowFall * 0.7) particles.push({ x: Math.random() * W, y: -6, vx: -6, vy: 22 + Math.random() * 22, r: 2.4, rot: 0, vr: 0, kind: 'snow', counted: true });
    if (p.rain > 0.2 && Math.random() < p.rain) particles.push({ x: Math.random() * W, y: -8, vx: -28, vy: 260, r: 7, rot: 0, vr: 0, kind: 'rain', counted: true });
    if ((mi === 8 || mi === 9) && p.ripe > 0.35 && Math.random() < 0.006) spawnConker();
    if (mi >= 8 && mi <= 10 && Math.random() < 0.03) particles.push({ x: 320 + Math.random() * 300, y: 130 + Math.random() * 120, vx: -14, vy: 12, r: 6, rot: Math.random() * 6, vr: 1.5, kind: 'leaf', counted: true });
  }
  particles = particles.filter((pt) => pt.y < H + 20 && pt.x > -30);
  for (const pt of particles) {
    pt.x += pt.vx * 0.016; pt.y += pt.vy * 0.016; pt.rot += pt.vr * 0.016;
    if (pt.kind === 'conker') {
      pt.vy += 340 * 0.016;
      if (pt.y >= GROUND + 14) { pt.y = GROUND + 14; if (!pt.counted) { pt.counted = true; basket++; basketEl.textContent = String(basket); } pt.vy = 0; pt.vx = 0; }
      ctx.save(); ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot); ctx.fillStyle = '#7a451a'; ctx.beginPath(); ctx.arc(0, 0, 7, 0, 6.29); ctx.fill(); ctx.fillStyle = '#d9b77c'; ctx.beginPath(); ctx.arc(-2, -2, 2.2, 0, 6.29); ctx.fill(); ctx.restore();
    } else if (pt.kind === 'snow') { ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.beginPath(); ctx.arc(pt.x + Math.sin(pt.y * 0.05) * 4, pt.y, pt.r, 0, 6.29); ctx.fill(); }
    else if (pt.kind === 'rain') { ctx.strokeStyle = 'rgba(90,130,190,0.65)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(pt.x, pt.y); ctx.lineTo(pt.x - 3, pt.y + 11); ctx.stroke(); }
    else { ctx.save(); ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot); ctx.fillStyle = '#a8842f'; ctx.beginPath(); ctx.ellipse(0, 0, 7, 3.4, 0, 0, 6.29); ctx.fill(); ctx.restore(); }
  }
  if (shake > 0.005) shake *= 0.94; else shake = 0;
  // light grade
  ctx.fillStyle = mi >= 11 || mi <= 1 ? 'rgba(70,100,150,0.10)' : p.rain > 0.45 ? 'rgba(80,100,130,0.12)' : 'rgba(255,210,110,0.05)';
  ctx.fillRect(0, 0, W, H);
};

const updateInfo = (mi: number): void => {
  const m = MONTHS[mi]!;
  monthName.textContent = m.name; captionEl.textContent = m.caption;
  factEl.textContent = m.fact; walkEl.textContent = m.walk;
  tempsEl.textContent = `${m.high}\u00b0 / ${m.low}\u00b0C`;
  weatherEl.textContent = `${m.weather}. Rain/snow: about ${m.precip} mm this month.`;
  daylightEl.textContent = `Daylight: about ${m.daylight.toFixed(1)} hours. In Warsaw that swing — 7.7 h in December to 16.8 h in June — drives everything on this page.`;
  liveEl.textContent = `${m.name}: ${m.caption}`;
  canvas.classList.toggle('shakeable', mi === 8 || mi === 9);
  canvas.setAttribute('aria-label', `${m.name} in Park Szczesliwice: ${m.caption} ${m.fact}`);
  document.querySelectorAll<HTMLButtonElement>('#ticks button').forEach((b, i) => b.classList.toggle('active', i === mi));
};

let last = performance.now();
const frame = (now: number): void => {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (playing) { t = (t + dt * speed / 4) % 12; slider.value = String(t); }
  const mi = Math.floor(t) % 12;
  if (mi !== shownMonth) { shownMonth = mi; updateInfo(mi); }
  draw(now);
  requestAnimationFrame(frame);
};
requestAnimationFrame(frame);

slider.addEventListener('input', () => { t = Number(slider.value); shownMonth = -1; });
playBtn.addEventListener('click', () => { playing = !playing; playBtn.textContent = playing ? '\u23f8 Pause' : '\u25b6 Play the year'; playBtn.setAttribute('aria-pressed', String(playing)); });
document.querySelectorAll<HTMLButtonElement>('.speed').forEach((b) => b.addEventListener('click', () => {
  speed = Number(b.dataset['s']); document.querySelectorAll<HTMLButtonElement>('.speed').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
}));
document.querySelectorAll<HTMLButtonElement>('#ticks button').forEach((b) => b.addEventListener('click', () => { t = Number(b.dataset['m']); slider.value = String(t); shownMonth = -1; }));
document.querySelector<HTMLButtonElement>('#shakeBtn')!.addEventListener('click', doShake);
document.querySelector<HTMLButtonElement>('#resetBtn')!.addEventListener('click', () => { basket = 0; basketEl.textContent = '0'; particles = particles.filter((p) => p.kind !== 'conker'); });
canvas.addEventListener('click', (e) => {
  const r = canvas.getBoundingClientRect();
  const x = (e.clientX - r.left) * (W / r.width), y = (e.clientY - r.top) * (H / r.height);
  if (Math.hypot(x - 470, y - 195) < 185) doShake();
});
updateInfo(0);
