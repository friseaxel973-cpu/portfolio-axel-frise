# Génère les carrousels NEXT PLAY en HTML natif (scène 1080x1350, mise à l'échelle par .npx)
import json, html

AMB = '#D4892A'; SAGE = '#9DB08A'; PAPER = '#ECE6DA'; DARK = '#131C15'
P_AMB = '#B8691E'; P_INK = '#131812'; P_GREEN = '#2B5A3B'; P_BODY = '#303B37'

def esc(s): return s

def stage(inner, cls):
    return f'<div class="npx" style="--w:1080;--h:1350"><div class="npx-stage"><div class="cs {cls}">{inner}</div></div></div>'

def logo(x=None, right=77, top=93, ink=PAPER, size=36):
    return (f'<span class="cs-logo" style="right:{right}px;top:{top}px;font-size:{size}px;color:{ink}">'
            f'NE<b>X</b>T PLAY</span>')

def tag(txt, bg, fg, x=76, y=80, size=28):
    return f'<span class="cs-tag" style="left:{x}px;top:{y}px;background:{bg};color:{fg};font-size:{size}px">{txt}</span>'

def count(n, tot=7, color='#5E6A60'):
    return f'<span class="cs-count" style="color:{color}">{n}&#8202;/&#8202;{tot}</span>'

def kick(txt, top, color='#8E9C86', x=78):
    return f'<span class="cs-kick" style="left:{x}px;top:{top}px;color:{color}">{txt}</span>'

def h(lines, top, size=124, x=70, dot=AMB, lh=.78):
    out = '<br>'.join(lines)
    if dot: out += f'<i style="color:{dot}">.</i>'
    return f'<div class="cs-h" style="left:{x}px;top:{top}px;font-size:{size}px;line-height:{lh}">{out}</div>'

def body(lines, top, size=38, x=78, color='#C4C4B8', lh=1.32, extra=''):
    return f'<p class="cs-p" style="left:{x}px;top:{top}px;font-size:{size}px;line-height:{lh};color:{color};{extra}">{"<br>".join(lines)}</p>'

def ital(lines, top, size=62, x=76, color=PAPER, lh=1.08):
    return f'<p class="cs-i" style="left:{x}px;top:{top}px;font-size:{size}px;line-height:{lh};color:{color}">{"<br>".join(lines)}</p>'

def hand(txt, x, y, size=44, color=AMB, rot=-4, extra=''):
    return f'<span class="cs-hand" style="left:{x}px;top:{y}px;font-size:{size}px;color:{color};transform:rotate({rot}deg);{extra}">{txt}</span>'

def mono(txt, x, y, size=21, color='#8E9C86', extra=''):
    return f'<span class="cs-mono" style="left:{x}px;top:{y}px;font-size:{size}px;color:{color};{extra}">{txt}</span>'

def ghost(txt, x, y, color='rgba(236,230,218,.06)'):
    return f'<span class="cs-ghost" style="left:{x}px;top:{y}px;color:{color}">{txt}</span>'

def svg(sid, inner, rough=3.2):
    f = (f'<defs><filter id="{sid}-r" x="-10%" y="-10%" width="120%" height="120%">'
         f'<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="n"/>'
         f'<feDisplacementMap in="SourceGraphic" in2="n" scale="{rough}" xChannelSelector="R" yChannelSelector="G"/></filter>'
         f'<marker id="{sid}-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">'
         f'<path d="M1 1 L8 5 L1 9" fill="none" stroke="context-stroke" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>')
    return f'<svg class="cs-svg" viewBox="0 0 1080 1350" aria-hidden="true">{f}<g filter="url(#{sid}-r)">{inner}</g></svg>'

def arrow(sid, d, color, w=7, dash=None, end=True, op=1):
    da = f' stroke-dasharray="{dash}"' if dash else ''
    me = f' marker-end="url(#{sid}-a)"' if end else ''
    return f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"{da}{me} opacity="{op}"/>'

def circ(x, y, r=17, color=PAPER, w=5, fill='none', op=1):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{color}" stroke-width="{w}" opacity="{op}"/>'

