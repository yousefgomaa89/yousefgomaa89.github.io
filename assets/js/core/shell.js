/* ==========================================================================
   Shell — behaviour for the shared chrome: top bar, mobile dock, footer.
   The chrome markup itself lives in each page's HTML (so the site is
   readable and navigable without scripts); this file only wires it up.
   ========================================================================== */
(() => {
  const G = window.Guide;
  const $ = (s, r = document) => r.querySelector(s);

  /* ---------- Sliding indicators (top nav pill + dock blob) ---------- */
  function place(box, ind) {
    const el = $('.is-active', box);
    if (!el || !ind || !el.offsetWidth) return;
    ind.style.setProperty('--x', el.offsetLeft + 'px');
    ind.style.setProperty('--w', el.offsetWidth + 'px');
    ind.style.setProperty('--o', 1);
  }
  const placeAll = () => { place($('#nav'), $('#nav .nav-ind')); place($('#dock'), $('#dock .dock-ind')); };
  addEventListener('resize', placeAll);
  G.onLang(() => requestAnimationFrame(placeAll));

  /* ---------- Language + theme buttons ---------- */
  const langBtn = $('#langBtn'), langEl = $('#langTxt'), themeBtn = $('#themeBtn'), toTop = $('#toTop');
  const langTxt = () => { if (langEl) langEl.textContent = G.lang === 'ar' ? 'EN' : 'عربي'; };
  if (langBtn) langBtn.onclick = () => G.setLang(G.lang === 'ar' ? 'en' : 'ar');
  if (themeBtn) themeBtn.onclick = () => G.setTheme(G.theme() === 'dark' ? 'light' : 'dark');
  if (toTop) toTop.onclick = () => scrollTo({ top: 0, behavior: G.reduced ? 'auto' : 'smooth' });
  G.onLang(langTxt);

  /* ---------- Scroll behaviour: auto-hide bar + progress line ---------- */
  const bar = $('#topbar'), prog = $('.progress i');
  if (bar && prog) {
    let lastY = scrollY, ticking = false;
    const onScroll = () => {
      const y = scrollY, dy = y - lastY;
      if (Math.abs(dy) > 8) { bar.classList.toggle('is-hidden', dy > 0 && y > 160); lastY = y; }
      const max = document.documentElement.scrollHeight - innerHeight;
      prog.style.setProperty('--p', max > 0 ? Math.min(1, y / max) : 0);
      ticking = false;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    /* Keep the bar visible when anything inside it receives focus */
    bar.addEventListener('focusin', () => bar.classList.remove('is-hidden'));
  }

  /* ---------- Boot ---------- */
  langTxt();
  G.apply();
  G.icons();
  const settle = () => requestAnimationFrame(placeAll);
  settle();
  if (document.fonts) document.fonts.ready.then(settle);
  addEventListener('load', settle);
})();
