# -*- coding: utf-8 -*-
"""
Les films des leçons d-argent de KLEIN (CE1), en anglais — un film par marche.

Registre des nombres (docs/charte-films.md) : tout ce qui est chiffre est
dessiné par work/motion-argent.py, jamais généré. La voix suit la langue de la
leçon : anglaise. Higgsfield ne fait que la voix ; le reste se fait ici.

Premier film : la marche 2, « putting numbers in columns ». C-est là que KLEIN
perd ses points (250 + 1300 écrit 3850, 125 + 1500 écrit 2750) : le film montre
la bonne pose, la somme qui s-écrit de droite à gauche, puis la même pose
poussée d-une colonne et la somme fausse qu-elle donne.

Usage :  python work/films-klein-argent.py
"""

import importlib.util
import io
import json
import os

_ICI = os.path.dirname(os.path.abspath(__file__))
_spec = importlib.util.spec_from_file_location('motion_argent', os.path.join(_ICI, 'motion-argent.py'))
motion_argent = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(motion_argent)

HUMEURS = ('content', 'fete', 'encourage', 'manque', 'dort')
MOTS_MAX = 14

LISTE = [['juice', '650'], ['chair', '5300'], ['pencil', '200'], ['orange', '100'],
         ['bucket', '1050'], ['book', '500']]

