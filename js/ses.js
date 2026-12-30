// Bütün sesler anında üretilir. Yalnız kısa notalar; sürekli uğultu yok.
let c, out, mus, on = true, muz = true, song = null, next = 0, step = 0, hiz = 1;
const PENTA = [0, 2, 4, 7, 9], MIN = [0, 3, 5, 7, 10], f = m => 440 * 2 ** ((m - 69) / 12);
export function ses(a, b) { on = a; muz = b; if (out) out.gain.value = on ? .9 : 0; if (mus) mus.gain.value = muz ? .16 : 0; }
export function uyan() { if (!c) { try { c = new (window.AudioContext || window.webkitAudioContext)(); out = c.createGain(); mus = c.createGain(); const k = c.createDynamicsCompressor(); out.connect(k); mus.connect(k); k.connect(c.destination); ses(on, muz); } catch { return; } } if (c.state === 'suspended') c.resume(); }
function nota(fr, t, d, v, tip = 'sine', to, dst = out) { const o = c.createOscillator(), g = c.createGain(); o.type = tip; o.frequency.setValueAtTime(fr, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g); g.connect(dst); o.start(t); o.stop(t + d + .02); }
let son = 0;
export const cal = {
  al(k) { if (!c || !on) return; const t = c.currentTime; if (t - son < .03) return; son = t; const m = 62 + PENTA[k % 5] + Math.min(2, k / 5 | 0) * 12; nota(f(m), t, .11, .2, 'triangle', f(m) * 1.02); nota(f(m + 12), t, .05, .07, 'square'); },
  dose(i) { if (!c || !on) return; const t = c.currentTime; nota(210 + i * 9, t, .07, .3, 'triangle', 120 + i * 6); nota(900 + i * 20, t, .025, .06, 'square'); },
  kem(p) { if (!c || !on) return; const t = c.currentTime; nota(520 + p * 260 + Math.random() * 60, t, .035, .1, 'square', 260); nota(1500 + p * 500, t + .012, .02, .035, 'sawtooth', 700); },
  cit(b) { if (!c || !on) return; const t = c.currentTime;[0, .05, .085].forEach((d, i) => nota(760 - i * 140 - b * 90, t + d, .05, .16, 'square', 180)); nota(300 - b * 50, t + .1, .5, .07, 'triangle', 90); },
  in(i, b, v = 1) { if (!c || !on) return; const t = c.currentTime; nota(150 - b * 26, t, .22, .5 * v, 'sine', 44); nota(330 - b * 50, t, .06, .18 * v, 'triangle', 110); if (v === 1) nota(f(64 + PENTA[i % 5] + 12 * (i / 5 | 0)), t + .02, .3, .16, 'triangle'); },
  dus() { if (!c || !on) return; const t = c.currentTime; nota(320, t, .3, .3, 'sawtooth', 70);[0, 1, 2, 3].forEach(i => nota(500 - i * 60, t + .06 + i * .05, .05, .16, 'triangle', 200)); },
  devir() { if (!c || !on) return; const t = c.currentTime; nota(140, t, .16, .35, 'square', 60);[0, 5, 9].forEach((n, i) => nota(f(72 + n), t + .05 + i * .05, .12, .14, 'triangle')); },
  bos() { if (!c || !on) return; nota(190, c.currentTime, .12, .18, 'square', 130); },
  ada() { if (!c || !on) return; const t = c.currentTime;[0, 4, 7, 12].forEach((n, i) => nota(f(67 + n), t + i * .055, .22, .16, 'triangle')); },
  guc() { if (!c || !on) return; const t = c.currentTime;[0, 7, 12, 19].forEach((n, i) => nota(f(64 + n), t + i * .04, .2, .12, 'square')); },
  uc() { if (!c || !on) return; const t = c.currentTime; for (let i = 0; i < 9; i++) nota(180 + i * 22, t + .35 + i * .07, .07, .2, 'triangle', 120); },
  tik() { if (!c || !on) return; nota(980, c.currentTime, .06, .14, 'square'); },
  bitti() { if (!c || !on) return; const t = c.currentTime;[12, 7, 4, 0].forEach((n, i) => nota(f(60 + n), t + i * .12, .35, .2, 'triangle')); },
  zafer() { if (!c || !on) return; const t = c.currentTime;[0, 4, 7, 12, 7, 12, 16, 19, 24].forEach((n, i) => nota(f(60 + n), t + i * .1, .5, .18, 'triangle')); },
  satin() { if (!c || !on) return; const t = c.currentTime; nota(f(76), t, .1, .16, 'square'); nota(f(83), t + .07, .2, .16, 'square'); },
  yok() { if (!c || !on) return; nota(170, c.currentTime, .14, .16, 'triangle', 120); },
  dugme() { if (!c || !on) return; nota(420, c.currentTime, .07, .14, 'sine', 210); },
};
export function sarki(r, gece) { // tohumdan ezgi
  const dizi = gece ? MIN : PENTA, kok = 52 + (r() * 8 | 0), ak = [0, [3, 4, 2][r() * 3 | 0], [1, 5, 3][r() * 3 | 0], 4].map(x => x % 5), oz = Array.from({ length: 16 }, () => r() < .52 ? r() * 7 | 0 : -1); oz[0] = 2; song = { dizi, kok, ak, oz, bpm: 92 + r() * 34, tip: ['triangle', 'sine', 'triangle'][r() * 3 | 0] }; step = 0;
}
export const tempo = x => hiz = x;
export function vurus() { if (!c || !song || !muz || c.state !== 'running') return; const s = 60 / (song.bpm * hiz) / 4; if (next < c.currentTime - .3) next = c.currentTime + .05; while (next < c.currentTime + .12) { const b = step >> 4 & 3, i = step & 15, g = n => f(song.kok + song.dizi[((n % 5) + 5) % 5] + 12 * Math.floor(n / 5)); if (i % 8 === 0) nota(g(song.ak[b]) / 1, next, .5, .7, 'triangle', 0, mus); if (i % 8 === 4) { nota(g(song.ak[b] + 5), next, .2, .3, 'sine', 0, mus); nota(g(song.ak[b] + 7), next, .2, .3, 'sine', 0, mus); } const m = song.oz[(i + (b === 3 ? 5 : 0)) & 15]; if (m >= 0) nota(g(m + song.ak[b] % 3 + 10), next, .26, .42, song.tip, 0, mus); step++; next += s; } }
