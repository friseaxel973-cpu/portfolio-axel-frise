# Box 3D (My Worldwide Box, box Angleterre)
- box3d.js : source three.js 0.188 (bundle : `npx esbuild box3d.js --bundle --minify --format=iife --outfile=js/box3d.js`, avec `npm i three`)
- mktex.py : fabrique les textures des faces (stickers extraits du gabarit extérieur, motif du gabarit intérieur) dans img/box3d/
- tex/ : stickers extraits du gabarit
Chargé à la demande par router.js (loadBox3D) quand la page #box s'ouvre.
