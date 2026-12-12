# -*- coding: utf-8 -*-
"""
Les cahiers de KLEIN (CE1) photographiés le 29 novembre : English Language
(2 au 27 novembre), home economics et agropastoral (28 octobre au
24 novembre), social studies (30 octobre au 27 novembre). Trois parties, en
anglais, la langue de ses cahiers.

LE PÈRE A DIT : FAIRE LE MÊME TRAVAIL — garder ce qui existe, compléter avec
ce qui manque. Ce qui est déjà en base n-est ni réécrit ni doublé ; chaque
partie dit en tête ce qu-elle laisse et pourquoi. Les pages sont datées : la
date du cahier est gardée.

Les notes de lecture (ce que KLEIN a réussi ou manqué dans ses exercices)
restent hors du dépôt : work/cahier-klein-nov29-notes.md.

Usage :  python work/lecons-klein-cahier-nov29.py
"""

import importlib.util
import io
import json
import os

_ICI = os.path.dirname(os.path.abspath(__file__))
_spec = importlib.util.spec_from_file_location('cahier_outils', os.path.join(_ICI, 'cahier-outils.py'))
outils = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(outils)

FIGURE = ('Figure composée, non générée, dessinée par '
          'work/figures-klein-cahier-nov29.py. ')
CLASSE = 'CE1'
ENFANT = 'KLEIN'

# (partie, langue)
PARTIES = [
    ('klein-nov29-1-anglais.py', 'en'),
    ('klein-nov29-2-agro.py', 'en'),
    ('klein-nov29-3-social.py', 'en'),
]

# Le cahier ne date pas ces leçons : la date ne sert qu-à l-ordre.
SANS_DATE = set()

PAR_LANGUE = {}
for _partie, _langue in PARTIES:
    PAR_LANGUE.setdefault(_langue, []).extend(outils.charger(_ICI, [_partie]))
LECONS = [l for ls in PAR_LANGUE.values() for l in ls]

MATIERES = sorted({l[0] for l in LECONS})


def _fichier(matiere, langue):
    nom = (matiere.lower().replace('é', 'e').replace('è', 'e').replace(' ', '-'))
    return 'seed-klein-%s-%s-nov29.json' % (nom, langue)


def paquets():
    """La liste (matière, fichier, paquet), une par matière et par langue."""
    sortie = []
    for langue, lecons in sorted(PAR_LANGUE.items()):
        for matiere in sorted({l[0] for l in lecons}):
            p = outils.paquet(lecons, matiere, CLASSE, ENFANT, FIGURE, langue)
            for lecon in p['lecons']:
                if lecon['title'] in SANS_DATE:
                    lecon['taught_on'] = None
            sortie.append((matiere, _fichier(matiere, langue), p))
    return sortie


def verifier():
    return outils.verifier(LECONS, MATIERES, '2026-11-')


if __name__ == '__main__':
    images, items, notions, trous = verifier()
    racine = os.path.dirname(_ICI)
    for matiere, fichier, p in paquets():
        chemin = os.path.join(racine, 'app', 'seeds', fichier)
        io.open(chemin, 'w', encoding='utf-8', newline=chr(10)).write(
            json.dumps(p, ensure_ascii=False))
        print("  ['%s', '/seeds/%s']," % (matiere, fichier))

    print('%d lecons - %d notions - %d questions dont %d a trous - %d images'
          % (len(LECONS), notions, items, trous, images))
    for m, titre, chapitre, date, _r, _i, _mots, ns in sorted(LECONS, key=lambda l: (l[0], l[3])):
        print('  %-24s %s  %-52s %d notions  %2d questions'
              % (m, date, titre, len(ns), sum(len(n[5]) for n in ns)))
