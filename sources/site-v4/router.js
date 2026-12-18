  // ---------- routeur ----------
  const ROUTES = { 'nouveaux-creillois': 'Nouveaux Creillois', 'color-solidaire': 'Color’ Solidaire', 'box': 'My Worldwide Box', 'next-play': 'NEXT PLAY' };
  const curtain = $('#curtain');
  let pendingGoto = null;
  function show() {
    const id = location.hash.slice(1);
    const page = id in ROUTES ? id : null;
    $('#home').hidden = !!page;
    Object.keys(ROUTES).forEach(r => { document.getElementById('p-' + r).hidden = r !== page; });
    document.title = page ? ROUTES[page] + ' · Axel Frise' : 'Axel Frise · Portfolio';
    if (lenis) lenis.resize();
    if (pendingGoto) { const t = document.getElementById(pendingGoto); pendingGoto = null; if (t) { if (lenis) lenis.scrollTo(t, { immediate: true, offset: -60 }); else t.scrollIntoView(); onScroll(); return; } }
    scrollTop0(); onScroll();
  }
  function go(fn) {
    if (reduce) { fn(); return; }
    curtain.className = 'curtain in';
    setTimeout(() => { fn(); curtain.className = 'curtain'; }, 470);
  }
  addEventListener('hashchange', () => go(show));
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-goto]'), h = e.target.closest('[data-home]');
    if (a) {
      e.preventDefault(); menu(false);
      const id = a.dataset.goto;
      if ($('#home').hidden) { pendingGoto = id; history.pushState(null, '', location.pathname + location.search); go(show); }
      else { const t = document.getElementById(id); if (t) scrollToEl(t); }
    } else if (h) {
      e.preventDefault(); menu(false);
      if ($('#home').hidden) { history.pushState(null, '', location.pathname + location.search); go(show); }
      else if (lenis) lenis.scrollTo(0); else scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  });
  addEventListener('popstate', () => go(show));
  show();
