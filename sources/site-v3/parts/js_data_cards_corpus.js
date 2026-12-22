  // ---------- données ----------
  const CARDS = [
    { k: 'Événementiel', c: '#9C5638', t: "Creil c'est l'été", y: 'été 2026', d: 'Teaser, programme quotidien et signalétique d’un mois d’animations gratuites.', more: "Quatre semaines d'animations sur deux sites, du 11 juillet au 9 août. J'ai monté le teaser vidéo sur PlayPlay, créé les posts et stories qui annonçaient le programme presque chaque jour, à partir du style de l'affiche, et installé la signalétique sur les deux lieux en filmant des stories pendant le montage.", s: ['Teaser vidéo', 'Posts et stories', 'Signalétique', 'Stories sur place'] },
    { k: 'Événementiel', c: '#9C5638', t: 'Marché de Noël 2026', y: 'déc. 2026', d: 'Une vingtaine de déclinaisons pour un week-end au profit du Téléthon.', more: "À partir d'une affiche existante, j'ai décliné tous les supports : réseaux et web, tickets de manège et de patinoire, tickets de tombola, badges ronds et badges A6 tour de cou pour l'organisation. Tout est imprimé, découpé et plastifié en interne. J'étais aussi sur place le 5 décembre.", s: ['Réseaux et web', 'Tickets', 'Badges', 'Impression interne'] },
    { k: 'Print', c: '#B9791F', t: 'Foire aux marrons 2026', y: 'nov. 2026', d: 'Participation à l’affiche, puis toutes les déclinaisons.', more: "L'affiche de départ n'avait pas été validée par le service concerné : j'ai participé à sa reprise, puis décliné le visuel pour les réseaux, le site, la bannière Facebook et la signature mail, et créé les visuels des lots du marron de la chance.", s: ['Affiche', 'Réseaux et web', 'Signature mail', 'Lots tombola'] },
    { k: 'Vidéo', c: '#2F5B58', t: 'Les teasers', y: '2025 et 2026', d: 'Trois teasers pour les réseaux de la Ville.', more: "Les teasers de Creil c'est l'été 2026, de Manga Creil 2026 et du Salon du livre 2025. Le format suit la ligne éditoriale de la Ville, pour que tous ses teasers restent cohérents. Mon travail se joue dans ce qui change d'un événement à l'autre : le choix des images, le rythme et le ton, en moins d'une minute.", s: ['PlayPlay', 'Formats réseaux'] },
    { k: 'Identité', c: '#4D6276', t: 'Les 40 ans du Salon du livre', y: 'nov. 2026', d: 'Le logo des goodies de la 40e édition.', more: "Pour la 40e édition du Salon du livre et de la BD de Creil, j'ai créé le logo anniversaire, inspiré de l'affiche réalisée par un prestataire. Il est décliné sur les goodies : la couverture d'un carnet et un stylo quatre couleurs blanc, aux encres pastel.", s: ['Logo', 'Goodies', 'Impression'] },
    { k: 'Édition', c: '#6B4A5E', t: 'Le carnet de coloriage', y: '2025 et 2026', d: 'Les lieux de Creil à colorier, distribués aux enfants.', more: "Un carnet de coloriage qui reprend des lieux reconnaissables de la ville. Imprimé à quelques centaines d'exemplaires, distribué dans les écoles et pendant Creil c'est l'été. Une V2 est prévue, avec des jeux et des ateliers de sensibilisation.", s: ['Illustration', 'Mise en page', 'Distribution'] },
    { k: 'Print', c: '#B9791F', t: 'Les affiches rétro de Creil', y: 'en cours', d: 'Une série d’affiches de voyage, déclinée en goodies.', more: "Une série d'affiches façon affiche de voyage rétro, en aplats, avec les lieux emblématiques de la ville, dont une sur le sport. Elles seront déclinées en cartes postales, badges et tasses pour le stock de goodies de la Ville.", s: ['Illustration', 'Firefly et détourage', 'Goodies'] },
    { k: 'Réseaux sociaux', c: '#7A8A4C', t: 'Les stories en direct', y: '2025 et 2026', d: 'Filmer et publier sur le vif pendant les événements.', more: "Stories vidéo tournées et publiées en direct : Salon du livre, réception d'un maire et d'un ambassadeur d'une ville jumelée, présence des élus à la rentrée des classes.", s: ['Tournage', 'Publication', 'Direct'] }
  ];
  const CATS = { print: ['Print', '#B9791F'], video: ['Vidéo', '#2F5B58'], edition: ['Édition', '#6B4A5E'], reseaux: ['Réseaux sociaux', '#7A8A4C'], event: ['Événementiel', '#9C5638'], identite: ['Identité', '#4D6276'], ecole: ['École', '#3D5C42'] };
  const CORPUS = [
    ['print', 'Collecte incendies', "Affiche d'une collecte de dons pour les sinistrés et les secours, été 2026."],
    ['reseaux', 'Les élus', 'Carrousel de présentation des élus après les municipales de 2026.'],
    ['print', 'Archéologie', "Visuels des Journées européennes de l'archéologie 2026, à partir des gabarits nationaux."],
    ['print', 'Patrimoine', 'Visuels des Journées européennes du patrimoine 2026, à partir des gabarits nationaux.'],
    ['video', 'Les vœux', "Diaporama photo de l'année, diffusé à l'arrivée des invités (vœux 2026 et 2027)."],
    ['print', 'Marrons 2025', 'Premières déclinaisons et visuels des lots, ma première Foire aux marrons.'],
    ['event', 'Noël 2025', 'Tickets de tombola et déclinaisons du Marché de Noël 2025.'],
    ['print', 'Repas des aînés', 'Quelques créations et déclinaisons pour le repas des aînés 2025.'],
    ['identite', 'Le protocole', 'Bandeaux du pupitre du maire, invitations officielles (18 juin, 11 novembre), cartes de visite.'],
    ['print', 'La rentrée', 'Affiche de la fête de la rentrée et de la collecte solidaire.'],
    ['ecole', 'Première séance', 'Campagne Decathlon en groupe : spot cinéma et réseaux sociaux.'],
    ['ecole', "L'OSARC", 'Double page magazine sur un rider de mountainboard du club de Venette.'],
    ['ecole', 'About it', "Podcast en anglais, en équipe : montage et jingle."],
    ['ecole', 'COM’9', 'Le compte de la classe : carrousel de présentation des 9 membres.']
  ];
  const SK = ['Veille créative et technologique au service de la demande', 'Création de contenus et de solutions de communication', 'Production et diffusion', 'Achats et relations avec des prestataires', 'Contrôle et évaluation'];
  const FICHES = {
    nc: {
      title: 'La fiche du projet', who: ['Qui', 'La Ville de Creil, pour le service organisateur de la cérémonie'], what: ['Quoi', "Les supports d'une cérémonie d'accueil des nouveaux habitants"], when: ['Quand', 'Décembre 2025, puis samedi 7 novembre 2026'],
      obj: ['Donner envie aux nouveaux habitants de venir et de s’inscrire', 'Leur présenter la ville, ses services et ses élus', 'Leur remettre de quoi découvrir Creil : bons, plan, documentation'],
      cible: "Les nouveaux habitants de Creil, de tous âges et de tous horizons. En 2026, aussi les non-francophones, avec l'invitation traduite en anglais.",
      sup: "2025 : enveloppe, bons cinéma et piscine, porte-vues avec page de garde et intercalaires. 2026 : affiche, story et post, invitation bilingue (trois versions), enveloppe, bon des commerçants, bons piscine et cinéma numérotés, boîte à questions et cartes, plan simplifié, fléchage.",
      outils: 'InDesign, Photoshop, impression et façonnage en interne', todoOutils: true,
      role: "Conception graphique de tous les supports, mise en page des questions, préparation des fichiers, impression et façonnage en interne. Présent sur place en 2025.",
      res: ["Environ 400 invitations imprimées et une trentaine de nouveaux habitants présents", "Bons numérotés de 1 à 50 : leur retour permettra de mesurer leur utilisation", "Une identité 2026 cohérente sur une quinzaine de supports"],
      skills: [[1, 'Recherche d’inspirations avant la création de 2025'], [1, 'Création des deux identités et de tous les supports'], [1, 'Préparation des fichiers, impression, façonnage, réseaux'], [1, 'Goodies 2026 issus de mes comparatifs de devis'], [1, 'Comparaison 2025 et 2026, suivi des bons numérotés']],
      choix: "Une vraie photo de Creil pour ancrer l'accueil dans la ville. Le terracotta et le bleu gris pour une chaleur sans les codes institutionnels. Un titre manuscrit pour un ton humain. La bande en diagonale, reprise partout, fait le lien entre les supports.",
      refl: "Le taux de participation reste faible au regard des invitations. Pour 2027, je proposerais une relance, une invitation numérique avec un QR code d'inscription et des relais auprès des bailleurs et des agences. Avec le recul, j'aurais aimé harmoniser tous les supports dans la nouvelle charte.",
      todo: true
    },
    cs: {
      title: 'La fiche du projet', who: ['Qui', "Notre classe de BTS, pour l'association Les Petits Princes"], what: ['Quoi', "Un color run caritatif, de l'organisation à la communication"], when: ['Quand', 'Dimanche 4 avril 2027, préparation depuis l’automne 2026'],
      obj: ['Réunir un maximum de participants', 'Collecter des fonds : 100 % des recettes pour Les Petits Princes', 'Faire connaître l’association et l’événement localement'],
      cible: 'Les familles, les étudiants et les sportifs amateurs du Compiégnois, et les abonnés du compte COM’9.',
      sup: 'Charte graphique, affiches, flyers, contenus réseaux sociaux (coulisses, annonces), banderole, panneaux aux ronds-points.',
      outils: 'Suite Adobe, Canva, Instagram et TikTok',
      role: "Pôle communication, avec une autre étudiante : identité, plan de communication et contenus. L'équipe compte cinq pôles, de la logistique aux activités.",
      res: ['À venir après le 4 avril 2027 : participants, sommes reversées, portée des publications'],
      skills: [[1, 'Analyse de ce qui se fait en color run et en événements solidaires'], [1, 'Charte, affiches, contenus réseaux'], [1, 'Campagne à partir de janvier, affichage local'], [0, 'Impressions et partenaires à documenter'], [1, 'Bilan après l’événement']],
      choix: "À rédiger au fil du projet : pourquoi pousser le logo existant plutôt que d'en créer un nouveau, pourquoi le compte de classe comme canal principal.",
      refl: 'À rédiger après l’événement.',
      todo: true
    },
    np: {
      title: 'La fiche du projet', who: ['Qui', "Moi, seul, à partir du projet de l'option sport du BTS"], what: ['Quoi', 'Un média sur le football américain, en français'], when: ['Quand', 'Lancé le 22 novembre 2026, en cours'],
      obj: ['Expliquer la NFL simplement à un public francophone', 'Construire une communauté autour d’un format reconnaissable', 'Tester les plateformes pour savoir où concentrer l’effort'],
      cible: 'Les fans francophones de football américain, des débutants qui découvrent la NFL aux connaisseurs.',
      sup: 'Épisodes vidéo DECODE, carrousels LE BRIEF et LE SCHÉMA, vidéos ROOKIE, interviews MADE IN FRANCE.',
      outils: 'YouTube, TikTok, Instagram. Montage réalisé avec Claude, à partir de mes scripts et de ma voix',
      role: "Tout : ligne éditoriale, direction artistique, scripts, voix off, choix des actions, publication et suivi.",
      res: ['Statistiques à intégrer : vues, abonnés, rétention', 'Test YouTube contre TikTok sur l’épisode 1 : conclusion attendue en février'],
      skills: [[1, 'Étude de ce qui existe et de comment se démarquer'], [1, 'DA « Film Room », séries, scripts'], [1, 'Publication sur trois plateformes, rythme hebdomadaire'], [0, 'Pas d’achat de prestation pour l’instant'], [1, 'Suivi des statistiques et test entre plateformes']],
      choix: "La « Film Room » : des schémas au marqueur comme sur le tableau du coach, pour expliquer plutôt que commenter. Une couleur par série pour qu'on reconnaisse un format d'un coup d'œil. Pas de visage : la voix et le schéma suffisent.",
      refl: 'À rédiger avec les premiers résultats.',
      todo: true
    }
  };

  // ---------- fiches E6 ----------
  function fiche(f) {
    const li = a => '<ul>' + a.map(x => '<li>' + x + '</li>').join('') + '</ul>';
    const sk = '<div class="skills">' + f.skills.map(([y, n], i) => `<div class="skill ${y ? 'yes' : ''}"><i class="dotk" aria-hidden="true"></i><span>${SK[i]}<small>${n}</small></span></div>`).join('') + '</div>';
    return `<div class="fiche"><img class="tape" src="img/paper/tape0.webp" alt="">
      <div class="fiche-head"><h2>${f.title}</h2><span class="hand">les rubriques de l'épreuve</span></div>
      <div class="rub"><b>Contexte</b><div class="qqq">${[f.who, f.what, f.when].map(([a, b]) => `<p><i>${a}</i>${b}</p>`).join('')}</div></div>
      <div class="rub"><b>Objectifs</b>${li(f.obj)}</div>
      <div class="rub"><b>Cibles</b><p>${f.cible}</p></div>
      <div class="rub"><b>Supports et outils</b><div><p>${f.sup}</p><p><i>Outils :</i> ${f.outils}${f.todoOutils ? ' <span class="todo">à confirmer</span>' : ''}</p></div></div>
      <div class="rub"><b>Mon rôle</b><p>${f.role}</p></div>
      <div class="rub"><b>Compétences</b>${sk}</div>
      <div class="rub"><b>Résultats</b>${li(f.res)}</div>
      <div class="rub"><b>Argumentation des choix</b><p>${f.choix}</p></div>
      <div class="rub"><b>Réflexion personnelle</b><p>${f.refl}${f.todo ? ' <span class="todo">à relire avec toi</span>' : ''}</p></div>
    </div>`;
  }
  $('#fiche-nc').innerHTML = fiche(FICHES.nc);
  $('#fiche-cs').innerHTML = fiche(FICHES.cs);
  $('#fiche-np').innerHTML = fiche(FICHES.np);

  // ---------- cartes + encart ----------
  const cardsEl = $('#cards');
  const pop = document.createElement('div'); pop.className = 'pop'; pop.setAttribute('role', 'tooltip'); document.body.appendChild(pop);
  CARDS.forEach((c, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'card'; b.style.setProperty('--c', c.c); b.style.setProperty('--r', ([-1.2, .8, -.4, 1.1, .5, -.9, 1.3, -.6][i]) + 'deg');
    b.innerHTML = `<img class="tape" src="img/paper/tape${i % 2}.webp" alt=""><span class="kind">${c.k}</span><h4>${c.t}</h4><p>${c.d}</p><span class="yr"><span>${c.y}</span><span class="more">En savoir plus</span></span>`;
    const show = () => {
      pop.innerHTML = `<h5>${c.t}</h5><p>${c.more}</p><ul>${c.s.map(x => '<li>' + x + '</li>').join('')}</ul>`;
      const r = b.getBoundingClientRect();
      const w = Math.min(380, innerWidth * .86);
      let left = r.left + r.width / 2 - w / 2 + scrollX;
      left = Math.max(scrollX + 12, Math.min(left, scrollX + innerWidth - w - 12));
      pop.style.left = left + 'px';
      pop.classList.add('show');
      const ph = pop.offsetHeight;
      const above = r.top > ph + 30;
      pop.style.top = (above ? r.top + scrollY - ph - 14 : r.bottom + scrollY + 14) + 'px';
    };
    const hide = () => pop.classList.remove('show');
    b.addEventListener('mouseenter', show); b.addEventListener('mouseleave', hide);
    b.addEventListener('focus', show); b.addEventListener('blur', hide);
    b.addEventListener('click', () => pop.classList.contains('show') ? hide() : show());
    cardsEl.appendChild(b);
  });
  addEventListener('scroll', () => pop.classList.remove('show'), { passive: true });

  // ---------- corpus ----------
  const box = $('#corpusbox'), cinfo = $('#cinfo'), cnote = $('#cnote');
  $('#legend').innerHTML = Object.values(CATS).map(([n, c]) => `<span><i style="--c:${c}"></i>${n}</span>`).join('');
  const dots = CORPUS.map(([cat, name, desc], i) => {
    const el = document.createElement('button');
    el.type = 'button'; el.className = 'dot'; el.style.setProperty('--c', CATS[cat][1]);
    el.textContent = name; el.setAttribute('aria-label', name + ' : ' + desc);
    const sz = (innerWidth < 600 ? 74 : 96) + ((i * 37) % 4) * (innerWidth < 600 ? 8 : 12);
    el.style.width = el.style.height = sz + 'px';
    const info = () => { cinfo.innerHTML = `<b>${name}</b><span>${desc}</span>`; cnote.style.opacity = 0; };
    el.addEventListener('mouseenter', info); el.addEventListener('focus', info); el.addEventListener('click', info);
    box.appendChild(el);
    return { el, sz, x: 0, y: 0, vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22 };
  });
  function placeDots() {
    const W = box.clientWidth, H = box.clientHeight;
    const cols = W < 600 ? 3 : 5, rows = Math.ceil(dots.length / cols);
    dots.forEach((d, i) => {
      const c = i % cols, r = Math.floor(i / cols);
      d.x = (c + .5) * W / cols - d.sz / 2 + (r % 2 ? W / cols / 4 : -W / cols / 6);
      d.y = (r + .5) * (H - 70) / rows - d.sz / 2 + 10;
      d.x = Math.max(0, Math.min(W - d.sz, d.x)); d.y = Math.max(0, Math.min(H - d.sz - 60, d.y));
      d.el.style.transform = `translate(${d.x}px, ${d.y}px)`;
    });
    const t = dots[0]; cnote.style.left = Math.max(0, t.x - 150) + 'px'; cnote.style.top = Math.max(0, t.y - 40) + 'px';
  }
  let corpusOn = false;
  function drift() {
    if (!corpusOn) return;
    const W = box.clientWidth, H = box.clientHeight - 60;
    dots.forEach(d => {
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0 || d.x > W - d.sz) d.vx *= -1;
      if (d.y < 0 || d.y > H - d.sz) d.vy *= -1;
      d.el.style.transform = `translate(${d.x}px, ${d.y}px)`;
    });
    requestAnimationFrame(drift);
  }
  placeDots(); addEventListener('resize', placeDots);
  if (!reduce) new IntersectionObserver(es => es.forEach(e => { const was = corpusOn; corpusOn = e.isIntersecting; if (corpusOn && !was) requestAnimationFrame(drift); })).observe(box);

