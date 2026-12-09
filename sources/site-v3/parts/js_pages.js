  // ---------- kit 3D des Nouveaux Creillois ----------
  const pieces = $$('#table .piece'), kitItems = $$('#kitlist li');
  // positions en fraction de la table (x en largeur, y en hauteur) : [x, y, z, rotX, rotY, rotZ]
  const START = [[-.55, -.5, 320, -28, 18, -24], [.45, -.6, 260, 22, -14, 30], [-.4, .55, 180, -12, 30, 12], [.6, .2, 380, 30, -22, -18], [-.1, -.15, 420, -40, 10, 40], [.35, .6, 340, 18, 34, -36], [-.6, .05, 280, 26, -30, 8], [.1, -.65, 240, -22, 22, -50], [.65, -.45, 300, 12, -18, 26]];
  const END = [[-.30, -.27, 0, 0, 0, -3], [.04, -.17, 0, 0, 0, 2], [-.31, .1, 0, 0, 0, 2], [-.29, .34, 0, 0, 0, -2], [.06, .24, 0, 0, 0, 3], [.1, .41, 0, 0, 0, -1.5], [.35, .25, 0, 0, 0, 1], [-.21, -.04, 0, 0, 0, 5], [.36, -.2, 0, 0, 0, -3]];
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const table = $('#table');
  function kitScroll() {
    const kit = $('#kit'); if (!kit || kit.offsetParent === null || innerWidth <= 860) return;
    const r = kit.getBoundingClientRect(), total = kit.offsetHeight - innerHeight;
    const p = Math.max(0, Math.min(1, -r.top / total));
    const TW = table.clientWidth, TH = table.clientHeight;
    pieces.forEach((el, i) => {
      const t0 = i * .07, t = ease(Math.max(0, Math.min(1, (p - t0) / .38)));
      const s = START[i], e = END[i];
      const x = lerp(s[0], e[0], t) * TW, y = lerp(s[1], e[1], t) * TH, z = lerp(s[2], e[2], t), rx = lerp(s[3], e[3], t), ry = lerp(s[4], e[4], t), rz = lerp(s[5], e[5], t);
      el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
      el.style.zIndex = Math.round(t * 10) + i;
      el.style.opacity = Math.min(1, .6 + t * 1.2).toFixed(2);
    });
    const active = Math.min(kitItems.length - 1, Math.floor(p * kitItems.length * 1.05));
    kitItems.forEach((li, i) => li.classList.toggle('on', i === active));
  }
  $$('.compare .switch button').forEach(b => b.addEventListener('click', () => {
    $$('.compare .switch button').forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    $$('.compare .gallery').forEach(g => g.hidden = g.dataset.ed !== b.dataset.ed);
  }));

  // ---------- schéma NEXT PLAY ----------
  const drawn = $$('#schema .draw');
  drawn.forEach(p => p.style.setProperty('--len', p.getTotalLength ? Math.ceil(p.getTotalLength()) : 600));
  function schemaScroll() {
    const s = $('#schema'); if (!s || s.closest('[hidden]')) return;
    const r = s.getBoundingClientRect(); const k = Math.max(0, Math.min(1, (innerHeight - r.top) / (innerHeight * .8)));
    drawn.forEach((p, i) => p.style.setProperty('--k', reduce ? 1 : Math.max(0, Math.min(1, k * 1.4 - i * .12)).toFixed(3)));
  }

  // ---------- compte à rebours Color' Solidaire ----------
  function countdown() {
    const target = new Date('2027-04-04T09:00:00+02:00'), now = new Date(), ms = target - now, el = $('#count');
    if (!el) return;
    if (ms <= 0) { el.innerHTML = '<div><b>C’est fait</b><span>le bilan arrive</span></div>'; return; }
    const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24;
    el.innerHTML = `<div><b>${d}</b><span>jours</span></div><div><b>${h}</b><span>heures</span></div><div><span class="hand" style="color:var(--cs-pink);font-size:26px">avant le départ</span></div>`;
  }
  countdown(); setInterval(countdown, 60000);

