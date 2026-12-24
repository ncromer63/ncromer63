// Profil kartlarini cizer. Bagimlilik yok: node profile/render.mjs
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url"; import { build } from "./chain.mjs";
const D = path.dirname(fileURLToPath(import.meta.url)), J = f => JSON.parse(fs.readFileSync(`${D}/${f}`)), C = J("config.json"), P = J("portrait.json"), FT = J("fonts.json");
const T = {
  dark: { bg: "#0B1424", bd: "#22324D", tx: "#F3EBD8", mu: "#9AA8BF", ac: "#E3AC3F", hi: "#FFE3A0", chip: "#111D33", empty: "#16243F", lv: ["#16243F", "#2B3450", "#5C4C2B", "#94702B", "#E3AC3F"], ph: ["#2A3550", "#4A4636", "#6E582F", "#96732F", "#BC8F36", "#E3AC3F", "#FFD983"] },
  light: { bg: "#FBF8F1", bd: "#E2D9C5", tx: "#14213A", mu: "#5F6B80", ac: "#95660A", hi: "#D9A63A", chip: "#F4EEE0", empty: "#EAE2CF", lv: ["#EAE2CF", "#E9D9AE", "#DDBB66", "#C8952B", "#14213A"], ph: ["#14213A", "#3A3B3F", "#6B5526", "#966B14", "#BC8A2A", "#D6AE5C", "#E8CF98"] } };
