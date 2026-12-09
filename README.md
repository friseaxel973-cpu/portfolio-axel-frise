# Portfolio Axel Frise

Portfolio d'Axel Frise, étudiant en BTS Communication (Compiègne) et alternant au service communication de la Ville de Creil.

Deux façons de le voir :
- **le site classique** (`index.html`) : un carnet de route en papier kraft. Chaque projet est une escale, des croquis de Nouvelle-Zélande deviennent des photos au scroll, et le même van (avec le personnage au volant) suit la lecture. Trois projets détaillés (Nouveaux Creillois, Color' Solidaire, NEXT PLAY) avec leur fiche, autres réalisations, corpus, parcours avec la carte du voyage, coulisses (usage de l'IA), contact ;
- **le film « Hors champ »** : le même portfolio raconté au scroll (en cours de production).

## Lancer en local
Ouvrir `index.html` dans un navigateur, ou servir le dossier :
`python3 -m http.server` puis http://localhost:8000
Tout est dans le dépôt (polices, script de défilement), le site marche hors connexion.

## Arborescence
- `index.html` : le site (HTML, CSS et JS dans un seul fichier)
- `fonts/` : Unbounded, Funnel Display, Caveat (+ Mona Sans et Instrument Serif pour NEXT PLAY)
- `js/lenis.min.js` : défilement doux (Lenis 1.1.20)
- `logo/` : logo vectorisé
- `img/nz/` : photos de Nouvelle-Zélande (Unsplash) et leurs croquis
- `img/paper/` : texture kraft, bords déchirés, rubans
- `img/perso/` : le personnage
- `img/nc/`, `img/np/`, `img/color/`, `img/ia/` : visuels des projets et des coulisses
- `sources/` : fichiers sources des projets et du site (sauvegarde, non servis)

Pour régénérer le site : `sources/site-v3/build.py` assemble `template.html` et les morceaux de `parts/`.
