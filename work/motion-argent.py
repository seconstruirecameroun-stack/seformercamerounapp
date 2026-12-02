# -*- coding: utf-8 -*-
"""
Le mouvement des films d-argent de KLEIN (CE1) : les prix en colonnes.

Greffé sur work/motion-maths.py, qui l-est lui-même sur work/motion-texte.py :
le fond, Niba, la bande de phrase et le rendu sont les mêmes que dans tous les
films. Seule la scène est nouvelle.

  colonnes  les quatre colonnes (th, h, t, u), un prix qui s-y pose chiffre par
            chiffre, un second prix qui glisse depuis la droite — à sa place, ou
            poussé à gauche pour montrer la faute — puis, si on le demande, la
            somme qui s-écrit de droite à gauche, la colonne en cours éclairée.
            Une somme fausse se barre en rouge.

LES CHIFFRES SONT CALCULÉS, JAMAIS ÉCRITS À LA MAIN. La somme affichée est
celle des deux nombres tels qu-ils sont posés à l-écran : quand le second est
poussé d-une colonne, il vaut dix fois plus, et la somme fausse est la vraie
somme de ce qu-on voit. Le film ne peut donc pas montrer un calcul qui ne
tombe pas juste.

Usage comme bibliothèque :  from motion_argent import rendre_plan
"""

import importlib.util
import os

_ICI = os.path.dirname(os.path.abspath(__file__))


def _charger(nom, fichier):
    spec = importlib.util.spec_from_file_location(nom, os.path.join(_ICI, fichier))
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


maths = _charger('motion_maths', 'motion-maths.py')
motion = maths.motion
_doux = maths._doux
INK, INK_2, CLAY, GOLD = maths.INK, maths.INK_2, maths.CLAY, maths.GOLD
WHITE_WARM, LILAC, MINT, SKY = maths.WHITE_WARM, maths.LILAC, maths.MINT, maths.SKY
ROUGE = (214, 69, 58)
VERT = (46, 140, 87)

NOMS = ('th', 'h', 't', 'u')
CW = 120
X0 = 640 - 2 * CW
Y_TETE, Y_HAUT, Y_BAS, Y_TRAIT, Y_SOMME = 150, 232, 318, 368, 420


def centre(i):
    return X0 + i * CW + CW / 2


def colonnes_de(nombre, decale=0):
    """La colonne de chaque chiffre : alignés à droite, poussés de `decale`."""
    n = len(nombre)
    return [4 - n + j - decale for j in range(n)]


def valeur_posee(nombre, decale=0):
    """Ce que vaut le nombre tel qu-il est posé à l-écran."""
    return int(nombre) * (10 ** decale)


def resultat(haut, bas, op='+', decale=0):
    """Le résultat de ce qui est posé à l-écran."""
    a, b = valeur_posee(haut), valeur_posee(bas, decale)
    return a + b if op == '+' else a - b