def xmark(x, y, s=15, color=SAGE, w=5, op=1):
    return (f'<path d="M{x-s} {y-s} L{x+s} {y+s} M{x+s} {y-s} L{x-s} {y+s}" stroke="{color}" stroke-width="{w}" '
            f'stroke-linecap="round" opacity="{op}"/>')

def box(x, y, w, hgt, txt, color='#5E6A60', tcolor=PAPER, size=26, bg='transparent', extra=''):
    return (f'<span class="cs-box" style="left:{x}px;top:{y}px;width:{w}px;height:{hgt}px;border-color:{color};'
            f'color:{tcolor};font-size:{size}px;background:{bg};{extra}">{txt}</span>')

# ---------------------------------------------------------------- ROOKIE
def rookie():
    S = []
    ticks = '<i class="cs-ticks t"></i><i class="cs-ticks b"></i>'
    # 1
    sid = 'rk1'
    S.append(stage(ticks + '<i class="cs-mid"></i>' + tag('ROOKIE', SAGE, DARK) + logo() +
        h(['3 HEURES'], 300, 132, dot=None) + ital(['de match.'], 436, 60) +
        '<i class="cs-bar" style="left:76px;top:540px;width:927px;height:45px"><b style="width:59px"></b></i>' +
        mono('11 MIN', 77, 600, 22) + mono('180 MIN', 0, 600, 22, extra='right:77px;left:auto') +
        h(['11 MINUTES'], 682, 132, dot=None, x=66).replace('class="cs-h"', 'class="cs-h" data-c="sage"') +
        ital(['de jeu.'], 818, 60) +
        body(['Pourquoi ça s’arrête', 'tout le temps&#8239;?'], 980, 42, color=PAPER) +
        hand('swipe →', 780, 1078, 46, rot=-5) + count(1), 'dark rk'))
    # 2
    sid = 'rk2'
    S.append(stage(ticks +
        kick('UNE ACTION', 102) + h(['4 SECONDES'], 150, 124, dot=None).replace('class="cs-h"', 'class="cs-h" data-c="sage"') +
        body(['C’est ce que dure une action, en moyenne.'], 302, 40) +
        hand('≈ 4 secondes', 405, 482, 46, rot=-2) +
        box(76, 565, 118, 55, 'SNAP') + box(487, 565, 156, 55, 'IMPACT') +
        box(858, 565, 118, 55, 'STOP', color=SAGE, tcolor=SAGE) +
        svg(sid, arrow(sid, 'M204 592 C 280 578, 380 566, 466 588', AMB, 6) +
                 arrow(sid, 'M654 592 C 720 572, 790 568, 846 590', AMB, 6)) +
        body(['Le ballon part, ça percute,', 'l’arbitre siffle.', '<span style="color:#ECE6DA">Et tout s’arrête.</span>'], 744, 42) +
        mono('Source&#8239;: étude du Wall Street Journal (2010)', 77, 1080, 19, '#5E6A60', 'letter-spacing:.06em') +
        ghost('10', 34, 1150) + ghost('20', 676, 1150) + count(2), 'dark rk'))
    # 3
    sid = 'rk3'
    S.append(stage(ticks +
        kick('LA RÈGLE', 102) + h(['LE FOOT US', 'SE JOUE ACTION', 'PAR ACTION'], 148, 104, lh=.87) +
        box(76, 522, 244, 71, '1 ACTION', size=32) +
        '<i class="cs-eq" style="left:352px;top:544px"></i>' +
        box(420, 522, 317, 71, '1 TENTATIVE', color=SAGE, tcolor=SAGE, size=32) +
        body(['En anglais, une tentative s’appelle un <span style="color:#ECE6DA">down</span>.'], 722, 38) +
        ital(['Et une équipe n’en a pas', 'beaucoup pour avancer…'], 860, 64) +
        ghost('30', 242, 1150) + ghost('40', 888, 1150) + count(3), 'dark rk'))
    # 4
    sid = 'rk4'
    S.append(stage(ticks +
        kick('LE BUT', 102) +
        h(['<span style="color:#9DB08A">4 TENTATIVES</span>', 'POUR AVANCER', 'DE 10 YARDS'], 148, 104, lh=.87) +
        '<i class="cs-panel" style="left:76px;top:520px;width:927px;height:328px"></i>' +
        svg(sid, '<path d="M330 550 V 826" stroke="#ECE6DA" stroke-width="5" stroke-dasharray="26 16" stroke-linecap="round"/>' +
            '<ellipse cx="330" cy="688" rx="30" ry="20" fill="#131C15" stroke="#ECE6DA" stroke-width="5"/>' +
            '<path d="M316 688 H 344 M322 680 V 696 M330 680 V 696 M338 680 V 696" stroke="#ECE6DA" stroke-width="3"/>' +
            arrow(sid, 'M372 687 C 500 684, 620 690, 738 686', SAGE, 5) +
            '<path d="M370 687 L384 676 M370 687 L384 699" stroke="#9DB08A" stroke-width="5" stroke-linecap="round"/>' +
            '<path d="M767 548 C 765 640, 769 740, 766 826" stroke="#D4892A" stroke-width="8" stroke-linecap="round" fill="none"/>') +
        hand('10 yards', 470, 622, 44, SAGE, rot=-1) + mono('≈ 9 MÈTRES', 506, 724, 21, '#8E9C86', 'letter-spacing:.2em') +
        mono('LIGNE DE<br>SCRIMMAGE', 102, 772, 20, PAPER, 'letter-spacing:.14em;line-height:1.3') +
        mono('À LA TÉLÉ&#8239;:<br>LA LIGNE JAUNE', 785, 772, 20, AMB, 'letter-spacing:.14em;line-height:1.3') +
        body(['<span style="color:#ECE6DA">Ligne franchie</span>&#8239;: 4 nouvelles tentatives.',
              '<span style="color:#ECE6DA">Raté</span>&#8239;: le ballon part chez l’adversaire.'], 902, 40) +
        ghost('50', 458, 1150) + count(4), 'dark rk'))
    # 5
    sid = 'rk5'
    off = ''.join(circ(x, 740, 20) for x in (225, 377, 446, 516, 586, 656, 835)) + circ(516, 811, 20)
    dfn = ''.join(xmark(x, y) for x, y in ((250, 613), (418, 642), (558, 632), (700, 642), (818, 612)))
    S.append(stage(ticks +
        kick('LA PAUSE', 102) +
        h(['<span style="color:#9DB08A">40 SECONDES</span>', 'POUR PRÉPARER', 'LA SUIVANTE'], 148, 104, lh=.87) +
        svg(sid, off + dfn +
            arrow(sid, 'M225 714 V 572 C 280 560, 320 550, 366 542', AMB, 6) +
            arrow(sid, 'M836 714 C 840 640, 800 590, 680 558', AMB, 6)) +
        hand('le plan du coach', 718, 790, 42, rot=-5) +
        body(['Le coach choisit l’action.', 'Le quarterback l’annonce à son équipe.',
              '<span style="color:#ECE6DA">Tout le monde se replace. On rejoue.</span>'], 882, 40) +
        ghost('40', 24, 1150) + ghost('30', 674, 1150) + count(5), 'dark rk'))
    # 6
    S.append(stage(ticks +
        kick('LE VRAI JEU', 102) +
        h(['LE RESTE', 'DU TEMPS,', '<span style="color:#9DB08A">ÇA RÉFLÉCHIT</span>'], 148, 104, lh=.87) +
        ital(['Chaque pause,', 'c’est un coup d’échecs.'], 536, 72) +
        body(['L’attaque choisit son plan.', 'La défense essaie de le deviner.',
              '<span style="color:#ECE6DA">L’action, c’est le moment</span>',
              '<span style="color:#ECE6DA">où on découvre qui avait raison.</span>'], 764, 38) +
        ghost('20', 242, 1150) + ghost('10', 900, 1150) + count(6), 'dark rk'))
    # 7
    S.append(stage(ticks + '<i class="cs-mid"></i>' +
        kick('ET LE NOM&#8239;?', 102) + logo() +
        h(['C’EST POUR ÇA', 'QU’ON S’APPELLE', 'NE<span style="color:#D4892A">X</span>T PLAY'], 150, 104, lh=.87) +
        ital(['Entre deux actions,', 'tout se joue.'], 488, 70) +
        body(['Ici, on t’explique la suivante.'], 684, 38) +
        '<div class="cs-save" style="top:820px;border-color:#9DB08A"><b style="color:#9DB08A">ENREGISTRE CE POST</b>'
        '<span>pour ton prochain match.</span></div>' +
        '<span class="cs-handle" style="top:1066px">@nextplay_fr</span>' + count(7), 'dark rk'))
    return S

