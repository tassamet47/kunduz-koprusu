// Yarışın çekirdeği: ekran bilmez, node'da da çalışır (tools/denge.mjs).
export const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const W = 13, D = 13, L = .62, YUK = 2.1, GEN = .5;
export const TEK = 10, TEKS = 2.5; // sırtındakiyle durmadan 10 tahta döşeyen kısa süre hızlanır
export const GUC = { cizme: ['Yaylı çizme', 5], mik: ['Mıknatıs', 6], dev: ['Dev kunduz', 6], kasa: ['Tahta sandığı', 0] };
export const OZEL = {
  duz: null, dar: ['Az köprü', 'Yalnız iki köprü var, kapan geçer.'], buz: ['Kaygan zemin', 'Buzda dönüşler geniş olur, erken dön.'],
  tomruk: ['Yuvarlanan tomruklar', 'Çarparsan tahtaların dökülür.'], altin: ['Altın tahtalar', 'Parlayanlar 5 tahta sayılır.'], uzun: ['Uzun köprüler', 'Sırtını iyice doldur, öyle çık.'], kalabalik: ['Bol ganimet', 'Güçler iki kat sık çıkar.'],
};
export const KART = {
  cep: ['Derin cep', 'Yarışa 4 tahta fazla başla.'], pati: ['Köprü patisi', 'Köprüde %12 daha hızlı koş.'], omuz: ['Geniş omuz', 'Çarpışmada 4 tahta daha ağır sayıl.'],
  dis: ['Altın diş', 'Topladığın her 10 tahtada 3 tahta hediye.'], kuyruk: ['Kuyruk freni', 'Devrilince tahtalarının yarısı sırtında kalır.'], burun: ['Keskin burun', 'Güçler 2 saniye uzun sürer.'],
  filiz: ['Çabuk filiz', 'Tahtaların %20 daha çabuk çıkar.'], kese: ['Dolgun kese', '%15 fazla palamut kazan.'],
};
export const GEL = { hiz: ['Hız', 'zap'], sirt: ['Sırt', 'box'], kol: ['Kol', 'mag'], usta: ['Usta', 'ham'], kese: ['Kese', 'bag'] };
export const gelYazi = (k, n) => ({ hiz: `%${n * 4}`, sirt: `+${n * 2}`, kol: `%${n * 14}`, usta: `%${n * 4}`, kese: `%${n * 12}` })[k];
export const fiyat = (k, n) => Math.round({ hiz: 28, sirt: 22, kol: 20, usta: 30, kese: 26 }[k] * 1.5 ** n / 2) * 2;
export const gerek = b => 330 + Math.min(b, 8) * 25;
const SIRA = [['duz', 'duz', 'altin', 'kalabalik'], ['altin', 'uzun', 'kalabalik', 'dar'], ['dar', 'altin', 'tomruk', 'uzun'], ['buz', 'buz', 'altin', 'dar'], ['tomruk', 'uzun', 'kalabalik', 'altin']];
export function parkur(b, i, reis, ozz) {
  const r = rng(b * 977 + i * 131 + (reis ? 71 : 7)), l = SIRA[b < 5 ? b : 1 + (r() * 4 | 0)], oz = ozz || (b === 3 ? (i % 4 === 2 ? 'altin' : 'buz') : reis ? 'duz' : b === 0 && i < 2 ? 'duz' : l[(i + (b ? 0 : 2)) % l.length]), A = b === 0 && i === 0 ? 2 : reis && b > 1 ? 4 : 3;
  const n0 = (b === 0 && i < 2 ? 11 : 13 + Math.min(3, b * .5)) + (oz === 'uzun' ? 6 : 0); let z = 0; const ada = [], kop = [];
  for (let a = 0; a <= A; a++) {
    ada.push({ z0: z, z1: z - (a === A ? 9 : D), y: a * YUK }); if (a === A) break;
    const m = oz === 'dar' ? 2 : a === A - 1 && r() < .4 ? 2 : r() < .3 ? 4 : 3, n = Math.round(n0 + a * 1.5 + r() * 2), g = W - 3; kop.push(Array.from({ length: m }, (_, j) => ({ x: -g / 2 + g * (m === 1 ? .5 : j / (m - 1)) * 1, n, own: new Int8Array(n).fill(-1) }))); z = ada[a].z1 - n * L;
  }
  return { b, i, reis, oz, A, ada, kop, tohum: b * 100 + i };
}
const AD = ['Pıtır', 'Gıcır', 'Tombik', 'Fındık', 'Şaşkın', 'Zıpzıp', 'Kıtır', 'Boncuk', 'Tostos', 'Mırmır', 'Çıtçıt', 'Pofuduk'];
export const gucu = (b, i, reis, ezik = 0) => { const t = .28 + i * .035 + Math.min(b, 12) * .042 + (reis ? .12 : 0) - (b ? 0 : .13) - ezik * .09; return Math.max(.1, Math.min(.96, t)); };
export class Yaris {
  constructor(P, up = {}, kart = {}, o = {}) {
    Object.assign(this, P); this.r = o.r || rng(o.t ?? Math.random() * 1e9 | 0); this.t = 0; this.bit = null; this.ol = []; this.up = up; this.kart = kart; this.tah = []; this.gri = []; this.gucler = []; this.gt = 5; this.tom = []; this.doseme = 0; this.gid = 0; this.kisi = [];
    const r = this.r, u = k => up[k] || 0, c = k => kart[k] || 0, ad = AD.slice().sort(() => r() - .5), g0 = gucu(P.b, P.i, P.reis, o.ezik);
    for (let id = 0; id < 4; id++) { const g = Math.max(.05, g0 + (id - 2) * .07), rs = P.reis && id === 2;
      this.kisi.push({ id, x: -4.5 + id * 3, z: -1.6, vx: 0, vz: 0, y: 0, yon: Math.PI, ix: 0, iz: 0, ada: 0, kp: -1, n: 0, sers: 0, inv: 0, guc: {}, top: 0, say: 0, ad: id ? (rs ? 'Reis' : ad[id]) : 'Sen', reis: rs, bot: id > 0 || o.bot, ze: id ? g : .62, bek: id ? r() * (1 - g) * 1.4 : 0, isi: 'topla', hed: 0,
        hiz: id ? 4.9 + g * 2.2 : 6.1 * (1 + u('hiz') * .04), kol: id ? .75 + g * .25 : .85 * (1 + u('kol') * .14), usta: id ? g * .08 : u('usta') * .04, agir: id ? (rs ? 6 : 0) : c('omuz') * 4, kh: id ? 1 : 1 + c('pati') * .12, ye: id ? 6.5 - g * 1.5 : 5.5 * .8 ** c('filiz') }); }
    P.ada.forEach((a, k) => { if (k === P.A) return; const nx = 9, nz = 7, l = []; for (let i = 0; i < nx * nz; i++) l.push(i % 4); for (let i = l.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0;[l[i], l[j]] = [l[j], l[i]]; } l.forEach((c, i) => this.tah.push({ a: k, x: -5.4 + i % nx * 1.35, z: a.z0 - 3 - (i / nx | 0) * 1.33, c, v: k === 0, t: 0, s: k === 0 ? 1 : 0, d: P.oz === 'altin' && r() < .13 ? 5 : 1 })); });
    this.kisi[0].n = u('sirt') * 2 + c('cep') * 4; this.kisi.forEach(k => { if (k.id) k.n = Math.floor(k.ze * Math.min(P.b, 6) * 1.6) + (k.reis ? 6 : 0); });
    if (P.oz === 'tomruk') for (let a = 0; a < P.A; a++) this.tom.push({ a, z: P.ada[a].z0 - 5 - r() * 5, x: r() * 10 - 5, y: r() < .5 ? 1 : -1 });
  }
  gz(k, j) { return this.ada[k].z1 - this.kop[k][j].n * L; }
  adim(dt) {
    this.t += dt; if (this.bit) return;
    for (const k of this.kisi) { k.sers = Math.max(0, k.sers - dt); k.inv = Math.max(0, k.inv - dt); for (const g in k.guc) if ((k.guc[g] -= dt) <= 0) delete k.guc[g]; if (k.uz) { this.uzak(k, dt); continue; } if (k.bot) this.zeka(k, dt); this.yuru(k, dt); if (this.bit) return; }
    for (const t of this.tah) { if (t.v) { t.s = Math.min(1, t.s + dt * 4); continue; } if (t.t > 0 && (t.t -= dt) <= 0 && this.kisi[t.c].ada >= t.a) { t.v = true; t.s = 0; } }
    this.gri = this.gri.filter(g => (g.t -= dt) > 0 && !g.al); this.topla();
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) this.carp(this.kisi[i], this.kisi[j]);
    for (const t of this.tom) { t.x += t.y * 5.2 * dt; if (Math.abs(t.x) > W / 2 + 2.5) t.y = -Math.sign(t.x); for (const k of this.kisi) if (!k.uz && k.ada === t.a && k.kp < 0 && !k.inv && !k.guc.dev && Math.abs(k.x - t.x) < .8 && Math.abs(k.z - t.z) < 1.35) this.dus(k, 6, null, t.y); }
    if (!this.kukla && (this.gt -= dt) < 0) { this.gt = (this.oz === 'kalabalik' ? 4.5 : 9) + this.r() * 3; const a = this.kisi[this.r() < .6 ? 0 : 1 + (this.r() * 3 | 0)].ada; if (a < this.A && this.gucler.filter(g => g.a === a).length < 3) { const g = { a, x: -5 + this.r() * 10, z: this.ada[a].z0 - 2 - this.r() * 8, k: ['cizme', 'mik', 'dev', 'kasa'][this.r() * 4 | 0], t: 0, id: this.gid++ }; this.gucler.push(g); this.yeniGuc?.(g); } }
  }
  // başka cihazdaki kunduz: bildirilen yere yumuşakça kayar
  uzak(k, dt) { const q = 1 - Math.exp(-dt * 13), x = k.x, z = k.z; k.x += (k.tx - x) * q; k.z += (k.tz - z) * q; k.vx += ((k.x - x) / (dt || 1) - k.vx) * .3; k.vz += ((k.z - z) / (dt || 1) - k.vz) * .3; const d = k.ty - k.yon; k.yon += Math.atan2(Math.sin(d), Math.cos(d)) * q; const a = this.ada[k.ada], K = k.kp >= 0 && this.kop[k.ada]?.[k.kp]; k.y = K ? a.y + YUK * Math.max(0, Math.min(1, (a.z1 - k.z) / (K.n * L))) : a.y; }
  yuru(k, dt) {
    if (k.kp < 0 || !k.n) k.tek = 0; let ix = k.ix, iz = k.iz, m = Math.hypot(ix, iz); if (m > 1) { ix /= m; iz /= m; } if (k.sers > 0) { ix = iz = 0; }
    const h = k.hiz * (k.guc.cizme ? 1.45 : 1) * (k.kp >= 0 ? k.kh : 1), kay = this.oz === 'buz' && k.kp < 0 ? 3.2 : 16, q = 1 - Math.exp(-dt * (k.sers > 0 ? 7 : kay)); k.vx += (ix * h - k.vx) * q; k.vz += (iz * h - k.vz) * q;
    let x = k.x + k.vx * dt, z = k.z + k.vz * dt; if (m > .1 && k.sers <= 0) { const y = Math.atan2(k.vx, k.vz); let d = y - k.yon; d = Math.atan2(Math.sin(d), Math.cos(d)); k.yon += d * Math.min(1, dt * 13); }
    if (k.kp >= 0) {
      const K = this.kop[k.ada][k.kp], a = this.ada[k.ada], i0 = Math.floor((a.z1 - k.z) / L); x = Math.max(K.x - GEN, Math.min(K.x + GEN, x));
      if (z < k.z) { const i1 = Math.floor((a.z1 - z) / L + .35); for (let i = Math.max(0, i0); i <= Math.min(i1, K.n - 1); i++) if (K.own[i] !== k.id) { if (k.n > 0) this.dose(k, K, i); else { z = Math.max(z, a.z1 - i * L + .35 * L); if (!k.tik) { k.tik = 1; this.ol.push({ k: 'bos', id: k.id }); } break; } } }
      if (z > a.z1 + .05) k.kp = -1; else if (z <= a.z1 - K.n * L) { k.ada++; k.kp = -1; this.vardi(k); if (this.bit) { k.x = x; k.z = z; return; } }
    } else {
      const a = this.ada[k.ada], ge = W / 2 - .45; x = Math.max(-ge, Math.min(ge, x));
      if (z < a.z1 + .3 && k.ada < this.A) { let j = -1, e = 1.5; this.kop[k.ada].forEach((K, i) => { const d = Math.abs(K.x - x); if (d < e) { e = d; j = i; } }); if (j >= 0 && k.iz < -.15) { const X = this.kop[k.ada][j].x; x += Math.max(-dt * 7, Math.min(dt * 7, X - x)); if (Math.abs(X - x) < GEN + .1) { if (z < a.z1) k.kp = j; } else z = Math.max(z, a.z1 + .1); } else z = Math.max(z, a.z1 + .1); }
      if (k.kp < 0) { if (z > a.z0 - .4) z = a.z0 - .4; if (k.ada === this.A) z = Math.max(z, a.z1 + .6); }
    }
    if (k.n > 0) k.tik = 0; k.x = x; k.z = z; const a = this.ada[k.ada]; k.y = k.kp < 0 ? a.y : a.y + YUK * Math.max(0, Math.min(1, (a.z1 - z) / (this.kop[k.ada][k.kp].n * L)));
  }
  dose(k, K, i) { const e = K.own[i]; K.own[i] = k.id; if (!(k.usta && this.r() < k.usta)) k.n--; k.say++; if ((k.tek = (k.tek || 0) + 1) === TEK) { k.guc.cizme = Math.max(k.guc.cizme || 0, TEKS); this.ol.push({ k: 'tek', id: k.id }); } if (!k.id) this.doseme++; this.ol.push({ k: 'dose', id: k.id, a: k.ada, j: k.kp, i, e }); }
  vardi(k) { this.ol.push({ k: 'ada', id: k.id, a: k.ada }); if (this.co && k.ada === this.A) { this.ol.push({ k: 'vardim', id: k.id }); return; } if (k.ada === this.A) { this.bit = k; this.ol.push({ k: 'bitti', id: k.id }); return; } for (const t of this.tah) if (t.a === k.ada && t.c === k.id && !t.v) { t.t = .05 + this.r() * .7; } k.isi = 'topla'; k.hed = 0; }
  topla() {
    for (const k of this.kisi) { if (k.uz || k.sers > 0 || k.kp >= 0 || k.ada === this.A) continue; const R = k.guc.mik ? 3.4 : k.kol, R2 = R * R;
      for (const t of this.tah) if (t.v && t.c === k.id && t.a === k.ada && (t.x - k.x) ** 2 + (t.z - k.z) ** 2 < R2) { t.v = false; t.t = k.ye * (.8 + this.r() * .5); this.al(k, t.d, t); }
      for (const g of this.gri) if (g.a === k.ada && g.t < 11.4 && (g.x - k.x) ** 2 + (g.z - k.z) ** 2 < R2) { g.al = 1; this.aldi?.('g', g.id); this.al(k, 1, g); }
      for (let i = this.gucler.length - 1; i >= 0; i--) { const g = this.gucler[i]; if (g.a === k.ada && (g.x - k.x) ** 2 + (g.z - k.z) ** 2 < 1.2) { this.gucler.splice(i, 1); this.aldi?.('u', g.id); if (g.k === 'kasa') k.n += 8; else k.guc[g.k] = GUC[g.k][1] + (k.id ? 0 : (this.kart.burun || 0) * 2); this.ol.push({ k: 'guc', id: k.id, g: g.k }); } } }
  }
  al(k, d, t) { k.n += d; k.top++; if (!k.id && this.kart.dis && k.top % 10 === 0) { k.n += 3 * this.kart.dis; this.ol.push({ k: 'dis' }); } this.ol.push({ k: 'al', id: k.id, x: t.x, z: t.z, a: t.a, c: t.c ?? -1, d }); }
  carp(a, b) {
    if (a.sers > 0 || b.sers > 0 || a.inv || b.inv || a.ada !== b.ada || Math.abs(a.y - b.y) > .8) return; const dx = a.x - b.x, dz = a.z - b.z, R = .85 + (a.guc.dev ? .5 : 0) + (b.guc.dev ? .5 : 0); if (dx * dx + dz * dz > R * R) return;
    const p = k => k.guc.dev ? 1e3 : k.n + k.agir, f = p(a) - p(b), d = Math.hypot(dx, dz) || 1; if (Math.abs(f) < 1) { a.vx += dx / d * 3; a.vz += dz / d * 3; b.vx -= dx / d * 3; b.vz -= dz / d * 3; return; } const y = f > 0 ? b : a, g = f > 0 ? a : b; if (!y.uz) this.dus(y, 14, g); }
  dus(y, en, g, yon) {
    const kal = !y.id && this.kart.kuyruk ? Math.floor(y.n * (1 - .5 ** this.kart.kuyruk)) : 0, d = en < 14 ? Math.min(en, y.n) : y.n - kal, a = this.ada[y.ada]; y.n -= d; y.sers = 1; y.inv = 2.4; const dx = g ? y.x - g.x : yon, dz = g ? y.z - g.z : 0, m = Math.hypot(dx, dz) || 1; y.vx = dx / m * 8; y.vz = dz / m * 8 + (y.kp >= 0 ? 6 : 0);
    const z = y.kp >= 0 ? a.z1 + 1.6 : y.z; for (let i = 0; i < Math.min(d, 14); i++) { const q = this.r() * 6.28, r = .8 + this.r() * 1.7; this.gri.push({ a: y.ada, x: Math.max(-5.8, Math.min(5.8, y.x + Math.cos(q) * r)), z: Math.max(a.z1 + .6, Math.min(a.z0 - .6, z + Math.sin(q) * r)), t: 12, x0: y.x, z0: y.z, y0: y.y }); } this.ol.push({ k: 'dus', id: y.id, g: g ? g.id : -1, n: d }); }
  ilerle(k) { return k.ada + (k.kp >= 0 ? Math.min(.98, Math.max(0, (this.ada[k.ada].z1 - k.z) / (this.kop[k.ada][k.kp].n * L))) : 0); }
  sira() { if (this.sonS) return this.sonS; const l = this.kisi.slice().sort((a, b) => (b === this.bit) - (a === this.bit) || this.ilerle(b) - this.ilerle(a) || b.say - a.say); return l.map(k => k.id); }
  // rakiplerin (ve ölçümde oyuncunun) kararı
  zeka(k, dt) {
    if (k.bek > 0) { k.bek -= dt; k.ix = k.iz = 0; return; } if (k.ada >= this.A || k.sers > 0) return; const a = this.ada[k.ada], git = (x, z) => { const dx = x - k.x, dz = z - k.z, d = Math.hypot(dx, dz) || 1; k.ix = dx / d; k.iz = dz / d; return d; };
    if (k.kp >= 0) { const K = this.kop[k.ada][k.kp], i = Math.max(0, Math.floor((a.z1 - k.z) / L + .36)); if (k.n > 0) k.don = 0; else if (i < K.n && K.own[i] !== k.id) k.don = 1; if (!k.don) { k.ix = (K.x - k.x) * 2; k.iz = -1; } else { k.ix = 0; k.iz = 1; k.isi = 'topla'; k.hed = 0; k.tg = null; } return; }
    k.don = 0; if (k.isi === 'topla') {
      if (!k.hed) { let en = 99; this.kop[k.ada].forEach((K, j) => { let c = 0; for (const o of K.own) if (o !== k.id) c++; c += Math.abs(K.x - k.x) * .15 + this.r() * (1 - k.ze) * 9; if (c < en) { en = c; k.hj = j; } }); let c = 0; for (const o of this.kop[k.ada][k.hj].own) if (o !== k.id) c++; k.hed = Math.max(3, Math.min(c + (this.r() * 2 | 0), Math.round(5 + k.ze * 11 + this.r() * 5))); }
      if (k.n >= k.hed) { k.isi = 'kopru'; k.bek = (1 - k.ze) * this.r() * .5; return; }
      if (!k.tg || !(k.tg.v || k.tg.t > 11 && !k.tg.al) || (k.tgt -= dt) < 0) { let e = 1e9; k.tg = null; k.tgt = 2.2; for (const t of this.tah) if (t.v && t.c === k.id && t.a === k.ada) { const d = Math.hypot(t.x - k.x, t.z - k.z) * (1 + this.r() * (1 - k.ze) * 1.2) / t.d; if (d < e) { e = d; k.tg = t; } } for (const g of this.gucler) if (g.a === k.ada) { const d = Math.hypot(g.x - k.x, g.z - k.z) * .7 + (1 - k.ze) * 2; if (d < e) { e = d; k.tg = { x: g.x, z: g.z, v: true }; k.tgt = .8; } } }
      if (k.tg) git(k.tg.x, k.tg.z); else if (k.n > 2) k.isi = 'kopru'; else git(0, (a.z0 + a.z1) / 2);
      if (k.ze > .4) for (const o of this.kisi) if (o !== k && o.ada === k.ada && !o.inv && o.sers <= 0) { const d = Math.hypot(o.x - k.x, o.z - k.z); if (d < 2.3 && (o.guc.dev || o.n + o.agir > k.n + k.agir + 1)) { const w = k.ze * (2.3 - d); k.ix += (k.x - o.x) / d * w; k.iz += (k.z - o.z) / d * w; } else if (k.ze > .55 && d < 3 && (k.guc.dev || k.n + k.agir > o.n + o.agir + 3)) { k.ix += (o.x - k.x) / d * .7; k.iz += (o.z - k.z) / d * .7; } }
      return; }
    const K = this.kop[k.ada][k.hj ?? 0]; if (Math.abs(K.x - k.x) > .35 && k.z < a.z1 + 1.2) { k.ix = Math.sign(K.x - k.x); k.iz = k.z < a.z1 + .5 ? .3 : 0; } else if (Math.abs(K.x - k.x) > .35) git(K.x, a.z1 + .8); else { k.ix = (K.x - k.x) * 2; k.iz = -1; }
    if (k.n <= 0) { k.isi = 'topla'; k.hed = 0; k.tg = null; }
  }
}
export function odul(Y, up = {}, kart = {}) { const s = Y.sira().indexOf(0), pal = Math.round(([46, 28, 20, 14][s] + Y.doseme * .35) * (1 + (up.kese || 0) * .12) * (1 + (kart.kese || 0) * .15) * (Y.reis ? 1.5 : 1)), tah = Y.doseme + [25, 12, 6, 3][s]; return { s, pal, tah }; }