def retenues(haut, bas, decale=0):
    """La retenue qui arrive dans chaque colonne, comptée depuis la droite."""
    a, b = valeur_posee(haut), valeur_posee(bas, decale)
    sortie, r = [0], 0
    for k in range(4):
        r = (a // 10 ** k % 10 + b // 10 ** k % 10 + r) // 10
        sortie.append(r)
    return sortie


def _scene_colonnes(p, par, t):
    haut = par['haut']
    bas = par.get('bas')
    op = par.get('op', '+')
    decale = par.get('decale', 0)
    suivre = par.get('suivre', False)
    depuis = par.get('depuis', 0)
    jusqua = par.get('jusqua')
    vite = par.get('vite', False) or depuis > 0
    pas = par.get('pas', 0.45)
    ts = t + 10 if vite else t
    somme = None
    if bas is not None and par.get('somme'):
        somme = str(resultat(haut, bas, op, decale))
    ncol = max(len(haut), len(bas or '') + decale, len(somme or ''))
    total = ncol if jusqua is None else jusqua
    debut_somme = 0.6 if vite else 2.8

    def quand(k):
        return debut_somme + (k - depuis) * pas

    # Les colonnes, éclairées pendant qu-on calcule la leur.
    for i in range(4):
        v = _doux((ts - (0.1 + i * 0.15)) / 0.35)
        if v > 0:
            p.rrect(X0 + i * CW + 6, Y_TETE - 34, X0 + (i + 1) * CW - 6, Y_SOMME + 46, 20,
                    fill=WHITE_WARM, alpha=150 * v)
    if somme and suivre:
        for k in range(depuis, total):
            col = 3 - k
            a0 = quand(k)
            fin_k = a0 + pas if (k < total - 1 or jusqua is None) else 99
            v = _doux((t - a0) / 0.2) * (1 - _doux((t - fin_k) / 0.2))
            if v > 0 and col >= 0:
                p.rrect(X0 + col * CW + 6, Y_TETE - 34, X0 + (col + 1) * CW - 6,
                        Y_SOMME + 46, 20, fill=GOLD, alpha=120 * v)
    for i, nom in enumerate(NOMS):
        v = _doux((ts - (0.1 + i * 0.15)) / 0.35)
        if v > 0:
            p.texte((centre(i), Y_TETE), nom, 40, INK_2, 255 * v)

    etiq = par.get('etiquettes') or []
    # Le premier nombre, chiffre par chiffre.
    for j, (ch, col) in enumerate(zip(haut, colonnes_de(haut))):
        v = _doux((ts - (0.8 + j * 0.18)) / 0.3)
        if v > 0:
            p.texte((centre(col), Y_HAUT - (1 - v) * 40), ch, 72, INK, 255 * v)
    if etiq:
        v = _doux((ts - 0.8) / 0.4)
        p.texte((X0 - 70, Y_HAUT), etiq[0], 34, CLAY, 255 * v, 'rm')

    # Le second glisse depuis la droite jusqu-à ses colonnes.
    if bas is not None:
        v = _doux((ts - 1.7) / 0.8)
        if v > 0:
            for ch, col in zip(bas, colonnes_de(bas, decale)):
                x = centre(col) + (1 - v) * 360
                p.texte((x, Y_BAS), ch, 72, ROUGE if decale else INK, 255 * min(1, v * 1.5))
            p.texte((X0 - 34, Y_BAS), '+' if op == '+' else '−', 64, INK_2, 255 * v)
            if len(etiq) > 1:
                p.texte((X0 - 70, Y_BAS), etiq[1], 34, CLAY, 255 * v, 'rm')

    if not somme:
        return
    a = _doux((ts - 2.6) / 0.3)
    if a > 0:
        p.ligne([(X0 + 10, Y_TRAIT), (X0 + 4 * CW - 10, Y_TRAIT)], INK, 5, 255 * a)
    car = retenues(haut, bas, decale) if op == '+' else [0] * 5
    for k, ch in enumerate(reversed(somme)):
        if k >= total:
            break
        col = 3 - k
        if k < depuis:
            v = 1
        elif suivre:
            v = _doux((t - quand(k)) / 0.3)
        else:
            v = _doux((ts - (debut_somme + 0.15 * k)) / 0.3)
        if v > 0 and col >= 0:
            p.texte((centre(col), Y_SOMME), ch, 72, INK, 255 * v)
            # La retenue monte en haut de la colonne suivante.
            if car[k + 1] and col >= 1:
                cx, cy = centre(col - 1) + 36, Y_HAUT - 44
                p.disque((cx, cy), 20, fill=CLAY, alpha=255 * v)
                p.texte((cx, cy), '1', 30, WHITE_WARM, 255 * v)
    if jusqua is not None:
        return
    fin = (quand(len(somme)) if suivre else debut_somme + 0.15 * len(somme)) + 0.2
    z = _doux((t - fin) / 0.35)
    if par.get('unite') and z > 0:
        p.texte((X0 + 4 * CW + 18, Y_SOMME), par['unite'], 40, INK_2, 255 * z, 'lm')
    if z > 0:
        if par.get('faux'):
            xg, xd = centre(4 - len(somme)) - 50, centre(3) + 50
            p.ligne([(xg, Y_SOMME - 40), (xd, Y_SOMME + 40)], ROUGE, 9, 255 * z)
            p.ligne([(xg, Y_SOMME + 40), (xd, Y_SOMME - 40)], ROUGE, 9, 255 * z)
        elif par.get('ok', True):
            x = X0 + 4 * CW + (120 if par.get('unite') else 60)
            p.disque((x, Y_SOMME), 30, fill=VERT, alpha=255 * z)
            p.texte((x, Y_SOMME), 'OK', 26, WHITE_WARM, 255 * z)


def _pastille(p, cx, cy, texte, taille, fond, couleur=INK, alpha=255, marge=30):
    demi = p.large(texte, taille) / 2 + marge
    p.rrect(cx - demi, cy - taille * 0.75, cx + demi, cy + taille * 0.75, taille * 0.45,
            fill=fond, alpha=alpha)
    p.texte((cx, cy), texte, taille, couleur, alpha)
    return demi


def _etiquette_prix(p, cx, cy, nom, prix, alpha=255, w=200, h=150):
    """Une étiquette de marché : un trou, le nom, le prix."""
    p.rrect(cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2, 22, fill=WHITE_WARM,
            bord=CLAY, trait=4, alpha=alpha)
    p.disque((cx, cy - h / 2 + 20), 8, fill=CLAY, alpha=alpha)
    p.texte((cx, cy - 12), nom, 34, INK_2, alpha)
    p.texte((cx, cy + 36), '%s frs' % prix, 42, INK, alpha)


def _scene_etal(p, par, t):
    """Les étiquettes du marché, puis, si on le demande, la facture."""
    objets = par['objets']
    n = len(objets)
    ecart = 240
    for i, (nom, prix) in enumerate(objets):
        v = _doux((t - (0.2 + i * 0.4)) / 0.4)
        if v > 0:
            _etiquette_prix(p, 640 + (i - (n - 1) / 2) * ecart, 220 - (1 - v) * 30, nom, prix,
                            255 * v)
    if par.get('total'):
        v = _doux((t - (0.4 + n * 0.4 + 0.4)) / 0.5)
        if v > 0:
            somme = sum(int(prix) for _, prix in objets)
            _pastille(p, 640, 420, 'bill = %d frs' % somme, 52, GOLD, INK, 255 * v)


def _scene_fois(p, par, t):
    """Le même prix plusieurs fois, puis la multiplication."""
    n, prix, nom = par['n'], par['prix'], par['objet']
    for i in range(n):
        v = _doux((t - (0.2 + i * 0.4)) / 0.4)
        if v > 0:
            _etiquette_prix(p, 640 + (i - (n - 1) / 2) * 240, 210, nom, prix, 255 * v)
    v = _doux((t - (0.4 + n * 0.4 + 0.3)) / 0.5)
    if v > 0:
        texte = '%d × %s = %d frs' % (n, prix, n * int(prix))
        _pastille(p, 640, 420, texte, 56, GOLD, INK, 255 * v)


def calcul(a, op, b):
    a, b = int(a), int(b)
    return {'+': a + b, '−': a - b, '×': a * b, '÷': a // b}[op]


def jetons_de(par):
    if par.get('calc'):
        a, op, b = par['calc']
        assert op != '÷' or int(a) % int(b) == 0
        return [str(a), op, str(b), '=', str(calcul(a, op, b))]
    return par['jetons']


def _scene_formule(p, par, t):
    """Une ligne de jetons qui arrivent un par un, puis un OK ou une croix."""
    jetons = jetons_de(par)
    taille = par.get('taille', 64)
    ops = {'+', '−', '×', '÷', '=', '<', '>'}
    larg = [p.large(j, taille) + (0 if j in ops else 64) for j in jetons]
    esp = 30
    x = 640 - (sum(larg) + esp * (len(jetons) - 1)) / 2
    y = 300
    premier = (x, x + larg[0])
    for i, (j, l) in enumerate(zip(jetons, larg)):
        v = _doux((t - (0.3 + i * 0.4)) / 0.35)
        cx = x + l / 2
        if v > 0:
            if j in ops:
                p.texte((cx, y), j, taille, INK_2, 255 * v)
            else:
                fond = GOLD if not j[0].isdigit() else WHITE_WARM
                _pastille(p, cx, y - (1 - v) * 30, j, taille, fond, INK, 255 * v, marge=32)
        x += l + esp
    fin = 0.3 + len(jetons) * 0.4 + 0.3
    z = _doux((t - fin) / 0.35)
    if z > 0 and par.get('faux'):
        # Seul le premier jeton — la réponse fausse — se barre.
        xg, xd = premier[0] - 10, premier[1] + 10
        p.ligne([(xg, y - 60), (xd, y + 60)], ROUGE, 10, 255 * z)
        p.ligne([(xg, y + 60), (xd, y - 60)], ROUGE, 10, 255 * z)
    elif z > 0 and par.get('ok'):
        p.disque((640, 430), 34, fill=VERT, alpha=255 * z)
        p.texte((640, 430), 'OK', 28, WHITE_WARM, 255 * z)


def _scene_cartes(p, par, t):
    """Des mots et leur sens, une carte par ligne."""
    cartes = par['cartes']
    n = len(cartes)
    for i, (mot, sens) in enumerate(cartes):
        y = 304 + (i - (n - 1) / 2) * 124
        v = 1 if i < par.get('deja', 0) else _doux((t - (0.3 + (i - par.get('deja', 0)) * 0.9)) / 0.45)
        if v <= 0:
            continue
        dx = (1 - v) * 80
        p.rrect(250 + dx, y - 50, 1030 + dx, y + 50, 30, fill=WHITE_WARM, alpha=235 * v)
        demi = p.large(mot, 46) / 2 + 26
        p.rrect(275 + dx, y - 34, 275 + 2 * demi + dx, y + 34, 26, fill=GOLD, alpha=255 * v)
        p.texte((275 + demi + dx, y), mot, 46, INK, 255 * v)
        p.texte((1000 + dx, y), sens, 40, INK_2, 255 * v, 'rm')


def _scene_compter(p, par, t):
    """Compter par le prix jusqu-à son argent : chaque bond est un objet."""
    argent, prix, objet = int(par['argent']), int(par['prix']), par['objet']
    n = argent // prix
    etape = par.get('etape', 0)
    _pastille(p, 330, 160, 'I have %d frs' % argent, 40, MINT, INK, 255 * _doux(t / 0.4))
    v = _doux((t - 0.4) / 0.4)
    if v > 0:
        _pastille(p, 950, 160, '1 %s = %d frs' % (objet, prix), 40, WHITE_WARM, INK, 255 * v)
    if etape < 1:
        return
    w = min(110, 960 / n - 12)
    x0 = 640 - (n * (w + 12) - 12) / 2
    for i in range(n):
        a0 = (0.2 if etape >= 2 else 0.9) + i * (0.15 if etape >= 2 else 0.55)
        v = _doux((t - a0) / 0.3)
        if v <= 0:
            continue
        x = x0 + i * (w + 12)
        y = 290 - (1 - v) * 40
        p.rrect(x, y - 44, x + w, y + 44, 18, fill=GOLD if i == n - 1 else WHITE_WARM,
                alpha=255 * v)
        p.texte((x + w / 2, y), str(prix * (i + 1)), 36 if w > 90 else 30, INK, 255 * v)
        p.disque((x + w / 2, 376), 22, fill=LILAC, alpha=255 * v)
        p.texte((x + w / 2, 376), str(i + 1), 26, INK, 255 * v)
    if etape >= 2:
        v = _doux((t - (0.4 + n * 0.15 + 0.3)) / 0.4)
        if v > 0:
            _pastille(p, 640, 460, '%d %ss' % (n, objet), 46, MINT, INK, 255 * v)


def _scene_liste(p, par, t):
    """Une liste de prix ; le plus cher, le moins cher ; puis l-ordre croissant."""
    lignes = par['lignes']
    if par.get('mode') == 'ordre':
        tri = sorted(lignes, key=lambda l: int(l[1]))
        taille = 42
        larg = [p.large(prix, taille) + 44 for _, prix in tri]
        esp = 46
        x = 640 - (sum(larg) + esp * (len(tri) - 1)) / 2
        for i, ((nom, prix), l) in enumerate(zip(tri, larg)):
            v = _doux((t - (0.3 + i * 0.45)) / 0.35)
            cx = x + l / 2
            if v > 0:
                _pastille(p, cx, 280 - (1 - v) * 30, prix, taille, WHITE_WARM, INK, 255 * v,
                          marge=22)
                p.texte((cx, 350), nom, 28, INK_2, 255 * v)
                if i:
                    p.texte((x - esp / 2, 280), '<', 40, CLAY, 255 * v)
            x += l + esp
        v = _doux((t - (0.3 + len(tri) * 0.45)) / 0.4)
        if v > 0:
            p.ligne([(260, 430), (1010, 430)], CLAY, 6, 255 * v)
            p.poly([(1010, 416), (1036, 430), (1010, 444)], fill=CLAY, alpha=255 * v)
            p.texte((640, 470), 'from smallest to biggest', 34, CLAY, 255 * v)
        return
    prix = [int(l[1]) for l in lignes]
    marques = par.get('marques', [])
    y0, h = 140, 58
    for i, (nom, pr) in enumerate(lignes):
        y = y0 + i * h
        v = _doux((t - (0.2 + i * 0.2)) / 0.35)
        if v <= 0:
            continue
        fond, note = WHITE_WARM, None
        m = _doux((t - 1.8) / 0.4)
        if 'cher' in marques and int(pr) == max(prix) and m > 0:
            fond, note = GOLD, 'most expensive'
        if 'pascher' in marques and int(pr) == min(prix) and m > 0:
            fond, note = MINT, 'cheapest'
        p.rrect(420, y - 25, 860, y + 25, 16, fill=fond, alpha=235 * v)
        p.texte((450, y), nom, 34, INK, 255 * v, 'lm')
        p.texte((830, y), '%s frs' % pr, 34, INK, 255 * v, 'rm')
        if note:
            p.texte((885, y), note, 30, CLAY, 255 * m, 'lm')


def _scene_prix2(p, par, t):
    """Le prix d-achat et le prix de vente en deux barres, puis gain ou perte."""
    cp, sp = int(par['cp']), int(par['sp'])
    haut_max, base = 210, 440
    m = max(cp, sp)
    if par.get('objet'):
        p.texte((640, 150), par['objet'], 42, INK, 255 * _doux(t / 0.4))
    barres = [(cp, 'cost price', LILAC, 520, 0.3)]
    if par.get('montrer_sp', True):
        barres.append((sp, 'selling price', SKY, 760, 1.1))
    for val, nom, coul, cx, a0 in barres:
        v = _doux((t - a0) / 0.6)
        if v <= 0:
            continue
        h = haut_max * val / m * v
        p.rrect(cx - 70, base - h, cx + 70, base, 16, fill=coul, alpha=255)
        p.texte((cx, base - h - 28), '%d frs' % val, 36, INK, 255 * v)
        p.texte((cx, base + 34), nom, 30, INK_2, 255 * v)
    if par.get('verdict'):
        v = _doux((t - 2.0) / 0.4)
        if v > 0:
            if sp > cp:
                _pastille(p, 1030, 300, 'GAIN', 52, MINT, INK, 255 * v)
            else:
                _pastille(p, 1030, 300, 'LOSS', 52, ROUGE, WHITE_WARM, 255 * v)


SCENES = {'colonnes': _scene_colonnes, 'etal': _scene_etal, 'fois': _scene_fois,
          'formule': _scene_formule, 'cartes': _scene_cartes, 'compter': _scene_compter,
          'liste': _scene_liste, 'prix2': _scene_prix2}
motion.SCENES.update({nom: maths._adapter(fn) for nom, fn in SCENES.items()})
rendre_plan = motion.rendre_plan
