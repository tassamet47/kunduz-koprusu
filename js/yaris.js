// Yarışın çekirdeği: ekran bilmez, node'da da çalışır (tools/denge.mjs).
// Döngü: ağacı kemir, durduğun yerin tersine devrilsin. Karşı kıyıya yeten gövde köprüdür, çarptığı ağaç da devrilir.
export const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const W = 13, D = 11.5, GY = .3; // GY: kütüğün üstünün yüksekliği
export const BOY = [{ h: 3.3, r: .17, t: .65, o: 2 }, { h: 5, r: .27, t: 1.5, o: 4 }, { h: 7.2, r: .4, t: 2.9, o: 7 }]; // uzunluk, kalınlık, kemirme süresi, odun
export const GUC = { cizme: ['Yaylı çizme', 5], celik: ['Çelik diş', 6], dev: ['Dev kunduz', 6], kasa: ['Odun sandığı', 0] };
export const OZEL = {
  duz: null, dar: ['Seyrek orman', 'Ağaç az, iyi seç.'], buz: ['Kaygan zemin', 'Buzda erken dön.'],
  tomruk: ['Yuvarlanan tomruklar', 'Çarparsan odunun dökülür.'], altin: ['Altın ağaçlar', 'Parlayanlar üç kat odun verir.'], uzun: ['Geniş sular', 'Karşıya yalnız iri ağaçlar yeter.'], kalabalik: ['Bol ganimet', 'Güçler iki kat sık çıkar.'],
};
export const KART = {
  cep: ['Bilenmiş diş', 'Her yarışta kemirdiğin ilk ağaç hemen devrilir.'], pati: ['Kütük patisi', 'Kütüğün üstünde %25 hızlı koş.'], omuz: ['Kalın post', 'Üstüne ağaç düşünce daha çabuk kalk.'],
  dis: ['Domino ustası', 'Dominoda devrilen her ağaç 1 odun fazla verir.'], kuyruk: ['Kuyruk freni', 'Ezilince odununun yarısı sırtında kalır.'], burun: ['Keskin burun', 'Güçler 2 saniye uzun sürer.'],
  filiz: ['Çabuk filiz', 'Ağaçlar %20 daha çabuk büyür.'], kese: ['Dolgun kese', '%15 fazla palamut kazan.'],
};
export const GEL = { kol: ['Diş', 'dis'], hiz: ['Hız', 'zap'], usta: ['Uzanma', 'uzun'], sirt: ['Odun', 'box'], kese: ['Kese', 'bag'] };
export const gelYazi = (k, n) => ({ hiz: `%${n * 4}`, sirt: `%${n * 8}`, kol: `%${n * 12}`, usta: `%${n * 2}`, kese: `%${n * 12}` })[k];
export const fiyat = (k, n) => Math.round({ hiz: 28, sirt: 22, kol: 20, usta: 30, kese: 26 }[k] * 1.5 ** n / 2) * 2;
export const gerek = b => 400 + Math.min(b, 8) * 30;
const SIRA = [['duz', 'duz', 'altin', 'kalabalik'], ['altin', 'uzun', 'kalabalik', 'dar'], ['dar', 'altin', 'tomruk', 'uzun'], ['buz', 'buz', 'altin', 'dar'], ['tomruk', 'uzun', 'kalabalik', 'altin']];
export function parkur(b, i, reis, ozz) {
  const r = rng(b * 977 + i * 131 + (reis ? 71 : 7)), l = SIRA[b < 5 ? b : 1 + (r() * 4 | 0)], oz = ozz || (b === 3 ? (i % 4 === 2 ? 'altin' : 'buz') : reis ? 'duz' : b === 0 && i < 2 ? 'duz' : l[(i + (b ? 0 : 2)) % l.length]), A = b === 0 && i === 0 ? 3 : reis && b > 1 ? 5 : 4;
  let z = 0; const ada = [], agac = [];
  for (let a = 0; a <= A; a++) {
    ada.push({ z0: z, z1: z - (a === A ? 9 : D), y: 0 }); if (a === A) break; const z1 = ada[a].z1, su = Math.min(5.1, (oz === 'uzun' ? 4.6 : 3.1 + Math.min(b, 6) * .12) + r() * .6 + a * .1); ada[a].su = su;
    const K = [], koy = (x, z, b) => { if (Math.abs(x) > W / 2 - 1 || z < z1 + .5 || z > ada[a].z0 - 2.4 || K.some(q => (q.x - x) ** 2 + (q.z - z) ** 2 < 1.6 ** 2)) return false; K.push({ a, x, z, b, v: 1, s: 1, k: 0, t: 0, al: oz === 'altin' && r() < .2 ? 1 : 0, ci: r() * 6.28 }); return true; };
    // sıralar: ince, orta, iri. İnceyi doğru yönden devirmek iriyi de devirir
    const m = oz === 'dar' ? 1 : 2, x0 = r() < .5 ? 1 : -1; for (let q = 0; q < m; q++) { const x = (m === 1 ? 0 : (q ? 1 : -1) * 3.1) * x0 + (r() - .5) * 1.6, e = (r() - .5) * .9; koy(x, z1 + 1 + r() * .6, 2); koy(x + e, z1 + 3.5 + r() * .5, 1); koy(x + e * 2.1, z1 + 5.9 + r() * .5, 0); }
    if (oz !== 'uzun') for (let q = 0, n = 0; q < 30 && n < 1; q++) n += koy((r() - .5) * 11, z1 + .7 + r() * .5, 1); const N = oz === 'dar' ? 6 : 11; for (let q = 0; q < 90 && K.length < N; q++) koy((r() - .5) * 11.4, z1 + .8 + r() * (D - 3.6), r() < .55 ? 0 : r() < .75 ? 1 : 2); agac.push(K); z = z1 - su;
  }
  return { b, i, reis, oz, A, ada, agac, tohum: b * 100 + i };
}
const AD = ['Pıtır', 'Gıcır', 'Tombik', 'Fındık', 'Şaşkın', 'Zıpzıp', 'Kıtır', 'Boncuk', 'Tostos', 'Mırmır', 'Çıtçıt', 'Pofuduk'];
export const gucu = (b, i, reis, ezik = 0) => { const t = .28 + i * .035 + Math.min(b, 12) * .03 + (reis ? .12 : 0) - (b ? 0 : .13) - ezik * .11; return Math.max(.1, Math.min(.96, t)); };
const DT = b => .62 + b * .14; // devrilme süresi
export class Yaris {
  constructor(P, up = {}, kart = {}, o = {}) {
    Object.assign(this, P); this.r = o.r || rng(o.t ?? Math.random() * 1e9 | 0); this.t = 0; this.bit = null; this.ol = []; this.kart = kart; this.gri = []; this.gucler = []; this.gt = 5; this.tom = []; this.kop = []; this.dev = []; this.doseme = 0; this.enz = 0; this.kisi = []; this.zno = 0; this.zs = {};
    const r = this.r, u = k => up[k] || 0, c = k => kart[k] || 0, ad = AD.slice().sort(() => r() - .5), g0 = gucu(P.b, P.i, P.reis, o.ezik); this.bilek = c('cep');
    for (let id = 0; id < 4; id++) { const g = Math.max(.05, g0 + (id - 2) * .07), rs = P.reis && id === 2;
      this.kisi.push({ id, x: -4.5 + id * 3, z: -1.1, vx: 0, vz: 0, y: 0, yon: Math.PI, ix: 0, iz: 0, ada: 0, kp: null, n: 0, sers: 0, inv: 0, guc: {}, ag: null, kt: 0, ad: id ? (rs ? 'Reis' : ad[id]) : 'Sen', reis: rs, bot: id > 0 || o.bot, ze: id ? g : .62, bek: id ? .2 + r() * (1 - g) * 1.8 : 0,
        hiz: id ? 4.6 + g * 1.9 : 5.6 * (1 + u('hiz') * .04), dis: id ? .55 + g * .75 + (rs ? .15 : 0) : 1 + u('kol') * .12, uza: id ? 1 : 1 + u('usta') * .02, od: id ? 1 : 1 + u('sirt') * .08, kh: id ? 1 : 1 + c('pati') * .25, kalk: id ? 1.3 : 1.3 * .72 ** c('omuz') }); }
    this.ye = 9 * .8 ** c('filiz'); if (P.oz === 'tomruk') for (let a = 0; a < P.A; a++) this.tom.push({ a, z: P.ada[a].z0 - 2.2, x: r() * 10 - 5, y: r() < .5 ? 1 : -1 });
  }
  // devrilecek ağaçlar: önizleme de gerçek devrilme de bunu kullanır
  zincir(t, dx, dz, uza = 1) {
    const l = [{ t, g: 0, h: BOY[t.b].h * uza, kop: false }], A = this.ada[t.a], B = this.ada[t.a + 1]; let kop = 0;
    for (let i = 0; i < l.length; i++) { const e = l[i], p = e.t; for (const u of this.agac[t.a]) { if (!u.v || u.s < 1 || u.b > p.b + 1 || l.some(q => q.t === u)) continue; const x = u.x - p.x, z = u.z - p.z, al = x * dx + z * dz, pe = Math.abs(x * dz - z * dx); if (al > .4 && al < e.h * .93 && pe < .5 + BOY[u.b].r) l.push({ t: u, g: e.g + DT(p.b) * (.72 - .2 * al / e.h), h: BOY[u.b].h * uza, kop: false }); }
      if (dz < -.3) { const ex = p.x + dx * e.h, ez = p.z + dz * e.h, xk = z => p.x + dx * (z - p.z) / dz, s = W / 2 - .35; if (ez < B.z0 - .3 && Math.abs(xk(A.z1)) < s && Math.abs(xk(B.z0 - .3)) < s) { e.kop = true; kop++; } } }
    return { l, kop };
  }
  devir(t, dx, dz, k) { const Z = this.zincir(t, dx, dz, k.uza), z = ++this.zno; this.zs[z] = { n: Z.l.length, k: 0, od: 0 }; Z.l.forEach((e, i) => { e.t.v = 0; e.t.k = 0; e.t.d = 1; this.dev.push({ ...e, dx, dz, id: k.id, s: -e.g, T: DT(e.t.b), i, z }); }); this.ol.push({ k: 'devir', id: k.id, t, n: Z.l.length, kop: Z.kop }); return Z; }
  indi(e) { const t = e.t, k = this.kisi[e.id], A = this.ada[t.a], L = this.zs[e.z], od = Math.round((BOY[t.b].o * (t.al ? 3 : 1) + (e.i ? Math.min(e.i, 5) + (e.id ? 0 : this.kart.dis || 0) : 0)) * k.od); t.d = 0; t.t = this.ye * (.8 + this.r() * .5); k.n += od; L.k++; L.od += od; if (!e.id) { this.doseme += od; this.enz = Math.max(this.enz, L.n); }
    if (e.kop) { const K = { a: t.a, x: t.x, z: t.z, dx: e.dx, dz: e.dz, h: e.h, b: t.b, om: 13, id: e.id }; K.xk = z => K.x + K.dx * (z - K.z) / K.dz; this.kop.push(K); }
    this.ol.push({ k: 'in', id: e.id, t, dx: e.dx, dz: e.dz, h: e.h, kop: e.kop, n: od, i: e.i, son: L.k === L.n, zn: L.n, zo: L.od }); if (L.k === L.n) delete this.zs[e.z];
    for (const q of this.kisi) { if (q.ada !== t.a && q.ada !== t.a + 1 || q.sers > 0 || q.inv || q.guc.dev) continue; const x = q.x - t.x, z = q.z - t.z, al = x * e.dx + z * e.dz; if (al > .3 && al < e.h + .2 && Math.abs(x * e.dz - z * e.dx) < .68) this.dus(q, 14, k); } }
  adim(dt) {
    this.t += dt; if (this.bit) return;
    for (const k of this.kisi) { k.sers = Math.max(0, k.sers - dt); k.inv = Math.max(0, k.inv - dt); for (const g in k.guc) if ((k.guc[g] -= dt) <= 0) delete k.guc[g]; if (k.bot) this.zeka(k, dt); this.yuru(k, dt); if (this.bit) return; this.kemir(k, dt); }
    for (const e of this.dev) if ((e.s += dt) >= e.T) { e.bit = 1; this.indi(e); } this.dev = this.dev.filter(e => !e.bit);
    for (const l of this.agac) for (const t of l) if (!t.v && !t.d) { if ((t.t -= dt) <= 0 && !this.kisi.some(k => (k.x - t.x) ** 2 + (k.z - t.z) ** 2 < .8)) { t.v = 1; t.s = 0; t.k = 0; } } else if (t.s < 1) t.s = Math.min(1, t.s + dt * .9);
    for (const K of this.kop) { K.om -= dt; if (K.om < .4 && this.kisi.some(k => k.kp === K)) K.om = .4; if (K.om <= 0) this.ol.push({ k: 'bat', K }); } this.kop = this.kop.filter(K => K.om > 0);
    this.gri = this.gri.filter(g => (g.t -= dt) > 0 && !g.al); this.topla();
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) this.carp(this.kisi[i], this.kisi[j]);
    for (const t of this.tom) { t.x += t.y * 4.6 * dt; if (Math.abs(t.x) > W / 2 + 2.5) t.y = -Math.sign(t.x); for (const k of this.kisi) if (k.ada === t.a && !k.kp && !k.inv && !k.guc.dev && Math.abs(k.x - t.x) < .8 && Math.abs(k.z - t.z) < 1.3) this.dus(k, 6, null, t.y); }
    if ((this.gt -= dt) < 0) { this.gt = (this.oz === 'kalabalik' ? 4 : 8) + this.r() * 3; const a = this.kisi[this.r() < .6 ? 0 : 1 + (this.r() * 3 | 0)].ada; if (a < this.A && this.gucler.filter(g => g.a === a).length < 3) this.gucler.push({ a, x: -5 + this.r() * 10, z: this.ada[a].z0 - 1.6 - this.r() * 6, k: ['cizme', 'celik', 'dev', 'kasa'][this.r() * 4 | 0], t: 0 }); }
  }
  yuru(k, dt) {
    let ix = k.ix, iz = k.iz, m = Math.hypot(ix, iz); if (m > 1) { ix /= m; iz /= m; } if (k.sers > 0) ix = iz = 0;
    const h = k.hiz * (k.guc.cizme ? 1.45 : 1) * (k.kp ? k.kh : 1), kay = this.oz === 'buz' && !k.kp ? 3.2 : 16, q = 1 - Math.exp(-dt * (k.sers > 0 ? 7 : kay)); k.vx += (ix * h - k.vx) * q; k.vz += (iz * h - k.vz) * q;
    let x = k.x + k.vx * dt, z = k.z + k.vz * dt, yn = m > .1 ? Math.atan2(k.vx, k.vz) : k.ag ? Math.atan2(k.ag.x - k.x, k.ag.z - k.z) : k.yon; if (k.sers <= 0) { let d = yn - k.yon; d = Math.atan2(Math.sin(d), Math.cos(d)); k.yon += d * Math.min(1, dt * 13); }
    const a = this.ada[k.ada];
    if (k.kp) { const K = k.kp, rx = x - K.x, rz = z - K.z, al = rx * K.dx + rz * K.dz, pe = Math.max(-.25, Math.min(.25, rx * K.dz - rz * K.dx)); x = K.x + K.dx * al + K.dz * pe; z = K.z + K.dz * al - K.dx * pe; if (z <= this.ada[k.ada + 1].z0 - .45) { k.kp = null; k.ada++; this.vardi(k); } else if (z > a.z1 + .45) k.kp = null; }
    else { const ge = W / 2 - .45; if (k.ada < this.A) for (const t of this.agac[k.ada]) if (t.v || t.d) { const dx = x - t.x, dz = z - t.z, R = BOY[t.b].r + .42, d = Math.hypot(dx, dz); if (d < R && d > 0) { x = t.x + dx / d * R; z = t.z + dz / d * R; } }
      x = Math.max(-ge, Math.min(ge, x)); if (z > a.z0 - .4) z = a.z0 - .4;
      if (k.ada === this.A) z = Math.max(z, a.z1 + .6); else if (z < a.z1 + .45) { let K = null, e = 1.25; if (iz < -.15) for (const q of this.kop) if (q.a === k.ada) { const d = Math.abs(q.xk(a.z1 + .3) - x); if (d < e) { e = d; K = q; } } if (K) { const X = K.xk(a.z1 + .3); x += Math.max(-dt * 7, Math.min(dt * 7, X - x)); if (Math.abs(X - x) < .3) k.kp = K; } if (!k.kp) z = Math.max(z, a.z1 + .4); } }
    k.x = x; k.z = z; const hy = k.kp ? GY + BOY[k.kp.b].r * .8 : 0; k.y += (hy - k.y) * (1 - Math.exp(-dt * 18));
  }
  kemir(k, dt) {
    k.ag = null; if (k.sers > 0 || k.kp || k.ada >= this.A) { k.on = null; return; } let e = 9, T = null; for (const t of this.agac[k.ada]) if (t.v && t.s >= 1) { const d = Math.hypot(t.x - k.x, t.z - k.z) - BOY[t.b].r - (t === k.on ? .15 : 0); if (d < .85 && d < e) { e = d; T = t; } } if (!T) { k.on = null; return; }
    const dx = T.x - k.x, dz = T.z - k.z, d = Math.hypot(dx, dz) || 1; if ((k.vx * dx + k.vz * dz) / d < -k.hiz * .35) { k.on = null; return; } k.on = k.ag = T; if (k.bot && k.hz && k.hz.t !== T) return; // rakip yanından geçtiği ağacı yanlışlıkla devirmesin
    let g = k.dis * (k.guc.celik ? 3 : 1) * (k.guc.dev ? 1.6 : 1); if (!k.id && this.bilek > 0) g = 99; T.k += dt * g / BOY[T.b].t; if ((k.kt -= dt) < 0) { k.kt = .17; this.ol.push({ k: 'kem', id: k.id, t: T, x: T.x - dx / d * BOY[T.b].r, z: T.z - dz / d * BOY[T.b].r }); }
    if (T.k >= 1) { if (!k.id && this.bilek > 0) this.bilek--; this.devir(T, dx / d, dz / d, k); k.on = k.ag = null; k.hz = null; }
  }
  vardi(k) { this.ol.push({ k: 'ada', id: k.id, a: k.ada }); k.hz = null; if (k.ada === this.A) { this.bit = k; this.ol.push({ k: 'bitti', id: k.id }); } }
  topla() { for (const k of this.kisi) { if (k.sers > 0 || k.kp || k.ada === this.A) continue; for (const g of this.gri) if (g.a === k.ada && g.t < 11.4 && (g.x - k.x) ** 2 + (g.z - k.z) ** 2 < .9) { g.al = 1; k.n++; this.ol.push({ k: 'al', id: k.id, x: g.x, z: g.z }); }
      for (let i = this.gucler.length - 1; i >= 0; i--) { const g = this.gucler[i]; if (g.a === k.ada && (g.x - k.x) ** 2 + (g.z - k.z) ** 2 < 1.2) { this.gucler.splice(i, 1); if (g.k === 'kasa') k.n += 8; else k.guc[g.k] = GUC[g.k][1] + (k.id ? 0 : (this.kart.burun || 0) * 2); this.ol.push({ k: 'guc', id: k.id, g: g.k }); } } } }
  carp(a, b) { if (a.sers > 0 || b.sers > 0 || a.inv || b.inv || a.ada !== b.ada || Math.abs(a.y - b.y) > .25) return; const dx = a.x - b.x, dz = a.z - b.z, R = .8 + (a.guc.dev ? .5 : 0) + (b.guc.dev ? .5 : 0), d = Math.hypot(dx, dz) || 1; if (d > R) return; if (!!a.guc.dev !== !!b.guc.dev) { this.dus(a.guc.dev ? b : a, 14, a.guc.dev ? a : b); return; } if (a.kp || b.kp) return; const p = (R - d) / 2; a.x += dx / d * p; a.z += dz / d * p; b.x -= dx / d * p; b.z -= dz / d * p; }
  dus(y, en, g, yon) { const kal = !y.id && this.kart.kuyruk ? Math.floor(y.n * (1 - .5 ** this.kart.kuyruk)) : 0, d = Math.min(en, Math.ceil((y.n - kal) * .6)), a = this.ada[y.ada]; y.n -= d; y.sers = y.kalk; y.inv = y.kalk + 1.3; y.vx = g ? 0 : yon * 8; y.vz = 0;
    const z = y.kp ? a.z1 + 1.2 : y.z; for (let i = 0; i < Math.min(d, 14); i++) { const q = this.r() * 6.28, r = .9 + this.r() * 1.5; this.gri.push({ a: y.ada, x: Math.max(-5.8, Math.min(5.8, y.x + Math.cos(q) * r)), z: Math.max(a.z1 + .6, Math.min(a.z0 - .6, z + Math.sin(q) * r)), t: 12, x0: y.x, z0: y.z, y0: y.y }); } this.ol.push({ k: 'dus', id: y.id, g: g ? g.id : -1, n: d }); }
  ilerle(k) { return Math.min(this.A, this.A * -k.z / -this.ada[this.A].z0); }
  sira() { const l = this.kisi.slice().sort((a, b) => (b === this.bit) - (a === this.bit) || a.z - b.z); return l.map(k => k.id); }
  // rakiplerin (ve ölçümde oyuncunun) kararı: köprü olacak ağacı ve durulacak yeri seç
  sec(k) { const A = this.ada[k.ada], y = 1 - k.ze; let en = 1e9, H = null; for (const t of this.agac[k.ada]) { if (!t.v || t.s < 1) continue; for (let q = -6; q <= 6; q++) { const g = q * .14, dx = Math.sin(g), dz = -Math.cos(g), R = BOY[t.b].r + .62, x = t.x - dx * R, z = t.z - dz * R; if (Math.abs(x) > W / 2 - .5 || z > A.z0 - .4) continue; const Z = this.zincir(t, dx, dz, k.uza); if (!Z.kop) continue; const w = Math.hypot(x - k.x, z - k.z) / k.hiz + BOY[t.b].t * (1 - t.k) / k.dis - (k.ist || 0) * Math.min(4, Z.l.length - 1) + Math.abs(q) * .05 + this.r() * y * 4 + (Z.l.length > 1 ? y * 2 : 0); if (w < en) { en = w; H = { t, dx, dz, x, z }; } } } return H; }
  zeka(k, dt) {
    if (k.bek > 0) { k.bek -= dt; k.ix = k.iz = 0; return; } if (k.ada >= this.A || k.sers > 0) return; const A = this.ada[k.ada], git = (x, z) => { let dx = x - k.x, dz = z - k.z; const d = Math.hypot(dx, dz) || 1; dx /= d; dz /= d; for (const t of this.agac[k.ada]) if (t.v || t.d) { const tx = t.x - k.x, tz = t.z - k.z, m = Math.hypot(tx, tz), al = tx * dx + tz * dz, pe = tx * dz - tz * dx; if (al > 0 && m < BOY[t.b].r + 1 && al < d + .2 && Math.abs(pe) < BOY[t.b].r + .5) { const s = pe > 0 ? -1 : 1; dx += dz * s * 1.6; dz += -dx * s * 0 - (tx * s) / m * .9; } } const n = Math.hypot(dx, dz) || 1; k.ix = dx / n; k.iz = dz / n; return d; };
    if (k.kp) { const X = k.kp.xk(k.z - 1); k.ix = (X - k.x) * 1.5; k.iz = -1; return; }
    if (k.ze > .3) for (const e of this.dev) if (e.t.a === k.ada && e.s > e.T * (.75 - k.ze * .6)) { const x = k.x - e.t.x, z = k.z - e.t.z, al = x * e.dx + z * e.dz, pe = x * e.dz - z * e.dx; if (al > 0 && al < e.h + .5 && Math.abs(pe) < 1) { const s = pe > 0 ? 1 : -1; k.ix = e.dz * s; k.iz = -e.dx * s; return; } }
    let K = null, e = 1e9; for (const q of this.kop) if (q.a === k.ada && q.om > 1.2) { const d = Math.abs(q.xk(A.z1 + .3) - k.x) + Math.abs(k.z - A.z1); if (d < e) { e = d; K = q; } }
    if (K && (K.id === k.id || k.ze > .35 || e < 5)) { const X = K.xk(A.z1 + .3); if (Math.abs(X - k.x) < .5 && k.z < A.z1 + 1.6) { k.ix = (X - k.x) * 2; k.iz = -1; } else git(X, A.z1 + .9); return; }
    if (this.dev.some(e => e.id === k.id && e.kop)) { k.ix = k.iz = 0; return; }
    if (!k.hz || !k.hz.t.v || (k.hs = (k.hs || 0) + dt) > 9) { k.hz = this.sec(k); k.hs = 0; if (!k.hz) { git(0, (A.z0 + A.z1) / 2); k.bek = .3; return; } k.bek = (1 - k.ze) * this.r() * .7; }
    const H = k.hz, d = Math.hypot(H.x - k.x, H.z - k.z); if (d < .16) { k.ix = (H.t.x - k.x) * .05; k.iz = (H.t.z - k.z) * .05; } else { const f = Math.hypot(H.t.x - k.x, H.t.z - k.z), R = BOY[H.t.b].r + .74; if (d < 2.2 && f < R + .4) { const g0 = Math.atan2(k.x - H.t.x, k.z - H.t.z), g1 = Math.atan2(-H.dx, -H.dz); let g = g1 - g0; g = Math.atan2(Math.sin(g), Math.cos(g)); if (Math.abs(g) > .5) { const n = g0 + Math.sign(g) * .6; k.ix = H.t.x + Math.sin(n) * R - k.x; k.iz = H.t.z + Math.cos(n) * R - k.z; const m = Math.hypot(k.ix, k.iz) || 1; k.ix /= m; k.iz /= m; return; } } if (d > .8) git(H.x, H.z); else { const v = Math.min(1, d * 3.5) / d; k.ix = (H.x - k.x) * v; k.iz = (H.z - k.z) * v; } }
  }
}
export function odul(Y, up = {}, kart = {}) { const s = Y.sira().indexOf(0), n = Y.kisi[0].n, pal = Math.round(([46, 28, 20, 14][s] + Y.doseme * .35) * (1 + (up.kese || 0) * .12) * (1 + (kart.kese || 0) * .15) * (Y.reis ? 1.5 : 1)), tah = n + [25, 12, 6, 3][s]; return { s, pal, tah, od: n }; }
