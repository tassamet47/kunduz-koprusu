// Sabit joystick: yeri hiç değişmez. Halkanın yakınına basınca merkeze göre, uzağa basınca bastığın yere göre yön verir.
export function kolKur(el, K, { acik, basla }) {
  const J = { x: 0, y: 0, id: null, ox: 0, oy: 0 }, U = K.firstElementChild, R = () => K.offsetWidth / 2 || 56, dur = () => { J.id = null; J.x = J.y = 0; U.style.transform = ''; K.classList.remove('on'); };
  const yaz = e => { const m = R() * .72; let x = e.clientX - J.ox, y = e.clientY - J.oy; const d = Math.hypot(x, y) || 1, k = Math.min(1, m / d); x *= k; y *= k; const g = Math.min(1, d / m); J.x = g < .16 ? 0 : x / m; J.y = g < .16 ? 0 : y / m; U.style.transform = `translate(${x}px,${y}px)`; };
  el.addEventListener('pointerdown', e => { basla?.(); if (e.button > 0 || J.id !== null || !acik()) return; const b = K.getBoundingClientRect(), cx = b.x + b.width / 2, cy = b.y + b.height / 2, yakin = b.width && Math.hypot(e.clientX - cx, e.clientY - cy) < R() * 1.9; J.id = e.pointerId; J.ox = yakin ? cx : e.clientX; J.oy = yakin ? cy : e.clientY; K.classList.add('on'); try { el.setPointerCapture(e.pointerId); } catch { } yaz(e); });
  el.addEventListener('pointermove', e => { if (e.pointerId === J.id) yaz(e); }); for (const t of ['pointerup', 'pointercancel']) el.addEventListener(t, e => { if (e.pointerId === J.id) dur(); });
  J.sil = dur; return J;
}
