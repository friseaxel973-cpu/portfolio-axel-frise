"""Assemble le site V4 : template + pages projet + données. Usage : python3 build.py <dossier_sortie>"""
import re, sys, pathlib
H = pathlib.Path(__file__).parent
V3 = pathlib.Path('/home/claude/portfolio-axel-frise/sources/site-v3/parts')
out = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else H / 'dist')

t = (H / 'template.html').read_text()

# --- CSS des pages : la serif devient Unbounded ---
css = (V3 / 'pages.css').read_text()
css = re.sub(r'font-family:\s*var\(--serif\);\s*font-weight:\s*400;', 'font-family: var(--f1); font-weight: 900; letter-spacing: -.035em;', css)
css = re.sub(r'.*edge-paper\.webp.*\n', '', css)
css += (H / 'extra.css').read_text()

# --- HTML des pages ---
pg = (V3 / 'pages.html').read_text()
pg = pg.replace('img/nc/t-kit.webp', 'img/nc/kit-photo.webp').replace('img/nc/t-pupitre.webp', 'img/nc/pupitre-photo.webp')
pg = pg.replace('style="filter:drop-shadow(0 18px 24px rgba(20,30,45,.3))"', 'style="border-radius:3px"')
pg = pg.replace('style="margin-top:20px;filter:drop-shadow(0 14px 20px rgba(20,30,45,.3))"', 'style="margin-top:20px;border-radius:3px"')
pg = pg.replace("Color' Solidaire", 'Color’ Solidaire')
# navigation : NC -> Color -> Box -> NC ; NEXT PLAY à part
pg = pg.replace('<a href="#next-play"><span>Projet précédent</span><b>NEXT PLAY</b></a><a href="#color-solidaire">', '<a href="#box"><span>Projet précédent</span><b>My Worldwide Box</b></a><a href="#color-solidaire">')
pg = pg.replace('<a href="#nouveaux-creillois"><span>Projet précédent</span><b>Nouveaux Creillois</b></a><a href="#next-play"><span>Projet suivant</span><b>NEXT PLAY</b></a>', '<a href="#nouveaux-creillois"><span>Projet précédent</span><b>Nouveaux Creillois</b></a><a href="#box"><span>Projet suivant</span><b>My Worldwide Box</b></a>')
pg = pg.replace('<a href="#color-solidaire"><span>Projet précédent</span><b>Color’ Solidaire</b></a><a href="#nouveaux-creillois"><span>Projet suivant</span><b>Nouveaux Creillois</b></a>', '<a href="#" data-goto="perso"><span>Retour</span><b>L’accueil</b></a><a href="#nouveaux-creillois"><span>Les projets détaillés</span><b>Nouveaux Creillois</b></a>', 1) if 'p-next-play' in pg else pg
# la ligne précédente touche la nav de NEXT PLAY (dernière occurrence) : on la cible précisément
pg = pg.replace('Lancé le 22 novembre 2026', 'Lancé le 22&nbsp;novembre 2026')
a, b = pg.split('id="p-next-play"', 1)
b = b.replace('<a class="back" href="#" data-goto="projets">', '<a class="back" href="#" data-goto="perso">', 1).replace('Tous les projets</a>', 'Retour à l’accueil</a>', 1)
pg = a + 'id="p-next-play"' + b
pg = pg.replace('img/np/t-stadium.webp', 'img/ia/scene.webp')
COL = {'pink': '#F2559B', 'yellow': '#F7C531', 'blue': '#3FA7E0', 'violet': '#8C5BD6'}
pg = re.sub(r'<img class="burst" src="img/color/blob-(\w+)\.webp" alt="" style="([^"]*)">', lambda m: f'<i class="burst" aria-hidden="true" style="{m.group(2)};background:{COL[m.group(1)]}"></i>', pg)
i0 = pg.index('<article class="page np" id="p-next-play"'); i1 = pg.index('</article>', i0) + len('</article>')
import json
NPC = json.load(open('/home/claude/np/np_components.json'))
MINI = '<img class="np-mini" src="img/np/miniature.webp" alt="Miniature de DECODE, épisode 1 : NFL × Paris, 78 488 fans au Stade de France, saison 2 ?" width="1280" height="720" loading="lazy">'
npp = (H / 'np_page.html').read_text()
npp = npp.replace('{{MINIATURE}}', MINI)
for k in ['ouverture', 'decryptage']:
    npp = npp.replace('{{' + k.upper() + '}}', NPC[k])
CAR = json.load(open('/home/claude/np/carrousels.json'))
SER = [('brief', 'mardi', 'LE BRIEF', 'background:#24402F;color:#ECE6DA;box-shadow:inset 0 0 0 1px #9DB08A', 'Semaine 14&#8239;: l’actu NFL en 5&nbsp;infos'),
       ('schema', 'jeudi', 'LE SCHÉMA', 'background:#ECE6DA;color:#121A14', 'Semaine 14&#8239;: la dernière action de Buccaneers –&nbsp;Ravens'),
       ('rookie', 'dimanche', 'ROOKIE', 'background:#9DB08A;color:#121A14', 'Pourquoi un match de foot US s’arrête tout le&nbsp;temps')]
