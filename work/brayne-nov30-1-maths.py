# -*- coding: utf-8 -*-
# BRAYNE, cahier de mathématiques, 4 au 30 novembre 2026 — neuf leçons, en
# français. Chargé par lecons-brayne-cahier-nov30.py.
#
# DÉJÀ DANS L-APPLICATION, NON RÉÉCRIT : la remédiation du 4 novembre
# (capacités, problème des moutons et preuve par 9, pourcentage de réussite,
# partage des gains, moyenne, diagramme de Venn) porte sur des leçons déjà en
# base : « Les mesures de capacité », « Le pourcentage », « La moyenne »,
# « Les problèmes » et les leçons sur les ensembles. Ce qu-il y a manqué est
# dans les notes de lecture, hors du dépôt.
#
# LES DÉCIMAUX. Ses huit leçons sur les décimaux en base viennent de sa fiche
# anglaise et s-écrivent avec le point. Son cahier de mathématiques, lui, est
# en français et s-écrit avec la virgule : c-est ce que la maîtresse lui
# demandera en français. Les leçons ci-dessous suivent le cahier, virgule
# comprise, et ajoutent ce que la fiche n-avait pas : placer un décimal sur
# une demi-droite, et compter les décimales d-une multiplication.
#
# CORRIGÉ PAR RAPPORT AU CAHIER : l-exemple d-addition du cahier se lit mal ;
# la leçon donne le calcul juste, 19,20 + 1,45 = 20,65. Le cahier écrit
# « 65,18 ( 45,79 » : la leçon écrit 65,18 > 45,79. Chaque calcul a été refait
# à la main.

MA = 'Mathématiques'
MG = 'Mesures et grandeurs'
GE = 'Géométrie et espace'
NC = 'Nombres et calculs'
ST = 'Statistiques'