const F = { A: "01110 10001 10001 11111 10001 10001 10001", C: "01111 10000 10000 10000 10000 10000 01111", E: "11111 10000 10000 11110 10000 10000 11111", M: "10001 11011 10101 10101 10001 10001 10001", N: "10001 11001 10101 10011 10001 10001 10001", "Ö": "01110 10001 10001 10001 10001 10001 01110", R: "11110 10001 10001 11110 10100 10010 10001", 0: "01110 10001 10011 10101 11001 10001 01110", 2: "01110 10001 00001 00110 01000 10000 11111", 3: "11110 00001 00001 01110 00001 00001 11110", 6: "01110 10000 10000 11110 10001 10001 01110", 8: "01110 10001 10001 01110 10001 10001 01110", 9: "01110 10001 10001 01111 00001 00001 01110", 1: "00100 01100 00100 00100 00100 00100 01110", 4: "00010 00110 01010 10010 11111 00010 00010", 5: "11111 10000 11110 00001 00001 10001 01110", 7: "11111 00001 00010 00100 01000 01000 01000" };
const L0 = 14, S0 = 6; // dongu suresi ve baslangic ani: kart bitmis halde acilir
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const wd = (s, z, k = "r") => [...s].reduce((a, c) => { const w = FT[k].adv[c]; if (w == null) throw Error("yazi tipinde yok: " + c); return a + w * z; }, 0);
const tx = (x, y, s, z, c, k = "r", o = "") => { wd(s, z, k); return `<text x="${x}" y="${y}" font-size="${z}" fill="${c}"${k === "b" ? ' class="b"' : ""} ${o}>${esc(s)}</text>`; };
const mono = (x, y, s, z, c, o = "") => `<text class="m" x="${x}" y="${y}" font-size="${z}" fill="${c}" ${o}>${esc(s)}</text>`;
const wrap = (s, z, w) => s.split(" ").reduce((l, q) => { const n = (l.at(-1) + " " + q).trim(); wd(n, z) <= w ? l[l.length - 1] = n : l.push(q); return l; }, [""]);
const an = (n, d, dur = L0, more = "") => `class="${n}" style="animation-delay:${(d - S0).toFixed(2)}s${dur !== L0 ? `;animation-duration:${dur}s` : ""}${more}"`;
const r = (x, y, w, h, f, rx = 2, o = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${o}/>`;
class Px { constructor() { this.m = new Map(); } add(c, cls, d, x, y, s) { const k = `${c}|${cls}|${d}`; this.m.set(k, (this.m.get(k) || "") + `M${+x.toFixed(1)} ${+y.toFixed(1)}h${s}v${s}h-${s}z`); } out() { return [...this.m].map(([k, d]) => { const [c, cls, dl] = k.split("|"); return `<path d="${d}" fill="${c}" stroke="${c}" stroke-width="2" ${cls ? an(cls, +dl) : ""}/>`; }).join(""); } }
const CSS = `@font-face{font-display:swap;font-family:F;src:url(data:font/woff;base64,${FT.r.woff})}@font-face{font-display:swap;font-family:F;font-weight:600;src:url(data:font/woff;base64,${FT.b.woff})}text{font-family:F,"Segoe UI",sans-serif}.b{font-weight:600}.m{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}path{stroke-linejoin:round}
.k,.g,.f,.sx,.sy,.pop,.scan,.dash{animation:k ${L0}s linear infinite}.pop,.sx,.sy{transform-box:fill-box;transform-origin:center}.sx{animation-name:sx;transform-origin:left}.sy{animation-name:sy;transform-origin:bottom}.pop{animation-name:pop}.f{animation-name:f}.g{animation-name:g}.scan{animation-name:scan}.dash{animation-name:dash}.mv{animation:mv 3.5s cubic-bezier(.5,0,.5,1) infinite}
@keyframes k{0%{opacity:0}3%,91%{opacity:1}95%,100%{opacity:0}}
@keyframes g{0%,100%{opacity:.25}50%{opacity:1}}
@keyframes f{0%,2%{opacity:0}4%{opacity:1}9%,100%{opacity:0}}
@keyframes sx{0%{transform:scaleX(0);animation-timing-function:cubic-bezier(.2,.8,.2,1)}9%,92%{transform:scaleX(1)}96%,100%{transform:scaleX(0)}}
@keyframes sy{0%{transform:scaleY(0);animation-timing-function:cubic-bezier(.2,.8,.2,1)}7%,92%{transform:scaleY(1)}96%,100%{transform:scaleY(0)}}
@keyframes pop{0%{transform:scale(0);opacity:0;animation-timing-function:cubic-bezier(.2,1.6,.4,1)}4%,92%{transform:scale(1);opacity:1}95%,100%{transform:scale(.6);opacity:0}}
@keyframes scan{0%{transform:translateY(0);opacity:0}8%{opacity:1}44%{opacity:1}50%,100%{transform:translateY(var(--y));opacity:0}}
@keyframes mv{0%{transform:none;opacity:0}12%,88%{opacity:1}100%{transform:translate(var(--x),var(--y,0px));opacity:0}}
@keyframes dash{to{stroke-dashoffset:-140}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}.f,.scan,.mv{opacity:0}}`;
const svg = (w, h, t, label, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label).replace(/"/g, "&quot;")}"><style>${CSS}</style>${r(1, 1, w - 2, h - 2, t.bg, 16, `stroke="${t.bd}" stroke-width="2"`)}${body}</svg>`;
const title = (t, a, b = "") => tx(36, 54, a, 30, t.tx, "b") + (b ? tx(1244, 53, b, 20, t.mu, "r", 'text-anchor="end"') : "");

