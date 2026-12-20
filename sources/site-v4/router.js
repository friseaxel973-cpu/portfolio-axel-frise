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
  const SCENES = { projets: ['Scène 1', 'Projets'], perso: ['Scène 2', 'Projets perso'], moi: ['Scène 3', 'À propos'], parcours: ['Scène 4', 'Parcours'], contact: ['Scène 5', 'Contact'], top: ['Scène 0', 'Accueil'] };
  let busy = false;
  const menuNow = () => { const n = $('.top nav'); n.style.transition = 'none'; menu(false); n.offsetHeight; requestAnimationFrame(() => requestAnimationFrame(() => { n.style.transition = ''; })); };
  function go(fn, card) {
    if (reduce) { fn(); return; }
    if (busy) return; busy = true;
    if (card) { $('.ct-card small', curtain).textContent = card[0]; $('.ct-card b', curtain).textContent = card[1]; }
    curtain.className = 'curtain in' + (card ? ' titled' : '');
    setTimeout(() => { fn(); }, card ? 760 : 470);
    setTimeout(() => { curtain.className = 'curtain'; busy = false; }, card ? 820 : 470);
  }
  // un « cut » de montage : les bandes noires se ferment, carton de la scène, on rouvre sur la section
  const cutTo = (id) => go(() => { menuNow(); const t = id === 'top' ? null : document.getElementById(id); if (lenis) lenis.scrollTo(t || 0, { immediate: true, offset: t ? -60 : 0, force: true }); else if (t) t.scrollIntoView(); else scrollTo(0, 0); onScroll(); }, SCENES[id]);
  addEventListener('hashchange', () => go(show));
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-goto]'), h = e.target.closest('[data-home]');
    if (a) {
      e.preventDefault();
      const id = a.dataset.goto;
      if ($('#home').hidden) { pendingGoto = id; history.pushState(null, '', location.pathname + location.search); go(() => { menuNow(); show(); }, SCENES[id]); }
      else if (document.getElementById(id)) cutTo(id);
    } else if (h) {
      e.preventDefault();
      if ($('#home').hidden) { history.pushState(null, '', location.pathname + location.search); go(() => { menuNow(); show(); }); }
      else cutTo('top');
    }
  });
  addEventListener('popstate', () => go(show));
  show();
