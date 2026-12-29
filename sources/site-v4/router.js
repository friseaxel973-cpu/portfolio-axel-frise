  // ---------- routeur ----------
  const ROUTES = { 'nouveaux-creillois': 'Nouveaux Creillois', 'color-solidaire': 'Color’ Solidaire', 'box': 'My Worldwide Box', 'next-play': 'NEXT PLAY', 'making-of': 'Le making-of' };
  const curtain = $('#curtain');
  let pendingGoto = null;
  function loadBox3D() {
    if (loadBox3D.done) return; loadBox3D.done = true;
    const el = document.getElementById('box-3d'); if (!el) return;
    const sc = document.createElement('script'); sc.src = 'js/box3d.js';
    sc.onload = () => { try { window.initBox3D(el, 'img/box3d/'); } catch (e) { el.classList.add('b3-nogl'); } };
    sc.onerror = () => el.classList.add('b3-nogl');
    document.head.appendChild(sc);
  }
  // ---------- revenir là où on s'était arrêté sur l'accueil ----------
  let homeY = null, pendingResume = null, resumedAt = -1e9;
  addEventListener('scroll', () => { if (!$('#home').hidden) homeY = scrollY; }, { passive: true });
  const RESUME_ICO = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  document.querySelectorAll('.page .pnav').forEach(n => {
    const a = document.createElement('a'); a.href = '#'; a.className = 'pnav-resume'; a.dataset.resume = '';
    a.innerHTML = '<span>Revenir</span><b>Là où j’en étais</b>'; n.insertBefore(a, n.children[1] || null);
  });
  document.querySelectorAll('.page .p-hero .back').forEach(b => {
    const a = document.createElement('a'); a.href = '#'; a.className = 'back back-resume'; a.dataset.resume = '';
    a.innerHTML = RESUME_ICO + 'Revenir où j’en étais'; b.after(a);
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-resume]'); if (!a) return;
    e.preventDefault(); e.stopImmediatePropagation();
    pendingResume = homeY || 0;
    history.pushState(null, '', location.pathname + location.search);
    go(() => { menuNow(); show(); });
  }, true);
  addEventListener('popstate', () => { if (!(location.hash.slice(1) in ROUTES) && homeY !== null) pendingResume = homeY; });
  function show() {
    const id = location.hash.slice(1);
    const page = id in ROUTES ? id : null;
    $('#home').hidden = !!page;
    Object.keys(ROUTES).forEach(r => { document.getElementById('p-' + r).hidden = r !== page; });
    document.title = page ? ROUTES[page] + ' · Axel Frise' : 'Axel Frise · Portfolio';
    if (page === 'box') loadBox3D();
    requestAnimationFrame(() => window.fitText && window.fitText());
    if (lenis) lenis.resize();
    if (pendingGoto) { const t = document.getElementById(pendingGoto); pendingGoto = null; if (t) { if (lenis) lenis.scrollTo(t, { immediate: true, offset: -60 }); else t.scrollIntoView(); onScroll(); return; } }
    document.documentElement.classList.toggle('can-resume', !!page && homeY !== null && homeY > 200);
    if (!page && performance.now() - resumedAt < 1200) { onScroll(); return; }
    if (!page && pendingResume !== null) { const y = pendingResume; pendingResume = null; resumedAt = performance.now(); if (lenis) { lenis.resize(); lenis.scrollTo(y, { immediate: true, force: true }); } else scrollTo(0, y); homeY = y; onScroll(); return; }
    pendingResume = null;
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