const LIVE = fs.existsSync(D + "/data.json") ? J("data.json") : null; // fetch.mjs yazar
const art = {
  haci(t) { // sohbet yerelde kalir, disari cikan tek paket kapida maskelenir
    let b = r(44, 38, 262, 140, t.chip, 10, `stroke="${t.bd}" stroke-width="2"`) + mono(60, 64, "127.0.0.1", 15, t.mu);
    [[60, 78, 120, 0], [146, 108, 144, 1.2], [60, 138, 168, 2.4]].forEach(([x, y, w, d], i) => { b += `<g ${an("pop", .6 + d)}>${r(x, y, w, 22, i === 1 ? t.lv[2] : t.empty, 7)}</g>`; const p = new Px(); for (let k = 0; k < Math.floor((w - 20) / 12); k++) p.add(i === 1 ? t.hi : t.ac, "k", (.8 + d + k * .07).toFixed(2), x + 11 + k * 12, y + 8, 6); b += p.out(); });
    const g = new Px(); for (let y = 0; y < 11; y++) for (let x = 0; x < 2; x++) g.add(y === 5 ? t.hi : t.ac, "", 0, 366 + x * 13, 40 + y * 12.6, 9); b += `<line x1="306" x2="574" y1="107" y2="107" stroke="${t.bd}" stroke-width="3" stroke-dasharray="5 9"/>` + g.out();
    b += `<g ${an("mv", 0, 3.5, ";--x:44px")}>${r(312, 100, 14, 14, t.hi, 3)}</g>`;
    const c = new Px(); [0, 1, 2, 3, 4, 5].forEach(i => c.add(t.lv[2], "g", i, 424 + i * 25, 100, 14)); return b + c.out() + r(416, 86, 158, 42, "none", 9, `stroke="${t.bd}" stroke-width="2"`); },
  kariyer(t) { // ilanlar akar, her biri kanitla dort sonuctan birini alir
    let b = ""; [0, 1, 2, 3].forEach(i => { const y = 40 + i * 35, w = [168, 120, 196, 146][i]; b += r(44, y, 330, 27, t.chip, 7, `stroke="${t.bd}" stroke-width="2"`) + r(56, y + 9, w, 9, t.lv[1], 3) + `<g ${an("sx", .6 + i * .8)}>${r(56, y + 9, w, 9, t.lv[3], 3)}</g>`; const p = new Px(); for (let k = 0; k < 5; k++) p.add(k < [5, 3, 1, 2][i] ? t.ac : t.empty, k < [5, 3, 1, 2][i] ? "k" : "", (1 + i * .8 + k * .12).toFixed(2), 290 + k * 15, y + 8, 10); b += p.out(); });
    b += `<g ${an("scan", 0, 7, ";--y:140px")}>${r(38, 36, 342, 3, t.hi, 1)}</g>`;
    const m = new Px(), o = "0011100 0100010 1000001 1000001 1000001 0100010 0011110 0000011 0000001".split(" "); o.forEach((R, y) => [...R].forEach((v, x) => v === "1" && m.add(t.ac, "", 0, 428 + x * 16, 40 + y * 15.5, 11))); [[2, 3], [3, 4], [4, 3], [5, 2]].forEach(([x, y], i) => m.add(t.hi, "k", (3 + i * .2).toFixed(2), 428 + x * 16, 40 + y * 15.5, 11)); return b + m.out(); },
  muhur(t) { // yuz taranir, 5 kanal olculur, sonuc muhurlenir
    const face = "00011111000 00111111100 01111111110 01111111110 01001110010 01001110010 01111111110 01110111110 01111111110 01100000110 00111111100 00011111000 00001110000".split(" "), sh = { 3: 2, 4: 2, 8: -1, 9: -1 }, p = new Px(), q = new Px(), gl = new Px();
    face.forEach((R, y) => [...R].forEach((v, x) => { p.add(t.empty, "", 0, 62 + x * 12, 40 + y * 12, 8); if (v === "1") { p.add(t.lv[3], "", 0, 62 + x * 12, 40 + y * 12, 8); if (sh[y] && x > 5) gl.add(t.ac, "g", y > 5 ? 1 : 0, 62 + (x + sh[y]) * 12, 40 + y * 12, 8); else if (y < 3 || x === 1 || x === 9) q.add(t.ac, "k", (1 + y * .22).toFixed(2), 62 + x * 12, 40 + y * 12, 8); } }));
    let b = p.out() + q.out() + gl.out() + `<g ${an("scan", 0, 7, ";--y:152px")}>${r(48, 38, 158, 3, t.hi, 1)}${r(48, 41, 158, 16, t.ac, 0, 'opacity=".18"')}</g>`;
    [.82, .58, .7, .46, .64].forEach((v, i) => b += r(246, 58 + i * 28, 170, 10, t.empty, 3) + `<g ${an("sx", 1.4 + i * .35)}>${r(246, 58 + i * 28, 170 * v, 10, t.ac, 3)}</g>`);
    const s = new Px(); "001111100 011111110 111111111 111111111 111111111 111111111 111111111 011111110 001111100".split(" ").forEach((R, y) => [...R].forEach((v, x) => v === "1" && s.add([[1, 4], [2, 5], [3, 6], [4, 5], [5, 4], [6, 3], [7, 2], [2, 4], [3, 5], [4, 4], [5, 3], [6, 2]].some(([a, c]) => a === x && c === y) ? t.bg : t.ac, "", 0, 450 + x * 14, 50 + y * 14, 11)));
    return b + `<g ${an("pop", 3.8)}>${s.out()}</g>`; },
  blokaid(t) { // bagis bloklardan gecer, alici gizli kodla gorunur
    const y = 116; let b = `<line x1="110" x2="430" y1="${y}" y2="${y}" stroke="${t.bd}" stroke-width="4"/><line x1="110" x2="430" y1="${y}" y2="${y}" stroke="${t.ac}" stroke-width="3" stroke-dasharray="6 14" opacity=".6" ${an("dash", 0, 5)}/>`;
    const h = new Px(); "0110110 1111111 1111111 0111110 0011100 0001000".split(" ").forEach((R, j) => [...R].forEach((v, i) => v === "1" && h.add(t.ac, "", 0, 54 + i * 10, 88 + j * 10, 7))); b += r(44, 78, 86, 76, t.chip, 8) + `<g>${h.out()}</g>`;
    [186, 262, 338].forEach((x, i) => { b += r(x, y - 26, 52, 52, t.bg, 9, `stroke="${t.ac}" stroke-width="3"`); const c = new Px(); for (let a = 0; a < 3; a++) for (let d = 0; d < 3; d++) c.add((a + d + i) % 2 ? t.lv[2] : t.ac, "k", (1 + i * .7 + (a + d) * .1).toFixed(2), x + 12 + a * 11, y - 14 + d * 11, 7); b += c.out(); });
    for (let i = 0; i < 3; i++) b += `<g ${an("mv", i * 1.17, 3.5, ";--x:290px")}>${r(130, y - 6, 12, 12, t.hi, 3)}</g>`;
    return b + r(430, y - 38, 144, 76, t.chip, 10, `stroke="${t.bd}" stroke-width="2"`) + mono(502, y - 5, "BNF-XXX", 23, t.tx, 'text-anchor="middle" font-weight="700"') + [0, 1, 2, 3, 4, 5, 6].map(i => `<g ${an("k", 2.6 + i * .12)}>${r(456 + i * 14, y + 13, 9, 9, t.ac, 2)}</g>`).join(""); },
  waste(t) { // atik toprağa duser, filiz buyur, kayit deftere islenir
    const pl = "00000100000 01100100110 11110101111 01111111110 00011111000 00000100000 00000100000 00000100000".split(" "), p = new Px(); pl.forEach((R, y) => [...R].forEach((v, x) => v === "1" && p.add(y > 3 && x === 5 ? t.lv[3] : t.ac, "k", ((8 - y) * .32 + Math.abs(x - 5) * .06).toFixed(2), 72 + x * 13, 50 + y * 13, 9)));
    const s = new Px(); for (let x = 0; x < 15; x++) for (let y = 0; y < 2; y++) s.add((x * 3 + y) % 4 ? t.lv[2] : t.lv[1], "", 0, 46 + x * 13, 156 + y * 13, 9);
    let b = s.out() + p.out(); [[92, 0], [174, 1.6], [122, 2.6]].forEach(([x, d]) => b += `<g ${an("mv", d, 3.5, ";--x:0px;--y:112px")}>${r(x, 40, 10, 10, t.hi, 2)}</g>`);
    [0, 1, 2].forEach(i => { const y = 48 + i * 46; if (i < 2) b += `<line x1="297" x2="297" y1="${y + 30}" y2="${y + 46}" stroke="${t.ac}" stroke-width="3"/>`; b += r(278, y, 296, 34, t.chip, 7, `stroke="${t.bd}" stroke-width="2"`) + r(289, y + 9, 16, 16, t.empty, 4) + `<g ${an("pop", 2.4 + i * .7)}>${r(289, y + 9, 16, 16, t.ac, 4)}</g>` + `<g ${an("sx", 2.6 + i * .7)}>${r(320, y + 12, [150, 104, 128][i], 10, t.lv[3], 3)}</g>` + r(518, y + 12, 40, 10, t.empty, 3); }); return b; },
  kampus(t) { // takvime etkinlik eklenir, API yanit verir
    seed = 5; const p = new Px(); let b = ""; for (let x = 0; x < 10; x++) for (let y = 0; y < 5; y++) { p.add(t.empty, "", 0, 46 + x * 24, 60 + y * 24, 18); const v = rnd(); if (v > .62) p.add(v > .85 ? t.ac : t.lv[2], "k", (.4 + x * .16 + y * .1).toFixed(2), 46 + x * 24, 60 + y * 24, 18); }
    b += p.out() + r(46, 40, 234, 9, t.ac, 3) + `<g ${an("pop", 2.8)}><rect x="161" y="103" width="28" height="28" rx="6" fill="none" stroke="${t.hi}" stroke-width="4"/></g>`;
    b += r(318, 40, 256, 136, t.chip, 10, `stroke="${t.bd}" stroke-width="2"`); [["POST /auth/login", "200"], ["POST /events", "201"], ["GET /events", "200"]].forEach(([a, c], i) => { b += mono(334, 76 + i * 38, a, 18, t.tx) + `<g ${an("pop", 1.4 + i * .8)}>${mono(558, 76 + i * 38, c, 18, t.ac, 'text-anchor="end" font-weight="700"')}</g>`; }); return b; }
};
const pix = (m, s, x0, y0, p, c) => [...s].forEach((ch, i) => F[ch].split(" ").forEach((R, y) => [...R].forEach((v, k) => { if (v !== "1") return; const X = x0 + (i * 6 + k) * p + 1, Y = y0 + y * p + 1, d = (i * 6 + k) * .05; m.add(c, "k", d.toFixed(2), X, Y, p - 4); })));
const cards = {
  header(L, t) {
    seed = 7; const m = new Px(), top = new Px();
    P.forEach((R, y) => [...R].forEach((v, x) => { m.add(t.empty, "", 0, 37 + x * 9.4, 32 + y * 9.4, 5.6); if (+v) m.add(t.ph[v - 1], "k", (Math.floor((x + y) / 4) * .1).toFixed(2), 37 + x * 9.4, 32 + y * 9.4, 5.6); }));
    const on = new Set(); C.name.forEach((w, l) => [...w].forEach((ch, i) => { F[ch].split(" ").forEach((R, y) => [...R].forEach((b, x) => b === "1" && on.add((1 + i * 6 + x) + "," + (3 + l * 8 + y)))); if (ch === "Ö") { on.add(2 + i * 6 + ",1"); on.add(4 + i * 6 + ",1"); } }));
    for (let x = 0; x < 52; x++) for (let y = 0; y < 19; y++) { const X = 467 + x * 15, Y = 32 + y * 15; m.add(t.empty, "", 0, X, Y, 10); if (on.has(x + "," + y)) { top.add(t.lv[4], "k", (.6 + x * .06).toFixed(2), X, Y, 10); top.add(t.hi, "f", (3.4 + x * .05).toFixed(2), X, Y, 10); } else if (x > 31) { const v = rnd() * (1.25 - (x - 31) / 60); if (v < .42) m.add(t.lv[v < .07 ? 4 : v < .18 ? 3 : v < .3 ? 2 : 1], v < .18 ? "g" : "", v < .18 ? Math.floor(rnd() * 14) : 0, X, Y, 10); } }
    return svg(1280, 440, t, `Ömer Nacar. ${L.role}. ${L.sub}. ${L.open}.`, m.out() + top.out() + `<g ${an("scan", 0, 7, ";--y:356px")}>${r(34, 32, 378, 3, t.hi, 1)}${r(34, 35, 378, 22, t.ac, 0, 'opacity=".14"')}</g>` + tx(465, 353, L.role, 36, t.tx, "b") + tx(465, 384, L.sub, 22, t.mu) + `<g ${an("g", 0, 2.4)}>${r(466, 398, 13, 13, t.ac, 3)}</g>` + tx(489, 412, L.open, 22, t.ac, "b"));
  },
  proof(L, t) {
    let b = title(t, L.proofTitle); const m = new Px();
    L.proof.slice(0, 2).forEach(([n, a, c], i) => { const x = 36 + i * 366; F[n].split(" ").forEach((R, y) => [...R].forEach((v, k) => { if (v !== "1") return; m.add(t.ac, "k", (i * .5 + (k + y) * .08).toFixed(2), x + k * 15 + 1, 88 + y * 15, 11); m.add(t.hi, "f", (3 + i * .5 + (k + y) * .07).toFixed(2), x + k * 15 + 1, 88 + y * 15, 11); })); const s = [a.split(" ")[0], a.split(" ").slice(1).join(" ")]; b += tx(x + 84, 113, s[0], 28, t.ac, "b") + tx(x + 84, 146, s[1], 24, t.tx, "b") + wrap(c, 19, 190).map((l, k) => tx(x + 84, 171 + k * 23, l, 19, t.mu)).join(""); });
    const [n, a, c] = L.proof[2]; for (let i = 0; i < 517; i++) { const x = Math.floor(i / 11), y = i % 11; m.add(i % 7 === 0 ? t.lv[2] : i % 5 === 0 ? t.lv[3] : t.ac, "k", (1 + x * .05).toFixed(2), 773 + x * 10, 88 + y * 7.8, 4.4); }
    b += tx(772, 206, n, 30, t.ac, "b") + tx(772 + wd(n, 30, "b") + 10, 206, a, 22, t.tx, "b") + tx(1244, 54, c, 18, t.mu, "r", 'text-anchor="end"');
    return svg(1280, 230, t, L.proof.map(([p, q, z]) => p + (q.startsWith("th ") ? "" : " ") + q + ", " + z).join(". "), b + m.out());
  },
  ...(LIVE ? { live(L, t) {
    const V = L.live, fmt = n => n.toLocaleString(V.locale), W = LIVE.weeks.slice(-53), days = W.flat(), n = String(LIVE.total); let b = title(t, V.title, V.updated + " " + new Date(LIVE.at).toLocaleDateString(V.locale, { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Istanbul" })); const m = new Px(), mx = Math.max(1, ...days) , q = [...days].filter(Boolean).sort((a, c) => a - c), lvl = v => !v ? 0 : 1 + [.4, .7, .9].filter(p => v > q[Math.floor((q.length - 1) * p)]).length;
    pix(m, n, 36, 84, 11, t.ac); const X = 36 + (n.length * 6 - 1) * 11 + 24; b += wrap(V.total, 24, 1244 - X).slice(0, 1).map(l => tx(X, 116, l, 28, t.tx, "b")).join("");
    let run = 0, best = 0; days.forEach(v => { run = v ? run + 1 : 0; best = Math.max(best, run); }); b += tx(X, 148, `${fmt(days.filter(Boolean).length)} ${V.active}, ${fmt(best)} ${V.streak}`, 22, t.mu);
    W.forEach((w, x) => w.forEach((v, y) => { m.add(t.lv[0], "", 0, 37 + x * 23, 188 + y * 23, 17); if (v) m.add(t.lv[lvl(v)], "k", (x * .07 + y * .03).toFixed(2), 37 + x * 23, 188 + y * 23, 17); }));
    return svg(1280, 372, t, `${fmt(LIVE.total)} ${V.total}`, b + m.out());
  } } : {}),
  chain(L, t) {
    const B = build(L.chain), W = 376, H = 148, G = 40; let b = title(t, ...L.chainTitle); const pos = i => [36 + (i % 3) * (W + G), 82 + Math.floor(i / 3) * (H + 44)];
    const y1 = 82 + H / 2, y2 = y1 + H + 44, my = 82 + H + 22; b += `<path d="M36 ${y1}H1256V${my}H18V${y2}H1244" fill="none" stroke="${t.bd}" stroke-width="4"/><path d="M36 ${y1}H1256V${my}H18V${y2}H1244" fill="none" stroke="${t.ac}" stroke-width="3" stroke-dasharray="8 20" ${an("dash", 0, 4)}/>`;
    [...B, ...(L.next ? [null] : [])].forEach((c, i) => { const [x, y] = pos(i), e = c ? c.row : L.next; b += r(x, y, W, H, c ? t.chip : t.bg, 12, `stroke="${c ? t.bd : t.ac}" stroke-width="2.5" ${c ? "" : 'stroke-dasharray="9 8"'}`);
      if (c) b += `<g ${an("f", 1 + i * .8)}><rect x="${x}" y="${y}" width="${W}" height="${H}" rx="12" fill="none" stroke="${t.hi}" stroke-width="4"/></g>`;
      b += tx(x + 20, y + 34, e[0], 19, t.ac, "b") + tx(x + 20, y + 65, e[1], 26, t.tx, "b") + tx(x + 20, y + 92, e[2], 20, t.mu); if (wd(e[1], 26, "b") > W - 36 || wd(e[2], 20) > W - 36) console.warn("TASMA", e);
      if (c) { b += mono(x + 20, y + 128, L.blk[0] + " " + c.prev.slice(0, 7), 16, t.mu) + mono(x + 178, y + 128, L.blk[1] + " " + c.hash.slice(0, 7), 16, t.ac); const s = new Px(); for (let a = 0; a < 4; a++) for (let d = 0; d < 4; d++) s.add(t.lv[Math.min(4, Math.floor(parseInt(c.hash[a * 4 + d], 16) / 3.3))], "k", (1 + i * .8 + (a + d) * .06).toFixed(2), x + W - 58 + a * 10, y + 92 + d * 10, 7); b += s.out(); }
      else b += [0, 1, 2].map(k => `<g ${an("g", k * .4, 2)}>${r(x + 20 + k * 22, y + 114, 13, 13, t.ac, 3)}</g>`).join(""); });
    return svg(1280, 446, t, B.map(c => c.row.join(", ")).concat(L.next ? [L.next.join(", ")] : []).join(". "), b);
  },
  stack(L, t) {
    let b = title(t, L.stackTitle), d = 0;
    L.stack.forEach(([g, it], i) => { const y = 82 + i * 58; b += tx(36, y + 29, g, 23, t.ac, "b"); let x = 190; it.forEach(s => { const w = Math.round(wd(s, 22) + 50); b += r(x, y, w, 43, t.chip, 9, `stroke="${t.bd}" stroke-width="2"`) + r(x + 14, y + 16, 11, 11, t.lv[2], 3) + `<g ${an("g", d++ * .17, 4)}>${r(x + 14, y + 16, 11, 11, t.ac, 3)}</g>` + tx(x + 35, y + 29, s, 22, t.tx); x += w + 12; }); if (x > 1256) console.warn("TASMA", g, x); });
    return svg(1280, 330, t, L.stack.map(s => s[0] + ": " + s[1].join(", ")).join(". "), b);
  },
  ...Object.fromEntries(C.en.projects.map((_, i) => ["project-" + C.en.projects[i][0], (L, t) => {
    const [id, n, s, lang, tags, cta] = L.projects[i], link = C.urls[id]; let b = r(20, 20, 590, 180, t.bg, 10) + art[id](t) + `<line x1="2" x2="628" y1="212" y2="212" stroke="${t.bd}" stroke-width="2"/>` + tx(30, 258, n, 34, t.tx, "b");
    const ls = wrap(s, 23, 570); if (ls.length > 2) console.warn("UZUN", id); ls.forEach((l, k) => b += tx(30, 293 + k * 30, l, 23, t.mu));
    b += tx(30, 364, [lang, ...tags].join(", "), 21, t.tx) + tx(30, 401, cta + (link ? " →" : ""), 22, t.ac, "b");
    return svg(630, 428, t, `${n}. ${s} ${cta}`, b);
  }])),
  ...Object.fromEntries(["linkedin", "email"].map((k, i) => ["link-" + k, (L, t) => svg(630, 84, t, L.btn[i], r(28, 32, 20, 20, t.ac, 5) + tx(64, 52, L.btn[i], 28, t.tx, "b") + `<g ${an("g", i * .5, 2.4)}>${tx(600, 52, "→", 28, t.ac, "b", 'text-anchor="end"')}</g>`)]))
};
fs.mkdirSync(D + "/cards", { recursive: true }); const saved = {};
const repos = (L, l) => LIVE.repos.length ? [`**${L.live.repos}**`, "", ...LIVE.repos.map(p => ({ ...p, description: C.repoText[p.name]?.[l] ?? (l === "en" ? p.description : null) })).map(p => `- [${p.name}](${p.url})${p.description ? ": " + p.description.replace(/[\r\n<>[\]]/g, " ") : ""}${p.language ? ` · ${p.language}` : ""}`)].join("\n") : "";
for (const l of ["en", "tr"]) {
  const L = C[l], alt = {}; saved[l] = build(L.chain).map(b => b.hash);
  for (const k in cards) for (const th of ["dark", "light"]) { const s = cards[k](L, T[th]); alt[k] = s.match(/aria-label="([^"]*)"/)[1]; fs.writeFileSync(`${D}/cards/${k}-${l}-${th}.svg`, s); }
  const pic = (k, w, href) => { const p = `<picture><source media="(prefers-color-scheme: dark)" srcset="profile/cards/${k}-${l}-dark.svg"><img src="profile/cards/${k}-${l}-light.svg" width="${w}" alt="${alt[k]}"></picture>`; return href ? `<a href="${href}">${p}</a>` : p; };
  const pair = a => `<p align="center">\n${a.join("\n")}\n</p>`, pr = L.projects.map(p => pic("project-" + p[0], "49%", C.urls[p[0]]));
  fs.writeFileSync(`${D}/../${l === "en" ? "README.md" : "README.tr.md"}`, [`<p align="right">${l === "en" ? '<b>English</b> · <a href="README.tr.md">Türkçe</a>' : '<a href="README.md">English</a> · <b>Türkçe</b>'}</p>`, ...["header", "proof"].map(k => `<p>${pic(k, "100%")}</p>`), pair(pr), ...(LIVE ? [`<p>${pic("live", "100%")}</p>`, repos(L, l)] : []), `<p>${pic("chain", "100%")}</p>`, `<p>${pic("stack", "100%")}</p>`, pair(["linkedin", "email"].map(k => pic("link-" + k, "49%", C.links[k]))), fs.readFileSync(`${D}/details.${l}.md`, "utf8").trim()].join("\n\n") + "\n");
}
fs.writeFileSync(D + "/chain.json", JSON.stringify(saved, null, 1));
