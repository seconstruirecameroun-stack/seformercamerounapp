# -*- coding: utf-8 -*-
"""
Le cahier de KLEIN (CE1) photographié le 6 décembre : ICT (17 novembre au
1er décembre), fruits, repas et insectes (17 novembre). Six leçons, en
anglais, la langue de son cahier.

Ce qui est déjà en base n-est ni réécrit ni doublé ; chaque partie dit en tête
ce qu-elle laisse et ce qu-elle corrige. Les pages sont datées : la date du
cahier est gardée, sauf pour les repas, page sans date.

Usage :  python work/lecons-klein-cahier-dec06.py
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
          'work/figures-klein-cahier-dec06.py. ')
CLASSE = 'CE1'
ENFANT = 'KLEIN'

# (partie, langue)
PARTIES = [
    ('klein-dec06-1-ict.py', 'en'),
    ('klein-dec06-2-sciences.py', 'en'),
]

# Le cahier ne date pas ces leçons : la date ne sert qu-à l-ordre.
SANS_DATE = {'Meals'}

PAR_LANGUE = {}
for _partie, _langue in PARTIES:
    PAR_LANGUE.setdefault(_langue, []).extend(outils.charger(_ICI, [_partie]))
LECONS = [l for ls in PAR_LANGUE.values() for l in ls]

MATIERES = sorted({l[0] for l in LECONS})


def _fichier(matiere, langue):
    nom = (matiere.lower().replace('é', 'e').replace('è', 'e').replace(' ', '-'))
    return 'seed-klein-%s-%s-dec06.json' % (nom, langue)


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
    return outils.verifier(LECONS, MATIERES, '2026-1')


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
