# -*- coding: utf-8 -*-
"""
Trois envois de BRAYNE (CM1) photographiés le 30 novembre au soir : ses
cahiers de français (2 au 30 novembre), d-English Language (9 au 30 novembre)
et de mathématiques en anglais (3 au 30 novembre). Cinq parties, chacune dans
la langue de son cahier.

Chaque partie dit en tête ce qu-elle laisse (doublons, illisible), ce qu-elle
fusionne et les fautes du cahier qu-elle corrige ; toutes visent aussi les
erreurs relevées dans ses exercices corrigés.

Usage :  python work/lecons-brayne-cahier-dec01.py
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
          'work/figures-klein-cahier-nov30.py. ')
CLASSE = 'CM1'
ENFANT = 'BRAYNE'

# (partie, langue)
PARTIES = [
    ('brayne-dec01-1-francais.py', 'fr'),
    ('brayne-dec01-2-francais.py', 'fr'),
    ('brayne-dec01-3-anglais.py', 'en'),
    ('brayne-dec01-4-bases.py', 'en'),
    ('brayne-dec01-5-proportion.py', 'en'),
]

# Le cahier ne date pas ces leçons : la date ne sert qu-à l-ordre.
SANS_DATE = set()

PAR_LANGUE = {}
for _partie, _langue in PARTIES:
    for _l in outils.charger(_ICI, [_partie]):
        _lg = _langue[_l[0]] if isinstance(_langue, dict) else _langue
        PAR_LANGUE.setdefault(_lg, []).append(_l)
LECONS = [l for ls in PAR_LANGUE.values() for l in ls]

MATIERES = sorted({l[0] for l in LECONS})


def _fichier(matiere, langue):
    nom = (matiere.lower().replace('é', 'e').replace('è', 'e').replace('ç', 'c').replace(' ', '-'))
    return 'seed-brayne-%s-%s-dec01.json' % (nom, langue)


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
