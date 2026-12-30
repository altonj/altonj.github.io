/* One red light carries the story: cursor > lit window > monitor > cursor > tail lights. */
{
const $ = s => document.querySelector(s);
const root = document.documentElement;
const rnd = (seed => () => (seed = seed * 16807 % 2147483647) / 2147483647)(42);

/* ---------- generated art ---------- */
$('#stars').innerHTML = Array.from({ length: 70 }, () =>
  `<circle cx="${rnd() * 1600 | 0}" cy="${rnd() * 330 | 0}" r="${(rnd() * 1.1 + .4).toFixed(1)}" opacity="${(rnd() * .5 + .15).toFixed(2)}"/>`).join('');
{ // short afro: a circle with a soft, uneven edge
  let d = 'M746 536';
  for (let i = 0; i <= 30; i++) {
    const a = Math.PI + (i / 30) * Math.PI, r = i % 2 ? 1.035 : .985;
    d += `L${(800 + Math.cos(a) * 62 * r).toFixed(1)} ${(518 + Math.sin(a) * 60 * r).toFixed(1)}`;
  }
  $('#hair').setAttribute('d', d + 'L854 536Q848 572 800 574 752 572 746 536z');
  $('#hair').setAttribute('stroke-linejoin', 'round');
}
$('#cypress').innerHTML = Array.from({ length: 64 }, (_, i) => { // bald cypress: flared trunk, ragged narrow crown
  const side = i % 2 ? 1 : -1, k = rnd() ** 1.3, x = 800 + side * (70 + k * 900), h = 40 + k * 250 * (.7 + rnd() * .5), y = 490 + k * 30, w = h * .15;
  let l = '', r = '';
  for (let n = 0; n < 7; n++) {
    const yy = y - h + n * h * .095, s = w * (.25 + n * .13);
    l += `L${(x - s * (.8 + rnd() * .5)).toFixed(1)} ${(yy + h * .07).toFixed(1)}L${(x - s * .45).toFixed(1)} ${(yy + h * .075).toFixed(1)}`;
    r = `L${(x + s * .45).toFixed(1)} ${(yy + h * .075).toFixed(1)}L${(x + s * (.8 + rnd() * .5)).toFixed(1)} ${(yy + h * .07).toFixed(1)}` + r;
  }
  return `<path d="M${x} ${y - h * 1.04}${l}${r}zM${x - h * .06} ${y}Q${x - h * .012} ${y - h * .12} ${x - h * .012} ${y - h * .5}h${h * .024}Q${x + h * .012} ${y - h * .12} ${x + h * .06} ${y}z"/>`;
}).join('');

{ // Atlanta: [x, width, height, top]
  const B = [[-120,90,70],[-20,80,110],[70,70,80],[150,84,130],[240,60,170,'flat'],[310,74,120],[392,58,205,'step'],[458,70,150],[536,56,250,'round'],[600,64,180],[672,58,235,'step'],[738,30,150],
    [832,62,215,'fin'],[902,72,165],[982,56,265,'step'],[1046,70,175],[1124,64,215,'round'],[1196,80,140],[1284,62,185,'fin'],[1354,90,115],[1452,70,150],[1530,90,90],[1630,90,60]];
  let s = '', w = '';
  const lit = (x, wd, ht) => { for (let y = 484 - ht + 12; y < 476; y += 11) for (let a = x + 7; a < x + wd - 7; a += 9) if (rnd() < .2) w += `M${a} ${y}h4v5h-4z`; };
  for (const [x, wd, ht, top] of B) {
    const y = 490 - ht, m = x + wd / 2;
    s += `M${x} 490V${y}h${wd}V490z`;
    if (top === 'step') s += `M${x + 9} ${y}v-18h${wd - 18}v18zM${x + 19} ${y - 18}v-16h${wd - 38}v16zM${m - 1.5} ${y - 34}v-26h3v26z`;
    if (top === 'round') s += `M${x} ${y}q0-14 ${wd / 2}-14t${wd / 2} 14z`;
    if (top === 'fin') s += `M${x} ${y}v-34q${wd * .7} 4 ${wd} 34z`;
    lit(x, wd, ht);
  }
  s += 'M770 490V170h60V490zM770 170l24-62h12l24 62zM797 108v-46h6v46z'; lit(770, 60, 314); // the tall one with the spire
  $('#skyline').innerHTML = `<path d="${s}" fill="#0d080b"/><path d="${w}" fill="#d99a78" opacity=".5"/><path d="M778 164l18-52M822 164l-18-52M783 150h34M788 134h24" stroke="#c4553f" stroke-width="2" opacity=".7"/>`;
}
// everything the timeline animates that isn't an SVG or HTML element
const S = { rain: 0, water: 940, lamp: 0, traffic: 0, miles: 0, type: 0, indoors: 1, cam: 1, grind: 0, launch: 0, year: 2021, party: 0, cheer: 0, globe: 0, orgs: 0, alone: 0 };

/* ---------- people ----------
   Every limb is a thick round line, drawn twice: a slightly wider rim, then the body on top.
   Walking is derived from position, so it plays correctly in both scroll directions. */
const RED = '#a3201f';
const HAIR = {
  afro: () => { // fuller on top, tapered sides, squared-off hairline
    let d = 'M-24-292L-25-312';
    for (let i = 0; i <= 18; i++) { const a = Math.PI * (1 + i / 18), r = i % 2 ? 1.06 : 1; d += `L${(Math.cos(a) * 28 * r).toFixed(1)} ${(-318 + Math.sin(a) * 25 * r).toFixed(1)}`; }
    return d + 'L25-312 24-292 20-298 19-311-19-311-20-298z';
  },
  short: () => 'M-24-298Q-26-326 0-327 26-326 24-298 18-312 0-313-18-312-24-298z',
  bald: () => 'M-6-322h1z',
  bun: () => 'M-24-294Q-27-326 0-327 27-326 24-294 18-312 0-313-18-312-24-294zM-12-336a12 11 0 1 1 24 0 12 11 0 1 1-24 0z',
  long: () => 'M-26-250Q-34-326 0-328 34-326 26-250H15Q24-300 0-312-24-300-15-250z',
  locs: () => 'M-27-262Q-33-326 0-329 33-326 27-262l-6-4-3 6-3-40Q0-316-15-300l-3 40-3-6z',
  cap: () => 'M-25-300Q-25-328 0-329 25-328 25-300l14 4H-25z',
  curly: () => 'M-31-280q-9-12-1-22-3-16 10-20 8-12 22-10 14-2 22 10 13 4 10 20 8 10-1 22-8 4-10-6-2-20-21-24-19 4-21 24-2 10-10 6z',
};
function figure(o) {
  const { b = 1, shirt = '#2b2024', legs = '#17121a', skin = '#3a241d', hair = 'short', rim = '#b97a5c', hold, pack, skirt } = o;
  const L = (cls, ox, oy, d, w, col) => ({ cls, ox, oy, d, w, col });
  const s = 44 * b, parts = [];
  if (pack) parts.push(L('', 0, 0, `M${-s + 2}-226Q${-s - 24}-190 ${-s + 2}-150`, 30, '#4a1719'));
  parts.push(L('legA', -15, -150, 'M-15-150L-18-8M-18-5h-9', 28 * b, legs), L('legB', 15, -150, 'M15-150L18-8M18-5h9', 28 * b, legs));
  parts.push(L('armA', -s, -236, `M${-s}-236L${-s - 9}-142`, 19 * b, shirt));
  if (!hold) parts.push(L('armB', s, -236, `M${s}-236L${s + 9}-142`, 19 * b, shirt));
  const torso = skirt ? `M${-s + 6}-240Q0-254 ${s - 6}-240L${s - 14}-180 ${s + 2}-92H${-s - 2}L${-s + 14}-180z` : `M${-s + 6}-240Q0-254 ${s - 6}-240L${s - 11}-146H${-s + 11}z`;
  const line = (p, x) => `<path class="${p.cls}" data-o="${p.ox} ${p.oy}" d="${p.d}" stroke-width="${p.w + x}"`;
  const body = `<path d="M0-250v-24" stroke-width="18" stroke="${skin}"/>`;
  return `<g fill="none" stroke="${rim}" stroke-linecap="round" stroke-linejoin="round">${parts.map(p => line(p, 5) + '/>').join('')}<path d="${torso}" stroke-width="15"/><ellipse cy="-296" rx="23" ry="27" stroke-width="5"/><path d="${HAIR[hair]()}" stroke-width="5"/></g>
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">${parts.map(p => line(p, 0) + ` stroke="${p.col}"/>`).join('')}${body}<path d="${torso}" fill="${shirt}" stroke="${shirt}" stroke-width="10"/>
    <ellipse cy="-296" rx="23" ry="27" fill="${skin}"/><path d="${HAIR[hair]()}" fill="${o.dye || '#0a0607'}"/>
    ${o.beard ? '<path d="M-24-296Q-24-267 0-266 24-267 24-296L18-288Q14-281 0-282-14-281-18-288z" fill="#0a0607"/>' : ''}
    ${pack ? `<path d="M-24-240L-28-170M24-240L28-170" stroke="#4a1719" stroke-width="7"/>` : ''}
    ${hold ? `<path d="M${s}-236L${s + 12}-184 ${s - 22}-176" stroke="${rim}" stroke-width="${19 * b + 4}"/><path d="M${s}-236L${s + 12}-184 ${s - 22}-176" stroke="${shirt}" stroke-width="${19 * b}"/>` : ''}
    ${hold === 'laptop' ? `<path d="M-26-172h64" stroke="#8a7672" stroke-width="6"/><path d="M-26-174l-6-36h64l6 36z" fill="#2a1a1d" stroke="#8a7672" stroke-width="2"/>` : ''}
    ${hold === 'cup' ? `<path d="M${s - 32}-196h18l-3 24h-12z" fill="#e8ddd2"/>` : ''}</g>`;
}
let clock = 0, me = null;
const crewSet = new Set();
class Person {
  constructor(host, look, at) {
    Object.assign(this, { x: 0, y: 0, s: 1, raise: 0, both: 0, lift: 0, home: null, was: '' }, at);
    if (this.home === null) this.home = this.x;
    this.el = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    this.el.innerHTML = '<path class="step" fill="#2a1a1d" stroke="#8a3a36" stroke-width="3"/>' + figure(look); this.step = this.el.firstChild; host.append(this.el);
    this.limbs = ['legA', 'legB', 'armA', 'armB'].map(c => [...this.el.querySelectorAll('.' + c)]);
    this.render();
  }
  render() {
    const up = S.cheer * (this.y > 600 && crewSet.has(this) ? 1 : 0), hop = up * Math.abs(Math.sin(clock * 4.6 + this.home)) * (this === me ? 34 : 20), wave = up * (148 + Math.sin(clock * 9 + this.home) * 14);
    const key = `${up && clock} ${this.x.toFixed(1)} ${this.y.toFixed(1)} ${this.s.toFixed(3)} ${this.raise.toFixed(1)} ${this.both.toFixed(1)} ${this.lift.toFixed(1)}`;
    if (key === this.was) return; this.was = key;
    const far = this.x - this.home, go = Math.min(1, Math.abs(far) / 50), w = Math.sin(far / 30) * go;
    this.el.setAttribute('transform', `translate(${this.x} ${this.y - Math.abs(w) * 6 - hop - this.lift}) scale(${this.s})`);
    this.step.setAttribute('d', this.lift > 1 ? `M-62 2H62V${(this.lift + 40) / this.s}H-62z` : '');
    [w * 24, -w * 24, -w * 20 + wave + this.both, w * 20 - this.raise - wave - this.both].forEach((a, i) => this.limbs[i].forEach(l => l.setAttribute('transform', `rotate(${a.toFixed(1)} ${l.dataset.o})`)));
  }
}
const ME = { shirt: RED, hair: 'afro', rim: '#ff4a42', skin: '#3a2119', legs: '#1a1518' };
const student = new Person($('#pCollege'), { ...ME, pack: true, b: .88 }, { x: 330, y: 800, s: .82, home: 800 });
const teen = new Person($('#pTeen'), { ...ME, pack: true, b: .86 }, { x: 800, y: 800, s: .8 });
const maker = new Person($('#pShop'), { ...ME, beard: true }, { x: 800, y: 780, s: 1.02 });
const tester = new Person($('#pServers'), { ...ME, beard: true, hold: 'laptop' }, { x: 800, y: 770, s: 1.12 });
const ROW = [[745, 1], [700, .93], [658, .86], [624, .8]];
const TEAM = [ // [x, row, look], in the order they arrive; centre and edges alternate so phones keep seeing newcomers
  [975, 0, { hair: 'bun', shirt: '#4a3a44', skin: '#6b4433', b: .86 }],
  [625, 0, { hair: 'short', shirt: '#2f3a3f', skin: '#8a6350', b: 1.05, hold: 'cup' }],
  [888, 1, { hair: 'cap', shirt: '#54402f', skin: '#4a2d22' }],
  [712, 1, { hair: 'long', shirt: '#5a4a40', skin: '#8a6350', b: .84, dye: '#2a1610', skirt: true }],
  [1150, 0, { hair: 'short', shirt: '#463a30', skin: '#8a6350', hold: 'laptop' }],
  [932, 2, { hair: 'bald', shirt: '#33333f', skin: '#4a2d22', b: 1.1 }],
  [450, 0, { hair: 'locs', shirt: '#3f3448', skin: '#3a2119', b: .92 }],
  [1060, 1, { hair: 'curly', shirt: '#5a4038', skin: '#4a2d22', b: .86, skirt: true }],
  [668, 2, { hair: 'curly', shirt: '#4d3338', skin: '#6b4433', b: .88 }],
  [540, 1, { hair: 'bald', shirt: '#2f3a3f', skin: '#8a6350', b: 1.06 }],
  [844, 2, { hair: 'long', shirt: '#3a4340', skin: '#8a6350', b: .86 }],
  [1235, 1, { hair: 'cap', shirt: '#33393f', skin: '#6b4433' }],
  [1020, 2, { hair: 'short', shirt: '#403844', skin: '#8a6350', b: .95, dye: '#3a2214' }],
  [756, 2, { hair: 'short', shirt: '#4a4038', skin: '#6b4433', b: 1.04 }],
  [365, 1, { hair: 'long', shirt: '#54383c', skin: '#6b4433', b: .85 }],
  [580, 2, { hair: 'bun', shirt: '#4a3a30', skin: '#4a2d22', b: .85 }],
  [888, 3, { hair: 'afro', shirt: '#3d3a48', skin: '#4a2d22', b: .9 }], [1108, 2, { hair: 'locs', shirt: '#54402f', skin: '#3a2119' }],
  [492, 2, { hair: 'short', shirt: '#3a4340', skin: '#6b4433', b: 1.05 }], [712, 3, { hair: 'bald', shirt: '#4a3a30', skin: '#6b4433', b: 1.05 }],
  [1310, 0, { hair: 'bun', shirt: '#3f3448', skin: '#4a2d22', b: .86, hold: 'cup' }], [290, 0, { hair: 'short', shirt: '#54402f', skin: '#8a6350', b: 1.04 }],
  [1064, 3, { hair: 'long', shirt: '#4d3338', skin: '#8a6350', b: .85 }], [536, 3, { hair: 'cap', shirt: '#463a30', skin: '#3a2119' }],
  [1196, 2, { hair: 'bald', shirt: '#403844', skin: '#4a2d22', b: 1.08 }],
];
const crew = [];
[3, 2, 1, 0].forEach(r => TEAM.forEach(([x, row, look], i) => { // back row first so the front row overlaps it
  if (row === r) crew[i] = new Person($('#crew'), look, { x: x > 800 ? 1750 : -150, y: ROW[r][0], s: ROW[r][1], home: x });
}));
me = new Person($('#crew'), { ...ME, beard: true }, { x: 690, y: 660, s: .88, raise: 148, home: 690 });
[me, ...crew].forEach(p => crewSet.add(p));
const everyone = [teen, maker, student, tester, me, ...crew];

{ // seated side view for the remote years
  const P = [['M700 640L716 524', 58, RED], ['M704 650L826 642', 38, '#1a1518'], ['M826 644L842 742M842 746h26', 28, '#1a1518'], ['M724 494L734 470', 20, '#3a2119'], ['M722 536L748 602 812 594', 22, '#8c1b1b']];
  const hair = 'M706 462Q700 424 734 420 764 420 768 446L752 446Q748 462 738 466L728 478Q712 480 706 462z';
  $('#sitter').innerHTML = `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#ff4a42">${P.slice(0, 4).map(([d, w]) => `<path d="${d}" stroke-width="${w + 5}"/>`).join('')}<ellipse cx="740" cy="454" rx="26" ry="29" stroke-width="5"/><path d="${hair}" stroke-width="5"/></g>
    ${P.slice(0, 4).map(([d, w, k]) => `<path d="${d}" stroke-width="${w}" stroke="${k}"/>`).join('')}<ellipse cx="740" cy="454" rx="26" ry="29" fill="#3a2119"/><path d="${hair}" fill="#0a0607"/>
    <path d="${P[4][0]}" stroke="#ff4a42" stroke-width="26"/><path d="${P[4][0]}" stroke="${P[4][2]}" stroke-width="22"/>
    <path d="M784 616h84l28-66" stroke="#b39a92" stroke-width="7"/></g>`;
}
{ // campus windows
  let s = '';
  for (const x of [290, 390, 490, 1050, 1150, 1250]) for (const y of [340, 520]) s += `<path d="M${x} ${y}h64v100h-64z" fill="${rnd() < .45 ? '#8a4a3a' : '#0f0b0d'}" stroke="#3d2c31" stroke-width="5"/><path d="M${x + 32} ${y}v100" stroke="#3d2c31" stroke-width="4"/>`;
  $('#campusWin').innerHTML = s;
}
{ // server aisle in one-point perspective
  const at = i => 1 / (.42 + i * .42), led = ['', '', ''];
  let s = '';
  for (let i = 7; i >= 0; i--) for (const side of [-1, 1]) {
    const p = at(i), q = at(i + .93), x1 = 800 + side * 300 * p, x2 = 800 + side * 300 * q, top = 330, bot = 330;
    s += `<path d="M${x1} ${430 - top * p}L${x2} ${430 - top * q}V${430 + bot * q}L${x1} ${430 + bot * p}z" fill="hsl(350 18% ${5 + i * .9}%)" stroke="#3a252a" stroke-width="${2 * p + .6}"/>`;
    for (let r = 1; r < 13; r++) {
      const f = -1 + r / 6.5, ya = 430 + f * 330 * p, yb = 430 + f * 330 * q;
      s += `<path d="M${x1} ${ya}L${x2} ${yb}" stroke="#2a1b1f" stroke-width="${1.6 * p}"/>`;
      for (let n = 0; n < 4; n++) if (rnd() < .5) { const u = .14 + n * .2, z = 1 / (1 / p + (1 / q - 1 / p) * u), rr = 3.2 * z; led[rnd() * 3 | 0] += `<circle cx="${(800 + side * 300 * z).toFixed(1)}" cy="${(430 + (f + .07) * 330 * z).toFixed(1)}" r="${rr.toFixed(1)}"/>`; }
    }
  }
  $('#racks').innerHTML = s + led.map((l, i) => `<g class="leds ${'abc'[i]}" fill="${i === 1 ? '#c98a68' : '#ff3131'}">${l}</g>`).join('');
}
{ // the grind: the same window again and again
  $('#wins').innerHTML = Array.from({ length: 22 }, (_, i) => {
    const near = i % 2, x = (near ? 520 + rnd() * 260 : 20 + rnd() * 1260) | 0, y = (20 + rnd() * 620) | 0;
    return `<g class="win"><path d="M${x} ${y}h300v150h-300z" fill="#140a0c" stroke="#5a2226" stroke-width="2"/><path d="M${x} ${y}h300v20h-300z" fill="#2e1215"/><g font-family="JetBrains Mono, monospace" font-size="14" fill="#c4574f"><text x="${x + 14}" y="${y + 46}">$ nmap 10.${i + 1}.0.0/24</text><text x="${x + 14}" y="${y + 70}">445/tcp open smb</text><text x="${x + 14}" y="${y + 94}">writing report...</text><text x="${x + 14}" y="${y + 118}">done. next client.</text></g></g>`;
  }).join('');
}
$('#rays').innerHTML = `<path fill="#ffc37a" opacity=".13" d="${Array.from({ length: 14 }, (_, i) => { const a = i / 14 * 6.2832, p = q => `${(800 + Math.cos(q) * 1500).toFixed(0)} ${(330 + Math.sin(q) * 1500).toFixed(0)}`; return `M800 330L${p(a)}L${p(a + .2)}z`; }).join('')}"/>`;
$('#lamps').innerHTML = [800, 620, 980, 440, 1160, 260, 1340].map(x => `<g><path d="M${x}-300V44" stroke="#33262a" stroke-width="4"/><path d="M${x - 30} 66q4-24 30-24t30 24z" fill="#3d2c31"/><g class="bulb"><path d="M${x - 24} 66h48v5h-48z" fill="#ffe1c4"/><path d="M${x - 28} 70h56l120 520H${x - 148}z" fill="url(#cone)" opacity=".55"/></g></g>`).join('');

const hop = []; // network map, spreading outward from the monitor
{
  const P = [[800, 270, 0]];
  for (let r = 1; r <= 4; r++) for (let i = 0, n = 3 + r * 2; i < n; i++) {
    const a = Math.PI + (i + .5 + (rnd() - .5) * .5) / n * Math.PI, d = r * 118;
    P.push([800 + Math.cos(a) * d * 1.55, 290 + Math.sin(a) * d * .62, r]);
  }
  let s = '';
  P.forEach(([x, y, r], i) => {
    if (!r) return;
    const q = P.filter(p => p[2] === r - 1).sort((a, b) => Math.hypot(a[0] - x, a[1] - y) - Math.hypot(b[0] - x, b[1] - y))[0];
    s += `<g class="hop" data-r="${r}"><path d="M${q[0]} ${q[1]}L${x} ${y}" stroke="#ff3131" stroke-width="2" opacity=".45"/><circle cx="${x}" cy="${y}" r="16" fill="#ff3131" opacity=".16"/><circle cx="${x}" cy="${y}" r="6" fill="#ff5a50"/></g>`;
  });
  $('#net').innerHTML = s;
}
// typed text in the grind window and on the launch screen
const TERM = { grind: ['$ nmap 10.23.0.0/24', '$ nmap 10.24.0.0/24', '$ nmap 10.25.0.0/24', '', '# automate this.'], launch: ['[+] discovery    done', '[+] exploitation done', '[+] report       done'] };
const termRows = { grind: [...document.querySelectorAll('#lastWin text')], launch: [...document.querySelectorAll('#launch .term text')] };
function term(id, p) {
  const src = TERM[id]; let left = Math.round(p * src.join('').length);
  termRows[id].forEach((el, i) => { const t = src[i] || '', o = t.slice(0, Math.max(0, left)); left -= t.length; if (el.textContent !== o) el.textContent = o; });
}

const code = ['Private Sub Form_Load()', '  Dim name As String', '  name = InputBox("Who?")', '  MsgBox "Hello, " & name', 'End Sub'];
const lines = [...document.querySelectorAll('#code text')];
const total = code.join('').length;
function type(p) {
  let left = Math.round(p * total), out;
  code.forEach((t, i) => { out = t.slice(0, Math.max(0, left)); left -= t.length; if (lines[i].textContent !== out) lines[i].textContent = out; });
}

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (still || !window.gsap || !window.ScrollTrigger) type(1);
else {
root.classList.add('anim');
gsap.registerPlugin(ScrollTrigger);

/* ---------- canvas: rain, flood, traffic ---------- */
const cv = $('#fx'), g = cv.getContext('2d');
let W, H, K, OX, OY, DPR = 1;
function size() {
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr;
  DPR = dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
  K = Math.max(W / 1600, H / 900); OX = (W - 1600 * K) / 2; OY = (H - 900 * K) / 2; // same maths as "slice"
}
new ResizeObserver(size).observe(cv); size();
const X = x => OX + x * K, Y = y => OY + y * K;
const drops = Array.from({ length: 420 }, () => ({ x: rnd(), y: rnd(), z: .35 + rnd() * .65 }));
const cars = Array.from({ length: 26 }, (_, i) => ({ z: (i + rnd()) / 26, lane: [-1.05, 1.05, 0][i % 3] }));

function wave(y, amp, t, k) {
  g.beginPath(); g.moveTo(0, H);
  for (let x = 0; x <= W + 16; x += 16) g.lineTo(x, Y(y) + (Math.sin(x * .008 * k + t) + Math.sin(x * .019 * k - t * 1.4) * .5) * amp * K);
  g.lineTo(W + 16, H); g.closePath();
}
const GOLD = ['#ffd28a', '#ff5a45', '#fff1d8', '#ff9a5c'];
const bits = Array.from({ length: 190 }, (_, i) => ({ x: rnd(), y: rnd(), v: .1 + rnd() * .13, w: 5 + rnd() * 7, p: rnd() * 6.3, c: GOLD[i % 4] }));
const hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
function party(t) {
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
  for (let k = 0; k < 9; k++) { // each launcher: rise, burst, fall, repeat somewhere new
    const P = 2.7 + k * .23, u = t + k * .83, n = Math.floor(u / P), age = u - n * P, id = n * 13 + k;
    const bx = W * (.06 + .88 * hash(id)), by = H * (.08 + .3 * hash(id + .5)), size = (.75 + .6 * hash(id + .3)) * 225 * Math.min(K, 1.3), rise = .55;
    g.strokeStyle = GOLD[id % 4]; g.lineWidth = 3;
    if (age < rise) { const q = 1 - (1 - age / rise) ** 2, y = H * .72 + (by - H * .72) * q; g.globalAlpha = S.party * .7; g.beginPath(); g.moveTo(bx, y); g.lineTo(bx, y + 26 * (1 - q) + 5); g.stroke(); continue; }
    const a = age - rise, fade = Math.max(0, 1 - a / 1.75); if (!fade) continue;
    const r1 = size * (1 - Math.exp(-3.2 * a)), r0 = size * (1 - Math.exp(-3.2 * Math.max(0, a - .13))), drop = 46 * a * a;
    g.globalAlpha = S.party * fade; g.beginPath();
    for (let i = 0; i < 44; i++) {
      const th = i / 44 * 6.2832 + id, m = .45 + .55 * hash(i + id), cx = Math.cos(th) * m, cy = Math.sin(th) * m;
      g.moveTo(bx + cx * r0, by + cy * r0 + drop * .8); g.lineTo(bx + cx * r1, by + cy * r1 + drop);
    }
    g.stroke();
    if (a < .3) { g.globalAlpha = S.party * (.3 - a) * 2.6; const f = g.createRadialGradient(bx, by, 0, bx, by, size * .7); f.addColorStop(0, GOLD[id % 4]); f.addColorStop(1, 'rgba(255,120,60,0)'); g.fillStyle = f; g.fillRect(bx - size, by - size, size * 2, size * 2); }
  }
  g.restore();
  const n = bits.length * Math.min(1, W / 1100 + .25);
  for (let i = 0; i < n; i++) {
    const b = bits[i], y = ((b.y + t * b.v) % 1.1 - .05) * H, x = b.x * W + Math.sin(t * 1.3 + b.p) * 26, turn = t * 2.4 + b.p;
    g.globalAlpha = S.party * .92; g.fillStyle = b.c;
    g.setTransform(DPR * Math.cos(turn), DPR * Math.sin(turn), -DPR * Math.sin(turn), DPR * Math.cos(turn), x * DPR, y * DPR);
    g.fillRect(-b.w / 2, -b.w * .28, b.w, b.w * .56 * Math.abs(Math.sin(t * 3.1 + b.p)) + 1);
  }
  g.setTransform(DPR, 0, 0, DPR, 0, 0); g.globalAlpha = 1;
}
const SPOTS = Array.from({ length: 1500 }, (_, i) => { const y = 1 - (i + .5) / 750, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * r, y, Math.sin(a) * r, rnd()]; });
function globe(t) { // every dot is an organization; they light up as the product spreads
  const R = Math.min(232 * K, W * .42), cx = X(800), cy = Y(300), a = t * .22, ca = Math.cos(a), sa = Math.sin(a), px = Math.max(1.6, 2.9 * K);
  const halo = g.createRadialGradient(cx, cy, R * .3, cx, cy, R * 1.35); halo.addColorStop(0, 'rgba(70,14,16,.95)'); halo.addColorStop(.73, 'rgba(110,22,22,.75)'); halo.addColorStop(.76, 'rgba(255,60,50,.28)'); halo.addColorStop(1, 'rgba(255,49,49,0)');
  g.globalAlpha = S.globe; g.fillStyle = halo; g.beginPath(); g.arc(cx, cy, R * 1.35, 0, 7); g.fill();
  for (const lit of [0, 1]) {
    g.fillStyle = lit ? '#ffd9a8' : '#a8443e'; g.globalAlpha = S.globe * (lit ? 1 : .55);
    for (const [x, y, z, n] of SPOTS) {
      if ((n < S.orgs ? 1 : 0) !== lit) continue;
      const zz = z * ca - x * sa; if (zz < .04) continue;
      const s = px * (.5 + zz * .6) * (lit ? 1.35 : 1); g.fillRect(cx + (x * ca + z * sa) * R - s / 2, cy + y * R - s / 2, s, s);
    }
  }
  g.globalAlpha = 1;
}
function draw(ms) {
  requestAnimationFrame(draw);
  if (scrollY > film.offsetHeight) return;
  g.clearRect(0, 0, W, H);
  const t = clock = ms / 1000;
  if (S.cheer > .01) crewSet.forEach(p => p.render());
  if (S.party > .01) party(t);
  if (S.globe > .01) globe(t);
  if (S.traffic > .01) {
    g.globalAlpha = S.traffic;
    g.fillStyle = '#5a4a4c';
    for (let i = 0; i < 14; i++) for (const l of [-.5, .5]) { // lane dashes
      const z = 1 - ((i / 14 + S.miles + t * .05) % 1), p = 1 / (z * 12 + .55), q = 1 / (z * 12 + .9);
      const y1 = 486 + 270 * p, y2 = 486 + 270 * q, x1 = 800 + l * 390 * p, x2 = 800 + l * 390 * q;
      g.beginPath(); g.moveTo(X(x2 - 3 * q), Y(y2)); g.lineTo(X(x2 + 3 * q), Y(y2)); g.lineTo(X(x1 + 5 * p), Y(y1)); g.lineTo(X(x1 - 5 * p), Y(y1)); g.fill();
    }
    if (!S.alone) for (const c of cars) { // everyone leaving at once
      const z = (c.z + S.miles * .12 + t * .006) % 1, p = 1 / (z * 14 + 1.7), y = 486 + 270 * p, r = 13 * p * K;
      const a = Math.min(1, z * 6, (1 - z) * 5) * S.traffic;
      for (const o of [-46, 46]) {
        const x = X(800 + (c.lane * 390 + o) * p);
        g.fillStyle = '#ff3131';
        g.globalAlpha = a * .16; g.beginPath(); g.arc(x, Y(y), r * 3.4, 0, 7); g.fill();
        g.globalAlpha = a; g.beginPath(); g.arc(x, Y(y), Math.max(r, .9), 0, 7); g.fill();
      }
    }
    g.globalAlpha = 1;
  }
  if (S.water < 935) {
    wave(S.water - 7, 7, t * .7, .8); g.fillStyle = 'rgba(30,24,30,.75)'; g.fill();
    wave(S.water, 8, t, 1);
    const f = g.createLinearGradient(0, Y(S.water), 0, Y(S.water + 300));
    f.addColorStop(0, 'rgba(17,14,19,.88)'); f.addColorStop(1, 'rgba(5,5,7,.99)');
    g.fillStyle = f; g.fill(); g.strokeStyle = 'rgba(214,200,205,.28)'; g.lineWidth = 1.5; g.stroke();
    if (S.lamp > .01) for (let i = 0; i < 17; i++) { // broken reflection of the last light
      const y = S.water + 14 + i * 15, w = (30 - i) * (1 + .5 * Math.sin(t * 2.2 + i * 1.7)), x = 800 + Math.sin(t * 1.5 + i * .9) * (4 + i);
      g.fillStyle = `rgba(255,49,49,${S.lamp * .5 * (1 - i / 17)})`; g.fillRect(X(x - w / 2), Y(y), w * K, 3.2 * K);
    }
  }
  if (S.rain > .01) {
    g.save(); g.beginPath();
    if (S.indoors) { const c = S.cam; g.rect(X(800 - 620 * c), Y(430 - 260 * c), 250 * c * K, 320 * c * K); } // only through the window
    else g.rect(0, 0, W, S.water < 935 ? Y(S.water) : H); // never under water
    g.clip();
    g.strokeStyle = '#c3c6d2'; g.lineWidth = 1;
    const n = Math.min(1, W / 900 + .35) * drops.length * S.rain, wind = 20 + S.rain * 90;
    for (const layer of [.3, .6]) {
      g.globalAlpha = layer * .55; g.beginPath();
      for (let i = 0; i < n; i++) {
        const d = drops[i]; if ((d.z > .65) !== (layer > .5)) continue;
        const y = (d.y + t * d.z * 1.9) % 1.15 * H - 40, x = ((d.x - y / H * wind / 500 + 2) % 1.1) * W, len = 26 * d.z;
        g.moveTo(x, y); g.lineTo(x - len * wind / 230, y + len);
      }
      g.stroke();
    }
    g.restore();
  }
}
const film = $('#film');
requestAnimationFrame(draw);

/* ---------- the film: one unit is roughly one screen of scroll ---------- */
const win = '800 560', scr = '800 430';
gsap.set('#ext', { autoAlpha: 0, svgOrigin: win, scale: 1.25 });
gsap.set('#int', { autoAlpha: 0, svgOrigin: scr, scale: .72 });
gsap.set(['#road', '#sign', '#sign2', '.scene'], { autoAlpha: 0 });
gsap.set(['#car', '#tailL', '#tailR'], { opacity: 0 });
gsap.set('#light', { x: 800, y: 430, scale: 2.4, transformOrigin: '50% 50%' });
gsap.set('#litwin', { opacity: 0 });
gsap.set('.scrim', { opacity: .5 });

const year = $('#year'), END = 45.35;
const tl = gsap.timeline({ defaults: { ease: 'none' },
  scrollTrigger: { trigger: film, start: 'top top', end: 'bottom bottom', scrub: .7 },
  onUpdate() { type(S.type); term('grind', S.grind); term('launch', S.launch); everyone.forEach(p => p.render()); const y = String(Math.round(S.year)); if (year.textContent !== y) year.textContent = y; } });
// Lightning plays in real time when you pass it (never held by a paused scroll), at most once every 1.5s.
let lastFlash = -9999;
const flash = (at, a) => tl.call(() => {
  if (performance.now() - lastFlash < 1500) return;
  lastFlash = performance.now();
  gsap.fromTo('.flash', { opacity: a }, { opacity: 0, duration: .55, ease: 'power2.out' });
  gsap.fromTo('#winFlash', { opacity: Math.min(1, a * 2.5) }, { opacity: 0, duration: .7, ease: 'power2.out' });
}, null, at);

tl.to('.progress i', { scaleX: 1, duration: END }, 0)
  // cursor becomes a lit window on a street
  .to('#light', { y: 560, scale: 1, duration: .8, ease: 'power2.inOut' }, .3)
  .to('#ext', { autoAlpha: 1, duration: .6 }, .6).to('.scrim', { opacity: 1, duration: .5 }, .6)
  .to('#ext', { scale: 1, duration: 1.3, ease: 'power1.out' }, .5)
  .to('#litwin', { opacity: 1, duration: .3 }, .9).to('#light', { opacity: 0, duration: .2 }, 1.1)
  // in through the window
  .to('#ext', { scale: 9, duration: 1.2, ease: 'power2.in' }, 2)
  .to('#int', { autoAlpha: 1, duration: .35 }, 2.8).to('#int', { scale: 1, duration: 1.1, ease: 'power2.out' }, 2.75)
  .set('#ext', { autoAlpha: 0 }, 3.2)
  .to(S, { type: 1, duration: 1.7 }, 3.1)
  // slow push toward the screen as the weather turns
  .to('#int', { scale: 1.16, duration: 1.9, ease: 'power1.in' }, 3.9)
  .to(S, { cam: 1.16, duration: 1.9, ease: 'power1.in' }, 3.9)
  .to(S, { rain: .7, duration: .6 }, 4.4);
flash(5.05, .22); flash(5.5, .3);
// the power fails: only the cursor survives
tl.set('#light', { y: 505, scale: .9 }, 5)
  .to('#roomGlow', { opacity: .3, duration: .04 }, 5.6).to('#roomGlow', { opacity: 1, duration: .04 }, 5.68)
  .to('#screen', { opacity: .3, duration: .04 }, 5.6).to('#screen', { opacity: 1, duration: .04 }, 5.68)
  .to(['#roomGlow', '#screen', '#led', '#deskLit'], { opacity: 0, duration: .05 }, 5.8)
  .to('#dark', { opacity: .93, duration: .12 }, 5.8)
  .to('#light', { opacity: 1, y: 430, scale: 1.4, duration: .15 }, 5.82)
  .set(S, { rain: 0, indoors: 0 }, 5.82).to(S, { rain: 1, duration: .5 }, 5.85);
flash(6.35, .35);
// back outside: same street, no power, water rising
tl.set('#lampLit', { opacity: 0 }, 6).set('#litwin', { opacity: 0 }, 6).set('#spill', { opacity: 0 }, 6).set('#stars', { opacity: 0 }, 6)
  .set('#ext', { scale: 2.6 }, 6.4)
  .to('#int', { autoAlpha: 0, duration: .4 }, 6.7).to('#ext', { autoAlpha: .85, duration: .5 }, 6.7)
  .to('#ext', { scale: 1, duration: 1.3, ease: 'power2.out' }, 6.7)
  .to('#light', { y: 560, scale: .95, duration: .7, ease: 'power1.inOut' }, 6.7)
  .to(S, { lamp: 1, duration: .4 }, 7.2)
  .to(S, { water: 596, duration: 1.7, ease: 'power1.inOut' }, 6.9);
flash(7.45, .3); flash(8.3, .18);
// the water takes the street, the light stays afloat
tl.to(S, { water: -60, duration: .9, ease: 'power2.in' }, 8.7)
  .to('#light', { y: 646, scale: 1, duration: .9, ease: 'power1.inOut' }, 8.7).to(S, { lamp: 0, duration: .5 }, 8.8)
  .set('#ext', { autoAlpha: 0 }, 9.6)
  // one light becomes two: tail lights heading west
  .set('#road', { autoAlpha: 1 }, 9.6)
  .to('#light', { opacity: 0, duration: .1 }, 9.6).to(['#tailL', '#tailR'], { opacity: 1, duration: .1 }, 9.55)
  .to('#tailL', { x: -58, duration: .4, ease: 'power2.out' }, 9.62).to('#tailR', { x: 58, duration: .4, ease: 'power2.out' }, 9.62)
  .to(S, { water: 940, duration: .7, ease: 'power2.out' }, 9.75)
  .to('#car', { opacity: 1, duration: .3 }, 9.9).to(S, { traffic: 1, duration: .5 }, 9.95)
  .to(S, { rain: 0, duration: 1.2 }, 9.9)
  .to(S, { miles: 1.6, duration: 2.2 }, 9.8)
  .fromTo('#sign', { autoAlpha: 0, svgOrigin: '800 486', scale: .1 }, { autoAlpha: 1, scale: .62, duration: .75, ease: 'power1.in' }, 10.1)
  .to('#sign', { scale: 3.4, duration: .7, ease: 'power2.in' }, 10.85).to('#sign', { autoAlpha: 0, duration: .2 }, 11.35);

// drive away: two lights close back into one, which lands as the seal on the GED
gsap.set('#ride', { svgOrigin: '800 486' });
tl.to('#ride', { scale: .04, duration: .75, ease: 'power1.in' }, 11.35)
  .to(S, { traffic: 0, duration: .5 }, 11.5)
  .set(['#car', '#tailL', '#tailR'], { opacity: 0 }, 12.1)
  .set('#light', { x: 800, y: 486, scale: .35 }, 12).to('#light', { opacity: 1, duration: .05 }, 12.05)
  .to('#road', { autoAlpha: 0, duration: .3 }, 12.1)
  .to('#light', { y: 262, scale: 1.3, duration: .45, ease: 'power2.out' }, 12.12)
  // an empty classroom; the light draws what he already knew he wanted
  .fromTo('#school', { autoAlpha: 0, svgOrigin: '800 430', scale: 1.08 }, { autoAlpha: 1, scale: 1, duration: .5, ease: 'power2.out' }, 12.2)
  .to('#pTeen', { autoAlpha: 1, duration: .3 }, 12.3)
  .fromTo('#knewGlow', { opacity: 0 }, { opacity: 1, duration: .6 }, 12.75).to('#light', { opacity: 0, duration: .15 }, 12.7)
  .fromTo('#knew path', { opacity: 0 }, { opacity: 1, duration: .01, stagger: .16 }, 12.7)
  .fromTo('#knew path', { strokeDasharray: 1.02, strokeDashoffset: 1.02 }, { strokeDashoffset: 0, duration: .2, stagger: .16 }, 12.7).fromTo('#knewCur', { autoAlpha: 0 }, { autoAlpha: 1, duration: .05 }, 13.35)
  // the certificate, which opens into a doorway
  .to('#school', { opacity: .22, duration: .35 }, 13.7)
  .fromTo('#ged', { autoAlpha: 0, svgOrigin: '800 300', scale: .4 }, { autoAlpha: 1, scale: 1, duration: .45, ease: 'back.out(1.3)' }, 13.75)
  .fromTo('#gate', { autoAlpha: 0, svgOrigin: '800 200', scaleY: .56 }, { autoAlpha: 1, duration: .25 }, 14.65).to('#gate', { scaleY: 1, duration: .3, ease: 'power2.inOut' }, 14.75)
  .set('#ged', { autoAlpha: 0 }, 14.95)
  .to(teen, { y: 716, s: .56, duration: .4 }, 14.8).to('#pTeen', { autoAlpha: 0, duration: .15 }, 15.15).set('#school', { autoAlpha: 0 }, 15.3)
  // walking into college
  .to('#gate', { autoAlpha: 0, duration: .3 }, 15.2)
  .fromTo('#campus', { autoAlpha: 0, svgOrigin: '800 600', scale: 1.12 }, { autoAlpha: 1, scale: 1, duration: .5, ease: 'power2.out' }, 15.3)
  .to(student, { x: 800, duration: 1 }, 15.4).to(student, { y: 706, s: .6, duration: .4 }, 16.25)
  .to('#campus', { scale: 5, duration: .5, ease: 'power2.in' }, 16.45).to('#campus', { autoAlpha: 0, duration: .2 }, 16.8)
  // first job: down the server aisle
  .fromTo('#servers', { autoAlpha: 0, svgOrigin: '800 430', scale: .8 }, { autoAlpha: 1, duration: .25 }, 16.75).to('#servers', { scale: 1.1, duration: 1.4, ease: 'power1.out' }, 16.75)
  // remote: the network spreads out from the laptop
  .set('#net', { x: 90, y: 262 }, 0)
  .fromTo('#home', { autoAlpha: 0, svgOrigin: '800 560', scale: 1.1 }, { autoAlpha: 1, scale: 1, duration: .35 }, 18).set('#servers', { autoAlpha: 0 }, 18.4);
gsap.utils.toArray('.hop').forEach((el, i) => tl.from(el, { autoAlpha: 0, duration: .12 }, 18.25 + el.dataset.r * .16 + (i % 5) * .03));
// the grind
tl.fromTo('#grind', { autoAlpha: 0 }, { autoAlpha: 1, duration: .12 }, 19.2).from('.win', { autoAlpha: 0, duration: .02, stagger: .026 }, 19.22)
  .from('#lastWin', { autoAlpha: 0, duration: .04 }, 19.75).to(S, { grind: 1, duration: .32 }, 19.77).set('#home', { autoAlpha: 0 }, 19.4)
  // 2018: Vonahi starts in a bare room, before Atlanta
  .set('#windows, #launch, .bulb', { autoAlpha: 0 }, 0)
  .to('#grind', { autoAlpha: 0, duration: .25 }, 20.15)
  .to('#office, #crew', { autoAlpha: 1, duration: .25 }, 20.2).set('#office, #crew', { scale: 1 }, 20.1)
  .to('#lamps > g:first-child .bulb', { autoAlpha: 1, duration: .05 }, 20.35).set('#lamps > g:not(:first-child)', { autoAlpha: 0 }, 0).set('#lamps > g:not(:first-child)', { autoAlpha: 1 }, 23)
  .fromTo('#plan path', { opacity: 0 }, { opacity: 1, duration: .01, stagger: .14 }, 20.45)
  .fromTo('#plan path', { strokeDasharray: 1.02, strokeDashoffset: 1.02 }, { strokeDashoffset: 0, duration: .16, stagger: .14 }, 20.45)
  .to(me, { raise: 128, duration: .13, repeat: 9, yoyo: true }, 20.45)
  .to('#day', { opacity: .6, duration: .2, repeat: 5, yoyo: true }, 20.45)
  // 2019: the second drive, with the company already running
  .set('#light', { y: 430, scale: 1.4 }, 21.8).to('#light', { opacity: 1, duration: .15 }, 21.85)
  .to('#office, #crew', { autoAlpha: 0, duration: .3 }, 21.92).set('#windows', { autoAlpha: 1 }, 23).set('#firstRoom', { autoAlpha: 0 }, 23)
  .to('#light', { y: 646, scale: 1, duration: .35, ease: 'power1.inOut' }, 22)
  .set('#ride', { scale: 1 }, 22).set(['#tailL', '#tailR'], { x: 0 }, 22)
  .set('#light', { opacity: 0 }, 22.38).set(['#tailL', '#tailR'], { opacity: 1 }, 22.37)
  .to('#tailL', { x: -58, duration: .3, ease: 'power2.out' }, 22.4).to('#tailR', { x: 58, duration: .3, ease: 'power2.out' }, 22.4)
  .to('#road', { autoAlpha: 1, duration: .35 }, 22.3).to('#car', { opacity: 1, duration: .3 }, 22.45)
  .to(S, { traffic: .8, duration: .4 }, 22.45).to(S, { miles: 3.2, duration: 2 }, 22.4)
  .fromTo('#atl', { autoAlpha: 0, svgOrigin: '800 488', scale: .3 }, { autoAlpha: 1, scale: .45, duration: .3 }, 22.45)
  .to('#atl', { scale: 1, duration: 1.35, ease: 'power1.in' }, 22.75)
  .fromTo('#sign2', { autoAlpha: 0, svgOrigin: '800 486', scale: .1 }, { autoAlpha: 1, scale: .7, duration: .6, ease: 'power1.in' }, 22.5)
  .to('#sign2', { scale: 3.4, duration: .5, ease: 'power2.in' }, 23.1).to('#sign2', { autoAlpha: 0, duration: .15 }, 23.45)
  .to('#ride', { scale: .04, duration: .55, ease: 'power1.in' }, 23.7).to(S, { traffic: 0, duration: .35 }, 23.8)
  .set(['#car', '#tailL', '#tailR'], { opacity: 0 }, 24.25).set('#light', { y: 486, scale: .3, opacity: 1 }, 24.23)
  // up to one window in the tower, and in
  .to('#light', { y: 330, scale: .5, duration: .35, ease: 'power2.inOut' }, 24.28)
  .set('#city', { svgOrigin: '800 330' }, 24.2).to('#city', { scale: 7, duration: .75, ease: 'power2.in' }, 24.55)
  .to('#light', { y: 500, scale: 5, duration: .6, ease: 'power2.in' }, 24.65)
  .fromTo('#office', { autoAlpha: 0, svgOrigin: '800 430', scale: .8 }, { autoAlpha: 1, duration: .3 }, 25.05).to('#office', { scale: 1, duration: .6, ease: 'power2.out' }, 25.05)
  .fromTo('#crew', { autoAlpha: 0, svgOrigin: '800 430', scale: .8 }, { autoAlpha: 1, duration: .3 }, 25.05).to('#crew', { scale: 1, duration: .6, ease: 'power2.out' }, 25.05)
  .to('#light', { opacity: 0, duration: .2 }, 25.1).set('#road, #atl', { autoAlpha: 0 }, 25.4)
  .to('#lamps > g:not(:first-child) .bulb', { autoAlpha: 1, duration: .08, stagger: .6 }, 25.5)
  .to('#warm', { opacity: .34, duration: 4.9 }, 25.5)
  // he turns around, and people start arriving
  .to(me, { raise: 0, duration: .25 }, 25.6).to(me, { x: 800, home: 800, y: 752, s: 1.06, duration: .5, ease: 'power1.inOut' }, 25.65)
  .to('#launch', { autoAlpha: 1, duration: .15 }, 27.2).to(S, { launch: 1, duration: .5 }, 27.3)
  .to(S, { year: 2023, duration: 1.9 }, 28.65);
const ARRIVE = TEAM.map((_, i) => i < 5 ? [25.85, 26.4, 26.95, 27.45, 27.85][i] : 28.15 + 2.15 * ((i - 5) / 19) ** .85); // slow at first, then faster
crew.forEach((p, i) => tl.to(p, { x: p.home, duration: .6, ease: 'power1.out' }, ARRIVE[i]));
// a held breath: the office goes dark until only you are lit
const others = crew.map(p => p.el);
tl.to('#office', { autoAlpha: .1, duration: .3 }, 31.05).to(others, { opacity: .16, duration: .3 }, 31.05)
  // then everything at once
  .set('#office', { autoAlpha: 0 }, 32.05).fromTo('#finale', { autoAlpha: 0 }, { autoAlpha: 1, duration: .1 }, 31.99)
  .to(others, { opacity: 1, duration: .1 }, 31.99)
  .fromTo('#sun', { svgOrigin: '800 330', scale: .2 }, { scale: 1.12, duration: .5, ease: 'back.out(1.6)' }, 31.99)
  .fromTo('#rays', { opacity: 0 }, { opacity: 1, duration: .4 }, 32.05)
  .fromTo('.big h2', { scale: 1.5 }, { scale: 1, duration: .28, ease: 'power3.out' }, 32.05)
  .to(S, { party: 1, duration: .2 }, 32.05).to(S, { cheer: 1, duration: .2 }, 32.05)
  .to(S, { party: 0, duration: .4 }, 34.4).to(S, { cheer: 0, duration: .4 }, 34.4).to('#rays', { opacity: 0, duration: .4 }, 34.45);
// the Kaseya years: he lifts them up
tl.to('#morning', { opacity: .45, duration: .5 }, 34.55).to(me, { both: 142, duration: .3 }, 34.85);
crew.forEach((p, i) => tl.to(p, { lift: 34.75 + Math.abs(p.home - 800) * .36 + (745 - p.y) * .55, duration: .7, ease: 'power2.out' }, 34.9 + (i % 8) * .09));
// the sun becomes a globe of customers
tl.to('#sun', { opacity: 0, duration: .3 }, 36.5).to(S, { globe: 1, duration: .35 }, 36.5).to('#finale', { opacity: .3, duration: .35 }, 36.45)
  .to('#crew', { scale: .45, y: 195, duration: .5, ease: 'power2.inOut' }, 36.35).to(S, { orgs: 1, duration: 1.4, ease: 'power1.in' }, 36.75)
  .to(S, { globe: 0, duration: .3 }, 38.3).to('#sun', { opacity: .55, duration: .4 }, 38.35).to('#finale', { opacity: 1, duration: .3 }, 38.35)
  .to('#crew', { scale: 1, y: 0, duration: .45, ease: 'power2.inOut' }, 38.25)
  // goodbye: he leaves, they stay lifted
  .to(me, { both: 0, duration: .2 }, 38.45).to(me, { raise: 150, duration: .15 }, 38.8).to(me, { raise: 122, duration: .1, repeat: 7, yoyo: true }, 38.95)
  .to(me, { x: 1800, duration: 1, ease: 'power1.in' }, 39.05);
crew.filter((p, i) => !TEAM[i][2].hold).forEach((p, i) => tl.to(p, { raise: 146, duration: .15 }, 38.9 + (i % 5) * .05).to(p, { raise: 124, duration: .1, repeat: 7, yoyo: true }, 39.07 + (i % 5) * .04));
tl.to(['#finale', '#crew'], { autoAlpha: 0, duration: .25 }, 39.95)
  // third road trip: two lights in the dark again, but look at the car
  .set('#lambo', { autoAlpha: 1, svgOrigin: '800 486' }, 40.2).set('#lamboBody', { opacity: 0 }, 0).fromTo('#lamboLit', { opacity: 0 }, { opacity: 1, duration: .06 }, 40.25)
  .to('#lamboBody', { opacity: 1, duration: .3 }, 40.45)
  .set('#city', { scale: 1 }, 40.15).set(S, { alone: 1 }, 40.15).to('#road', { autoAlpha: 1, duration: .3 }, 40.55).to(S, { traffic: 1, duration: .3 }, 40.55)
  .to(S, { miles: 7.5, duration: 1.7, ease: 'power1.in' }, 40.55)
  .to('#lambo', { x: 22, duration: .35, ease: 'sine.inOut' }, 40.85).to('#lambo', { x: -20, duration: .4, ease: 'sine.inOut' }, 41.2).to('#lambo', { x: 0, duration: .25, ease: 'sine.inOut' }, 41.6)
  .to('#lambo', { scale: .03, duration: .4, ease: 'power2.in' }, 41.8).to(S, { traffic: 0, duration: .2 }, 42.1).to(['#road', '#lambo'], { autoAlpha: 0, duration: .15 }, 42.2)
  // the workshop: he raises an arm, one copies him, one goes for the high five
  .fromTo('#shop', { autoAlpha: 0, svgOrigin: '800 600', scale: 1.1 }, { autoAlpha: 1, scale: 1, duration: .4, ease: 'power2.out' }, 42.25)
  .fromTo('.on', { autoAlpha: 0 }, { autoAlpha: 1, duration: .05, stagger: .2 }, 42.6)
  .to(maker, { raise: 148, duration: .18 }, 42.9).to('#botL .l', { rotation: 170, svgOrigin: '-52 560', duration: .2 }, 43.1).to('#botR .l', { rotation: 172, svgOrigin: '-52 560', duration: .2 }, 43.2)
  .to(maker, { raise: 122, duration: .09, repeat: 5, yoyo: true }, 43.35).to('#botL .l', { rotation: 152, duration: .09, repeat: 5, yoyo: true }, 43.41).to('#botR .l', { rotation: 160, duration: .09, repeat: 5, yoyo: true }, 43.47)
  // back to where it started
  .to('#shop', { autoAlpha: 0, duration: .3 }, 43.85).set('#light', { y: 430, scale: 2.4 }, 43.75).to('#light', { opacity: 1, duration: .3 }, 43.9);
flash(32.01, .55);

document.querySelectorAll('.cap').forEach(c => {
  const a = +c.dataset.at, z = +c.dataset.out;
  if (a) tl.fromTo(c, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: .28, ease: 'power2.out' }, a);
  else gsap.set(c, { autoAlpha: 1 });
  if (z < 50) tl.to(c, { autoAlpha: 0, y: -18, duration: .22 }, z);
});
tl.set({}, {}, END);

