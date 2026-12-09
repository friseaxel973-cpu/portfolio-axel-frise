  // ---------- routeur ----------
  const ROUTES = ['nouveaux-creillois', 'color-solidaire', 'next-play'];
  const curtain = $('#curtain');
  let pendingGoto = null;
  function show() {
    const id = location.hash.slice(1);
    const page = ROUTES.includes(id) ? id : null;
    $('#home').hidden = !!page;
    document.body.classList.toggle('darkpage', page === 'next-play');
    ROUTES.forEach(r => { document.getElementById('p-' + r).hidden = r !== page; });
    document.title = page ? ({ 'nouveaux-creillois': 'Nouveaux Creillois', 'color-solidaire': "Color' Solidaire", 'next-play': 'NEXT PLAY' })[page] + ' · Axel Frise' : 'Axel Frise · Portfolio';
    if (pendingGoto) { const t = document.getElementById(pendingGoto); pendingGoto = null; if (t) { t.scrollIntoView({ behavior: 'auto' }); onScroll(); return; } }
    scrollTo(0, 0); onScroll();
  }
  function go(fn) {
    if (reduce) { fn(); return; }
    curtain.className = 'curtain in';
    setTimeout(() => { fn(); curtain.className = 'curtain out'; setTimeout(() => { curtain.className = 'curtain'; }, 520); }, 460);
  }
  addEventListener('hashchange', () => go(show));
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-goto]'); const h = e.target.closest('[data-home]');
    if (a) {
      e.preventDefault(); menu(false);
      const id = a.dataset.goto;
      if ($('#home').hidden) { pendingGoto = id; history.pushState(null, '', location.pathname + location.search); go(show); }
      else { const t = document.getElementById(id); if (t) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }
    } else if (h) {
      e.preventDefault(); menu(false);
      if ($('#home').hidden) { history.pushState(null, '', location.pathname + location.search); go(show); }
      else scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  });
  show();

  // ---------- intro du logo ----------
  const intro = $('#intro');
  let seen = false; try { seen = sessionStorage.getItem('af-intro2') === '1'; } catch (e) {}
  function endIntro() { if (!intro || intro.classList.contains('out')) return; intro.classList.add('out'); document.body.classList.remove('locked'); setTimeout(() => intro.remove(), 800); try { sessionStorage.setItem('af-intro2', '1'); } catch (e) {} }
  if (seen || reduce || location.hash.length > 1) intro.remove();
  else {
    document.body.classList.add('locked');
    intro.addEventListener('click', endIntro);
    addEventListener('keydown', endIntro, { once: true });
    setTimeout(() => intro.classList.add('fade'), 2700);
    setTimeout(endIntro, 3500);
  }
})();