# ---------------------------------------------------------------- LE SCHÉMA
def field(sid, state, bottom=1000):
    """state: 1 (jeu complet), 3 placement, 4 pression, 5 clé, 6 résultat"""
    fade = '#8F978A'
    g = []
    # terrain
    g.append(f'<path d="M116 440 V {bottom} M965 440 V {bottom}" stroke="#7B8074" stroke-width="5"/>')
    g.append(f'<rect x="116" y="490" width="849" height="160" fill="url(#{sid}-h)"/>')
    g.append('<path d="M116 490 H 965" stroke="#7B8074" stroke-width="5"/><path d="M116 650 H 965" stroke="#6B7064" stroke-width="5"/>')
    g.append('<path d="M116 728 H 965 M116 888 H 965" stroke="#B9B5A8" stroke-width="2"/>')
    g.append('<path d="M116 808 H 965" stroke="#7B8074" stroke-width="3" stroke-dasharray="14 10"/>')
    g.append('<path d="M490 662 V 952 M588 662 V 952" stroke="#B9B5A8" stroke-width="3" stroke-dasharray="3 14"/>')
    o = '#1E241F'
    ot = P_AMB
    def C(x, y, c=o, fill='none', op=1): g.append(circ(x, y, 17, c, 4.5, fill, op))
    xs = [(371, 610), (657, 594), (235, 673), (314, 726), (434, 728), (577, 728), (673, 720), (457, 788), (520, 788), (564, 788), (628, 788)]
    green = P_GREEN
    # routes (sous les joueurs)
    if state in (1, 5, 6):
        op = 1 if state != 6 else .45
        cb = o if state == 1 else (o if state == 5 else fade)
        g.append(arrow(sid, 'M219 806 V 612', cb if state != 6 else fade, 5, op=1 if state != 6 else .7))
        g.append(arrow(sid, 'M647 806 C 640 720, 630 650, 624 590', cb if state != 6 else fade, 5, op=1 if state != 6 else .7))
        g.append(arrow(sid, 'M698 832 C 720 760, 760 700, 750 650 C 740 610, 720 580, 708 552', cb if state != 6 else fade, 5, op=1 if state != 6 else .7))
        oc = ot if state != 6 else '#D9B48A'
        g.append(arrow(sid, 'M298 806 C 304 740, 312 680, 314 632 L 178 520', oc, 7 if state != 6 else 6, end=state != 6 and state != 1))
        if state in (1, 5, 6):
            g.append(arrow(sid, 'M314 700 L 316 632 L 240 572', green if state != 6 else '#9FB0A0', 4, '14 9'))
    if state in (1, 4, 5, 6):
        cr = green if state in (1, 4) else ('#9FB0A0' if state in (5, 6) else green)
        g.append(arrow(sid, 'M455 800 C 440 850, 420 890, 392 928', cr, 4, '14 9'))
        g.append(arrow(sid, 'M626 800 C 610 850, 590 900, 558 938', cr, 4, '14 9'))
        sc = o if state in (1, 4) else ('#9FA597' if state == 5 else '#9FA597')
        g.append(arrow(sid, 'M530 904 C 470 930, 360 930, 268 890', sc, 5))
        g.append('<path d="M470 862 L 486 876" stroke="#1E241F" stroke-width="4" stroke-linecap="round"/>' if state in (1, 4) else
                 '<path d="M470 862 L 486 876" stroke="#9FA597" stroke-width="4" stroke-linecap="round"/>')
    if state in (1, 6):
        g.append('<path d="M268 890 L 178 524" stroke="#1E241F" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>')
    # joueurs
    for x, y in xs:
        g.append(xmark(x, y, 14, green, 5))
    for x in (478, 509, 540, 571, 602):
        C(x, 826)
    C(219, 824); C(647, 826); C(698, 850); C(496, 896); C(540, 896)
    g.append(circ(298, 824, 17, ot, 4.5, '#E6C9A6'))
    if state in (1, 6):
        g.append('<ellipse cx="178" cy="524" rx="13" ry="8" fill="#4A2A16" stroke="#1E241F" stroke-width="2" transform="rotate(20 178 524)"/>')
    if state == 6:
        g.append('<path d="M178 470 C 120 470, 104 540, 140 566 C 186 596, 246 566, 238 516 C 232 486, 200 470, 170 474" fill="none" stroke="#B8691E" stroke-width="6" stroke-linecap="round"/>')
    if state == 5:
        g.append(arrow(sid, 'M370 690 C 350 680, 336 668, 326 650', P_AMB, 4))
    if state == 6:
        g.append(arrow(sid, 'M368 674 C 320 664, 280 668, 246 674', P_AMB, 4))
    if state == 3:
        g.append(arrow(sid, 'M196 908 C 210 880, 236 852, 270 832', P_AMB, 4))
    defs = (f'<defs><pattern id="{sid}-h" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">'
            f'<path d="M0 0 V 16" stroke="#C3BDB0" stroke-width="2"/></pattern></defs>')
    out = svg(sid, defs + ''.join(g), 1.8)
    lab = ''
    if state == 1: return out
    lab += '<span class="cs-enbut" style="left:748px;top:542px">EN-BUT</span>'
    lab += '<span class="cs-ghost p" style="left:794px;top:770px;font-size:46px">10</span><span class="cs-ghost p" style="left:905px;top:770px;font-size:46px">10</span>'
    if state != 1:
        lab += mono('LIGNE DE<br>SCRIMMAGE', 824, 818, 16, '#5E6359', 'letter-spacing:.12em;line-height:1.25')
        lab += mono('<b>OTTON</b>', 270, 845, 17, '#1E241F', 'letter-spacing:.06em')
        lab += mono('<b>TAMPA</b>', 286, 688, 16, P_GREEN, 'letter-spacing:.06em')
        lab += mono('<b>QB</b>', 528, 918, 16, '#1E241F')
    return out + lab

