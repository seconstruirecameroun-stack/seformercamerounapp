# -*- coding: utf-8 -*-
# BRAYNE, cahier de français, 16 au 30 novembre 2026 — onze leçons, en
# français.
#
# DÉJÀ DANS L-APPLICATION, NON RÉÉCRIT : « La structure d’une phrase » (18
# novembre) dit la même chose que « La phrase simple et la phrase complexe »
# (un verbe conjugué / plusieurs verbes conjugués) : elle n-apporte rien de
# plus et n-est pas reprise. « Midi a sonné » relève de « À et a », déjà en
# base : il est travaillé dans une notion de « Et ou est » (l-astuce du passé :
# est → était, a → avait), sans refaire la leçon.
#
# PAS DES LEÇONS : le plan de rédaction (titre, introduction, corps du devoir,
# conclusion) et l-évaluation corrigée. Les erreurs de l-évaluation sont
# reprises dans les questions : « midi a sonné » ; « je suis allée » (passé
# composé) ; « fut » et « vous allumâtes » (passé simple) ; « étaient venus »
# (plus-que-parfait) ; « vous avez aimé » (passé composé).
#
# CORRIGÉ PAR RAPPORT AU CAHIER :
# - Le 16 et le 30 novembre, le cahier écrit « l’imparfait » au lieu de
#   « l’impératif ». Les leçons disent l’impératif, et une notion oppose
#   l’impératif (mode des ordres, sans sujet) à l’imparfait (temps de
#   l’indicatif, avec un sujet).
# - « La 2e personne du singulier ne prend pas de s » : vrai pour les verbes
#   en -er (mange, chante) et pour aller (va), avoir (aie), mais pas pour
#   finis, choisis, vends. La leçon le précise.
# - « Les pronoms personnels ne s’utilisent pas à l’impératif » : c’est le
#   pronom SUJET qu’on n’écrit pas. La leçon dit « sans pronom sujet ».
# - Impératif présent de manger : « mange », pas « manges ». Impératif passé :
#   « aie mangé », « aie pris », pas « aes / aies ».
# - L’histoire : le développement se raconte à la 1re ou à la 3e personne
#   (pas la 2e).
# - La fable : la situation finale présente la fin de la fable (le cahier dit
#   « du conte »).
# - Les conjonctions : « ni la dictée ni l’histoire », sans virgule.
# - Le nom propre de l’exemple sur « ses » (peut-être la maîtresse) est
#   remplacé par « la maîtresse ».
#
# DATES : la page de ponctuation n-est pas datée ; elle suit la leçon du 18
# novembre (même titre « La structure d’une phrase ») et la page du 19 porte en
# haut son exemple des deux-points : elle prend le 18 novembre.
# Les cinq mots difficiles de la lecture p. 52 sont lisibles : petite leçon de
# vocabulaire. Le titre du texte, incertain, n-est pas repris.

FR = 'Français'
CONJ = 'Conjugaison'
VOC = 'Vocabulaire'
GRAM = 'Grammaire'
ORTHO = 'Orthographe'
PROD = 'Production d’écrits'
LECT = 'Lecture'

