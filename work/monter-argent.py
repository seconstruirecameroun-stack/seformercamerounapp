# -*- coding: utf-8 -*-
"""
Le montage des films d-argent de KLEIN : le même que work/monter-maths.py
(plan = voix + une seconde, cinq secondes au moins, la voix part après un
souffle), avec les scènes de work/motion-argent.py.

Les voix sont dans work/video-<clé>/vo1.mp3, vo2.mp3… (hors git).

Usage :  python work/monter-argent.py argent-colonnes [autres clés…]
"""

import importlib.util
import io
import json
import os
import shutil
import sys

_ICI = os.path.dirname(os.path.abspath(__file__))


def _charger(nom, fichier):
    spec = importlib.util.spec_from_file_location(nom, os.path.join(_ICI, fichier))
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


montage = _charger('monter_maths', 'monter-maths.py')
montage.motion = _charger('motion_argent', 'motion-argent.py')

if __name__ == '__main__':
    for cle in sys.argv[1:]:
        dossier = os.path.join(_ICI, 'video-' + cle)
        manifeste = json.load(io.open(os.path.join(dossier, 'script_manifest.json'), encoding='utf-8'))
        travail = os.path.join(dossier, '.montage')
        os.makedirs(travail, exist_ok=True)
        for i in range(1, len(manifeste['blocks']) + 1):
            shutil.copyfile(os.path.join(dossier, 'vo%d.mp3' % i),
                            os.path.join(travail, '%s-%d.mp3' % (cle, i)))
        sortie = os.path.join(dossier, 'film-' + cle + '.mp4')
        secondes = montage.monter(cle, manifeste['blocks'], travail, sortie)
        print('%s  %d plans  %.1f s  %.0f Ko' % (cle, len(manifeste['blocks']), secondes,
                                                  os.path.getsize(sortie) / 1024))