# (clé, titre, leçon, fil conducteur, [(voix, scène, mots affichés, humeur)])
FILMS = [
    (
        'argent-colonnes', 'Money 2: putting numbers in columns',
        'Money 2: putting numbers in columns',
        'Units under units: the same prices, straight then crooked, give two answers.',
        [
            ('To add two prices, we first write them in columns.',
             {'scene': 'colonnes', 'haut': '1300'},
             ['COLUMNS'], 'content'),
            ('Units under units, tens under tens, hundreds under hundreds.',
             {'scene': 'colonnes', 'haut': '1300', 'bas': '250'},
             ['UNITS UNDER UNITS'], 'content'),
            ('We add from the right. 1300 plus 250 makes 1550.',
             {'scene': 'colonnes', 'haut': '1300', 'bas': '250', 'somme': True,
              'suivre': True},
             ['1550'], 'fete'),
            ('Careful! If 250 moves to the left, the columns are crooked.',
             {'scene': 'colonnes', 'haut': '1300', 'bas': '250', 'decale': 1},
             ['CROOKED'], 'manque'),
            ('Crooked columns give 3800. That is wrong. Line up from the right!',
             {'scene': 'colonnes', 'haut': '1300', 'bas': '250', 'decale': 1,
              'somme': True, 'suivre': True, 'faux': True},
             ['WRONG'], 'encourage'),
        ],
    ),
    (
        'argent-mots', 'Money 1: the words of the market', 'Money 1: the words of the market',
        'Four small words, each shown on the stall before it is said.',
        [
            ('At the market, every item has a price.',
             {'scene': 'etal', 'objets': [['pen', '200'], ['book', '500'], ['ruler', '200']]},
             ['ITEM', 'PRICE'], 'content'),
            ('The bill is the total we pay for all the items.',
             {'scene': 'etal', 'objets': [['pen', '200'], ['book', '500'], ['ruler', '200']],
              'total': True},
             ['BILL'], 'content'),
            ('The amount is the money we give to the seller.',
             {'scene': 'cartes', 'cartes': [['amount', 'money we give']]},
             ['AMOUNT'], 'content'),
            ('The change, or balance, is the money we get back.',
             {'scene': 'cartes', 'cartes': [['amount', 'money we give'],
                                            ['change', 'money we get back']], 'deja': 1},
             ['CHANGE'], 'fete'),
        ],
    ),
    (
        'argent-additionner', 'Money 3: adding two prices', 'Money 3: adding two prices',
        'Column by column from the right, and a carry when a column makes ten.',
        [
            ('Start with the units: 200 plus 500 makes 700.',
             {'scene': 'colonnes', 'haut': '200', 'bas': '500', 'somme': True, 'suivre': True},
             ['700'], 'content'),
            ('Now 275 plus 150. Units: 5 plus 0 makes 5.',
             {'scene': 'colonnes', 'haut': '275', 'bas': '150', 'somme': True, 'suivre': True,
              'jusqua': 1, 'pas': 1.0},
             ['UNITS'], 'content'),
            ('Tens: 7 plus 5 makes 12. Write 2, carry 1.',
             {'scene': 'colonnes', 'haut': '275', 'bas': '150', 'somme': True, 'suivre': True,
              'depuis': 1, 'jusqua': 2, 'pas': 1.0},
             ['CARRY 1'], 'encourage'),
            ('Hundreds: 1 plus 2 plus 1 makes 4. So 275 plus 150 is 425.',
             {'scene': 'colonnes', 'haut': '275', 'bas': '150', 'somme': True, 'suivre': True,
              'depuis': 2, 'pas': 1.0},
             ['425'], 'fete'),
        ],
    ),
    (
        'argent-facture', 'Money 4: a bill of many items', 'Money 4: a bill of many items',
        'One price at a time, then the same price many times.',
        [
            ('A bill of many items: we add the prices one by one.',
             {'scene': 'etal', 'objets': [['pencil', '200'], ['sweet', '50'], ['pen', '200'],
                                          ['eraser', '100']]},
             ['ONE BY ONE'], 'content'),
            ('First, 200 plus 50 makes 250.',
             {'scene': 'colonnes', 'haut': '200', 'bas': '50', 'somme': True, 'vite': True,
              'unite': 'frs'},
             ['250'], 'content'),
            ('Then 250 plus 200 makes 450.',
             {'scene': 'colonnes', 'haut': '250', 'bas': '200', 'somme': True, 'vite': True,
              'unite': 'frs'},
             ['450'], 'content'),
            ('Last, 450 plus 100 makes 550. The bill is 550 francs.',
             {'scene': 'colonnes', 'haut': '450', 'bas': '100', 'somme': True, 'vite': True,
              'unite': 'frs'},
             ['BILL: 550'], 'fete'),
            ('Three pens at 200 francs: 3 times 200 makes 600.',
             {'scene': 'fois', 'n': 3, 'prix': '200', 'objet': 'pen'},
             ['3 × 200'], 'fete'),
        ],
    ),
    (
        'argent-monnaie', 'Money 5: the change', 'Money 5: the change',
        'The change is a taking away, and it is always smaller than the money given.',
        [
            ('The change is the amount minus the bill.',
             {'scene': 'formule', 'jetons': ['change', '=', 'amount', '−', 'bill'], 'taille': 56},
             ['CHANGE'], 'content'),
            ('You give 1000 francs. The bill is 550 francs.',
             {'scene': 'colonnes', 'haut': '1000', 'bas': '550', 'op': '−',
              'etiquettes': ['amount', 'bill']},
             ['1000 − 550'], 'content'),
            ('Take away from the right: 1000 minus 550 leaves 450.',
             {'scene': 'colonnes', 'haut': '1000', 'bas': '550', 'op': '−', 'somme': True,
              'suivre': True, 'vite': True, 'etiquettes': ['amount', 'bill'], 'unite': 'frs'},
             ['450'], 'fete'),
            ('Check: 450 is smaller than 1000. Good change!',
             {'scene': 'formule', 'jetons': ['450', '<', '1000'], 'ok': True},
             ['CHECK'], 'fete'),
            ('If your change is bigger than your money, you added. Take away!',
             {'scene': 'formule', 'jetons': ['1550', '>', '1000'], 'faux': True},
             ['TAKE AWAY'], 'manque'),
        ],
    ),
    (
        'argent-combien', 'Money 6: how many can I buy?', 'Money 6: how many can I buy?',
        'Count by the price until you reach your money: each jump is one item.',
        [
            ('With 1000 francs, how many rulers at 200 francs can I buy?',
             {'scene': 'compter', 'argent': '1000', 'prix': '200', 'objet': 'ruler'},
             ['HOW MANY?'], 'content'),
            ('Count by the price: 200, 400, 600, 800, 1000.',
             {'scene': 'compter', 'argent': '1000', 'prix': '200', 'objet': 'ruler', 'etape': 1},
             ['COUNT BY 200'], 'content'),
            ('We counted 5 times. I can buy 5 rulers.',
             {'scene': 'compter', 'argent': '1000', 'prix': '200', 'objet': 'ruler', 'etape': 2},
             ['5 RULERS'], 'fete'),
            ('Counting by the price is a division: 1000 divided by 200 is 5.',
             {'scene': 'formule', 'calc': ['1000', '÷', '200']},
             ['DIVISION'], 'content'),
            ('And 1000 divided by 100 is 10.',
             {'scene': 'formule', 'calc': ['1000', '÷', '100']},
             ['1000 ÷ 100'], 'fete'),
        ],
    ),
    (
        'argent-liste', 'Money 7: reading a price list', 'Money 7: reading a price list',
        'Biggest, smallest, in order, and how much more: four ways to read one list.',
        [
            ('A price list shows each item and its price.',
             {'scene': 'liste', 'lignes': LISTE},
             ['PRICE LIST'], 'content'),
            ('The biggest price is the most expensive: the chair, 5300 francs.',
             {'scene': 'liste', 'lignes': LISTE, 'marques': ['cher']},
             ['MOST EXPENSIVE'], 'content'),
            ('The smallest price is the cheapest: the orange, 100 francs.',
             {'scene': 'liste', 'lignes': LISTE, 'marques': ['cher', 'pascher']},
             ['CHEAPEST'], 'content'),
            ('Ascending order goes from the smallest price to the biggest.',
             {'scene': 'liste', 'lignes': LISTE, 'mode': 'ordre'},
             ['ASCENDING'], 'content'),
            ('How much more is the bucket than the juice? 1050 minus 650.',
             {'scene': 'colonnes', 'haut': '1050', 'bas': '650', 'op': '−',
              'etiquettes': ['bucket', 'juice']},
             ['HOW MUCH MORE?'], 'encourage'),
            ('1050 minus 650 leaves 400. The bucket costs 400 francs more.',
             {'scene': 'colonnes', 'haut': '1050', 'bas': '650', 'op': '−', 'somme': True,
              'suivre': True, 'vite': True, 'etiquettes': ['bucket', 'juice'], 'unite': 'frs'},
             ['400 MORE'], 'fete'),
        ],
    ),
    (
        'argent-gain', 'Money 8: cost price, selling price and gain',
        'Money 8: cost price, selling price and gain',
        'Two prices side by side: when the selling price is taller, the seller gains.',
        [
            ('The cost price is what the seller paid for the radio.',
             {'scene': 'prix2', 'cp': '3500', 'sp': '4000', 'objet': 'a radio',
              'montrer_sp': False},
             ['COST PRICE'], 'content'),
            ('The selling price is what the buyer pays him.',
             {'scene': 'prix2', 'cp': '3500', 'sp': '4000', 'objet': 'a radio'},
             ['SELLING PRICE'], 'content'),
            ('Here the selling price is bigger: there is a gain.',
             {'scene': 'prix2', 'cp': '3500', 'sp': '4000', 'objet': 'a radio', 'verdict': True},
             ['GAIN'], 'fete'),
            ('Gain is selling price minus cost price: 4000 minus 3500 is 500.',
             {'scene': 'colonnes', 'haut': '4000', 'bas': '3500', 'op': '−', 'somme': True,
              'suivre': True, 'vite': True, 'etiquettes': ['SP', 'CP'], 'unite': 'frs'},
             ['GAIN = SP − CP'], 'fete'),
        ],
    ),
    (
        'argent-perte', 'Money 9: gain or loss?', 'Money 9: gain or loss?',
        'Compare the two prices first: the taller one tells gain or loss.',
        [
            ('A bag was bought for 9000 francs and sold for 8525.',
             {'scene': 'prix2', 'cp': '9000', 'sp': '8525', 'objet': 'a bag'},
             ['CP AND SP'], 'content'),
            ('The cost price is bigger: it is a loss.',
             {'scene': 'prix2', 'cp': '9000', 'sp': '8525', 'objet': 'a bag', 'verdict': True},
             ['LOSS'], 'manque'),
            ('Loss is cost price minus selling price: 9000 minus 8525 is 475.',
             {'scene': 'colonnes', 'haut': '9000', 'bas': '8525', 'op': '−', 'somme': True,
              'suivre': True, 'vite': True, 'etiquettes': ['CP', 'SP'], 'unite': 'frs'},
             ['LOSS = CP − SP'], 'encourage'),
            ('Gain or loss? Compare the two prices first.',
             {'scene': 'cartes', 'cartes': [['SP bigger', 'gain'], ['CP bigger', 'loss']]},
             ['COMPARE FIRST'], 'fete'),
        ],
    ),
]