LECONS = [
    # ------------------------------------------------------- 16 novembre
    L(FR, 'Le mode impératif : les généralités', CONJ, '2026-11-16',
      'L’impératif est un mode de conjugaison qui sert à donner un ordre, une recommandation ou '
      'un conseil. Il n’a que deux temps : l’impératif présent et l’impératif passé. Il se '
      'conjugue à trois personnes seulement, tu, nous, vous, sans pronom sujet. Aux verbes en '
      '-er, la 2e personne du singulier ne prend pas de s : mange. L’impératif n’est pas '
      'l’imparfait.',
      'b41b-imp-couv', ['un ordre', 'un conseil', 'tu, nous, vous'],

      N('definition',
        'L’impératif est un mode de conjugaison : il sert à donner un ordre, une recommandation '
        'ou un conseil. Exemple : Finis ton devoir.',
        'b41b-imp-def', F('Le mode impératif', 'un ordre', 'une recommandation', 'un conseil'),
        ('simple', 'Quand la maman dit « Range ta chambre ! », elle parle à l’impératif.'),
        ('visuel', 'Un panneau qui dit « Ralentissez ! » donne un ordre : c’est l’impératif.'),
        Q('À quoi sert le mode impératif ?', 'à donner un ordre ou un conseil',
          'à raconter le passé', 'à poser une question'),
        V('L’impératif peut exprimer un conseil.', True),
        T('L’impératif est un {{1}} de conjugaison.', 'mode'),
        Q('Quelle phrase est à l’impératif ?', 'Finis ton devoir.',
          'Tu finissais ton devoir.', 'Il finit son devoir.', n=3),
        Q('« Mange tes légumes ! » Cette phrase exprime…', 'un ordre ou un conseil',
          'une question', 'un souvenir', n=4),
        V('L’impératif sert à raconter une histoire au passé.', False, n=4,
          e='Non. L’impératif sert à donner un ordre, une recommandation ou un conseil.')),

      N('relation',
        'Ne confonds pas : l’impératif est un mode, celui des ordres, sans sujet (chante !). '
        'L’imparfait est un temps de l’indicatif, avec un sujet (tu chantais).',
        'b41b-imp-imparfait', P('Ne pas confondre', ('impératif', 'chante !'),
                                ('imparfait', 'tu chantais')),
        ('simple', 'Les deux mots commencent par « im », mais ils ne disent pas la même chose.'),
        ('pas_a_pas', 'Cherche le sujet. Pas de sujet et un ordre : impératif. Un sujet et une '
                      'terminaison en -ais : imparfait.'),
        Q('« Chante ! » est conjugué à…', 'l’impératif', 'l’imparfait', 'le futur'),
        V('L’imparfait est un temps du mode indicatif.', True),
        T('« Va au marché ! » est à l’{{1}}.', 'impératif'),
        Q('Dans « Tu allais à l’école », allais est à…', 'l’imparfait', 'l’impératif',
          'le futur simple', n=3),
        V('L’impératif et l’imparfait, c’est la même chose.', False, n=4,
          e='Non. L’impératif est le mode des ordres ; l’imparfait est un temps de '
            'l’indicatif : tu chantais.'),
        Q('Laquelle est à l’imparfait ?', 'nous chantions', 'chantons', 'chantez', n=4)),

      N('liste',
        'L’impératif n’a que deux temps : l’impératif présent (chante) et l’impératif passé '
        '(aie chanté).',
        'b41b-imp-temps', F('Deux temps', 'l’impératif présent : chante',
                            'l’impératif passé : aie chanté'),
        ('simple', 'L’indicatif a beaucoup de temps ; l’impératif n’en a que deux.'),
        ('visuel', 'Deux tiroirs seulement : le présent et le passé.'),
        Q('Combien de temps a le mode impératif ?', 'deux', 'trois', 'huit'),
        V('L’impératif passé est un temps du mode impératif.', True),
        T('L’impératif a deux temps : le présent et le {{1}}.', 'passé'),
        Q('Lequel n’est pas un temps de l’impératif ?', 'l’imparfait', 'le présent',
          'le passé', n=3),
        V('L’impératif a un futur.', False, n=4,
          e='Non. Il n’a que deux temps : le présent et le passé.')),

      N('liste',
        'L’impératif se conjugue à trois personnes seulement : tu, nous et vous. On n’écrit pas '
        'le pronom sujet : chante, chantons, chantez.',
        'b41b-imp-personnes', F('Trois personnes', 'tu : chante', 'nous : chantons',
                                'vous : chantez', 'sans pronom sujet'),
        ('simple', 'On donne un ordre à quelqu’un qui est là : toi, nous ou vous.'),
        ('pas_a_pas', 'Nous chantons, on enlève nous : chantons ! Voilà l’impératif.'),
        Q('À quelle personne ne conjugue-t-on pas l’impératif ?', 'il', 'tu', 'nous', 'vous'),
        V('À l’impératif, on n’écrit pas le pronom sujet.', True),
        T('L’impératif se conjugue à {{1}} personnes.', 'trois'),
        Q('Quelle forme est à l’impératif ?', 'chantons', 'nous chantons', 'ils chantent',
          n=3),
        V('« Nous chantons » est à l’impératif.', False, n=4,
          e='Non. Il y a le pronom nous : c’est l’indicatif présent. À l’impératif : '
            'chantons.'),
        Q('Combien de personnes a l’impératif ?', 'trois', 'six', 'une', n=4)),

      N('relation',
        'Aux verbes en -er, la 2e personne du singulier ne prend pas de s : tu manges, mais '
        'mange ! Les verbes comme finir ou vendre le gardent : finis, vends.',
        'b41b-imp-sans-s', P('Avec ou sans s', ('tu manges', 'mange !'),
                             ('tu chantes', 'chante !'), ('tu finis', 'finis !')),
        ('simple', 'Verbe en -er à l’impératif : on retire le s. Mange, chante, danse.'),
        ('pas_a_pas', 'Le verbe finit en -er ? Pas de s. Il finit autrement, comme finir ? '
                      'On garde le s.'),
        Q('Écris « tu manges » à l’impératif.', 'mange', 'manges', 'mangé'),
        V('À l’impératif, on écrit « mange » sans s.', True),
        T('Tu chantes. À l’impératif : {{1}} !', 'chante'),
        Q('Quelle phrase est bien écrite ?', 'Mange ta banane.', 'Manges ta banane.',
          'Tu mange ta banane.', n=3),
        V('À l’impératif, « finis » garde son s.', True, n=4,
          e='Oui. Finir est du 2e groupe : seuls les verbes en -er perdent le s.'),
        V('« Manges ton repas ! » est bien écrit.', False, n=4,
          e='Non. Verbe en -er à l’impératif : mange, sans s.')),
      ),

    # ------------------------------------------------------- 17 novembre
    L(FR, 'Les homographes', VOC, '2026-11-17',
      'Les homographes sont des homonymes qui s’écrivent de la même manière mais qui n’ont pas '
      'le même sens. Exemples : l’avocat est un fruit, mais aussi un métier ; l’orange est un '
      'fruit, mais aussi une couleur. C’est la phrase qui dit quel sens choisir.',
      'b41b-hg-couv', ['avocat', 'orange', 'même écriture'],

      N('definition',
        'Les homographes sont des homonymes qui s’écrivent de la même manière mais qui n’ont '
        'pas le même sens.',
        'b41b-hg-def', F('Les homographes', 'même écriture', 'sens différent'),
        ('simple', 'Homo veut dire pareil, graphe veut dire écrire : écrits pareil.'),
        ('visuel', 'Le même mot avocat, deux images : un fruit vert et un homme en robe noire.'),
        Q('Que sont les homographes ?', 'des mots écrits pareil, de sens différent',
          'des mots de sens contraire', 'des mots de même sens'),
        V('Les homographes s’écrivent de la même manière.', True),
        T('Les homographes sont des {{1}} qui s’écrivent de la même manière.', 'homonymes'),
        Q('Lequel est un couple d’homographes ?', 'avocat (fruit) et avocat (métier)',
          'père (papa) et paire (deux)', 'bruit et silence', n=3),
        V('« Père » et « paire » sont des homographes.', False, n=4,
          e='Non. Ils se prononcent pareil mais ne s’écrivent pas pareil : ce ne sont pas des '
            'homographes.'),
        V('Deux homographes ont toujours le même sens.', False, n=4,
          e='Non. Ils s’écrivent pareil, mais leur sens est différent.')),

      N('liste',
        'Exemples : l’avocat est un fruit et un métier ; l’orange est un fruit et une couleur. '
        'C’est la phrase qui dit quel sens choisir.',
        'b41b-hg-exemples', P('Deux sens', ('avocat', 'fruit / métier'),
                              ('orange', 'fruit / couleur')),
        ('simple', 'Lis toute la phrase : elle te dit de quel avocat on parle.'),
        ('histoire', 'L’avocat a défendu son client au tribunal, puis il a mangé un avocat à '
                     'midi.'),
        Q('Dans « L’avocat défend son client », avocat est…', 'un métier', 'un fruit',
          'une couleur'),
        V('Le mot orange peut être une couleur ou un fruit.', True),
        T('L’avocat est un fruit, mais aussi un {{1}}.', 'métier'),
        A('Relie chaque phrase au sens du mot.', ('Je mange un avocat.', 'un fruit'),
          ('Sa robe est orange.', 'une couleur'), ('L’avocat parle au juge.', 'un métier')),
        Q('« Je bois le jus d’une orange. » Ici, orange est…', 'un fruit', 'une couleur',
          'un métier', n=4),
        V('Dans « Sa robe est orange », orange est un fruit.', False, n=4,
          e='Non. Ici, orange est une couleur.')),
      ),

    # ------------------------------------------------------- 18 novembre
    L(FR, 'Le point-virgule et les deux-points', ORTHO, '2026-11-18',
      'Le point-virgule (;) sépare une longue phrase en deux parties ; il marque une pause plus '
      'longue que la virgule. Les deux-points (:) annoncent une liste ou les paroles d’une '
      'personne. Exemple : Les leçons étudiées en classe sont : les maths, le français, les '
      'sciences.',
      'b41b-ponc-couv', ['le point-virgule', 'les deux-points', 'une liste'],

      N('definition',
        'Le point-virgule (;) sépare une longue phrase en deux parties. Il marque une longue '
        'pause. Exemple : L’école est construite de parpaings ; elle est solide.',
        'b41b-ponc-pv', F('Le point-virgule ;', 'sépare une longue phrase',
                          'une pause plus longue', 'que la virgule'),
        ('simple', 'Un point en haut, une virgule en bas : on s’arrête un peu plus longtemps '
                   'qu’à la virgule.'),
        ('pas_a_pas', 'L’école est en parpaings ; elle est solide. Deux idées liées, une '
                      'pause entre elles.'),
        Q('Quel signe est le point-virgule ?', ';', ':', ','),
        V('Le point-virgule marque une pause.', True),
        T('Le signe « ; » s’appelle le point-{{1}}.', 'virgule'),
        Q('Le point-virgule marque une pause…', 'plus longue que la virgule',
          'plus courte que la virgule', 'qui finit tout le texte', n=3),
        V('Le point-virgule annonce les paroles d’une personne.', False, n=4,
          e='Non. Ce sont les deux-points qui les annoncent.'),
        Q('Quel signe sépare une longue phrase en deux parties ?', 'le point-virgule',
          'les deux-points', 'le point d’interrogation', n=4)),

      N('definition',
        'Les deux-points (:) annoncent une liste ou les paroles d’une personne. Exemple : Les '
        'leçons étudiées en classe sont : les maths, le français, les sciences.',
        'b41b-ponc-dp', F('Les deux-points :', 'une liste', 'les paroles d’une personne'),
        ('simple', 'Deux points l’un sur l’autre : attention, la suite arrive !'),
        ('visuel', 'Maman a dit : « Viens manger. » Les deux-points ouvrent la porte aux '
                   'paroles.'),
        Q('Que peuvent annoncer les deux-points ?', 'une liste', 'la fin du texte',
          'une question'),
        V('Les deux-points peuvent annoncer les paroles d’une personne.', True),
        T('Les {{1}} annoncent une liste.', 'deux-points'),
        Q('Dans quelle phrase les deux-points sont-ils bien placés ?',
          'J’achète : du riz, du sel, du sucre.', 'J’achète du riz : du sel.',
          ': J’achète du riz et du sel.', n=3),
        A('Relie chaque signe à son rôle.', (';', 'une longue pause'),
          (':', 'annonce une liste')),
        V('« Les leçons sont : les maths, le français » : les deux-points annoncent une liste.',
          True, n=4),
        Q('Quel signe annonce une liste ?', 'les deux-points', 'le point-virgule', 'le point',
          n=4)),
      ),

    # ------------------------------------------------------- 19 novembre
    L(FR, 'Écrire une histoire', PROD, '2026-11-19',
      'L’histoire est un texte narratif qui raconte des événements, réels ou non, au passé. '
      'Elle s’écrit en trois parties : l’introduction présente les personnages, le lieu, le '
      'temps et l’événement ; le développement, ou corps du devoir, raconte les actions dans '
      'l’ordre chronologique ; la conclusion présente la fin, heureuse ou malheureuse.',
      'b41b-hist-couv', ['l’introduction', 'le développement', 'la conclusion'],

      N('definition',
        'L’histoire est un texte narratif qui raconte des événements, réels ou non, au passé.',
        'b41b-hist-def', F('L’histoire', 'un texte narratif', 'des événements réels ou non',
                           'racontés au passé'),
        ('simple', 'Raconter ta journée au marché d’hier, c’est raconter une histoire.'),
        ('visuel', 'Un livre ouvert, et des verbes au passé : il partit, il marcha, il vit.'),
        Q('À quel temps raconte-t-on une histoire ?', 'au passé', 'au futur', 'à l’impératif'),
        V('L’histoire est un texte narratif.', True),
        T('L’histoire raconte des événements au {{1}}.', 'passé'),
        Q('Les événements d’une histoire sont…', 'réels ou non', 'toujours réels',
          'toujours inventés', n=3),
        V('Une histoire ne peut raconter que des choses vraies.', False, n=4,
          e='Non. Les événements peuvent être réels ou non.')),

      N('liste',
        'L’histoire s’écrit en trois parties principales : l’introduction, le développement (ou '
        'corps du devoir) et la conclusion.',
        'b41b-hist-parties', F('Trois parties', '1. l’introduction', '2. le développement',
                               '3. la conclusion'),
        ('simple', 'Un début, un milieu, une fin : comme une journée, du matin au soir.'),
        ('pas_a_pas', 'Avant d’écrire, fais ton plan : titre, introduction, corps du devoir, '
                      'conclusion.'),
        Q('Combien de parties principales a une histoire ?', 'trois', 'deux', 'cinq'),
        V('Le développement s’appelle aussi le corps du devoir.', True),
        T('Les trois parties : l’introduction, le développement et la {{1}}.', 'conclusion'),
        C('Range les parties de l’histoire.', 'l’introduction', 'le développement',
          'la conclusion'),
        Q('Quelle partie vient en premier ?', 'l’introduction', 'la conclusion',
          'le développement', n=4),
        V('La conclusion se place au début de l’histoire.', False, n=4,
          e='Non. Elle vient à la fin.')),

      N('definition',
        'L’introduction présente les personnages, le lieu, le temps et l’événement à raconter.',
        'b41b-hist-intro', F('L’introduction', 'les personnages', 'le lieu', 'le temps',
                             'l’événement à raconter'),
        ('simple', 'L’introduction répond à : qui ? où ? quand ? et que va-t-il se passer ?'),
        ('histoire', 'Un matin, au marché, Ali chercha sa sœur : on sait qui, où et quand.'),
        Q('Que présente l’introduction ?', 'les personnages, le lieu, le temps',
          'la fin de l’histoire', 'la morale'),
        V('L’introduction présente le lieu de l’histoire.', True),
        T('L’introduction présente les personnages, le {{1}} et le temps.', 'lieu'),
        Q('« Un matin, au marché, Ali… » Cette phrase vient de…', 'l’introduction',
          'la conclusion', 'le titre', n=3),
        V('L’introduction raconte la fin de l’histoire.', False, n=4,
          e='Non. Elle présente les personnages, le lieu, le temps et l’événement.')),

      N('relation',
        'Le développement raconte les actions dans l’ordre chronologique, à la 1re ou à la 3e '
        'personne. La conclusion présente la fin, heureuse ou malheureuse.',
        'b41b-hist-fin', P('Après l’introduction', ('développement', 'les actions'),
                           ('conclusion', 'la fin')),
        ('simple', 'Ordre chronologique : d’abord ce qui arrive en premier, ensuite la suite.'),
        ('pas_a_pas', 'Je raconte : je… (1re personne) ou il… (3e personne). Puis je dis '
                      'comment tout finit.'),
        Q('Dans quel ordre raconte-t-on les actions ?', 'dans l’ordre chronologique',
          'en commençant par la fin', 'au hasard'),
        V('La fin d’une histoire peut être malheureuse.', True),
        T('Le développement raconte les actions dans l’ordre {{1}}.', 'chronologique'),
        Q('À quelle personne peut-on raconter ?', 'à la 1re ou à la 3e personne',
          'seulement à la 2e personne', 'à l’impératif', n=3),
        V('La conclusion présente les personnages.', False, n=4,
          e='Non. Elle présente la fin ; c’est l’introduction qui présente les personnages.'),
        Q('Que présente la conclusion ?', 'la fin de l’histoire', 'les personnages',
          'le lieu', n=4)),
      ),

    # ------------------------------------------------------- 23 novembre
    L(FR, 'Lecture, page 52 : les mots difficiles', LECT, '2026-11-23',
      'Les mots difficiles du texte de la page 52 : vigoureusement (avec beaucoup de vigueur et '
      'd’énergie), instinctivement (sans réfléchir, tout de suite), hochant (en bougeant la '
      'tête de haut en bas pour dire oui), dégoûté (qui n’aime pas du tout, qui trouve sale et '
      'mauvais) et une réplique (ce qu’on répond à quelqu’un).',
      'b41b-l52-couv', ['vigoureusement', 'hochant', 'une réplique'],

      N('liste',
        'Vigoureusement : avec beaucoup de vigueur et d’énergie. Instinctivement : sans '
        'réfléchir, tout de suite, avec instinct.',
        'b41b-l52-mots1', P('Deux mots', ('vigoureusement', 'avec énergie'),
                            ('instinctivement', 'sans réfléchir')),
        ('simple', 'Frotter vigoureusement une marmite, c’est frotter de toutes ses forces.'),
        ('histoire', 'Il touche la marmite chaude et retire instinctivement sa main, sans même '
                     'y penser.'),
        Q('Que veut dire « vigoureusement » ?', 'avec beaucoup d’énergie', 'très lentement',
          'sans faire de bruit'),
        V('Instinctivement veut dire sans réfléchir.', True),
        T('Vigoureusement : avec beaucoup de vigueur et d’{{1}}.', 'énergie'),
        Q('« Il retire instinctivement sa main du feu. » Il le fait…',
          'sans réfléchir, tout de suite', 'après avoir bien réfléchi', 'très lentement',
          n=3),
        V('Frotter vigoureusement, c’est frotter tout doucement.', False, n=4,
          e='Non. C’est frotter avec beaucoup d’énergie.')),

      N('liste',
        'Hochant : en bougeant la tête de haut en bas pour dire oui. Dégoûté : qui n’aime pas '
        'du tout, qui trouve sale et mauvais. Une réplique : ce qu’on répond à quelqu’un.',
        'b41b-l52-mots2', P('Trois mots', ('hochant', 'la tête : oui'),
                            ('dégoûté', 'trouve mauvais'), ('une réplique', 'une réponse')),
        ('simple', 'Il hoche la tête : sans parler, il dit oui.'),
        ('visuel', 'Un visage qui fait la grimace devant une assiette : il est dégoûté.'),
        Q('Que fait-on en hochant la tête ?', 'on la bouge de haut en bas',
          'on la tourne vers le ciel', 'on la cache'),
        V('Une réplique, c’est ce qu’on répond à quelqu’un.', True),
        T('En {{1}} la tête, il a dit oui.', 'hochant'),
        A('Relie chaque mot à son sens.', ('vigoureusement', 'avec énergie'),
          ('dégoûté', 'qui trouve mauvais'), ('une réplique', 'une réponse')),
        Q('Il trouve ce plat sale et mauvais : il est…', 'dégoûté', 'vigoureux', 'content',
          n=4),
        V('Une personne dégoûtée aime beaucoup ce qu’elle voit.', False, n=4,
          e='Non. Elle n’aime pas du tout : elle trouve cela sale et mauvais.')),
      ),

    L(FR, 'Les conjonctions de coordination', GRAM, '2026-11-23',
      'Les conjonctions de coordination sont des mots qui relient deux mots, deux groupes de '
      'mots ou deux phrases de même nature : mais, ou, et, donc, or, ni, car. Chacune a un '
      'rôle : et marque un ajout, car la cause, donc la conséquence, mais et or l’opposition, '
      'ou le choix, ni l’exclusion.',
      'b41b-cc-couv', ['mais', 'ou, et, donc', 'or, ni, car'],

      N('definition',
        'Les conjonctions de coordination sont des mots qui relient deux mots, deux groupes de '
        'mots ou deux phrases de même nature.',
        'b41b-cc-def', F('Relier', 'deux mots', 'deux groupes de mots', 'deux phrases',
                         'de même nature'),
        ('analogie', 'Une conjonction est comme un pont : elle relie deux rives pareilles.'),
        ('visuel', 'Les cahiers ET les livres : le petit mot du milieu tient les deux '
                   'ensemble.'),
        Q('À quoi sert une conjonction de coordination ?',
          'à relier deux éléments de même nature', 'à donner un ordre à quelqu’un',
          'à mettre un point à la fin'),
        V('Dans « Les cahiers et les livres », et relie deux groupes de mots.', True),
        T('Une conjonction de coordination sert à {{1}} deux mots.', 'relier'),
        Q('Dans « Les cahiers et les livres », quel mot relie ?', 'et', 'les', 'livres', n=3),
        V('Une conjonction de coordination est un verbe.', False, n=4,
          e='Non. C’est un mot qui relie deux mots, groupes de mots ou phrases.')),

      N('liste',
        'Les conjonctions de coordination sont : mais, ou, et, donc, or, ni, car.',
        'b41b-cc-liste', F('Les conjonctions', 'mais, ou, et, donc', 'or, ni, car'),
        ('simple', 'Retiens la phrase : Mais où est donc Ornicar ? Mais, ou, et, donc, or, ni, '
                   'car.'),
        ('pas_a_pas', 'Dis la phrase lentement, et sépare-la : mais, ou, et, donc, or, ni, '
                      'car.'),
        Q('Lequel est une conjonction de coordination ?', 'car', 'avec', 'dans'),
        V('« Donc » est une conjonction de coordination.', True),
        T('Mais, ou, et, donc, or, {{1}}, car.', 'ni'),
        Q('Lequel n’est pas une conjonction de coordination ?', 'pour', 'or', 'mais', n=3),
        V('« Ni » est une conjonction de coordination.', True, n=4),
        Q('Combien y a-t-il de conjonctions de coordination ?', 'sept', 'trois', 'dix', n=4)),

      N('relation',
        'Et marque un ajout : les cahiers et les livres. Car donne la cause : je vais à l’école '
        'car je dois apprendre. Donc donne la conséquence.',
        'b41b-cc-roles1', P('Trois rôles', ('et', 'un ajout'), ('car', 'la cause'),
                            ('donc', 'la conséquence')),
        ('simple', 'Car répond à « pourquoi ? ». Donc dit « alors, voilà ce qui arrive ».'),
        ('pas_a_pas', 'Je suis malade donc je n’irai pas : la maladie d’abord, puis ce '
                      'qu’elle entraîne.'),
        Q('« J’arrive le premier … je me lève très tôt. » Quelle conjonction ?', 'car',
          'donc', 'ni'),
        V('Donc annonce une conséquence.', True),
        T('Il y aura un examen demain {{1}} je vais bien réviser.', 'donc'),
        A('Relie chaque conjonction à son rôle.', ('et', 'un ajout'), ('car', 'la cause'),
          ('donc', 'la conséquence')),
        Q('Quelle conjonction explique pourquoi ?', 'car', 'et', 'ou', n=4),
        V('Dans « Je suis malade donc je n’irai pas », donc donne la cause.', False, n=4,
          e='Non. Donc donne la conséquence : je n’irai pas, parce que je suis malade.')),

      N('relation',
        'Mais et or marquent une opposition, ou marque un choix, ni marque l’exclusion. '
        'Exemples : j’aime l’anglais mais je préfère le français ; il n’aime ni la dictée ni '
        'l’histoire.',
        'b41b-cc-roles2', P('Trois autres rôles', ('mais, or', 'l’opposition'),
                            ('ou', 'le choix'), ('ni', 'l’exclusion')),
        ('simple', 'Mais dit le contraire de ce qu’on attendait. Ou fait choisir. Ni refuse les '
                   'deux.'),
        ('visuel', 'Un maître ou une maîtresse : deux portes, on en prend une.'),
        Q('« Théo aime les maths … il préfère le foot. » Quelle conjonction ?', 'mais', 'donc',
          'et'),
        V('Ou marque un choix.', True),
        T('Elle a oublié son sac dans la classe {{1}} dans le couloir.', 'ou'),
        Q('« Il n’aime … la dictée … l’histoire. » Quelle conjonction ?', 'ni', 'et', 'or',
          n=3),
        V('Dans « Tu as un maître ou une maîtresse », ou marque une opposition.', False, n=4,
          e='Non. Ou marque un choix.'),
        Q('Quelle conjonction marque une opposition ?', 'mais', 'et', 'car', n=4)),
      ),

    L(FR, 'L’impératif présent', CONJ, '2026-11-23',
      'À l’impératif présent, on conjugue à trois personnes, sans sujet. 1er groupe : chante, '
      'chantons, chantez ; mange (sans s), mangeons, mangez. 2e groupe : choisis, choisissons, '
      'choisissez. 3e groupe : va, allons, allez ; vends, vendons, vendez. Les auxiliaires : '
      'aie, ayons, ayez ; sois, soyons, soyez.',
      'b41b-ipr-couv', ['chante', 'finis', 'sois'],

      N('liste',
        '1er groupe : chante, chantons, chantez ; mange, mangeons, mangez. À la 2e personne du '
        'singulier, pas de s : mange.',
        'b41b-ipr-g1', F('1er groupe', 'chante, chantons, chantez', 'mange, mangeons, mangez'),
        ('simple', 'Verbe en -er : comme au présent, mais sans sujet et sans s avec tu.'),
        ('pas_a_pas', 'Tu manges → on enlève tu → on enlève le s → mange !'),
        Q('Impératif présent de manger, 2e personne du singulier :', 'mange', 'manges',
          'mangé'),
        V('À l’impératif présent, on dit « chantons » et « chantez ».', True),
        T('Manger à l’impératif : {{1}}, mangeons, mangez.', 'mange'),
        Q('Quelle phrase est à l’impératif présent ?', 'Allumez un grand feu !',
          'Vous allumâtes un grand feu.', 'Vous aviez allumé un feu.', n=3),
        V('« Vous allumâtes un grand feu » est à l’impératif.', False, n=4,
          e='Non. Il y a un sujet, vous : c’est le passé simple de l’indicatif. À l’impératif : '
            'allumez !'),
        Q('Écris « nous mangeons » à l’impératif.', 'mangeons', 'mangons', 'nous mangeons',
          n=4)),

      N('liste',
        '2e groupe : choisis, choisissons, choisissez ; finis, finissons, finissez. Ici, la 2e '
        'personne du singulier garde son s.',
        'b41b-ipr-g2', F('2e groupe', 'choisis, choisissons', 'choisissez',
                         'finis, finissons, finissez'),
        ('simple', 'Finir, choisir : on garde le s avec tu. Finis ton repas !'),
        ('pas_a_pas', 'Tu finis → on enlève tu → finis ! Le s reste.'),
        Q('Impératif présent de finir, avec « nous » :', 'finissons', 'finons', 'finirons'),
        V('« Choisis » prend un s à l’impératif.', True),
        T('Finir : finis, finissons, {{1}}.', 'finissez'),
        Q('Quelle forme est juste ?', 'Choisis ton livre.', 'Choisi ton livre.',
          'Choisit ton livre.', n=3),
        V('À l’impératif, on écrit « Fini ton devoir ».', False, n=4,
          e='Non. Finir garde son s : finis ton devoir.')),

      N('liste',
        '3e groupe : va, allons, allez ; vends, vendons, vendez. Aller fait va, sans s.',
        'b41b-ipr-g3', F('3e groupe', 'va, allons, allez', 'vends, vendons, vendez'),
        ('simple', 'Aller est un verbe qui n’en fait qu’à sa tête : va, sans s.'),
        ('visuel', 'Va au marché, vends tes tomates, allez, vendez !'),
        Q('Impératif présent de aller, 2e personne du singulier :', 'va', 'vas', 'vais'),
        V('Vendre fait « vends » à l’impératif.', True),
        T('Aller : va, allons, {{1}}.', 'allez'),
        Q('Quelle phrase est à l’impératif ?', 'Va au village.', 'Tu allais au village.',
          'Je suis allée au village.', n=3),
        V('« Tu allais à l’école » est à l’impératif.', False, n=4,
          e='Non. Il y a un sujet, tu : c’est l’imparfait de l’indicatif. À l’impératif : va à '
            'l’école !'),
        Q('Impératif présent de vendre, avec « vous » :', 'vendez', 'vendrez', 'vendiez',
          n=4)),

      N('relation',
        'Les auxiliaires : avoir fait aie, ayons, ayez ; être fait sois, soyons, soyez.',
        'b41b-ipr-aux', P('Les auxiliaires', ('avoir', 'aie, ayons, ayez'),
                          ('être', 'sois, soyons, soyez')),
        ('simple', 'Aie patience ! Sois sage ! Ce sont des conseils.'),
        ('pas_a_pas', 'Avoir : aie, sans s. Être : sois, avec un s.'),
        Q('Impératif présent de être, 2e personne du singulier :', 'sois', 'soit', 'es'),
        V('Avoir fait « ayons » à l’impératif, avec nous.', True),
        T('Avoir : {{1}}, ayons, ayez.', 'aie'),
        A('Relie chaque verbe à son impératif.', ('avoir', 'aie'), ('être', 'sois'),
          ('aller', 'va')),
        Q('Impératif présent de être, avec « vous » :', 'soyez', 'soyiez', 'êtes', n=4),
        V('On écrit « Aies patience ! » à l’impératif.', False, n=4,
          e='Non. Sans s : aie patience !')),
      ),

    # ------------------------------------------------------- 24 novembre
    L(FR, 'Et ou est', ORTHO, '2026-11-24',
      'Et est une conjonction de coordination : il relie deux mots ou deux groupes de mots '
      '(Ben et Ali). Est est le verbe être au présent de l’indicatif, à la 3e personne du '
      'singulier : on peut le remplacer par était, sera ou fut (Ben est à la fontaine, Ben '
      'était à la fontaine). La même astuce sert pour a : midi a sonné, midi avait sonné.',
      'b41b-ee-couv', ['et', 'est', 'était'],

      N('definition',
        'Et est une conjonction de coordination : il relie deux mots ou deux groupes de mots. '
        'Exemple : Ben et Ali vont à l’école.',
        'b41b-ee-et', F('et : la conjonction', 'il relie deux mots',
                        'Ben et Ali vont à l’école.'),
        ('simple', 'Si tu peux dire « et puis », écris et.'),
        ('pas_a_pas', 'Ben et Ali. Essaie : Ben était Ali ? Ça ne veut rien dire : c’est et.'),
        Q('Complète : « Ben … Ali vont à l’école. »', 'et', 'est', 'es'),
        V('Et est une conjonction de coordination.', True),
        T('Les cahiers {{1}} les livres.', 'et'),
        Q('Dans quelle phrase faut-il écrire « et » ?', 'Il mange du riz … du poisson.',
          'Le riz … chaud.', 'Mon frère … malade.', n=3),
        V('Dans « Ben et Ali », on peut remplacer et par était.', False, n=4,
          e='Non. « Ben était Ali » ne veut rien dire : c’est la conjonction et.')),

      N('definition',
        'Est est le verbe être au présent de l’indicatif, 3e personne du singulier. On peut le '
        'remplacer par était, sera ou fut. Exemple : Ben est à la fontaine.',
        'b41b-ee-est', F('est : le verbe être', 'Ben est à la fontaine.',
                         'Ben était à la fontaine.', 'Ben sera à la fontaine.'),
        ('simple', 'Si tu peux dire était, écris est.'),
        ('pas_a_pas', 'Ben … à la fontaine. Essaie : Ben était à la fontaine. Ça marche : '
                      'est.'),
        Q('Complète : « Ben … à la fontaine. »', 'est', 'et', 'ait'),
        V('On peut remplacer est par était.', True),
        T('« Est » peut être remplacé par était, sera ou {{1}}.', 'fut'),
        Q('« Mon séjour fut agréable. » Fut est le verbe être au…', 'passé simple',
          'passé antérieur', 'présent', n=3),
        Q('Quelle phrase est juste ?', 'Le ciel est bleu et beau.', 'Le ciel et bleu est beau.',
          'Le ciel est bleu est beau.', n=4),
        V('« Fut » est le verbe être au passé antérieur.', False, n=4,
          e='Non. Fut est au passé simple. Le passé antérieur a deux mots : il eut été.')),

      N('relation',
        'L’astuce : mets le mot au passé. Est devient était, a devient avait : c’est un verbe. '
        'Midi a sonné, car on peut dire midi avait sonné.',
        'b41b-ee-astuce', P('Mettre au passé', ('est', 'était'), ('a', 'avait'),
                            ('et', 'impossible')),
        ('simple', 'Si le mot change au passé, c’est un verbe. Et ne change jamais.'),
        ('pas_a_pas', 'Midi … sonné. Essaie : midi avait sonné. Ça marche : a, sans accent.'),
        Q('Complète : « Midi … sonné. »', 'a', 'à', 'et'),
        V('Dans « Midi a sonné », on peut dire « Midi avait sonné ».', True),
        T('Midi {{1}} sonné : on peut dire midi avait sonné.', 'a'),
        A('Relie chaque verbe à sa forme au passé.', ('est', 'était'), ('a', 'avait')),
        Q('Complète : « Midi … sonné … le repas … prêt. »', 'a, et, est', 'à, est, et',
          'a, est, et', n=4),
        V('On écrit « Midi à sonné ».', False, n=4,
          e='Non. On peut dire midi avait sonné : c’est le verbe avoir, a sans accent.')),
      ),

    # ------------------------------------------------------- 25 novembre
    L(FR, 'Ces, ses, c’est, s’est', ORTHO, '2026-11-25',
      'Ces, ses, c’est et s’est sont des homonymes grammaticaux : ils se prononcent pareil. Ces '
      'est un adjectif démonstratif, pluriel de ce, cet, cette : ces élèves. Ses est un '
      'adjectif possessif, pluriel de son, sa : ses élèves. C’est (ce + être) se remplace par '
      'cela est. S’est (se + être) est toujours suivi d’un participe passé : Ali s’est lavé.',
      'b41b-ces-couv', ['ces', 'ses', 'c’est', 's’est'],

      N('definition',
        'Ces, ses, c’est et s’est sont des homonymes grammaticaux : ils se prononcent de la '
        'même manière, mais ne s’écrivent pas pareil et n’ont pas le même rôle.',
        'b41b-ces-def', F('Quatre homonymes', 'ces', 'ses', 'c’est', 's’est'),
        ('simple', 'On les entend pareil : c’est le sens de la phrase qui dit lequel écrire.'),
        ('visuel', 'Quatre mots qui se ressemblent à l’oreille, avec quatre écritures.'),
        Q('Ces, ses, c’est, s’est sont des…', 'homonymes grammaticaux', 'synonymes de même sens',
          'antonymes'),
        V('Ces et ses se prononcent de la même manière.', True),
        T('Ces, ses, c’est, s’est sont des {{1}} grammaticaux.', 'homonymes'),
        Q('Pourquoi les confond-on ?', 'ils se prononcent pareil', 'ils ont le même sens',
          'ils s’écrivent pareil', n=3),
        V('Ces, ses, c’est et s’est ont le même rôle dans la phrase.', False, n=4,
          e='Non. Ils se prononcent pareil, mais chacun a son rôle.')),

      N('relation',
        'Ces est un adjectif démonstratif, pluriel de ce, cet, cette : ces élèves. Ses est un '
        'adjectif possessif, pluriel de son, sa : la maîtresse aime ses élèves.',
        'b41b-ces-ses', P('ces ou ses', ('cet élève', 'ces élèves'),
                          ('son élève', 'ses élèves')),
        ('simple', 'Ces montre (ces élèves-là). Ses dit à qui c’est (ses élèves à elle).'),
        ('pas_a_pas', 'Mets au singulier. Cet élève ? Écris ces. Son élève ? Écris ses.'),
        Q('« La maîtresse aime … élèves. » (ce sont les siens)', 'ses', 'ces', 'c’est'),
        V('Ses est le pluriel de son et de sa.', True),
        T('Cette maison, {{1}} maisons.', 'ces'),
        A('Relie chaque mot à son singulier.', ('ces', 'ce, cet, cette'), ('ses', 'son, sa')),
        Q('« … élèves-là sont intelligents. » (on les montre)', 'Ces', 'Ses', 'C’est', n=4),
        V('Ces est un adjectif possessif.', False, n=4,
          e='Non. Ces est démonstratif : il montre. C’est ses qui est possessif.')),

      N('definition',
        'C’est est formé du pronom démonstratif ce et du verbe être au présent. On peut le '
        'remplacer par cela est : c’est une nouvelle leçon, cela est une nouvelle leçon.',
        'b41b-ces-cest', F('c’est = cela est', 'ce + est', 'C’est une nouvelle leçon.',
                           'Cela est une nouvelle leçon.'),
        ('simple', 'Si tu peux dire « cela est », écris c’est.'),
        ('pas_a_pas', '… mon ami. Essaie : cela est mon ami. Ça marche : c’est.'),
        Q('Par quoi peut-on remplacer « c’est » ?', 'cela est', 'il a', 'ses'),
        V('C’est contient le verbe être.', True),
        T('Je crois que {{1}} une nouvelle leçon.', 'c’est'),
        Q('Complète : « … mon ami. »', 'C’est', 'S’est', 'Ses', n=3),
        V('Dans « C’est mon livre », on peut dire « Cela est mon livre ».', True, n=4),
        Q('Complète : « … une belle journée. »', 'C’est', 'Ces', 'S’est', n=4)),

      N('definition',
        'S’est est formé du pronom personnel se et du verbe être au présent. Il est toujours '
        'suivi d’un participe passé : Ali s’est lavé tôt le matin.',
        'b41b-ces-sest', F('s’est = se + est', 'suivi d’un participe passé',
                           'Ali s’est lavé.'),
        ('simple', 'Après s’est vient un participe passé : lavé, levé, caché.'),
        ('pas_a_pas', 'Il … lavé. Lavé est un participe passé ? Oui : écris s’est.'),
        Q('Que trouve-t-on toujours après « s’est » ?', 'un participe passé', 'un nom',
          'un adjectif possessif'),
        V('Dans « Ali s’est lavé », lavé est un participe passé.', True),
        T('Ali {{1}} lavé tôt le matin.', 's’est'),
        Q('Complète : « Le chat … caché sous le lit. »', 's’est', 'c’est', 'ses', n=3),
        A('Relie chaque mot à sa phrase.', ('ces', '… élèves-là'),
          ('ses', 'il range … livres'), ('c’est', '… une leçon'), ('s’est', 'il … lavé')),
        Q('Complète : « Il … levé tôt : … un bon élève. »', 's’est, c’est', 'c’est, s’est',
          'ses, ces', n=4),
        V('On écrit « Ali c’est lavé ».', False, n=4,
          e='Non. Lavé est un participe passé : on écrit Ali s’est lavé.')),
      ),

    # ------------------------------------------------------- 26 novembre
    L(FR, 'La fable', PROD, '2026-11-26',
      'La fable est un texte narratif qui a les mêmes caractéristiques que le conte, avec en '
      'plus une leçon de morale. Elle contient une situation initiale (un indicateur temporel '
      'du passé, le lieu, les personnages), des péripéties où le héros est soutenu par les '
      'adjuvants et contrarié par les opposants jusqu’au dénouement, puis une situation finale '
      'd’où découle la morale.',
      'b41b-fab-couv', ['la morale', 'le héros', 'les péripéties'],

      N('definition',
        'La fable est un texte narratif qui a les mêmes caractéristiques que le conte, avec en '
        'plus une leçon de morale qu’elle dégage.',
        'b41b-fab-def', F('La fable', 'comme un conte', '+ une leçon de morale'),
        ('simple', 'Une fable raconte une histoire, puis elle te donne une leçon pour la vie.'),
        ('analogie', 'Le conte est un plat ; la fable, c’est le même plat avec un dessert : la '
                     'morale.'),
        Q('Qu’a la fable de plus que le conte ?', 'une leçon de morale', 'un titre',
          'des personnages'),
        V('La fable est un texte narratif.', True),
        T('La fable dégage une leçon de {{1}}.', 'morale'),
        Q('La fable ressemble surtout…', 'au conte', 'à la recette', 'à la lettre', n=3),
        V('Une fable n’a pas de morale.', False, n=4,
          e='Non. La morale est ce que la fable a de plus que le conte.')),

      N('definition',
        'La situation initiale présente un indicateur temporel du passé, le lieu et les '
        'personnages.',
        'b41b-fab-initiale', F('La situation initiale', 'un indicateur du passé', 'le lieu',
                               'les personnages'),
        ('simple', 'Le début répond à : quand ? où ? qui ?'),
        ('histoire', 'Il était une fois, au bord d’un fleuve, un lièvre et une tortue…'),
        Q('Que trouve-t-on dans la situation initiale ?', 'le lieu et les personnages',
          'la morale seulement', 'le dénouement'),
        V('La situation initiale contient un indicateur temporel du passé.', True),
        T('La situation initiale présente le lieu et les {{1}}.', 'personnages'),
        Q('Lequel est un indicateur temporel du passé ?', 'il était une fois', 'demain matin',
          'dans une semaine', n=3),
        V('La fable commence par la situation finale.', False, n=4,
          e='Non. Elle commence par la situation initiale.')),

      N('relation',
        'Les péripéties présentent les actions. Le héros est soutenu par les adjuvants et '
        'contrarié par les opposants, ce qui conduit au dénouement.',
        'b41b-fab-peripeties', P('Autour du héros', ('adjuvants', 'l’aident'),
                                 ('opposants', 'le gênent')),
        ('simple', 'Adjuvant, c’est l’ami qui aide. Opposant, c’est celui qui met des '
                   'obstacles.'),
        ('visuel', 'Le héros au milieu : un ami tend la main d’un côté, un méchant barre la '
                   'route de l’autre.'),
        Q('Qui aide le héros ?', 'les adjuvants', 'les opposants', 'la morale'),
        V('Les opposants contrarient le héros.', True),
        T('Les {{1}} présentent les différentes actions menées.', 'péripéties'),
        A('Relie chaque mot à son rôle.', ('les adjuvants', 'aident le héros'),
          ('les opposants', 'gênent le héros'), ('les péripéties', 'les actions')),
        Q('Un ami donne au lièvre une corde pour sortir du trou. Cet ami est…', 'un adjuvant',
          'un opposant', 'la morale', n=4),
        V('Les adjuvants empêchent le héros de réussir.', False, n=4,
          e='Non. Les adjuvants le soutiennent ; ce sont les opposants qui le contrarient.')),

      N('relation',
        'La situation finale présente la fin de la fable. Il en découle la morale, qui peut '
        's’écrire au début ou à la fin de la fable.',
        'b41b-fab-finale', F('La situation finale', 'la fin de la fable', '→ la morale',
                             'au début ou à la fin'),
        ('simple', 'L’histoire finit, et on comprend la leçon : c’est la morale.'),
        ('pas_a_pas', 'Situation initiale, péripéties, situation finale, puis la morale, ou '
                      'bien la morale tout au début.'),
        Q('Où peut s’écrire la morale ?', 'au début ou à la fin', 'seulement au milieu',
          'dans le titre seulement'),
        V('La morale découle de la situation finale.', True),
        T('La situation {{1}} présente la fin de la fable.', 'finale'),
        C('Range les parties de la fable.', 'la situation initiale', 'les péripéties',
          'la situation finale'),
        Q('« Il ne faut pas se moquer des plus petits. » C’est…', 'une morale',
          'un indicateur de temps', 'un opposant', n=4),
        V('La morale d’une fable s’écrit toujours au milieu.', False, n=4,
          e='Non. Elle s’écrit au début ou à la fin.')),
      ),

    # ------------------------------------------------------- 30 novembre
    L(FR, 'L’impératif passé', CONJ, '2026-11-30',
      'L’impératif passé est un temps composé. On conjugue l’auxiliaire avoir ou être à '
      'l’impératif présent, puis on ajoute le participe passé : aie mangé, ayons mangé, ayez '
      'mangé ; sois rentré, soyons rentrés, soyez rentrés. Avec tu, aie s’écrit sans s. '
      'Attention : c’est l’impératif, pas l’imparfait.',
      'b41b-ipa-couv', ['aie mangé', 'ayons fini', 'sois rentré'],

      N('definition',
        'L’impératif passé est un temps composé : l’auxiliaire avoir ou être à l’impératif '
        'présent, puis le participe passé du verbe.',
        'b41b-ipa-def', F('L’impératif passé', 'aie, ayons, ayez', 'sois, soyons, soyez',
                          '+ participe passé'),
        ('simple', 'Deux mots : l’auxiliaire à l’impératif, puis le participe passé.'),
        ('histoire', 'Maman part au marché : « Aie fini tes devoirs avant mon retour ! »'),
        Q('L’impératif passé est un temps…', 'composé', 'simple', 'de l’indicatif'),
        V('À l’impératif passé, l’auxiliaire est à l’impératif présent.', True),
        T('L’impératif passé : auxiliaire et participe {{1}}.', 'passé'),
        Q('Lequel est à l’impératif passé ?', 'aie fini', 'finis', 'tu finissais', n=3),
        V('Ce temps s’appelle aussi « l’imparfait passé ».', False, n=4,
          e='Non. L’imparfait est un temps de l’indicatif ; ici, c’est l’impératif passé.'),
        Q('Combien de mots forment « ayons fini » ?', 'deux', 'un', 'trois', n=4)),

      N('liste',
        'Avec avoir : aie mangé, ayons mangé, ayez mangé ; aie fini ; aie pris. Avec tu, on '
        'écrit aie, sans s.',
        'b41b-ipa-avoir', P('Avec avoir', ('manger', 'aie mangé'), ('finir', 'aie fini'),
                            ('prendre', 'aie pris')),
        ('simple', 'Aie, comme à l’impératif présent : jamais de s.'),
        ('pas_a_pas', 'Avoir à l’impératif : aie. On ajoute mangé : aie mangé.'),
        Q('Impératif passé de manger, avec tu :', 'aie mangé', 'aies mangé', 'as mangé'),
        V('« Ayez pris » est à l’impératif passé.', True),
        T('Manger : {{1}} mangé, ayons mangé, ayez mangé.', 'aie'),
        Q('Impératif passé de finir, avec nous :', 'ayons fini', 'avons fini', 'ayons finir',
          n=3),
        V('On écrit « aies mangé » avec tu.', False, n=4,
          e='Non. À l’impératif, aie n’a pas de s : aie mangé.'),
        Q('« Vous avez aimé la partie de pêche. » Ce verbe est au…', 'passé composé',
          'impératif passé', 'présent', n=4)),

      N('liste',
        'Avec être : sois rentré, soyons rentrés, soyez rentrés. Au pluriel, le participe passé '
        'prend un s.',
        'b41b-ipa-etre', P('Avec être', ('tu', 'sois rentré'), ('nous', 'soyons rentrés'),
                           ('vous', 'soyez rentrés')),
        ('simple', 'Être à l’impératif : sois, soyons, soyez. Puis rentré.'),
        ('histoire', 'Le papa dit aux enfants : « Soyez rentrés avant la nuit ! »'),
        Q('Impératif passé de rentrer, avec vous :', 'soyez rentrés', 'êtes rentrés',
          'étiez rentrés'),
        V('Rentrer se conjugue avec être à l’impératif passé.', True),
        T('Rentrer : {{1}} rentré, soyons rentrés.', 'sois'),
        Q('« Je suis allée au village. » Ce verbe est au…', 'passé composé',
          'impératif passé', 'présent', n=3),
        Q('« Mes parents étaient venus plus tôt. » Ce verbe est au…', 'plus-que-parfait',
          'impératif passé', 'passé composé', n=4),
        V('« Je suis allée au village » est à l’impératif passé.', False, n=4,
          e='Non. Il y a un sujet, je, et l’auxiliaire est au présent : c’est le passé '
            'composé.')),
      ),
]