def schema():
    S = []
    P = lambda i, inner: stage(inner + count(i, color='#7E8277'), 'paper sc')
    base = lambda: tag('LE SCHÉMA', P_INK, PAPER) + logo(ink=P_INK)
    S.append(P(1, base() + kick('SEMAINE 14 · BUCCANEERS – RAVENS', 190, '#6E7268') +
        h(['7 SECONDES,', 'UN DERNIER', 'JEU'], 252, 115, dot=P_AMB, lh=.9) +
        ital(['Comment les Bucs ont battu les Ravens', 'sur l’ultime action du match.'], 600, 54, color='#2E3631') +
        '<div class="cs-fwrap" style="transform:translate(43px,339px) scale(.92);transform-origin:0 0">' + field('sc1', 1, 915) + '</div>' +
        hand('swipe →', 858, 1206, 44, P_AMB, rot=-4)))
    S.append(P(2, base() + kick('LA SITUATION', 190, '#6E7268') +
        h(['4<sup>e</sup> TENTATIVE,', '7 SECONDES'], 258, 100, dot=P_AMB, lh=.93) +
        '<div class="cs-score" style="top:482px"><div><small>QUART-TEMPS</small><b>4<sup>e</sup></b></div>'
        '<div><small>IL RESTE</small><b>0:07</b></div><div><small>SCORE</small><b>27 – 32</b></div></div>' +
        svg('sc2', '<defs><pattern id="sc2-h" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V 12" stroke="#B9B3A6" stroke-width="2"/></pattern></defs>'
            '<rect x="77" y="861" width="76" height="93" fill="url(#sc2-h)"/><rect x="926" y="861" width="76" height="93" fill="url(#sc2-h)"/>'
            '<rect x="77" y="861" width="925" height="93" fill="none" stroke="#1E241F" stroke-width="3"/>'
            '<path d="M153 861 V 954 M926 861 V 954" stroke="#1E241F" stroke-width="3"/>'
            + ''.join(f'<path d="M{153+i*77.3:.0f} 861 V 954" stroke="{"#1E241F" if i==5 else "#A6A296"}" stroke-width="{2.5 if i==5 else 2}"/>' for i in range(1, 10)) +
            '<path d="M849 846 V 956" stroke="#1E241F" stroke-width="3" stroke-dasharray="8 7"/>'
            '<ellipse cx="836" cy="907" rx="16" ry="10" fill="#4A2A16" stroke="#1E241F" stroke-width="2"/>' +
            arrow('sc2', 'M856 834 C 870 808, 900 806, 922 834', P_AMB, 5), 1.2) +
        '<span class="cs-rot" style="left:86px;top:907px">BUCCANEERS</span><span class="cs-rot r" style="left:964px;top:907px">RAVENS</span>' +
        ''.join(mono(n, 230 + i * 77.3 - 13, 968, 19, '#6E7268') for i, n in enumerate(['10', '20', '30', '40', '50', '40', '30', '20', '10'])) +
        hand('10 yards', 826, 750, 42, P_AMB, rot=-2) +
        body(['Les Bucs sont menés de 5 points.', 'Il leur faut un touchdown, rien d’autre.'], 1034, 40, color=P_BODY)))
    S.append(P(3, base() + kick('LE PLACEMENT', 190, '#6E7268') +
        h(['TOUT SE JOUE', 'DANS L’EN-BUT'], 256, 84, dot=P_AMB, lh=.93) + field('sc3', 3) +
        hand('seulement 10 yards', 392, 512, 42, P_AMB, rot=-3) + hand('Otton, le tight end', 122, 900, 44, P_AMB, rot=-5) +
        body(['Ballon sur les 10 yards.', 'L’en-but ne fait que 10 yards de fond&#8239;:', 'peu d’espace pour se démarquer.'], 1034, 40, color=P_BODY)))
    S.append(P(4, base() + kick('LA PRESSION', 190, '#6E7268') +
        h(['LA POCHE', 'CRAQUE'], 256, 84, dot=P_AMB, lh=.93) + field('sc4', 4) +
        hand('il sort à gauche', 122, 912, 42, P_AMB, rot=-4) + hand('6 sacks dans le match', 664, 900, 40, P_AMB, rot=-4) +
        body(['Plaqué 6 fois dans le match,', 'Mayfield sent encore la pression&#8239;:', 'il s’échappe par la gauche.'], 1034, 40, color=P_BODY)))
    S.append(P(5, base() + kick('LA CLÉ', 190, '#6E7268') +
        h(['OTTON SUIT', 'SON QB'], 256, 84, dot=P_AMB, lh=.93) + field('sc5', 5) +
        hand('vers le coin', 346, 524, 42, P_AMB, rot=-3) + hand('défenseur à l’intérieur', 366, 660, 40, P_AMB, rot=-3) +
        body(['Quand le QB sort de la poche,', 'ses receveurs glissent du même côté.', 'Otton prend l’extérieur de son défenseur.'], 1034, 40, color=P_BODY)))
    S.append(P(6, base() + kick('LE RÉSULTAT', 190, '#6E7268') +
        h(['PLONGEON,', 'TOUCHDOWN'], 256, 84, dot=P_AMB, lh=.93) + field('sc6', 6) +
        hand('→ touchdown', 258, 522, 44, P_AMB, rot=-2) + hand('passe basse et tendue', 366, 658, 42, P_AMB, rot=-3) +
        body(['Passe basse et tendue dans le coin.', 'Otton la capte du bout des doigts.', 'Revue à la vidéo, validée&#8239;: 33-32.'], 1034, 40, color=P_BODY)))
    S.append(P(7, base() + kick('À RETENIR', 190, '#6E7268') +
        h(['UN JEU CASSÉ', 'PEUT ENCORE', 'MARQUER'], 254, 103, dot=P_AMB, lh=.92) +
        ital(['Quand la poche craque, les receveurs', 'bougent avec leur quarterback.'], 560, 54, color='#2E3631') +
        tag('ROOKIE', P_INK, PAPER, 76, 733, 23) + mono('DIMANCHE', 248, 745, 22, '#7E8277', 'letter-spacing:.2em') +
        '<div class="cs-save p" style="top:812px"><b style="color:#B8691E">ENREGISTRE CE POST</b>'
        '<span>pour repérer le «&#8239;scramble drill&#8239;»<br>au prochain match.</span></div>' +
        '<span class="cs-handle" style="top:1172px;color:#131812">@nextplay_fr</span>'))
    return S