def verifier():
    plans = 0
    for cle, titre, lecon, fil, blocs in FILMS:
        for voix, scene, mots, humeur in blocs:
            plans += 1
            assert "'" not in voix, 'apostrophe droite : ' + voix
            assert len(voix.split()) <= MOTS_MAX, 'phrase trop longue pour un CE1 : ' + voix
            assert scene['scene'] in motion_argent.SCENES, scene['scene']
            assert humeur in HUMEURS, humeur
            assert len(mots) <= 2 and all(len(m) <= 18 and m == m.upper() for m in mots), mots
            nom = scene['scene']
            if nom == 'colonnes' and scene.get('somme'):
                op = scene.get('op', '+')
                vu = motion_argent.resultat(scene['haut'], scene['bas'], op, scene.get('decale', 0))
                vrai = motion_argent.calcul(scene['haut'], op, scene['bas'])
                assert vu >= 0, scene
                # Une somme dite juste doit l-être ; une somme dite fausse doit
                # l-être aussi, sinon le film montrerait une « faute » qui n-en
                # est pas une.
                assert (vu == vrai) != bool(scene.get('faux')), scene
                # Et ce que dit la voix est ce que montre l-écran.
                if scene.get('jusqua') is None:
                    assert str(vu) in voix, (voix, vu)
            if nom == 'formule' and scene.get('calc'):
                assert str(motion_argent.calcul(*scene['calc'])) in voix, voix
            if nom == 'formule' and len(scene.get('jetons', [])) == 3 and scene['jetons'][1] in '<>':
                a, sgn, b = scene['jetons']
                assert (int(a) < int(b)) == (sgn == '<'), scene
            if nom == 'fois':
                assert str(scene['n'] * int(scene['prix'])) in voix, voix
            if nom == 'compter':
                n = int(scene['argent']) // int(scene['prix'])
                assert int(scene['argent']) % int(scene['prix']) == 0 and n <= 10, scene
                if scene.get('etape') == 1:
                    assert all(str(int(scene['prix']) * (i + 1)) in voix for i in range(n)), voix
                if scene.get('etape') == 2:
                    assert str(n) in voix, voix
            if nom == 'liste' and scene.get('marques'):
                for nom_obj, pr in scene['lignes']:
                    if nom_obj in voix:
                        assert pr in voix, voix
            for col in motion_argent.colonnes_de(scene.get('bas') or '', scene.get('decale', 0)):
                assert 0 <= col <= 3, ('chiffre hors des colonnes', scene)
    return plans


