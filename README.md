# Portfolio Axel Frise

Portfolio d'Axel Frise, étudiant en BTS Communication (Compiègne) et alternant au service communication de la Ville de Creil.

Deux façons de le voir :
- **le site classique** (`index.html`) : accueil en paysage de papier déchiré, 3 projets détaillés (Nouveaux Creillois, Color' Solidaire, NEXT PLAY) avec leur fiche d'épreuve, autres réalisations, corpus, parcours, coulisses (usage de l'IA), contact ;
- **le film « Hors champ »** : le même portfolio raconté au scroll (en cours de production).

## Lancer en local
Ouvrir `index.html` dans un navigateur, ou servir le dossier :
`python3 -m http.server` puis http://localhost:8000

## Arborescence
- `index.html` : le site (HTML, CSS et JS dans un seul fichier)
- `logo/` : logo vectorisé (PORTFOLIO et signature) en plusieurs couleurs
- `fonts/` : polices hébergées localement (Instrument Serif, Space Grotesk, Caveat, Mona Sans), pour que le site marche hors connexion
- `img/paper/` : papiers déchirés générés (paysage, bords de section, rubans, grain)
- `img/perso/` : les 6 vues du personnage pour la rotation
- `img/nc/`, `img/np/`, `img/color/`, `img/ia/` : visuels des projets et des coulisses
- `sources/` : fichiers sources des projets (sauvegarde, non servis par le site)