LECONS = [
    # ------------------------------------------------------- 16 novembre
    L(MA, 'Les unités de mesure de masse', MG, '2026-11-16',
      'Le gramme (g) est l’unité principale des mesures de masse. Ses multiples sont la tonne '
      '(t), le quintal (q), le kilogramme (kg), l’hectogramme (hg) et le décagramme (dag). Ses '
      'sous-multiples sont le décigramme (dg), le centigramme (cg) et le milligramme (mg). Pour '
      'convertir, on utilise le tableau de conversion : 1 q = 100 kg et 1 t = 1 000 kg.',
      'b30-masse-couv', ['le gramme', 'le kilogramme', 'la tonne'],

      N('definition',
        'Le gramme (g) est l’unité principale des mesures de masse.',
        'b30-masse-gramme', F('L’unité principale', 'le gramme', 'g'),
        ('simple', 'Toutes les autres unités de masse se construisent autour du gramme.'),
        ('visuel', 'Un trombone pèse environ un gramme.'),
        Q('Quelle est l’unité principale des mesures de masse ?', 'le gramme', 'le litre',
          'le mètre'),
        V('Le symbole du gramme est g.', True),
        T('L’unité principale des mesures de masse est le {{1}}.', 'gramme'),
        Q('Quelle grandeur mesure-t-on en grammes ?', 'la masse', 'la longueur',
          'la capacité', n=3),
        V('Le litre est l’unité principale des mesures de masse.', False, n=4,
          e='Non. Le litre mesure la capacité ; la masse se mesure en grammes.')),

      N('liste',
        'Les multiples du gramme sont la tonne (t), le quintal (q), le kilogramme (kg), '
        'l’hectogramme (hg) et le décagramme (dag).',
        'b30-masse-multiples', F('Les multiples', 't  q  kg', 'hg  dag', 'plus grands que g'),
        ('simple', 'Un multiple est plus grand que le gramme : on s’en sert pour les objets '
                   'lourds.'),
        ('pas_a_pas', 'Dans le tableau, de gauche à droite : t, q, puis une case vide, kg, hg, '
                      'dag, g.'),
        Q('Lequel est un multiple du gramme ?', 'le kilogramme', 'le milligramme',
          'le centigramme'),
        V('Le quintal est un multiple du gramme.', True),
        T('Le symbole du décagramme est {{1}}.', 'dag'),
        Q('Quel est le plus grand de ces multiples ?', 'la tonne', 'le quintal',
          'le kilogramme', n=3),
        V('Le décigramme est un multiple du gramme.', False, n=4,
          e='Non. Le décigramme est un sous-multiple : il est plus petit que le gramme.')),

      N('liste',
        'Les sous-multiples du gramme sont le décigramme (dg), le centigramme (cg) et le '
        'milligramme (mg).',
        'b30-masse-sous', F('Les sous-multiples', 'dg  cg  mg', 'plus petits que g'),
        ('simple', 'Un sous-multiple est plus petit que le gramme : pour les médicaments, par '
                   'exemple.'),
        ('pas_a_pas', 'Après le g, à droite du tableau : dg, puis cg, puis mg.'),
        Q('Lequel est un sous-multiple du gramme ?', 'le milligramme', 'le kilogramme',
          'la tonne'),
        V('Le centigramme est plus petit que le gramme.', True),
        T('Le symbole du milligramme est {{1}}.', 'mg'),
        C('Range du plus grand au plus petit.', 'g', 'dg', 'cg', 'mg'),
        Q('Quel est le plus petit ?', 'le milligramme', 'le décigramme', 'le gramme', n=4),
        V('Le milligramme est plus grand que le décigramme.', False, n=4,
          e='Non. L’ordre est g, dg, cg, mg : le milligramme est le plus petit.')),

      N('relation',
        'Pour convertir, on utilise le tableau de conversion : 1 kg = 1 000 g, 1 q = 100 kg et '
        '1 t = 1 000 kg.',
        'b30-masse-tableau', P('Conversions', ('1 kg', '1 000 g'), ('1 q', '100 kg'),
                               ('1 t', '1 000 kg')),
        ('pas_a_pas', 'Écris 1 dans la case de l’unité de départ, puis complète avec des zéros '
                      'jusqu’à l’unité d’arrivée.'),
        ('simple', 'Un sac de 100 kg de riz pèse un quintal.'),
        Q('Combien de kilogrammes y a-t-il dans un quintal ?', '100 kg', '10 kg', '1 000 kg'),
        V('1 tonne vaut 1 000 kilogrammes.', True),
        T('1 kg = {{1}} g', '1000'),
        T('3 q = {{1}} kg', '300', n=3),
        Q('Combien font 2 t en kilogrammes ?', '2 000 kg', '200 kg', '20 kg', n=4),
        V('1 quintal vaut 1 000 kilogrammes.', False, n=4,
          e='Non. 1 q = 100 kg ; c’est la tonne qui vaut 1 000 kg.')),
      ),

    # ------------------------------------------------------- 17 novembre
    L(MA, 'Le cube et son patron', GE, '2026-11-17',
      'Le cube est un solide qui a 6 faces, 12 arêtes et 8 sommets. Ses 6 faces sont des carrés '
      'identiques. Son patron est formé de 6 carrés qu’on peut plier pour fabriquer le cube.',
      'b30-cube-couv', ['6 faces', '12 arêtes', '8 sommets'],

      N('definition',
        'Le cube est un solide qui a 6 faces, 12 arêtes et 8 sommets.',
        'b30-cube-def', F('Le cube', '6 faces', '12 arêtes', '8 sommets'),
        ('simple', 'Un dé à jouer est un cube.'),
        ('pas_a_pas', 'Compte les faces : 6. Les arêtes, où deux faces se touchent : 12. Les '
                      'sommets, les coins : 8.'),
        Q('Combien de faces a un cube ?', '6', '4', '8'),
        V('Un cube a 8 sommets.', True),
        T('Un cube a {{1}} arêtes.', '12'),
        A('Relie chaque élément du cube à son nombre.', ('faces', '6'), ('arêtes', '12'),
          ('sommets', '8')),
        Q('Comment s’appellent les coins d’un cube ?', 'les sommets', 'les faces',
          'les arêtes', n=4),
        V('Un cube a 12 sommets.', False, n=4,
          e='Non. Il a 8 sommets et 12 arêtes.')),

      N('relation',
        'Les 6 faces du cube sont des carrés identiques. Son patron est formé de 6 carrés qu’on '
        'plie pour fabriquer le cube.',
        'b30-cube-patron', F('Le patron du cube', '6 carrés identiques', 'on les plie',
                             'on obtient le cube'),
        ('simple', 'Le patron, c’est le cube déplié à plat sur la feuille.'),
        ('visuel', 'Une croix de 6 carrés : on replie les bras, et la boîte se ferme.'),
        Q('Quelle forme ont les faces d’un cube ?', 'des carrés', 'des triangles',
          'des cercles'),
        V('Le patron du cube a 6 carrés.', True),
        T('Le patron d’un cube est formé de {{1}} carrés.', '6'),
        Q('Que fait-on avec un patron ?', 'on le plie pour fabriquer le solide',
          'on le colorie seulement', 'on le découpe en morceaux', n=3),
        V('Les faces d’un cube ont des tailles différentes.', False, n=4,
          e='Non. Ce sont 6 carrés identiques.')),
      ),

    # ------------------------------------------------------- 18 novembre
    L(MA, 'Lire et écrire les nombres décimaux', NC, '2026-11-18',
      'Un nombre décimal s’écrit avec une virgule, par exemple 4,5. Il a deux parties : la '
      'partie entière à gauche de la virgule et la partie décimale à droite. Pour le lire, on '
      'utilise le tableau : 5,4 se lit 5 unités 4 dixièmes ; 67,126 se lit 67 unités 126 '
      'millièmes.',
      'b30-dec-couv', ['la virgule', 'partie entière', 'partie décimale'],

      N('definition',
        'Un nombre décimal s’écrit avec une virgule. Il a deux parties : la partie entière à '
        'gauche de la virgule, la partie décimale à droite.',
        'b30-dec-parties', P('Dans 4,5', ('partie entière', '4'), ('partie décimale', '5')),
        ('simple', 'La virgule sépare les entiers et les morceaux plus petits que l’unité.'),
        ('visuel', '4,5 : le 4 est à gauche de la virgule, le 5 à droite.'),
        Q('Dans 4,5, quelle est la partie entière ?', '4', '5', '45'),
        V('La partie décimale est à droite de la virgule.', True),
        T('Dans 12,7, la partie entière est {{1}}.', '12'),
        Q('Dans 37,08, quelle est la partie décimale ?', '08', '37', '3708', n=3),
        V('La partie entière est à droite de la virgule.', False, n=4,
          e='Non. Elle est à gauche ; la partie décimale est à droite.')),

      N('relation',
        'On lit un décimal avec le tableau : 5,4 se lit 5 unités 4 dixièmes ; 67,126 se lit 67 '
        'unités 126 millièmes.',
        'b30-dec-lire', P('Lire', ('5,4', '5 u. 4 dixièmes'), ('67,126', '67 u. 126 millièmes'),
                          ('137,66', '137 u. 66 centièmes')),
        ('pas_a_pas', 'Lis la partie entière, dis « unités ». Lis la partie décimale, puis le '
                      'nom du dernier chiffre : dixièmes, centièmes ou millièmes.'),
        ('simple', 'Un chiffre après la virgule : dixièmes. Deux : centièmes. Trois : '
                   'millièmes.'),
        Q('Comment se lit 5,4 ?', '5 unités 4 dixièmes', '5 unités 4 centièmes',
          '54 unités'),
        V('67,126 se lit 67 unités 126 millièmes.', True),
        T('Cent trente-sept unités soixante-six centièmes s’écrit {{1}}.', '137,66'),
        T('Deux chiffres après la virgule, ce sont des {{1}}.', 'centièmes', n=3),
        Q('Comment écrit-on 8 unités 25 centièmes ?', '8,25', '8,025', '825', n=4),
        V('3,7 se lit 3 unités 7 centièmes.', False, n=4,
          e='Non. Un seul chiffre après la virgule : 3 unités 7 dixièmes.')),
      ),

    # ------------------------------------------------------- 19 novembre
    L(MA, 'Le pavé droit et son patron', GE, '2026-11-19',
      'Le pavé droit est un solide qui a 6 faces rectangulaires identiques deux à deux, 12 '
      'arêtes et 8 sommets. Son patron est formé de 6 rectangles, qu’on plie pour fabriquer le '
      'pavé droit.',
      'b30-pave-couv', ['6 rectangles', '12 arêtes', '8 sommets'],

      N('definition',
        'Le pavé droit est un solide qui a 6 faces rectangulaires identiques deux à deux, 12 '
        'arêtes et 8 sommets.',
        'b30-pave-def', F('Le pavé droit', '6 faces rectangulaires', 'identiques 2 à 2',
                          '12 arêtes, 8 sommets'),
        ('simple', 'Une boîte d’allumettes ou une brique est un pavé droit.'),
        ('pas_a_pas', 'Regarde la face du dessus et celle du dessous : elles sont pareilles. '
                      'Pareil pour devant et derrière, gauche et droite.'),
        Q('Quelle forme ont les faces d’un pavé droit ?', 'des rectangles', 'des triangles',
          'des cercles'),
        V('Le pavé droit a 12 arêtes.', True),
        T('Le pavé droit a {{1}} sommets.', '8'),
        Q('Lequel de ces objets est un pavé droit ?', 'une brique', 'un ballon', 'un cône',
          n=3),
        Q('Combien de faces identiques forment chaque paire ?', '2', '3', '6', n=4),
        V('Les 6 faces d’un pavé droit sont toujours des carrés.', False, n=4,
          e='Non. Ce sont des rectangles, identiques deux à deux. Le cube, lui, a 6 carrés.')),

      N('relation',
        'Le cube et le pavé droit ont tous les deux 6 faces, 12 arêtes et 8 sommets ; le patron '
        'du pavé droit a 6 rectangles, celui du cube 6 carrés.',
        'b30-pave-patron', P('Les patrons', ('cube', '6 carrés'), ('pavé droit', '6 rectangles')),
        ('simple', 'Même nombre de faces, d’arêtes et de sommets ; seule la forme des faces '
                   'change.'),
        ('visuel', 'Deux boîtes dépliées : l’une faite de carrés, l’autre de rectangles.'),
        Q('Combien de rectangles a le patron du pavé droit ?', '6', '4', '8'),
        V('Le cube et le pavé droit ont le même nombre d’arêtes.', True),
        T('Le patron du pavé droit est formé de 6 {{1}}.', 'rectangles'),
        A('Relie chaque solide à son patron.', ('cube', '6 carrés'),
          ('pavé droit', '6 rectangles')),
        Q('Qu’est-ce qui différencie le cube du pavé droit ?', 'la forme des faces',
          'le nombre de sommets', 'le nombre d’arêtes', n=4),
        V('Le pavé droit a plus de sommets que le cube.', False, n=4,
          e='Non. Tous les deux ont 8 sommets.')),
      ),

    # ------------------------------------------------------- 23 novembre
    L(MA, 'Les partages inégaux avec surplus', ST, '2026-11-23',
      'Pour résoudre un problème de partage inégal avec surplus, je procède ainsi : je fais le '
      'graphique, j’enlève le surplus, je trouve la base, je trouve la part de chacun, je '
      'vérifie. Exemple : Blaise et Patrick partagent 24 000 F, Blaise a 6 000 F de plus. '
      '24 000 − 6 000 = 18 000 ; 18 000 ÷ 2 = 9 000. Patrick a 9 000 F, Blaise 15 000 F.',
      'b30-part-couv', ['le graphique', 'le surplus', 'la base'],

      N('liste',
        'Pour un partage inégal avec surplus : 1. je fais le graphique ; 2. j’enlève le '
        'surplus ; 3. je trouve la base ; 4. je trouve la part de chacun ; 5. je vérifie.',
        'b30-part-etapes', F('Les 5 étapes', '1 le graphique', '2 enlever le surplus',
                             '3 trouver la base', '4 la part de chacun', '5 vérifier'),
        ('simple', 'Le surplus, c’est ce que l’un a de plus que l’autre. On l’enlève d’abord, '
                   'puis on partage le reste en parts égales.'),
        ('pas_a_pas', 'Dessine deux barres égales, ajoute le surplus à l’une. Enlève-le du '
                      'total, divise, rajoute-le à celui qui a plus, puis vérifie.'),
        Q('Quelle est la première étape ?', 'je fais le graphique', 'je vérifie',
          'je trouve la base'),
        V('Après avoir enlevé le surplus, je trouve la base.', True),
        T('Pour trouver la base, j’enlève d’abord le {{1}}.', 'surplus'),
        C('Range les étapes dans l’ordre.', 'je fais le graphique', 'j’enlève le surplus',
          'je trouve la base', 'je trouve la part de chacun', 'je vérifie'),
        Q('Quelle est la dernière étape ?', 'je vérifie', 'je fais le graphique',
          'j’enlève le surplus', n=4),
        V('On partage le total en deux avant d’enlever le surplus.', False, n=4,
          e='Non. On enlève d’abord le surplus, puis on partage ce qui reste.')),

      N('relation',
        'Blaise et Patrick partagent 24 000 F ; Blaise a 6 000 F de plus. 24 000 − 6 000 = '
        '18 000 ; 18 000 ÷ 2 = 9 000 : Patrick a 9 000 F, Blaise 15 000 F.',
        'b30-part-blaise', F('24 000 F à partager', '− 6 000 = 18 000', '÷ 2 = 9 000',
                             'Patrick : 9 000 F', 'Blaise : 15 000 F'),
        ('pas_a_pas', '24 000 − 6 000 = 18 000. 18 000 ÷ 2 = 9 000 : c’est la base, la part '
                      'de Patrick. Blaise : 9 000 + 6 000 = 15 000.'),
        ('simple', 'Vérifie : 15 000 + 9 000 = 24 000. Le compte est bon.'),
        Q('Quelle est la part de Patrick ?', '9 000 F', '12 000 F', '15 000 F'),
        V('Blaise reçoit 15 000 F.', True),
        T('24 000 − 6 000 = {{1}}', '18000'),
        T('La base est 18 000 ÷ 2 = {{1}}', '9000', n=3),
        Q('Comment vérifie-t-on ?', '15 000 + 9 000 = 24 000', '24 000 − 9 000 = 6 000',
          '9 000 × 2 = 15 000', n=4),
        V('Blaise reçoit 9 000 F.', False, n=4,
          e='Non. 9 000 F, c’est la base, la part de Patrick. Blaise a 9 000 + 6 000 = 15 000 F.')),

      N('relation',
        'Ali et Moussa partagent 48 billes ; Moussa en a 8 de plus. 48 − 8 = 40 ; 40 ÷ 2 = 20 : '
        'Ali a 20 billes, Moussa 28.',
        'b30-part-billes', F('48 billes', '− 8 = 40', '÷ 2 = 20', 'Ali : 20',
                             'Moussa : 28'),
        ('pas_a_pas', '48 − 8 = 40. 40 ÷ 2 = 20 : c’est la part d’Ali. Moussa : 20 + 8 = 28. '
                      'Vérifie : 28 + 20 = 48.'),
        ('histoire', 'Papa achète 12 cahiers ; Olomo en a 4 de plus qu’Abena. 12 − 4 = 8, '
                     '8 ÷ 2 = 4 : Abena a 4 cahiers, Olomo 8.'),
        Q('Combien de billes a Moussa ?', '28', '20', '24'),
        V('Ali a 20 billes.', True),
        T('48 − 8 = {{1}}', '40'),
        Q('Papa achète 12 cahiers, Olomo en a 4 de plus qu’Abena. Combien en a Abena ?', '4',
          '8', '6', n=3),
        Q('Combien de cahiers a Olomo ?', '8', '4', '12', n=4),
        V('Pour vérifier, on fait 28 + 20 = 48.', True, n=4)),
      ),

    # ------------------------------------------------------- 24 novembre
    L(MA, 'Additionner et soustraire les nombres décimaux', NC, '2026-11-24',
      'Pour additionner ou soustraire les nombres décimaux, je pose la partie entière sous la '
      'partie entière, la partie décimale sous la partie décimale et la virgule sous la '
      'virgule, en respectant les classes : centaines, dizaines, unités, dixièmes, centièmes, '
      'millièmes. Exemple : 19,20 + 1,45 = 20,65 ; 18,63 − 7,21 = 11,42.',
      'b30-add-couv', ['virgule sous virgule', '19,20 + 1,45'],

      N('definition',
        'Pour additionner ou soustraire des décimaux, je pose la virgule sous la virgule, la '
        'partie entière sous la partie entière.',
        'b30-add-regle', F('Poser l’opération', 'virgule sous virgule', 'unités sous unités',
                           'dixièmes sous dixièmes'),
        ('simple', 'Chaque chiffre reste dans sa colonne, comme les soldats en rang.'),
        ('pas_a_pas', 'Écris le premier nombre. Écris le second dessous, virgule sous virgule. '
                      'Calcule comme d’habitude, puis descends la virgule.'),
        Q('Comment pose-t-on une addition de décimaux ?', 'virgule sous virgule',
          'en alignant à gauche', 'sans virgule'),
        V('Les dixièmes se posent sous les dixièmes.', True),
        T('Je pose la virgule sous la {{1}}.', 'virgule'),
        Q('Pourquoi aligne-t-on les virgules ?', 'pour garder chaque chiffre dans sa colonne',
          'pour aller plus vite', 'pour écrire plus petit', n=3),
        V('On peut poser 1,45 en alignant le 5 sous le 0 de 19,20 sans regarder la virgule.',
          False, n=4, e='Non. On aligne d’abord les virgules ; sinon les colonnes se mélangent.')),

      N('relation',
        'Exemples : 19,20 + 1,45 = 20,65 ; 18,63 − 7,21 = 11,42.',
        'b30-add-exemples', F('Exemples', '19,20 + 1,45 = 20,65', '18,63 − 7,21 = 11,42'),
        ('pas_a_pas', '19,20 + 1,45 : 0 + 5 = 5, 2 + 4 = 6, virgule, 9 + 1 = 10, je pose 0 et '
                      'retiens 1, 1 + 1 = 2 : 20,65.'),
        ('simple', 'Vérifie une soustraction par une addition : 11,42 + 7,21 = 18,63.'),
        Q('Combien font 19,20 + 1,45 ?', '20,65', '19,65', '33,70'),
        V('18,63 − 7,21 = 11,42.', True),
        T('2,5 + 1,3 = {{1}}', '3,8'),
        T('7,85 − 2,41 = {{1}}', '5,44', n=3),
        Q('Combien font 12,40 + 3,35 ?', '15,75', '15,57', '46,75', n=4),
        V('5,6 − 2,3 = 3,9.', False, n=4, e='Non. 5,6 − 2,3 = 3,3.')),
      ),

    # ------------------------------------------------------- 25 novembre
    L(MA, 'Placer un nombre décimal sur une demi-droite', NC, '2026-11-25',
      'Pour placer un nombre décimal sur une demi-droite : 1. j’identifie la position de la '
      'partie entière ; 2. je divise l’intervalle entre les deux nombres entiers en 10 parties '
      'égales pour les dixièmes ; 3. je place le nombre décimal selon sa valeur. Exemple : 3,7 '
      'se place entre 3 et 4, sur la septième graduation.',
      'b30-droite-couv', ['la demi-droite', '3,7'],

      N('liste',
        'Pour placer un décimal : je repère la partie entière, je divise l’intervalle entre '
        'deux entiers en 10 parties égales, puis je place le nombre.',
        'b30-droite-etapes', F('Les 3 étapes', '1 la partie entière', '2 couper en 10',
                               '3 placer le nombre'),
        ('simple', 'Entre deux nombres entiers, il y a dix petits pas : ce sont les dixièmes.'),
        ('pas_a_pas', 'Pour 3,7 : trouve le 3. Coupe l’espace entre 3 et 4 en 10. Compte 7 '
                      'petits pas après le 3.'),
        Q('En combien de parties coupe-t-on l’intervalle pour les dixièmes ?', '10', '2', '100'),
        V('On commence par repérer la partie entière.', True),
        T('Je divise l’intervalle en {{1}} parties égales.', '10'),
        C('Range les étapes.', 'repérer la partie entière', 'couper l’intervalle en 10',
          'placer le nombre'),
        V('On place le nombre avant de couper l’intervalle.', False, n=4,
          e='Non. On coupe d’abord l’intervalle en 10, puis on place le nombre.')),

      N('relation',
        '3,7 se place entre 3 et 4, sur la septième graduation après le 3.',
        'b30-droite-37', P('Où placer ?', ('3,7', 'entre 3 et 4'), ('5,2', 'entre 5 et 6')),
        ('simple', '3,7 est plus grand que 3 mais plus petit que 4.'),
        ('visuel', 'Une règle : 3, puis sept petits traits, et la flèche sur 3,7.'),
        Q('Entre quels entiers se place 3,7 ?', 'entre 3 et 4', 'entre 7 et 8',
          'entre 2 et 3'),
        V('3,5 se trouve au milieu entre 3 et 4.', True),
        T('3,7 est sur la {{1}} graduation après le 3. (écris un nombre)', '7'),
        Q('Quel nombre est juste après 3,9 ?', '4', '3,10', '3,8', n=3),
        Q('Entre quels entiers se place 6,1 ?', 'entre 6 et 7', 'entre 1 et 2',
          'entre 5 et 6', n=4),
        V('3,7 se place entre 7 et 8.', False, n=4,
          e='Non. La partie entière est 3 : 3,7 est entre 3 et 4.')),
      ),

    # ------------------------------------------------------- 26 novembre
    L(MA, 'Comparer les nombres décimaux', NC, '2026-11-26',
      'Pour comparer les nombres décimaux, on compare d’abord les parties entières. En cas '
      'd’égalité, on passe à la partie décimale en comparant d’abord les dixièmes, ensuite les '
      'centièmes et enfin les millièmes. Exemples : 37,07 > 30,25 ; 65,18 > 45,79.',
      'b30-comp-couv', ['37,07 > 30,25', '< et >'],

      N('definition',
        'Pour comparer des décimaux, on compare d’abord les parties entières : 37,07 > 30,25 '
        'car 37 > 30.',
        'b30-comp-entier', F('D’abord', 'les parties entières', '37,07 > 30,25'),
        ('simple', 'La partie entière compte le plus : on la regarde en premier.'),
        ('pas_a_pas', 'Compare 37 et 30. 37 est plus grand, donc 37,07 > 30,25, même si 25 est '
                      'plus grand que 07.'),
        Q('Lequel est le plus grand ?', '37,07', '30,25'),
        V('65,18 > 45,79.', True),
        T('Je compare d’abord les parties {{1}}.', 'entières'),
        Q('Quel signe mettre ? 12,3 … 9,99', '>', '<', '=', n=3),
        V('30,25 > 37,07 parce que 25 est plus grand que 07.', False, n=4,
          e='Non. On compare d’abord 37 et 30 : 37,07 > 30,25.')),

      N('relation',
        'Si les parties entières sont égales, on compare les dixièmes, puis les centièmes, puis '
        'les millièmes : 4,52 > 4,38 car 5 dixièmes > 3 dixièmes.',
        'b30-comp-decimale', F('En cas d’égalité', 'les dixièmes', 'puis les centièmes',
                               'puis les millièmes'),
        ('pas_a_pas', '4,52 et 4,38 : 4 = 4. Les dixièmes : 5 et 3. 5 > 3, donc 4,52 > 4,38.'),
        ('simple', 'On avance chiffre par chiffre, de gauche à droite, jusqu’à trouver une '
                   'différence.'),
        Q('Lequel est le plus grand ?', '4,52', '4,38'),
        V('2,5 > 2,05.', True),
        T('Après les dixièmes, on compare les {{1}}.', 'centièmes'),
        Q('Quel signe mettre ? 7,46 … 7,49', '<', '>', '=', n=3),
        Q('Range du plus petit au plus grand : 3,4 ; 3,04 ; 3,45', '3,04 ; 3,4 ; 3,45',
          '3,4 ; 3,04 ; 3,45', '3,45 ; 3,4 ; 3,04', n=4),
        V('2,05 > 2,5 parce que 05 a plus de chiffres.', False, n=4,
          e='Non. On compare les dixièmes : 0 et 5. 2,5 est le plus grand.')),
      ),

    # ------------------------------------------------------- 30 novembre
    L(MA, 'La multiplication des nombres décimaux', NC, '2026-11-30',
      'La multiplication des nombres décimaux se fait exactement comme celle des nombres '
      'entiers. On effectue le calcul sans tenir compte de la virgule, puis on compte le nombre '
      'de chiffres après la virgule dans le multiplicande et le multiplicateur, et on place la '
      'virgule dans le résultat. Exemple : 2,34 × 2,12 = 4,9608.',
      'b30-mult-couv', ['2,34 × 2,12', 'compter les décimales'],

      N('definition',
        'On multiplie les décimaux comme des entiers, sans tenir compte de la virgule, puis on '
        'place la virgule dans le résultat.',
        'b30-mult-regle', F('Multiplier', 'comme des entiers', 'sans la virgule',
                            'puis placer la virgule'),
        ('simple', 'On oublie la virgule pendant le calcul, et on la remet à la fin.'),
        ('pas_a_pas', '2,34 × 2,12 : calcule 234 × 212 = 49 608. Puis place la virgule.'),
        Q('Comment multiplie-t-on des décimaux ?', 'comme des entiers, puis on place la virgule',
          'en ajoutant les virgules', 'on ne peut pas'),
        V('On calcule d’abord sans tenir compte de la virgule.', True),
        T('On multiplie les décimaux comme des nombres {{1}}.', 'entiers'),
        Q('Pour 2,34 × 2,12, quel calcul fait-on d’abord ?', '234 × 212', '2 × 2',
          '34 × 12', n=3),
        V('Dans une multiplication, on aligne les virgules comme dans une addition.', False,
          n=4, e='Non. On calcule sans la virgule et on la place à la fin.')),

      N('relation',
        'On compte les chiffres après la virgule dans les deux nombres : 2,34 × 2,12 en a 2 + 2 '
        '= 4, donc 49 608 devient 4,9608.',
        'b30-mult-compter', P('Les décimales', ('2,34', '2 chiffres'), ('2,12', '2 chiffres'),
                              ('résultat', '4 chiffres')),
        ('pas_a_pas', 'Compte : 2 après la virgule dans 2,34, 2 dans 2,12 : 4. Dans 49 608, '
                      'compte 4 chiffres en partant de la droite et place la virgule : 4,9608.'),
        ('simple', 'Autant de chiffres après la virgule au résultat que dans les deux nombres '
                   'réunis.'),
        Q('Combien de chiffres après la virgule dans 2,34 × 2,12 ?', '4', '2', '3'),
        V('2,34 × 2,12 = 4,9608.', True),
        T('0,5 × 3 = {{1}}', '1,5'),
        T('1,2 × 0,3 = {{1}}', '0,36', n=3),
        Q('Combien font 2,5 × 1,5 ?', '3,75', '37,5', '0,375', n=4),
        V('1,2 × 0,3 = 3,6.', False, n=4,
          e='Non. 12 × 3 = 36 et il faut 2 chiffres après la virgule : 0,36.')),
      ),
]
