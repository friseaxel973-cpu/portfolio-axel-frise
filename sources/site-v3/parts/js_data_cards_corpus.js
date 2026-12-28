  // ---------- données ----------
  const CARDS = [
    { k: 'Événementiel', c: '#9C5638', t: "Creil c'est l'été", y: 'été 2026', d: 'Teaser, programme quotidien et signalétique d’un mois d’animations gratuites.', more: "Quatre semaines d'animations sur deux sites, du 11 juillet au 9 août. J'ai monté le teaser vidéo sur PlayPlay et créé, à partir du style de l'affiche, les 23 posts et 34 stories qui annonçaient le programme semaine après semaine. J'ai aussi installé la signalétique sur les deux lieux, en filmant des stories pendant le montage.", s: ['Teaser vidéo', 'Posts et stories', 'Signalétique', 'Stories sur place'],
      imgs: [['img/alt/teasers/creil-cest-l-ete.mp4', 'Le teaser, monté sur PlayPlay', 'v'], ['img/alt/ete/story-chaque-jour.webp', 'Story : le programme de la semaine'], ['img/alt/ete/post-chaque-jour.webp', 'Post : les animations de chaque jour'], ['img/alt/ete/story-samedi.webp', 'Story : le programme du jour'], ['img/alt/ete/post-jours.webp', 'Post : deux jours de programme'], ['img/alt/ete/story-ferme.webp', 'Story : le changement de lieu']] },
    { k: 'Événementiel', c: '#9C5638', t: 'Marché de Noël 2026', y: 'déc. 2026', d: 'Une vingtaine de déclinaisons pour un week-end au profit du Téléthon.', more: "À partir d'une affiche existante, j'ai décliné une vingtaine de supports, en me partageant le travail avec un collègue : réseaux et web, affiches de la tombola, 1 000 tickets numérotés par fusion de données, tickets de patinoire, contremarques des commerçants, badges et signalétique. Tout est imprimé, découpé et plastifié en interne. J'étais aussi sur place le 5 décembre.", s: ['Réseaux et web', 'Tombola', 'Fusion de données', 'Badges', 'Impression interne'],
      imgs: [['img/alt/noel/ecran.webp', 'Écran d’affichage', 'w'], ['img/alt/noel/post.webp', 'Post'], ['img/alt/noel/story.webp', 'Story'], ['img/alt/noel/affiche-tombola.webp', 'Affiche de la tombola'], ['img/alt/noel/affiche-lots.webp', 'Affiche des lots'], ['img/alt/noel/ticket-tombola.webp', 'Un des 1 000 tickets numérotés'], ['img/alt/noel/numero-lot.webp', 'Un des 100 numéros de lots'], ['img/alt/noel/contremarque.webp', 'Contremarque offerte par un commerçant', 'w'], ['img/alt/noel/enveloppe-musee.webp', 'Enveloppe d’un lot', 'w'], ['img/alt/noel/badge-commercants.webp', 'Badge commerçant, tour de cou'], ['img/alt/noel/badge-axel.webp', 'Badge rond de l’organisation, le mien'], ['img/alt/noel/gants.webp', 'Signalétique de la patinoire', 'w']] },
    { k: 'Print', c: '#B9791F', t: 'Foire aux marrons 2026', y: 'nov. 2026', d: 'Participation à l’affiche, puis une quinzaine de supports.', more: "L'affiche de départ n'avait pas été validée par le service concerné : j'ai participé à sa reprise, puis décliné le visuel sur une quinzaine de supports, du post Instagram à la banderole de 6 mètres. J'ai aussi créé les bons des lots de la tombola, agrafés sur les sacs remis aux gagnants, et un grand format pour la photo du gros lot. Un an plus tôt, je n'avais fait que les enveloppes.", s: ['Affiche', 'Réseaux et web', 'Banderoles et signalétique', 'Bons de la tombola'],
      imgs: [['img/alt/marrons/sacs.webp', 'Les bons agrafés sur les sacs des lots. Photo : Ville de Creil, service communication', 'w'], ['img/alt/marrons/post.webp', 'Post'], ['img/alt/marrons/story.webp', 'Story'], ['img/alt/marrons/bandeau-facebook.webp', 'Bandeau Facebook', 'w'], ['img/alt/marrons/banderole.webp', 'Banderole de 6 m', 'w'], ['img/alt/marrons/panneau-turquie.webp', 'Le bon du gros lot, en grand format, et son enveloppe. Photo : Ville de Creil, service communication', 'w'], ['img/alt/marrons/sac-paris.webp', 'Le lot « dîner croisière à Paris ». Photo : Ville de Creil, service communication'], ['img/alt/marrons/sac-famille.webp', 'Le lot « séjour en famille ». Photo : Ville de Creil, service communication'], ['img/alt/marrons/post-inscription.webp', 'Post : l’appel aux exposants'], ['img/alt/marrons/urne.webp', 'Affiche d’urne du jeu']] },
    { k: 'Print et réseaux', c: '#A4532E', t: 'Creil est solidaire', y: 'été 2026', d: 'L’appel aux dons pendant les incendies de l’été 2026.', more: "Pendant les incendies de l'été 2026, la Ville de Creil et les Sauveteurs de l'Oise ont organisé une collecte de dons pour les sinistrés et les secours. J'en ai créé l'affiche, le post et les trois stories : un titre fort, la liste des dons attendus et les créneaux de dépôt, lisibles en un coup d'œil.", s: ['Affiche', 'Post', 'Stories'],
      imgs: [['img/alt/collecte/affiche.webp', 'Affiche'], ['img/alt/collecte/post.webp', 'Post'], ['img/alt/collecte/story-1.webp', 'Story 1'], ['img/alt/collecte/story-2.webp', 'Story 2'], ['img/alt/collecte/story-3.webp', 'Story 3']] },
    { k: 'Vidéo', c: '#2F5B58', t: 'Les teasers', y: '2025 et 2026', d: 'Trois teasers pour les réseaux de la Ville.', more: "Les teasers de Creil c'est l'été 2026, de Manga Creil 2026 et du Salon du livre 2025. Le format suit la ligne éditoriale de la Ville, pour que tous ses teasers restent cohérents. Mon travail se joue dans ce qui change d'un événement à l'autre : le choix des images, le rythme et le ton, en moins d'une minute.", s: ['PlayPlay', 'Formats réseaux'],
      imgs: [['img/alt/teasers/creil-cest-l-ete.mp4', "Creil c'est l'été 2026", 'v'], ['img/alt/teasers/manga-creil.mp4', 'Manga Creil 2026', 'v'], ['img/alt/teasers/salon-du-livre.mp4', 'Salon du livre 2025', 'v']] },
    { k: 'Identité', c: '#4D6276', t: 'Les 40 ans du Salon du livre', y: 'nov. 2026', d: 'Le logo des goodies de la 40e édition.', more: "Pour la 40e édition du Salon du livre et de la BD de Creil, j'ai créé le logo anniversaire, inspiré de l'affiche réalisée par un prestataire. Il est décliné sur les goodies : la couverture d'un carnet et un stylo quatre couleurs blanc, aux encres pastel.", s: ['Logo', 'Goodies', 'Impression'],
      imgs: [['img/alt/livre40/maquette.webp', 'Maquette du carnet et du stylo', 'w'], ['img/alt/livre40/logo.webp', 'Le logo des 40 ans'], ['img/alt/livre40/carnet.webp', 'Le carnet, d’après le BAT de l’imprimeur']] },
    { k: 'Édition', c: '#6B4A5E', t: 'Le carnet de coloriage', y: '2025 et 2026', d: 'Les lieux de Creil à colorier, distribués aux enfants.', more: "Un carnet de coloriage qui reprend des lieux reconnaissables de la ville. Imprimé à quelques centaines d'exemplaires, distribué dans les écoles et pendant Creil c'est l'été. Une V2 est prévue, avec des jeux et des ateliers de sensibilisation.", s: ['Illustration', 'Mise en page', 'Distribution'],
      imgs: [['img/alt/coloriage/couverture.webp', 'La couverture'], ['img/alt/coloriage/hotel-de-ville.webp', 'L’hôtel de ville'], ['img/alt/coloriage/chateau.webp', 'Le château'], ['img/alt/coloriage/page-7.webp', 'Une page intérieure']] },
    { k: 'Print', c: '#B9791F', t: 'Les affiches rétro de Creil', y: 'en cours', d: 'Une série d’affiches de voyage, déclinée en goodies.', more: "Une série d'affiches façon affiche de voyage rétro, en aplats, avec les lieux emblématiques de la ville. Quatre sont prêtes, d'autres arrivent. Elles sont déjà déclinées en badges et en cartes postales pour le stock de goodies de la Ville.", s: ['Illustration', 'Firefly et détourage', 'Badges', 'Cartes postales'],
      imgs: [['img/alt/retro/paysage.webp', 'Creil'], ['img/alt/retro/sport.webp', 'Le sport à Creil'], ['img/alt/retro/culture.webp', 'Culture'], ['img/alt/retro/triptyque.webp', 'Le triptyque'], ['img/alt/retro/badges.webp', 'Les badges', 'w'], ['img/alt/retro/carte-chateau-eau.webp', 'Carte postale : le château d’eau', 'w'], ['img/alt/retro/carte-passerelle.webp', 'Carte postale : la passerelle', 'w']] },
    { k: "École", c: "#3D5C42", t: "Jules × <span class=\"nw\">Peaky Blinders</span>", y: "nov. 2026", d: "Le kit presse d’une capsule fictive, puis sa soirée de lancement.", more: "Un exercice de lancement de produit, mené seul : imaginer une capsule Jules inspirée de Peaky Blinders pour la sortie du film sur Netflix, puis son kit presse et sa soirée. Six pièces « dans le style de », sans visage ni nom de la série sur les vêtements. Le kit est un sac de voyage qui raconte l’ascension des Shelby, de la rue de Small Heath au manoir d’Arrow House : journal-communiqué, télégramme, facture, avis de recherche, ticket d’invitation et cartes postales. Campagne fictive : les images de mise en scène sont générées par IA (Gemini), les documents sont conçus et mis en page par moi.", s: ["Étude de marque", "Kit presse", "Diffusion", "Événementiel", "Visuels IA"],
      imgs: [["img/ecole/jules/planche.webp", "Les documents du kit presse", "w"], ["img/ecole/jules/sac.webp", "Le packaging : un sac Gladstone, vendu dans la capsule"], ["img/ecole/jules/kit.webp", "L’ouverture du sac"], ["img/ecole/jules/cle.webp", "Le télégramme et sa clé, à J-11"], ["img/ecole/jules/montre.webp", "La montre numérotée, objet exclusif"], ["img/ecole/jules/chantilly.webp", "La soirée Arrow House, au domaine de Chantilly", "w"], ["img/ecole/jules/manege.webp", "La soirée : le manège"], ["img/ecole/jules/galerie.webp", "La soirée : la galerie des tailleurs"], ["img/ecole/jules/salon.webp", "La soirée : le cocktail dans la Tribune", "w"]] },
    { k: "École", c: "#3D5C42", t: "Deux affiches, deux discours", y: "oct. 2026", d: "Une affiche argumentative pour Red Bull, une injonctive pour la Ville.", more: "En cours de culture de la communication, il fallait concevoir une affiche à partir d’un type de discours. Pour Red Bull, un discours argumentatif : « 9 concurrents sur 10 nous copient. Le 10e est en train d’y réfléchir. » Pour mon entreprise d’alternance, un discours injonctif autour de jeparticipe.creil.fr, la plateforme de signalement de la Ville : un curseur avant/après sur une rue abîmée puis réparée, et « Signalez-le. On s’en occupe. » Je l’avais laissée inachevée en cours, je l’ai terminée pour ce portfolio.", s: ["Argumentatif", "Injonctif", "Affiche", "QR code"],
      imgs: [["img/ecole/affiches/red-bull.webp", "Red Bull : le discours argumentatif"], ["img/ecole/affiches/jeparticipe.webp", "jeparticipe.creil.fr : le discours injonctif"]] },
    { k: "École", c: "#3D5C42", t: "Inside Red Bull", y: "mai 2026", d: "Le premier numéro d’un journal interne, de la une au dossier.", more: "Un exercice de création de journal interne, pour une entreprise au choix. J’ai imaginé le n°1 d’Inside Red Bull, destiné aux salariés : une une, un sommaire, l’édito du PDG et un dossier sur les coulisses du Red Bull Rampage, la compétition de VTT freeride. Les couleurs et les typographies reprennent celles de la marque. Pour le portfolio, j’ai complété les vignettes du sommaire, restées vides, et corrigé deux coquilles.", s: ["Mise en page", "Ligne éditoriale", "Charte de marque"],
      imgs: [["img/ecole/journal/couverture.webp", "La une", "c"], ["img/ecole/journal/p2-3.webp", "Le sommaire et l’édito", "w"], ["img/ecole/journal/p4-5.webp", "L’ouverture du dossier", "w"], ["img/ecole/journal/p6-7.webp", "Les coulisses du Rampage", "w"]] },
    { k: "École", c: "#3D5C42", t: "Compiègne, à 1 h de Paris", y: "avr. 2026", d: "Une campagne dans le métro parisien pour l’Office de tourisme.", more: "Un exercice de campagne d’affichage pour l’Office de tourisme de Compiègne : faire venir les actifs franciliens le temps d’un week-end. Trois affiches classiques jouent la comparaison (« Notre château de Versailles, à 1 h de Paris »), trois affiches absurdes créent la surprise : un noble en selfie devant le château, une voiture de 1920 en course-poursuite, un safari en forêt. Le plan média vise quatre stations (La Défense, Opéra, Saint-Lazare, Châtelet) et des écrans DOOH en juin et juillet, pour un budget de 76 000 €. Un QR code porte l’offre : 20 % de réduction sur le séjour et deux places pour le château.", s: ["Affichage métro", "DOOH", "Plan média", "Budget", "Offre QR code"],
      imgs: [["img/ecole/compiegne/versailles.webp", "Classique : le château"], ["img/ecole/compiegne/echappee-verte.webp", "Classique : la forêt"], ["img/ecole/compiegne/depart.webp", "Classique : le musée de la voiture"], ["img/ecole/compiegne/selfie-royal.webp", "Absurde : le selfie royal"], ["img/ecole/compiegne/jungle.webp", "Absurde : le safari en forêt"], ["img/ecole/compiegne/fast-curious.webp", "Absurde : la course-poursuite de 1920"], ["img/ecole/compiegne/offre.webp", "Les déclinaisons de l’offre", "w"]] }
  ];
  const CATS = { print: ['Print', '#B9791F'], video: ['Vidéo', '#2F5B58'], edition: ['Édition', '#6B4A5E'], reseaux: ['Réseaux sociaux', '#7A8A4C'], event: ['Événementiel', '#9C5638'], identite: ['Identité', '#4D6276'], ecole: ['École', '#3D5C42'] };
  const CORPUS = [
    ['reseaux', 'Les stories en direct', "Stories vidéo tournées et publiées sur le vif : Salon du livre, réception d'un maire et d'un ambassadeur d'une ville jumelée, rentrée des classes.", 'none', "Pas de visuels ici : ces stories disparaissent au bout de 24 heures et n'ont pas été archivées."],
    ['reseaux', 'Les élus', 'Carrousel de présentation des adjoints après les municipales de 2026.', 'none', "Pas de visuels ici : ce carrousel est fait de portraits d'élus, et je ne publie pas de photos de personnes."],
    ['print', 'Archéologie', "Journées européennes de l'archéologie 2026 : la communication nationale adaptée pour le musée Gallé-Juillet.", [['img/alt/jea/affiche.webp', 'Affiche'], ['img/alt/jea/grille.webp', 'Grille']]],
    ['print', 'Patrimoine', 'Journées européennes du patrimoine 2026 : la communication nationale déclinée pour Creil, du MUPI à la bâche.', [['img/alt/jep/panneau-8m2.webp', 'Panneau de 8 m²', 'w'], ['img/alt/jep/mupi.webp', 'MUPI'], ['img/alt/jep/programme.webp', 'Programme, couverture'], ['img/alt/jep/bache.webp', 'Bâche du musée', 'w']]],
    ['video', 'Les vœux', 'Diaporama photo de l’année, diffusé pendant la réception du personnel communal.', 'none', 'Diffusion interne uniquement : je peux le montrer pendant l’oral.'],
    ['print', 'Marrons 2025', 'Les enveloppes et les bons de la tombola, ma première Foire aux marrons.', [['img/alt/marrons25/enveloppe-canaries.webp', 'Enveloppe d’un lot'], ['img/alt/marrons25/enveloppe-famille.webp', 'Enveloppe d’un lot'], ['img/alt/marrons25/bon-piscine.webp', 'Bon piscine', 'w'], ['img/alt/marrons25/bon-atelier.webp', 'Bon pour un atelier artistique', 'w']]],
    ['event', 'Noël 2025', '1 000 tickets de tombola numérotés par fusion de données, et les bons des lots.', [['img/alt/noel25/ticket.webp', 'Un des 1 000 tickets'], ['img/alt/noel25/bon-piscine.webp', 'Bon d’un lot'], ['img/alt/noel25/bon-atelier.webp', 'Bon d’un lot', 'w']]],
    ['print', 'Repas des aînés', 'Mes tout premiers visuels, à l’automne 2025 : le menu, les affiches du repas et des coffrets gourmands.', [['img/alt/aines/menu.webp', 'Le menu'], ['img/alt/aines/affiche.webp', 'Affiche du repas'], ['img/alt/aines/coffrets.webp', 'Affiche des coffrets gourmands']]],
    ['identite', 'Le protocole', 'Bandeaux du pupitre du maire, invitations officielles, cartes de visite.', [['img/alt/protocole/pupitre.webp', 'Le bandeau en place, à la célébration de la libération de Creil. Photo : Ville de Creil, service communication', 'w'], ['img/alt/protocole/invitation.webp', 'Invitation du 11 novembre'], ['img/alt/protocole/post-11-novembre.webp', 'Post du 11 novembre'], ['img/alt/protocole/carte-recto.webp', 'Carte de visite, recto'], ['img/alt/protocole/carte-verso.webp', 'Carte de visite, verso']]],
    ['identite', 'Badges du COS', 'Les badges de l’arbre de Noël du comité des œuvres sociales, avec une identité distincte de celle du Marché de Noël.', [['img/alt/cos/badges.webp', 'Les badges nominatifs', 'w']]],
    ['event', 'La rentrée', 'La fête de la rentrée « RéCREILation », déclinée de l’affiche à la signature mail. L’événement a été annulé à cause des intempéries : j’ai adapté les supports pour l’annoncer.', [['img/alt/rentree/affiche.webp', 'Affiche, avec les partenaires'], ['img/alt/rentree/post.webp', 'Post'], ['img/alt/rentree/story-1.webp', 'Story, 1 sur 2'], ['img/alt/rentree/story-2.webp', 'Story, 2 sur 2'], ['img/alt/rentree/bandeau.webp', 'Bandeau Facebook', 'w'], ['img/alt/rentree/invitation.webp', 'Invitation au lancement', 'w'], ['img/alt/rentree/signature.webp', 'Signature mail', 'w'], ['img/alt/rentree/post-annule.webp', 'Le post, une fois l’événement annulé', 'c'], ['img/alt/rentree/bandeau-annule.webp', 'Le bandeau Facebook annulé', 'w']]],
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