/* ---------- autoplay: scrolls the page for you, at reading speed ---------- */
// seconds per unit of film: brisk between captions, slower while a caption needs reading
const PACE = 1.45;
const reads = [...document.querySelectorAll('.cap')].map(c => {
  const a = +c.dataset.at, z = Math.min(+c.dataset.out, END), need = +c.dataset.sec || 1.1 + c.textContent.trim().split(/\s+/).length * .21;
  return { a, z, pace: Math.max(PACE, need / (z - a)) };
});
const paceAt = t => (reads.find(r => t >= r.a && t < r.z) || { pace: PACE }).pace;
const range = () => film.offsetHeight - innerHeight;
const now = () => (scrollY - film.offsetTop) / range() * END;
const btn = $('.play');
let playing = false, pos = 0, speed = 0, prev = 0, wantY = 0, touched = false;
function seek(t) { pos = t; wantY = film.offsetTop + range() * t / END; scrollTo({ top: wantY, behavior: 'instant' }); }
function setPlaying(on) {
  playing = on; btn.classList.toggle('paused', !on);
  btn.lastElementChild.textContent = on ? 'Pause' : 'Play'; btn.setAttribute('aria-label', on ? 'Pause the film' : 'Play the film');
  if (!on) return;
  pos = Math.max(0, now()); if (pos >= END - .05) seek(0);
  wantY = scrollY; speed = 0; prev = performance.now(); requestAnimationFrame(tick);
}
function tick(ms) {
  if (!playing) return;
  if (Math.abs(scrollY - wantY) > 120) return setPlaying(false); // scrollbar was dragged
  const dt = Math.min(.05, Math.max(0, (ms - prev) / 1000)); prev = ms;
  speed += (1 / paceAt(pos) - speed) * Math.min(1, dt * 4); // ease between paces
  pos += speed * dt;
  if (pos >= END) { setPlaying(false); return scrollTo({ top: film.offsetTop + film.offsetHeight, behavior: 'smooth' }); }
  seek(pos); requestAnimationFrame(tick);
}
const takeOver = () => { touched = true; if (playing) setPlaying(false); };
addEventListener('wheel', takeOver, { passive: true });
addEventListener('touchmove', takeOver, { passive: true });
addEventListener('resize', () => { if (playing) seek(pos); });
addEventListener('keydown', e => {
  if (e.target.closest('button, a')) return;
  if (e.key === ' ') { e.preventDefault(); touched = true; setPlaying(!playing); }
  else if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End'].includes(e.key)) takeOver();
});
setPlaying(false); btn.hidden = false; btn.addEventListener('click', () => { touched = true; setPlaying(!playing); });
$('.go a[href="#film"]').addEventListener('click', e => { e.preventDefault(); seek(0); setPlaying(true); });
history.scrollRestoration = 'manual';
setTimeout(() => { if (!touched && scrollY < 10) setPlaying(true); }, 1400);