tabs = ''.join(f'<button type="button" role="tab" id="t-{k}" aria-controls="c-{k}" aria-selected="{str(k == "schema").lower()}" tabindex="{0 if k == "schema" else -1}"><span>{d}</span><i class="tag" style="{st}">{n}</i></button>' for k, d, n, st, c in SER)
pans = ''
for k, d, n, st, c in SER:
    sl = CAR[k]
    figs = ''.join(f'<figure aria-label="Slide {i} sur {len(sl)}">{x}</figure>' for i, x in enumerate(sl, 1))
    pans += (f'<div class="np-car" id="c-{k}" role="tabpanel" aria-labelledby="t-{k}"{"" if k == "schema" else " hidden"}>'
             f'<p class="np-car-cap">{c}</p><div class="np-track" tabindex="0" aria-label="Carrousel {n}">{figs}</div>'
             f'<div class="np-car-nav"><button type="button" data-dir="-1" aria-label="Slide précédente">‹</button>'
             f'<span class="np-pos" aria-live="polite">1&#8202;/&#8202;{len(sl)}</span>'
             f'<button type="button" data-dir="1" aria-label="Slide suivante">›</button></div></div>')
npp = npp.replace('{{CARROUSELS}}', f'<div class="np-tabs" role="tablist" aria-label="Les carrousels par série">{tabs}</div>{pans}')
npp = npp.replace('img/np/brief/', 'img/np/brief/')
assert '{{' not in npp
pg = pg[:i0] + npp + pg[i1:]
pg += (H / 'box_page.html').read_text()
pg += (H / 'mk_page.html').read_text()

# --- JS ---
data = (V3 / 'js_data_cards_corpus.js').read_text()
data = data.split('  // ---------- cartes + encart ----------')[0]
bx = '''    bx: {
      title: 'La fiche du projet', who: ['Qui', 'Moi, seul, pour un exercice de production du BTS'], what: ['Quoi', 'Une box voyage créée de A à Z : nom, identité, supports et packaging'], when: ['Quand', 'Début de la 1re année de BTS, en 2025'],
      obj: ['Imaginer une marque de box mensuelle crédible', 'Lui donner une identité reconnaissable et déclinable', 'Concevoir un packaging qui fasse voyager dès l’ouverture'],
      cible: 'Les amateurs de voyage qui veulent découvrir un pays depuis chez eux. <span class="todo">cible et prix à préciser</span>',
      sup: 'Logo et charte, motif de tampons, goodies (magnets, stickers, pins), affiches A4 et abribus, publications pour les réseaux sociaux, carte de visite, carte pays et recette, lettre de remerciement, flyers, packaging.',
      outils: 'Canva', todoOutils: true,
      role: 'Tout, seul : le concept, la veille, le nom, le logo, la charte, les supports, le gabarit du packaging et la fabrication du prototype.',
      res: ['Un prototype fabriqué à la main, rempli pour un premier pays : l’Angleterre', 'Une charte complète et onze supports pensés pour le lancement', 'Une offre de lancement : un cadeau pour les 100 premières commandes'],
      skills: [[1, 'Veille des box voyage existantes : contenus, prix, design'], [1, 'Nom, logo, charte et supports'], [1, 'Gabarit à plat et prototype fabriqué'], [0, 'Pas d’achat réel : prix et fournisseurs à chiffrer'], [0, 'Pas de test auprès de la cible']],
      choix: "La valise, pour que l'ouverture de la box fasse déjà voyager. Un magnet par pays, qui forme un planisphère au fil des mois, pour donner envie de rester abonné. Les tampons de passeport comme motif, pour un univers reconnaissable sans changer de charte à chaque pays.",
      refl: "Mon premier gros projet : beaucoup d'énergie sur le visuel, moins sur la cible et le prix. Aujourd'hui, je commencerais par la cible et le positionnement face aux box existantes, et je ferais relire tous les textes avant impression.",
      todo: true
    },
'''
data = data.replace("    np: {", bx + "    np: {")
data = data.replace("$('#fiche-np').innerHTML = fiche(FICHES.np);", "$('#fiche-np').innerHTML = fiche(FICHES.np);\n  $('#fiche-bx').innerHTML = fiche(FICHES.bx);")
data = data.replace("res: ['Statistiques à intégrer : vues, abonnés, rétention', 'Test YouTube contre TikTok sur l’épisode 1 : conclusion attendue en février']", "res: ['Épisode 1 publié le 22 novembre 2026 sur YouTube et TikTok, puis 3 Shorts et 2 carrousels', 'Comptes créés et habillés sur les trois réseaux : logo, bannières, bios', 'Statistiques à intégrer : vues, abonnés, rétention']")
assert "Épisode 1 publié le 22 novembre" in data
assert "fiche(FICHES.bx)" in data and "bx: {" in data
jsp = (V3 / 'js_pages.js').read_text().replace('countdown(); setInterval(countdown, 60000);', '')

t = t.replace('<!--NP_MINI-->', MINI)
t = t.replace('/*PAGES_CSS*/', css).replace('/*PAGES_HTML*/', pg)
t = t.replace('/*JS_DATA*/', data).replace('/*JS_PAGES*/', jsp)
t = t.replace('/*JS_ROUTER*/', (H / 'router.js').read_text()).replace('/*FRTYPO*/', (H / 'frtypo.js').read_text())
for ph in ['/*PAGES_CSS*/', '/*PAGES_HTML*/', '/*JS_DATA*/', '/*JS_PAGES*/', '/*JS_ROUTER*/', '/*FRTYPO*/']:
    assert ph not in t, ph
out.mkdir(parents=True, exist_ok=True)
t = t.replace('<div class="count" id="count" aria-live="polite"></div>', '')
(out / 'index.html').write_text(t)
print('ok', len(t))