def ecrire():
    for cle, titre, lecon, fil, blocs in FILMS:
        dossier = os.path.join(_ICI, 'video-' + cle)
        os.makedirs(dossier, exist_ok=True)
        manifeste = {
            'title': titre, 'lesson': lecon, 'registre': 'nombres et figures',
            'style': 'Fredoka et figures dessinées sur fond pastel, composé',
            'aspect_ratio': '16:9', 'language': 'en',
            'narrator': 'voix anglaise — la voix suit la langue de la leçon',
            'mascotte': 'Niba', 'through_line': fil,
            'blocks': [{'n': i + 1, 'vo_line': v, 'scene': s, 'keywords': k, 'niba': h}
                       for i, (v, s, k, h) in enumerate(blocs)],
        }
        io.open(os.path.join(dossier, 'script_manifest.json'), 'w', encoding='utf-8',
                newline='\n').write(json.dumps(manifeste, ensure_ascii=False, indent=2) + '\n')
        md = ['# %s — script verrouillé' % titre, '', 'Leçon : %s (CE1, KLEIN)' % lecon,
              'Registre : nombres. Rien n’est généré, tout est dessiné ; seule la voix vient de '
              'Higgsfield.', 'Voix : anglaise, articulation claire, débit posé.', '',
              'Fil conducteur : %s' % fil, '', '## Narration', '']
        md += ['%d. %s' % (i + 1, v) for i, (v, _, _, _) in enumerate(blocs)]
        io.open(os.path.join(dossier, 'script.md'), 'w', encoding='utf-8',
                newline='\n').write('\n'.join(md) + '\n')


if __name__ == '__main__':
    plans = verifier()
    ecrire()
    print('%d film(s) - %d plans - 0 image generee' % (len(FILMS), plans))
