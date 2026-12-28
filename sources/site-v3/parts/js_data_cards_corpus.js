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
    { k: "École", c: "#3D5C42", t: "Jules × <span class=\"nw\">Peaky Blinders</span>", y: "nov. 2026", d: "Le kit presse d’une capsule fictive, puis sa soirée de lancement.", more: "Deux exercices, un même projet. D’abord le lancement d’une capsule Jules inspirée de Peaky Blinders, pour la sortie du film sur Netflix : six pièces « dans le style de », sans visage ni nom de la série sur les vêtements, et un kit presse qui raconte l’ascension des Shelby, de la rue de Small Heath au manoir d’Arrow House. Puis la soirée de lancement : Arrow House, le 19 mars au domaine de Chantilly, pour 100 invités. Un spectacle équestre aux Grandes Écuries, un cortège de voitures d’époque jusqu’au château, puis l’avant-première du film. Les images de mise en scène sont générées par IA (Gemini) ; le récit, les documents, la stratégie, le budget et les plans sont les miens.", brief: "Deux séances, en travail individuel. Concevoir le kit presse d’un produit en édition limitée pour toucher journalistes et influenceurs : packaging, contenu (communiqué, visuels, objets exclusifs, invitation) et stratégie de diffusion. Puis, en agence événementielle, organiser sa soirée de lancement : veille, fiche concept, plan de communication, budget et prestataires, logistique, déroulé et plan d’aménagement.", s: ["Étude de marque", "Kit presse", "Stratégie de diffusion", "Veille créative", "Fiche concept", "Budget", "Plans et déroulé"],
      imgs: [["#L’étude de marque", "Jules, son identité, sa communication, et ce qui la relie aux Shelby"], ["img/ecole/jules/diapo-02.webp", "L’identité visuelle de Jules"], ["img/ecole/jules/diapo-03.webp", "Sa communication"], ["img/ecole/jules/diapo-04.webp", "Deux univers, une même allure", "w"], ["#Le concept", "Une capsule de six pièces, et un récit en deux lieux"], ["img/ecole/jules/diapo-06.webp", "Une capsule « dans le style de »"], ["img/ecole/jules/diapo-08.webp", "De Small Heath à Arrow House"], ["img/ecole/jules/diapo-07.webp", "Six pièces, des prix Jules", "w"], ["#Le kit presse", "Un sac Gladstone qui s’ouvre en plusieurs temps"], ["img/ecole/jules/planche.webp", "Tous les documents du kit", "w"], ["img/ecole/jules/sac.webp", "Le packaging, vendu dans la capsule"], ["img/ecole/jules/kit.webp", "L’ouverture du sac"], ["img/ecole/jules/cle.webp", "Le télégramme et sa clé, à J-11"], ["img/ecole/jules/montre.webp", "La montre numérotée, objet exclusif"], ["img/ecole/jules/diapo-10.webp", "Chaque objet déclenche le suivant", "w"], ["img/ecole/jules/diapo-12.webp", "Le communiqué, déguisé en journal de 1919"], ["img/ecole/jules/diapo-14.webp", "L’invitation, un ticket de course"], ["#La diffusion", "À qui l’envoyer, quand, et comment en faire du contenu"], ["img/ecole/jules/diapo-15.webp", "Trois cercles, trois niveaux de kit"], ["img/ecole/jules/diapo-17.webp", "La mode homme d’abord, puis le cinéma"], ["img/ecole/jules/diapo-18.webp", "Tout se cale sur le 20 mars"], ["img/ecole/jules/diapo-19.webp", "Chaque réception devient un contenu"], ["#La veille créative", "Trois événements de marque autour d’une série ou d’un lieu de patrimoine"], ["img/ecole/jules/ev-veille-moss.webp", "Moss Bros. × Peaky Blinders: The Rise"], ["img/ecole/jules/ev-veille-bridgerton.webp", "Le Bal de la Reine, une expérience Bridgerton"], ["img/ecole/jules/ev-veille-jacquemus.webp", "Jacquemus à Versailles", "c"], ["#La soirée Arrow House", "Le concept, le public, les temps forts et l’ambiance"], ["img/ecole/jules/ev-fiche.webp", "La fiche concept"], ["img/ecole/jules/ev-public.webp", "Un public choisi, une soirée en deux actes"], ["img/ecole/jules/ev-temps.webp", "Cinq temps forts, de 19 h à minuit", "w"], ["img/ecole/jules/ev-ambiance.webp", "Ambiance, scénographie et accueil", "w"], ["#La communication et le budget", "Faire venir, faire parler, et payer le juste prix"], ["img/ecole/jules/ev-com-plan.webp", "Avant, pendant, après : le mini-plan"], ["img/ecole/jules/ev-com-supports.webp", "Les supports clés"], ["img/ecole/jules/ev-budget-fiche.webp", "La fiche budgétaire"], ["img/ecole/jules/ev-budget-choix.webp", "Où investir, où économiser, qui paie"], ["#La logistique et le déroulé", "Quatre plans d’aménagement et l’ordre de marche minute par minute"], ["img/ecole/jules/ev-plan-domaine.webp", "Plan n° 1 : le parcours dans le Domaine", "w"], ["img/ecole/jules/ev-plan-ecuries.webp", "Plan n° 2 : les Grandes Écuries", "w"], ["img/ecole/jules/ev-plan-chateau.webp", "Plan n° 3 : le cocktail au château", "w"], ["img/ecole/jules/ev-plan-jeu-de-paume.webp", "Plan n° 4 : l’avant-première au Jeu de Paume", "w"], ["img/ecole/jules/ev-deroule-1.webp", "L’ordre de marche, de la préparation à la course", "w"], ["img/ecole/jules/ev-deroule-2.webp", "L’ordre de marche, du cortège au retour", "w"], ["img/ecole/jules/ev-logistique.webp", "Équipes, sécurité et plans B", "c"], ["img/ecole/jules/kit-presse-et-soiree-jules-peaky-blinders.pdf", "Voir le diapo complet (42 diapos, PDF)", "p"]] },
    { k: "École", c: "#3D5C42", t: "Discours médiatiques", y: "oct. 2026", d: "Une affiche argumentative pour Red Bull, une injonctive pour la Ville.", more: "Deux affiches, deux discours. Pour Red Bull, l’affiche classique de l’exercice, en discours argumentatif : « 9 concurrents sur 10 nous copient. Le 10e est en train d’y réfléchir. » Pour mon entreprise d’alternance, un discours injonctif autour de jeparticipe.creil.fr, la plateforme où les habitants signalent un problème de voirie : la même rue, abîmée puis réparée, de part et d’autre d’un curseur, et « Signalez-le. On s’en occupe. » La cible : les habitants qui ne signalent pas, parce qu’ils pensent que ça ne sert à rien. L’avant/après leur prouve le contraire.", brief: "Choisir un type de discours médiatique (injonctif, descriptif, narratif ou argumentatif) et concevoir une affiche qui met en valeur l’entreprise d’alternance auprès d’un public défini : une accroche fidèle au discours, des visuels, le logo et un appel à l’action. Évalué sur la pertinence, la créativité, la clarté et la présentation orale.", s: ["Argumentatif", "Injonctif", "Cible", "Appel à l’action"],
      imgs: [["#Les deux affiches"], ["img/ecole/affiches/red-bull.webp", "Red Bull : le discours argumentatif"], ["img/ecole/affiches/jeparticipe.webp", "Ville de Creil : le discours injonctif"], ["#Le montage", "La rue avant et après, de part et d’autre du curseur"], ["img/ecole/affiches/jeparticipe-en-cours.webp", "La base photo de l’affiche", "c"]] },
    { k: "École", c: "#3D5C42", t: "Inside Red Bull", y: "mai 2026", d: "Le premier numéro d’un journal interne, de la une au dossier.", more: "Le n°1 d’Inside Red Bull, le journal des salariés de la marque. Une ligne éditoriale en six rubriques (l’édito, l’événement, l’équipe, l’athlète, la vie interne et l’agenda), et un premier numéro consacré aux coulisses du Red Bull Rampage, la compétition de VTT freeride. La maquette reprend la charte de Red Bull : le bleu nuit, le rouge et l’argent, de grandes photos pour l’énergie et des titres courts en capitales.", brief: "Créer le journal interne d’une entreprise au choix, pour faire circuler l’information et renforcer le sentiment d’appartenance : un nom, une ligne éditoriale, une identité, puis la maquette de la une, des pages 2 et 3 et d’une double page.", s: ["Ligne éditoriale", "Mise en page", "Charte de marque"],
      imgs: [["#La une"], ["img/ecole/journal/couverture.webp", "Le n°1, mai 2026", "c"], ["#Les pages 2 et 3", "Le sommaire et l’édito"], ["img/ecole/journal/p2-3.webp", "Sommaire et édito", "w"], ["#La double page", "Le dossier Red Bull Rampage"], ["img/ecole/journal/p4-5.webp", "L’ouverture du dossier", "w"], ["img/ecole/journal/p6-7.webp", "Les coulisses de l’événement", "w"]] },
    { k: "École", c: "#3D5C42", t: "Compiègne, à 1 h de Paris", y: "avr. 2026", d: "Une campagne dans le métro parisien pour l’Office de tourisme.", more: "Un concept : montrer une Compiègne surprenante, là où on ne l’attend pas. Trois affiches classiques jouent la comparaison (« Notre château de Versailles, à 1 h de Paris »), trois affiches absurdes créent la surprise : un noble en selfie devant le château, une voiture de 1920 en course-poursuite, un safari en forêt. Le plan média vise les quais de quatre stations (La Défense, Opéra, Saint-Lazare, Châtelet) et des écrans DOOH en juin et juillet, pour un budget de 76 000 €. Un QR code porte l’offre : 20 % de réduction sur le séjour et deux places pour le château.", brief: "Faire de Compiègne la destination week-end évidente des Franciliens, avec une campagne d’affichage dans le métro : un concept, 2 à 3 lieux, 2 à 3 affiches sur un même principe, les formats métro justifiés, un plan média, un budget et une offre promotionnelle.", s: ["Concept créatif", "Affichage quais et DOOH", "Plan média", "Budget", "Offre QR code"],
      imgs: [["#La veille", "Ce que font déjà les villes et les régions dans le métro"], ["img/ecole/compiegne/veille-normandie.webp", "Normandie : « ailleurs, c’est ici »"], ["img/ecole/compiegne/veille-bretagne.webp", "Bretagne"], ["img/ecole/compiegne/veille-nice.webp", "Nice Côte d’Azur"], ["img/ecole/compiegne/veille-marseille.webp", "Marseille, sur les quais"], ["#Les affiches classiques", "Le château, la forêt, le musée de la voiture"], ["img/ecole/compiegne/versailles.webp", "Notre château de Versailles"], ["img/ecole/compiegne/echappee-verte.webp", "Notre échappée verte"], ["img/ecole/compiegne/depart.webp", "Notre départ vers l’évasion", "c"], ["#Les affiches absurdes", "Les mêmes lieux, là où on ne les attend pas"], ["img/ecole/compiegne/selfie-royal.webp", "Selfie royal"], ["img/ecole/compiegne/jungle.webp", "Bienvenue dans la jungle"], ["img/ecole/compiegne/fast-curious.webp", "Fast and Curious", "c"], ["#L’offre promotionnelle", "Sur les affiches, et sur la landing page"], ["img/ecole/compiegne/offre-stickers.webp", "Les pastilles collées sur les affiches", "w"], ["img/ecole/compiegne/offre-bandeau.webp", "Le bandeau", "w"], ["#Les tests", "Les pistes écartées avant le rendu final"], ["img/ecole/compiegne/test-versailles-jardin.webp", "Le château, côté jardin"], ["img/ecole/compiegne/test-echappee-aerienne.webp", "La forêt, vue du ciel"], ["img/ecole/compiegne/test-depart-caleche.webp", "La calèche, avant la voiture"], ["img/ecole/compiegne/test-jungle-lapin.webp", "La jungle, version lapin"], ["img/ecole/compiegne/test-offre-rouge.webp", "L’offre en rouge, hors de la charte", "c"]] }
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