# ---------------------------------------------------------------- LE BRIEF
def brief():
    S = []
    G = '#244030'
    def slide(i, inner): return stage(inner + count(i, color='#7F9483'), 'green br')
    def top(photo, pos='50% 30%', h_=560):
        return (f'<div class="cs-photo" style="height:{h_}px"><img src="img/np/brief/{photo}.webp" alt="" '
                f'style="object-position:{pos}"></div>')
    def credit(txt, y=488): return mono(f'Photo&#8239;: {txt}', 0, y, 15, '#D6D2C6', f'right:77px;left:auto;letter-spacing:.06em;text-shadow:0 1px 4px rgba(0,0,0,.6)')
    def num(n, label, y=412):
        return (f'<span class="cs-num" style="top:{y}px">{n}</span>'
                f'<span class="cs-tag br" style="left:{186 if n!="1" else 186}px;top:{y+38}px">{label}</span>')
    def stat(big, small, src, y=1048):
        return (f'<i class="cs-rule" style="top:{y-24}px"></i><div class="cs-statrow" style="top:{y}px"><span class="cs-stat">{big}</span>'
                f'<span class="cs-statl">{small}</span></div>' +
                mono(f'Source&#8239;: {src}', 77, y + 168, 15, '#8FA494', 'letter-spacing:.05em'))
    base = tag('LE BRIEF', 'rgba(18,34,26,.92)', PAPER, 76, 80).replace('class="cs-tag"', 'class="cs-tag br"') + \
        '<span class="cs-logo bx" style="right:65px;top:80px">NE<b>X</b>T PLAY</span>'
    # 1 : bandeau de 5 photos
    strips = ''.join(
        f'<div class="cs-strip" style="left:{i*216}px"><img src="img/np/brief/{p}.webp" alt="" style="object-position:{pos}">'
        f'<span>{i+1}</span></div>'
        for i, (p, pos) in enumerate([('allen', '38% 40%'), ('niners', '44% 30%'), ('bengals', '72% 40%'), ('browns', '46% 40%'), ('colts', '56% 40%')]))
    S.append(slide(1, f'<div class="cs-strips">{strips}</div>' + base +
        mono('Photos&#8239;: Bills, 49ers, Bengals, Browns, Colts', 0, 440, 15, '#D6D2C6', 'right:77px;left:auto;letter-spacing:.06em') +
        kick('SEMAINE 14 · DU 10 AU 13 DÉCEMBRE', 482, '#A9B7A6') +
        h(['L’ACTU NFL', 'EN 5 INFOS'], 520, 110, dot=AMB, lh=.94) +
        ital(['Ce qu’il faut retenir, en moins d’une minute.'], 756, 46, color='#D8D3C7') +
        '<ol class="cs-list" style="top:828px">' + ''.join(f'<li><b>{n}</b>{t}</li>' for n, t in enumerate(
            ['Allen efface 17 points à Lambeau', 'Les 49ers, premiers qualifiés', 'Les Bengals font tomber les Chiefs',
             'Shedeur Sanders, 16 sur 16', 'Les Eagles n’ont pas marqué'], 1)) + '</ol>' +
        hand('swipe →', 78, 1200, 40, AMB, rot=-3)))
    data = [
        ('allen', '50% 20%', 'Buffalo Bills', '1', 'REMONTÉE', ['JOSH ALLEN', 'EFFACE', '17 POINTS'],
         ['Menés 30-13 chez les Packers,', 'les Bills enchaînent 5 touchdowns', 'de suite et gagnent 40-37.'],
         '240', 'PASSES DE TD EN SAISON RÉGULIÈRE&#8239;:<br>RECORD DES BILLS, DEVANT JIM KELLY', 'AP, CBS Sports, Fox News'),
        ('niners', '50% 35%', 'San Francisco 49ers', '2', 'PLAYOFFS', ['LES 49ERS,', 'PREMIERS', 'QUALIFIÉS'],
         ['Victoire 27-12 contre les Rams&#8239;:', 'San Francisco remporte sa division', 'à quatre matchs de la fin.'],
         '12-1', 'MEILLEUR BILAN<br>DE TOUTE LA NFL', 'ESPN, NFL.com'),
        ('bengals', '50% 30%', 'Cincinnati Bengals', '3', 'CHOC AFC', ['LES BENGALS', 'FONT TOMBER', 'LES CHIEFS'],
         ['30-20 sous la pluie de Cincinnati.', 'Kansas City (9-4) passe derrière', 'Denver (10-3) dans sa division.'],
         '3', 'BALLONS RÉCUPÉRÉS<br>PAR LA DÉFENSE DES BENGALS', 'AP, WKRC Local 12, 365Scores'),
        ('browns', '50% 35%', 'Cleveland Browns', '4', 'RECORD', ['SHEDEUR', 'SANDERS,', '16 SUR 16'],
         ['Ses 16 premières passes&#8239;: réussies.', 'Un record pour les Browns,', 'vainqueurs 27-13 de son ancien coach.'],
         '91&#8239;%', 'DE PASSES RÉUSSIES<br>SUR LE MATCH (30 SUR 33)', 'AP, ESPN, CBS Sports'),
        ('colts', '50% 30%', 'Indianapolis Colts', '5', 'CHUTE LIBRE', ['LES EAGLES', 'N’ONT PAS', 'MARQUÉ'],
         ['Battus 27-0 chez eux par les Colts,', 'une première depuis 2017.', 'Sacrés en 2025, ils tombent à 4-9.'],
         '1<sup>re</sup>', 'SAISON PERDANTE EN 6 ANS<br>POUR LE COACH NICK SIRIANNI', 'AP, Athlon Sports, ByteWire'),
    ]
    for i, (p, pos, cr, n, lab, hl, bl, big, small, src) in enumerate(data, 2):
        S.append(slide(i, top(p, pos) + base + credit(cr) + num(n, lab) +
            h(hl, 530, 90, dot=AMB, lh=.95) +
            body(bl, 826, 37, color='#D8D3C7', lh=1.3) +
            stat(big, small, src)))
    S.append(slide(7, base +
        h(['C’EST TOUT', 'POUR CETTE', 'SEMAINE'], 190, 108, dot=AMB, lh=.93) +
        tag('LE SCHÉMA', PAPER, G, 76, 550, 22) + mono('JEUDI', 300, 562, 22, '#8FA494', 'letter-spacing:.2em') +
        ital(['Le dernier jeu fou du week-end,', 'redessiné au marqueur.'], 626, 54, color='#D8D3C7') +
        '<div class="cs-save g" style="top:810px"><b style="color:#A9B7A6">ENREGISTRE CE POST</b>'
        '<span>et envoie-le au pote<br>qui s’est couché avant la fin.</span></div>' +
        '<span class="cs-handle" style="top:1166px">@nextplay_fr</span>'))
    S[-1] = S[-1].replace('class="cs-logo bx" style="right:65px;top:80px"', 'class="cs-logo" style="right:77px;top:93px;font-size:36px"')
    return S

out = {'rookie': rookie(), 'schema': schema(), 'brief': brief()}
json.dump(out, open('/home/claude/np/carrousels.json', 'w'), ensure_ascii=False)
print({k: len(v) for k, v in out.items()})
