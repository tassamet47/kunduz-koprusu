// Dokun, gitsin: kısa dokunuş = oraya git ve dur, basılı tut = parmağı izle. Yeni parmak eskisini devralır.
import * as T from 'three';
export function dokunKur(el, { acik, bul, izle, basla }) {
  const D = { h: null, sil() { D.h = null; }, adim(dt) { const h = D.h; if (!h) return null; h.t += dt; if (h.bas && h.t > .22) h.iz = 1; if (h.bas && h.iz) Object.assign(h, { o: null, y: 0 }, izle(h.px, h.py)); return h; } };
  el.addEventListener('pointerdown', e => { if (e.button > 0 || !acik(e)) return; basla?.(); const q = bul(e.clientX, e.clientY); if (!q) return; D.h = { o: null, y: 0, ...q, id: e.pointerId, px: e.clientX, py: e.clientY, bx: e.clientX, by: e.clientY, t: 0, bas: 1, iz: 0, dr: 0 }; try { el.setPointerCapture(e.pointerId); } catch { } });
  el.addEventListener('pointermove', e => { const h = D.h; if (!h?.bas || e.pointerId !== h.id) return; h.px = e.clientX; h.py = e.clientY; if (Math.hypot(h.px - h.bx, h.py - h.by) > 12) h.iz = 1; });
  const b = e => { const h = D.h; if (h && e.pointerId === h.id) h.bas = 0; }; el.addEventListener('pointerup', b); el.addEventListener('pointercancel', b); return D;
}
// hedef halkası: koyu kenarlı beyaz, her zeminde görünür
export function halkaKur(sc) {
  const P = [], C = []; for (const [a, b, y, c] of [[.68, 1.1, 0, .03], [.78, 1, .002, 1]]) for (let i = 0; i < 40; i++) { const u = i / 20 * Math.PI, v = (i + 1) / 20 * Math.PI, q = (r, t) => { P.push(Math.cos(t) * r, y, Math.sin(t) * r); C.push(c, c, c); }; q(a, u); q(b, u); q(b, v); q(a, u); q(b, v); q(a, v); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); const m = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, depthWrite: false, depthTest: false, side: T.DoubleSide, toneMapped: false })); m.renderOrder = 4; m.visible = false; sc.add(m);
  return (h, dt) => { const o = m.material; if (!h) { o.opacity *= Math.exp(-dt * 12); m.visible = o.opacity > .02; return; } m.visible = true; m.position.set(h.x, (h.y || 0) + .06, h.z); m.scale.setScalar(.5 * (1 + .7 * Math.exp(-h.t * 14))); o.opacity = Math.min(.95, o.opacity + dt * 10); };
}
const V = new T.Vector3(); export const isinKur = (cam, x, y) => { V.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2, .5).unproject(cam).sub(cam.position).normalize(); return { p: cam.position, d: V }; };
