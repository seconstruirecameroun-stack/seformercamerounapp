# -*- coding: utf-8 -*-
# BRAYNE, cahier de français, 2 au 5 novembre 2026 — cinq leçons, en français.
#
# DÉJÀ DANS L-APPLICATION, NON RÉÉCRIT : « Le conte » (production d-écrits et
# sa rédaction notée 10/20), « Être et avoir aux temps simples de l-indicatif »
# (la page du 3 novembre), les 1er et 2e groupes, « Les pronoms indéfinis »,
# « Les formes de phrases », « À et a ». L-évaluation du 5 novembre (dictée,
# compréhension, grammaire, vocabulaire) n-est pas une leçon : elle n-est pas
# recopiée. Deux phrases de la dictée et du conte servent seulement d-exemples
# d-accord dans « Le participe passé » (la porte est ouverte ; ils se sont
# perdus, où la maîtresse a ajouté le s en rouge).
#
# DÉCOUPAGE : la leçon du 2 novembre sur le 3e groupe est écrite en deux
# leçons, la règle d-un côté, l-exemple prendre et l-application venir de
# l-autre, parce que c-est là que sont ses erreurs.
#
# DATES : « Le participe passé » et « Le 3e groupe aux temps composés » ne
# sont pas datées ; elles suivent la page du mardi 3 novembre et prennent sa
# date, 2026-11-03.
#
# SES ERREURS, VISÉES PAR LES QUESTIONS : passé simple « je prendis » (juste :
# je pris, il prit, ils prirent) ; futur « je prendrais, il prendrait » (juste :
# je prendrai, il prendra ; avec le s ou le t, c-est le conditionnel) ;
# « il fus » (juste : il fut) ; présent de venir écrit à l-imparfait « je
# venais, il venait, ils venaient » (juste : je viens, il vient, ils viennent) ;
# futur d-avoir mélangé avec le passé simple d-être (je fus n-est pas le futur
# d-avoir : j-aurai).
#
# CORRIGÉ PAR RAPPORT AU CAHIER :
# - « Les verbes en oir font x, x, t au présent » : c-est vrai pour pouvoir et
#   vouloir (je peux, je veux), pas pour tous (je vois, je sais). La leçon dit
#   « certains verbes en oir, comme pouvoir et vouloir ».
# - Passé simple « les verbes en oir font us » : vrai pour vouloir (je voulus),
#   pas pour voir (je vis). La leçon dit « beaucoup de verbes en oir ».
# - Exemple prendre : « nous prennons » → nous prenons ; « je prendrais »,
#   « il prendrait » au futur → je prendrai, il prendra ; tout le passé simple
#   « je prendis… ils prendirent » → je pris, tu pris, il prit, nous prîmes,
#   vous prîtes, ils prirent. Prendre est un verbe en dre qui fait is, mais son
#   radical change : pr-.
# - Application venir : « vîmes, vîtes, vinremen » → vînmes, vîntes, vinrent.
# - Être : « il fus » → il fut ; « ils serons » → ils seront ; « ils fûrent »,
#   « ils eûrent » → ils furent, ils eurent (sans accent).
# - Types de sujets : « quel que soit sa position » → quelle que soit sa
#   position. L-exemple « Paul et Eric partent au stade principal du [centre]
#   village » est raccourci en « Paul et Eric partent au stade » (fin
#   incertaine).
# - Participe passé : « Tu (garçon) sera tombé » → tu seras tombé ; « Vous
#   fûtes tombés (garçon) » → (garçons).

FR = 'Français'
CONJ = 'Conjugaison'
GRAM = 'Grammaire'
ORTHO = 'Orthographe'

