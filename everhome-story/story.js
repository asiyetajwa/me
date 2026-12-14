// Everhome story film: scene control. The renderer calls ST.* on a virtual clock.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  let cur = null;
  const ST = {
    go(id, n, title) {
      $$('.sc').forEach((s) => s.classList.toggle('on', s.dataset.sc === id));
      cur = $(`.sc[data-sc="${id}"]`);
      $('#ch-n').textContent = n ?? ''; $('#ch-t').textContent = title ?? '';
      $('#chapter').style.opacity = title ? '1' : '0';
    },
    step(name) { $$(`[data-step="${name}"]`, cur).forEach((e) => e.classList.add('in')); },
    eva(on, lang = 'English') { $('#evapill').classList.toggle('on', on); $('#evalang').textContent = lang; },
    cls(sel, c, on = true) { $$(sel).forEach((e) => e.classList.toggle(c, on)); },
    text(sel, t) { const e = $(sel); if (e) e.textContent = t; },
  };
  window.ST = ST;
  ST.go('intro');
})();