/* ---------- chapter jumps ---------- */
const CH = [['New Orleans', 1.7], ['Katrina', 6.3], ['Baton Rouge', 10.5], ['GED', 12.8], ['College', 15.9], ['Career', 17.4], ['Vonahi', 21.1], ['Atlanta', 23.2], ['The team', 26.4], ['Kaseya', 32.85], ['Leading', 35.35], ['Retired', 38.95], ['Robots', 42.75]];
const nav = $('.chapters');
nav.innerHTML = CH.map(([n]) => `<button type="button"><span>${n}</span></button>`).join('');
[...nav.children].forEach((el, i) => el.addEventListener('click', () => seek(CH[i][1])));
addEventListener('scroll', () => {
  const t = (scrollY - film.offsetTop) / (film.offsetHeight - innerHeight) * END;
  let on = -1; CH.forEach(([, at], i) => { if (t >= at - .8) on = i; });
  [...nav.children].forEach((el, i) => i === on ? el.setAttribute('aria-current', 'step') : el.removeAttribute('aria-current'));
  nav.style.opacity = t > END + .3 ? 0 : 1; nav.style.pointerEvents = t > END + .3 ? 'none' : '';
}, { passive: true });

/* ---------- opening the homepage: hand over to the site when the film ends ---------- */
window.filmProgress = () => Math.min(1, Math.max(0, now() / END));
if (self !== top) {
  root.classList.add('embed');
  const tell = what => parent.postMessage('film:' + what, location.origin);
  const note = $('.leaving'), card = $('.next');
  let timer = 0;
  const stop = () => { clearInterval(timer); timer = 0; note.hidden = true; };
  new IntersectionObserver(([e]) => { // the closing card is up: 5 seconds, then the site
    if (e.intersectionRatio < .6) return stop();
    if (timer) return;
    let left = 5;
    const say = () => { note.textContent = `Taking you to the site in ${left}\u2026`; };
    say(); note.hidden = false;
    timer = setInterval(() => { if (--left > 0) return say(); stop(); tell('done'); }, 1000);
  }, { threshold: [0, .6, 1] }).observe(card);
  $('.go a[href="#film"]').addEventListener('click', stop);
  $('.wordmark').addEventListener('click', e => { e.preventDefault(); tell('skip'); });
  $('.go .again').addEventListener('click', e => { e.preventDefault(); stop(); tell('now'); });
  addEventListener('keydown', e => { if (e.key === 'Escape') tell('skip'); });
  tell('ready');
}
}
}