LECONS = [
    # ------------------------------------------------------- 2 novembre
    L(FR, 'Le 3e groupe aux temps simples de l’indicatif', CONJ, '2026-11-02',
      'Les verbes du 3e groupe se conjuguent différemment aux temps simples. Au présent, les '
      'verbes en dre font ds, ds, d, ons, ez, ent. Au futur simple, le radical change souvent '
      'et les terminaisons sont rai, ras, ra, rons, rez, ront. Au passé simple : is, is, it, '
      'ou us, us, ut, ou ins, ins, int pour venir. À l’imparfait, tous les verbes font ais, '
      'ais, ait, ions, iez, aient.',
      'b41a-g3s-couv', ['je prends', 'je prendrai', 'je pris', 'je prenais'],

      N('liste',
        'Au présent, les verbes en dre font ds, ds, d, ons, ez, ent : je prends, il prend. '
        'Certains verbes en oir, comme pouvoir et vouloir, font x, x, t : je peux, il veut.',
        'b41a-g3s-present', P('Le présent', ('je prends', 'je veux'), ('tu prends', 'tu veux'),
                              ('il prend', 'il veut'), ('ils prennent', 'ils veulent')),
        ('simple', 'Avec il, un verbe en dre garde son d : il prend, il vend. Pas de t.'),
        ('visuel', 'Je prends, tu prends : un s. Je veux, tu veux : un x.'),
        Q('Complète au présent : « il … » (prendre).', 'prend', 'prent', 'prends'),
        V('Au présent, on écrit « je veux » avec un x.', True),
        T('Au présent : tu {{1}} ton cahier. (prendre)', 'prends'),
        T('Au présent : il {{1}} jouer. (vouloir)', 'veut', n=3),
        Q('Complète au présent : « il … son vélo » (vendre).', 'vend', 'vent', 'vendt', n=4),
        V('Au présent, on écrit « il prent » avec un t.', False, n=4,
          e='Non. Un verbe en dre garde son d : il prend.')),

      N('liste',
        'Au futur simple, le radical du verbe change le plus souvent. Les terminaisons sont '
        'rai, ras, ra, rons, rez, ront : je prendrai, il viendra.',
        'b41a-g3s-futur', F('Le futur simple', 'rai, ras, ra', 'rons, rez, ront',
                            'je prendrai, il prendra', 'je viendrai, il viendra'),
        ('simple', 'Au futur, on entend toujours un r avant la fin : je prendRai, tu viendRas.'),
        ('pas_a_pas', 'Avec je : rai, sans s. Avec il : ra, sans t. Je prendrai, il prendra.'),
        Q('Quelle est la terminaison du futur avec je ?', 'rai', 'rais', 'ras'),
        V('Au futur simple, on écrit « ils viendront ».', True),
        T('Au futur simple : demain, il {{1}}. (venir)', 'viendra'),
        Q('Quelle est la terminaison du futur avec il ?', 'ra', 'rait', 'rat', n=3),
        Q('Quelle forme est au futur simple ?', 'je prendrai', 'je prendrais', 'je prends',
          n=4, e='Je prendrai : rai sans s. Je prendrais, avec un s, c’est le conditionnel.'),
        V('« Il prendrait » est au futur simple.', False, n=4,
          e='Non. Au futur : il prendra. Il prendrait, c’est le conditionnel.')),

      N('liste',
        'Au passé simple, les verbes en dre, tre, ir, re font is, is, it, îmes, îtes, irent. '
        'Beaucoup de verbes en oir font us, us, ut. Venir fait ins, ins, int.',
        'b41a-g3s-ps', P('Le passé simple', ('prendre', 'je pris'), ('vouloir', 'je voulus'),
                         ('venir', 'je vins')),
        ('simple', 'Le passé simple sert dans les contes : il prit son bâton et partit.'),
        ('visuel', 'Trois familles : is (je pris), us (je voulus), ins (je vins).'),
        Q('Vouloir au passé simple : « je voul… ». Quelle est la fin ?', 'us', 'is', 'ins'),
        V('Venir fait au passé simple : je vins, il vint.', True),
        T('Au passé simple : il {{1}} son sac et partit. (prendre)', 'prit'),
        Q('Avec ils, la terminaison en is devient…', 'irent', 'issent', 'irons', n=3),
        Q('Passé simple de prendre : « je … ».', 'pris', 'prendis', 'prenai', n=4,
          e='Je pris. Le radical de prendre se raccourcit : pr-, puis is.'),
        V('Au passé simple, on écrit « je prendis ».', False, n=4,
          e='Non. On écrit je pris, tu pris, il prit.')),

      N('liste',
        'À l’imparfait, tous les verbes ont les mêmes terminaisons : ais, ais, ait, ions, iez, '
        'aient. Je prenais, il venait, ils venaient.',
        'b41a-g3s-imparfait', F('L’imparfait', 'ais, ais, ait', 'ions, iez, aient',
                                'je prenais, il venait'),
        ('simple', 'L’imparfait raconte ce qui durait avant : autrefois, il venait à pied.'),
        ('analogie', 'L’imparfait est le même pour les trois groupes : je chantais, je finissais, '
                     'je prenais.'),
        Q('Quelle est la terminaison de l’imparfait avec il ?', 'ait', 'it', 'ut'),
        V('À l’imparfait, on écrit « nous prenions ».', True),
        T('À l’imparfait : autrefois, ils {{1}} le car. (prendre)', 'prenaient'),
        Q('Laquelle de ces formes est à l’imparfait ?', 'il venait', 'il vient', 'il vint',
          n=3),
        V('« Je venais » est au présent.', False, n=4,
          e='Non. Ais, c’est l’imparfait. Au présent : je viens.')),
      ),

    L(FR, 'Prendre et venir aux temps simples', CONJ, '2026-11-02',
      'Prendre au présent : je prends, nous prenons, ils prennent. Au futur simple : je '
      'prendrai, il prendra. Au passé simple : je pris, il prit, ils prirent. Venir au présent : '
      'je viens, il vient, ils viennent. Au futur simple : je viendrai. Au passé simple : je '
      'vins, nous vînmes, ils vinrent.',
      'b41a-pv-couv', ['prendre', 'venir'],

      N('liste',
        'Prendre au présent : je prends, tu prends, il prend, nous prenons, vous prenez, ils '
        'prennent. Avec nous, un seul n.',
        'b41a-pv-prendre-present', P('Prendre au présent', ('je prends', 'nous prenons'),
                                     ('tu prends', 'vous prenez'),
                                     ('il prend', 'ils prennent')),
        ('simple', 'Deux n seulement avec ils : ils prennent. Avec nous : nous prenons.'),
        ('pas_a_pas', 'Dis-le à voix haute : nous pre-nons, ils pren-nent. On entend la '
                      'différence.'),
        Q('Complète au présent : « nous … ».', 'prenons', 'prennons', 'prendons'),
        V('Au présent, on écrit « ils prennent » avec deux n.', True),
        T('Au présent : nous {{1}} le petit déjeuner. (prendre)', 'prenons'),
        A('Relie chaque sujet à prendre au présent.', ('je', 'prends'), ('il', 'prend'),
          ('nous', 'prenons'), ('ils', 'prennent'), n=3),
        V('Au présent, on écrit « nous prennons ».', False, n=4,
          e='Non. Un seul n avec nous : nous prenons.')),

      N('liste',
        'Prendre au futur simple : je prendrai, tu prendras, il prendra, nous prendrons, vous '
        'prendrez, ils prendront.',
        'b41a-pv-prendre-futur', F('Prendre au futur', 'je prendrai, tu prendras',
                                   'il prendra', 'nous prendrons', 'ils prendront'),
        ('simple', 'Je prendrai : pas de s. Il prendra : pas de t. Ce sont les fins du futur.'),
        ('analogie', 'Comme avoir au futur : j’aurai, il aura. Je prendrai, il prendra.'),
        Q('Futur simple : « demain, je … le bus ».', 'prendrai', 'prendrais', 'prendrait'),
        V('Au futur simple, on écrit « il prendra ».', True),
        T('Au futur simple : demain, il {{1}} le train. (prendre)', 'prendra'),
        T('Au futur simple : je {{1}} mon temps. (prendre)', 'prendrai', n=3),
        Q('Futur simple : « il … son goûter ».', 'prendra', 'prendrait', 'prendrais', n=4,
          e='Il prendra. Prendrait, avec ait, c’est le conditionnel.'),
        V('« Je prendrais » est le futur simple de prendre.', False, n=4,
          e='Non. Au futur : je prendrai, sans s. Je prendrais est le conditionnel.')),

      N('liste',
        'Prendre au passé simple : je pris, tu pris, il prit, nous prîmes, vous prîtes, ils '
        'prirent. On ne dit pas « je prendis ».',
        'b41a-pv-prendre-ps', P('Prendre au passé simple', ('je pris', 'nous prîmes'),
                                ('tu pris', 'vous prîtes'), ('il prit', 'ils prirent')),
        ('simple', 'Au passé simple, prendre perd ses lettres : il reste pr, puis is, it, '
                   'irent.'),
        ('histoire', 'Dans un conte : le chasseur prit sa lance, et ses amis prirent leurs '
                     'arcs.'),
        Q('Passé simple : « ils … la route ».', 'prirent', 'prendirent', 'prenèrent'),
        V('« Il prit » est le passé simple de prendre.', True),
        T('Au passé simple : le chasseur {{1}} sa lance. (prendre)', 'prit'),
        Q('Passé simple : « nous … ».', 'prîmes', 'prendîmes', 'prenâmes', n=3),
        Q('Passé simple : « tu … ton cahier ».', 'pris', 'prendis', 'prenas', n=4),
        V('Au passé simple, on écrit « il prendit ».', False, n=4,
          e='Non. On écrit il prit.')),

      N('liste',
        'Venir au présent : je viens, tu viens, il vient, nous venons, vous venez, ils '
        'viennent. Je venais, il venait, c’est l’imparfait.',
        'b41a-pv-venir-present', P('Présent ou imparfait', ('je viens', 'je venais'),
                                   ('il vient', 'il venait'),
                                   ('ils viennent', 'ils venaient')),
        ('simple', 'Le présent dit maintenant : aujourd’hui, je viens. L’imparfait dit avant : '
                   'hier, je venais.'),
        ('pas_a_pas', 'Mets « aujourd’hui » devant. Aujourd’hui, il vient. Aujourd’hui, ils '
                      'viennent.'),
        Q('Présent : « aujourd’hui, il … ».', 'vient', 'venait', 'vint'),
        V('Au présent, on écrit « ils viennent ».', True),
        T('Au présent : aujourd’hui, je {{1}} à l’école à pied. (venir)', 'viens'),
        T('Au présent : ils {{1}} nous voir. (venir)', 'viennent', n=3),
        Q('Présent : « maintenant, ils … ».', 'viennent', 'venaient', 'venent', n=4,
          e='Ils viennent. Venaient, c’est l’imparfait.'),
        V('« Je venais » est le présent de venir.', False, n=4,
          e='Non. Je venais, c’est l’imparfait. Au présent : je viens.')),

      N('liste',
        'Venir au futur simple : je viendrai, il viendra, ils viendront. Au passé simple : je '
        'vins, il vint, nous vînmes, vous vîntes, ils vinrent.',
        'b41a-pv-venir-ps', P('Venir', ('je viendrai', 'je vins'), ('il viendra', 'il vint'),
                              ('nous viendrons', 'nous vînmes'),
                              ('ils viendront', 'ils vinrent')),
        ('simple', 'Au futur, venir devient viendr. Au passé simple, il garde un n : je vins, '
                   'nous vînmes.'),
        ('visuel', 'Vînmes, vîntes : un n caché avant le m et le t.'),
        Q('Futur simple : « demain, je … ».', 'viendrai', 'viendrais', 'venirai'),
        V('Au passé simple, on écrit « nous vînmes », avec un n.', True),
        T('Au passé simple : ils {{1}} le soir. (venir)', 'vinrent'),
        Q('Passé simple : « il … ».', 'vint', 'venit', 'vena', n=3),
        Q('Passé simple : « vous … ».', 'vîntes', 'vîtes', 'veniez', n=4,
          e='Vous vîntes. Vîtes, sans n, c’est le verbe voir.'),
        V('Au passé simple, on écrit « ils vinremen ».', False, n=4,
          e='Non. On écrit ils vinrent.')),
      ),

    L(FR, 'Les différents types de sujets', GRAM, '2026-11-02',
      'Dans la phrase, le verbe s’accorde toujours avec son sujet, quelle que soit sa position. '
      'Il y a plusieurs types de sujets : le sujet multiple (plusieurs sujets pour un verbe), le '
      'sujet commun (un sujet pour plusieurs verbes), le sujet proche, le sujet éloigné et le '
      'sujet inversé, placé après le verbe.',
      'b41a-ts-couv', ['sujet multiple', 'sujet commun', 'sujet inversé'],

      N('definition',
        'Le verbe s’accorde toujours avec son sujet, quelle que soit sa position. Le sujet '
        'multiple, c’est plusieurs sujets pour un seul verbe : Paul et Eric partent au stade.',
        'b41a-ts-multiple', F('Le sujet multiple', 'Paul et Eric partent', '2 sujets, 1 verbe',
                              'verbe au pluriel', vif=(0,)),
        ('simple', 'Paul et Eric, ça fait deux : le verbe se met au pluriel, partent.'),
        ('pas_a_pas', 'Demande : qui est-ce qui part ? Paul et Eric. Deux sujets, donc ent.'),
        Q('Combien de verbes a un sujet multiple ?', 'un seul', 'deux', 'aucun'),
        V('Dans « Paul et Eric partent », il y a deux sujets.', True),
        T('Paul et Eric {{1}} au stade. (partir, présent)', 'partent'),
        Q('Quelle phrase a un sujet multiple ?', 'Ma mère et ma tante cuisinent.',
          'Ma mère cuisine et chante.', 'Ma mère cuisine.', n=3),
        V('Le verbe s’accorde avec son sujet seulement s’il est juste avant.', False, n=4,
          e='Non. Il s’accorde toujours, quelle que soit la position du sujet.')),

      N('definition',
        'Le sujet commun, c’est un sujet pour plusieurs verbes : Les élèves écrivent et '
        'bavardent en classe.',
        'b41a-ts-commun', F('Le sujet commun', 'Les élèves écrivent', 'et bavardent',
                            '1 sujet, 2 verbes'),
        ('simple', 'Un seul sujet, les élèves, fait deux actions : écrire et bavarder.'),
        ('visuel', 'Les élèves → écrivent (V1) et bavardent (V2).'),
        Q('Le sujet commun, c’est…', 'un sujet pour plusieurs verbes',
          'plusieurs sujets pour un verbe', 'un sujet après le verbe'),
        V('Dans « Les élèves écrivent et bavardent », le sujet est commun.', True),
        T('Les élèves écrivent et {{1}} en classe. (bavarder, présent)', 'bavardent',
          e='Les élèves écrivent et bavardent : les deux verbes s’accordent avec les élèves.'),
        Q('Dans quelle phrase le sujet est-il commun ?', 'Le chien court et aboie.',
          'Le chien et le chat courent.', 'Le chien court.', n=3),
        V('Avec un sujet commun, seul le premier verbe s’accorde.', False, n=4,
          e='Non. Tous les verbes s’accordent : ils écrivent et bavardent.')),

      N('relation',
        'Le sujet proche est près du verbe : Les piétons circulent sur le trottoir. Le sujet '
        'éloigné est loin du verbe : Les mamans, après leur longue journée de travail, rentrent.',
        'b41a-ts-proche', P('Proche ou éloigné', ('Les piétons', 'circulent'),
                            ('Les mamans, …,', 'rentrent')),
        ('simple', 'Proche : collé au verbe. Éloigné : des mots se glissent entre lui et le '
                   'verbe.'),
        ('pas_a_pas', 'Cache les mots entre virgules : « Les mamans rentrent ». Tu retrouves le '
                      'sujet.'),
        Q('Dans « Les mamans, après leur journée, rentrent », le sujet est…', 'éloigné',
          'proche', 'inversé'),
        V('Dans « Les piétons circulent », le sujet est proche.', True),
        T('Les mamans, après leur longue journée de travail, {{1}}. (rentrer, présent)',
          'rentrent'),
        Q('Quel est le sujet de « rentrent » dans la phrase des mamans ?', 'Les mamans',
          'leur journée', 'le travail', n=3),
        V('Un sujet éloigné ne s’accorde pas avec le verbe.', False, n=4,
          e='Non. Même loin, le sujet commande le verbe : les mamans rentrent.')),

      N('definition',
        'Le sujet inversé est placé après le verbe. On le trouve beaucoup dans les phrases '
        'interrogatives : Êtes-vous de Douala ?',
        'b41a-ts-inverse', F('Le sujet inversé', 'Êtes-vous de Douala ?', 'êtes : le verbe',
                             'vous : le sujet'),
        ('simple', 'Dans une question, le sujet passe souvent derrière le verbe, avec un trait '
                   'd’union.'),
        ('pas_a_pas', 'Remets la phrase à l’endroit : vous êtes de Douala. Le sujet est vous.'),
        Q('Où est placé le sujet inversé ?', 'après le verbe', 'avant le verbe',
          'loin du verbe'),
        V('Dans « Êtes-vous de Douala ? », le sujet est vous.', True),
        T('Dans « Viens-tu ? », le sujet inversé est {{1}}.', 'tu'),
        Q('Dans quelle phrase le sujet est-il inversé ?', 'Aimes-tu la pêche ?',
          'Tu aimes la pêche.', 'Paul aime la pêche.', n=3),
        V('Le sujet inversé est toujours placé avant le verbe.', False, n=4,
          e='Non. Inversé veut dire qu’il passe après le verbe.')),
      ),

    # ------------------------------------------------------- 3 novembre
    L(FR, 'Le participe passé', ORTHO, '2026-11-03',
      'Les temps composés se forment avec l’auxiliaire au temps simple correspondant et le '
      'participe passé du verbe. Le participe passé du 1er groupe finit par é (parlé), celui du '
      '2e groupe par i (fini). Celui du 3e groupe est variable : vendu, pris, vu, fait, écrit. '
      'Avec l’auxiliaire être, le participe passé s’accorde en genre et en nombre avec le sujet.',
      'b41a-pp-couv', ['parlé', 'fini', 'pris', 'tombée'],

      N('definition',
        'Les temps composés se conjuguent avec l’auxiliaire au temps simple correspondant et le '
        'participe passé du verbe à conjuguer.',
        'b41a-pp-def', P('Deux mots', ('l’auxiliaire', 'avons'),
                         ('le participe passé', 'pris')),
        ('simple', 'Nous avons pris : avons est l’auxiliaire, pris est le participe passé.'),
        ('visuel', 'Un temps composé, c’est deux mots qui marchent ensemble.'),
        Q('Dans « j’ai écrit », quel mot est le participe passé ?', 'écrit', 'ai', 'j’ai'),
        V('Un temps composé a un auxiliaire et un participe passé.', True),
        T('Temps composé = auxiliaire + {{1}} passé.', 'participe'),
        Q('Dans « elle est tombée », quel mot est l’auxiliaire ?', 'est', 'tombée', 'elle',
          n=3),
        V('Un temps composé s’écrit sans auxiliaire.', False, n=4,
          e='Non. Il faut toujours l’auxiliaire être ou avoir.')),

      N('relation',
        'Le participe passé du 1er groupe finit par é : parler, parlé. Celui du 2e groupe finit '
        'par i : finir, fini.',
        'b41a-pp-12', P('1er et 2e groupes', ('parler', 'parlé'), ('finir', 'fini')),
        ('simple', 'Er devient é. Ir du 2e groupe devient i.'),
        ('pas_a_pas', 'Pense à « j’ai… » : j’ai parlé, j’ai fini.'),
        Q('Quel est le participe passé de « parler » ?', 'parlé', 'parler', 'parlez'),
        V('Le participe passé de « finir » est fini.', True),
        T('Le participe passé de « manger » est {{1}}.', 'mangé'),
        Q('Quel est le participe passé de « grandir » ?', 'grandi', 'grandé', 'grandu', n=3),
        V('Le participe passé de « finir » est finé.', False, n=4,
          e='Non. Le 2e groupe fait i : fini.')),

      N('liste',
        'Le participe passé du 3e groupe est variable : vendre, vendu ; prendre, pris ; voir, '
        'vu ; vouloir, voulu ; faire, fait ; lire, lu ; écrire, écrit ; avoir, eu ; être, été.',
        'b41a-pp-3', P('Le 3e groupe', ('vendre', 'vendu'), ('prendre', 'pris'),
                       ('faire', 'fait'), ('écrire', 'écrit')),
        ('simple', 'Il n’y a pas une seule règle : chaque verbe a le sien, il faut l’apprendre.'),
        ('pas_a_pas', 'Pour la lettre muette, mets au féminin : prise, donc pris ; écrite, donc '
                      'écrit.'),
        Q('Quel est le participe passé de « prendre » ?', 'pris', 'prendu', 'prendé'),
        V('Le participe passé de « voir » est vu.', True),
        T('Le participe passé de « lire » est {{1}}.', 'lu'),
        A('Relie chaque verbe à son participe passé.', ('vendre', 'vendu'), ('faire', 'fait'),
          ('avoir', 'eu'), ('être', 'été')),
        Q('Quel est le participe passé de « écrire » ?', 'écrit', 'écrivé', 'écri', n=4),
        V('Le participe passé de « vouloir » est voulé.', False, n=4,
          e='Non. C’est voulu.')),

      N('relation',
        'Avec l’auxiliaire être, le participe passé s’accorde en genre et en nombre avec le '
        'sujet : je (fille) suis tombée ; nous étions tombées ; ils se sont perdus.',
        'b41a-pp-accord', F('Avec être, on accorde', 'elle est tombée', 'ils sont tombés',
                            'elles sont tombées', 'la porte est ouverte'),
        ('simple', 'Fille : on ajoute e. Plusieurs : on ajoute s. Plusieurs filles : es.'),
        ('histoire', 'Dans son conte, la maîtresse a ajouté un s rouge : ils se sont perdus.'),
        Q('Complète : « Les enfants se sont … ».', 'perdus', 'perdu', 'perdue'),
        V('On écrit « Tu (garçon) seras tombé ».', True),
        T('Complète : la porte est {{1}}. (ouvrir)', 'ouverte'),
        T('Complète : nous (filles) étions {{1}}. (tomber)', 'tombées', n=3),
        Q('Complète : « Le père et la mère sont … ».', 'partis', 'parti', 'partie', n=4,
          e='Partis : deux sujets, dont un garçon, donc le masculin pluriel.'),
        V('Avec être, le participe passé ne s’accorde jamais.', False, n=4,
          e='Non. Avec être, il s’accorde avec le sujet : elle est tombée.')),
      ),

    L(FR, 'Le 3e groupe aux temps composés de l’indicatif', CONJ, '2026-11-03',
      'Les verbes du 3e groupe se terminent à l’infinitif par oir, dre, ir ou re. Aux temps '
      'composés, on met l’auxiliaire avoir ou être et le participe passé. Passé composé : nous '
      'avons pris. Plus-que-parfait : j’avais vendu. Passé antérieur : nous fûmes tombés. Futur '
      'antérieur : tu auras écrit.',
      'b41a-g3c-couv', ['nous avons pris', 'j’avais vendu', 'tu auras écrit'],

      N('relation',
        'Passé composé : l’auxiliaire avoir ou être au présent et le participe passé du verbe. '
        'Exemple : nous avons pris.',
        'b41a-g3c-pc', F('Le passé composé', 'auxiliaire au présent', '+ participe passé',
                         'nous avons pris', 'il est venu'),
        ('simple', 'Avons, c’est avoir au présent. On ajoute pris.'),
        ('visuel', 'Nous avons pris : deux mots. Nous prîmes : un mot, c’est le passé simple.'),
        Q('Au passé composé, l’auxiliaire est…', 'au présent', 'à l’imparfait',
          'au passé simple'),
        V('« Nous avons pris » est au passé composé.', True),
        T('Au passé composé : j’ai {{1}} mon livre. (prendre)', 'pris'),
        Q('Laquelle de ces formes est au passé composé ?', 'il a vu', 'il vit', 'il voyait',
          n=3),
        V('« Nous prîmes » est au passé composé.', False, n=4,
          e='Non. Un seul mot : c’est le passé simple.')),

      N('relation',
        'Plus-que-parfait : l’auxiliaire avoir ou être à l’imparfait et le participe passé du '
        'verbe. Exemple : j’avais vendu.',
        'b41a-g3c-pqp', F('Le plus-que-parfait', 'auxiliaire à l’imparfait',
                          '+ participe passé', 'j’avais vendu', 'il était venu'),
        ('simple', 'Avais, c’est avoir à l’imparfait. On ajoute vendu.'),
        ('analogie', 'Le plus-que-parfait est à l’imparfait ce que le passé composé est au '
                     'présent.'),
        Q('Au plus-que-parfait, l’auxiliaire est…', 'à l’imparfait', 'au présent',
          'au futur simple'),
        V('« J’avais vendu » est au plus-que-parfait.', True),
        T('Au plus-que-parfait : j’{{1}} vendu mon vélo. (avoir, imparfait)', 'avais'),
        Q('Laquelle de ces formes est au plus-que-parfait ?', 'ils avaient lu', 'ils ont lu',
          'ils lisaient', n=3),
        V('« J’ai vendu » est au plus-que-parfait.', False, n=4,
          e='Non. Ai est au présent : c’est le passé composé.')),

      N('relation',
        'Passé antérieur : l’auxiliaire avoir ou être au passé simple et le participe passé. '
        'Exemple : nous fûmes tombés. Être au passé simple : je fus, il fut.',
        'b41a-g3c-pa', P('Être au passé simple', ('je fus', 'nous fûmes'),
                         ('tu fus', 'vous fûtes'), ('il fut', 'ils furent')),
        ('simple', 'Je fus et tu fus prennent un s. Il fut prend un t.'),
        ('pas_a_pas', 'Pense à il prit, il vint : avec il, le passé simple finit par t. Il fut.'),
        Q('Être au passé simple : « il … ».', 'fut', 'fus', 'fit'),
        V('Au passé antérieur, l’auxiliaire est au passé simple.', True),
        T('Au passé antérieur : il {{1}} tombé. (être, passé simple)', 'fut'),
        Q('Laquelle de ces formes est au passé antérieur ?', 'nous fûmes tombés',
          'nous étions tombés', 'nous sommes tombés', n=3),
        Q('Complète : « Elle … tombée » (passé antérieur).', 'fut', 'fus', 'futs', n=4,
          e='Elle fut tombée : avec elle, comme avec il, on écrit fut.'),
        V('On écrit « il fus tombé ».', False, n=4,
          e='Non. Avec il, on écrit il fut.')),

      N('relation',
        'Futur antérieur : l’auxiliaire avoir ou être au futur simple et le participe passé. '
        'Exemple : tu auras écrit. Avoir au futur : j’aurai, tu auras, il aura.',
        'b41a-g3c-fa', F('Le futur antérieur', 'auxiliaire au futur simple', '+ participe passé',
                         'tu auras écrit', 'il sera venu'),
        ('simple', 'Auras, c’est avoir au futur. Je fus, ce n’est pas avoir : c’est être au '
                   'passé simple.'),
        ('visuel', 'Tu écriras : un mot, futur simple. Tu auras écrit : deux mots, futur '
                   'antérieur.'),
        Q('Avoir au futur simple : « tu … ».', 'auras', 'fus', 'eus'),
        V('« Tu auras écrit » est au futur antérieur.', True),
        T('Au futur antérieur : demain, tu {{1}} écrit ta lettre. (avoir, futur)', 'auras'),
        Q('Laquelle de ces formes est au futur antérieur ?', 'j’aurai pris', 'je prendrai',
          'j’eus pris', n=3),
        V('« Je fus » est le futur simple du verbe avoir.', False, n=4,
          e='Non. Je fus, c’est être au passé simple. Avoir au futur : j’aurai.')),
      ),
]
