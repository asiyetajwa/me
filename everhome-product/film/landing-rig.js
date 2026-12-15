// Injected into the live landing page for the film's opening: an arrow cursor, smooth scroll and slider drags.
(() => {
  const c = document.createElement('div');
  c.innerHTML = '<svg viewBox="0 0 30 30" width="30" height="30" style="display:block;filter:drop-shadow(0 2px 3px rgba(0,0,0,.25));transform-origin:4px 3px;transition:transform .12s"><path d="M4 3 L4 24 L9.5 18.6 L13.4 27 L17 25.4 L13.2 17.2 L21 17.2 Z" fill="#141317" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  Object.assign(c.style, { position: 'fixed', left: '1300px', top: '760px', zIndex: 9999, pointerEvents: 'none', opacity: '0', transition: 'opacity .3s' });
  document.body.appendChild(c);
  const ease = (k) => (k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
  let x = 1300, y = 760;
  const place = (a, b) => { x = a; y = b; c.style.left = `${a - 4}px`; c.style.top = `${b - 3}px`; };
  const anim = (ms, fn) => { const t0 = performance.now(); const f = (n) => { const k = Math.min(1, (n - t0) / ms); fn(ease(k), k); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  const pt = (sel, dx = .5, dy = .5) => { const r = document.querySelector(sel).getBoundingClientRect(); return [r.left + r.width * dx, r.top + r.height * dy]; };
  window.L = {
    show(on) { c.style.opacity = on ? '1' : '0'; },
    to(sel, ms = 800, dx, dy) { const x0 = x, y0 = y; anim(ms, (e) => { const [tx, ty] = pt(sel, dx, dy); place(x0 + (tx - x0) * e, y0 + (ty - y0) * e); }); },
    press(fn) { const s = c.firstChild; s.style.transform = 'scale(.82)'; setTimeout(() => { s.style.transform = ''; if (fn) fn(); }, 170); },
    scroll(sel, ms = 1400, off = 0) { const y0 = scrollY, ty = document.querySelector(sel).getBoundingClientRect().top + scrollY + off; anim(ms, (e) => window.scrollTo(0, y0 + (ty - y0) * e)); },
    drag(sel, from, to, ms = 1800) {
      const frame = document.querySelector(`${sel} .room-frame`), range = document.querySelector(`${sel} input`);
      const at = (p) => { const r = frame.getBoundingClientRect(); return [r.left + r.width * p / 100, r.top + r.height * .55]; };
      const x0 = x, y0 = y; anim(500, (e) => { const [tx, ty] = at(from); place(x0 + (tx - x0) * e, y0 + (ty - y0) * e); });
      setTimeout(() => { c.firstChild.style.transform = 'scale(.82)';
        anim(ms, (e, k) => { const p = from + (to - from) * e; range.value = String(Math.round(p)); range.dispatchEvent(new Event('input')); const [tx, ty] = at(p); place(tx, ty); if (k >= 1) c.firstChild.style.transform = ''; }); }, 560);
    },
    zoom(s, ox, oy, ms = 1500) { const el = document.querySelector('main'); el.style.transformOrigin = `${ox}px ${oy}px`; el.style.transition = `transform ${ms}ms cubic-bezier(.4,0,.2,1)`; el.style.transform = `scale(${s})`; },
  };
})();
