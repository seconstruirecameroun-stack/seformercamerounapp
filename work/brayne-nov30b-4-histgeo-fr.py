# -*- coding: utf-8 -*-
# BRAYNE, cahier « Histoire / Géographie / E.C.M », 16 au 30 novembre 2026 —
# onze leçons, en français.
#
# LAISSÉ DE CÔTÉ :
# - « Les droits de l’enfant : droit à l’éducation » (18 novembre) : le sujet
#   est déjà en base (« Les droits de l’enfant ») et la page est coupée en
#   plein milieu d’une phrase.
# - Les paroles de l’hymne national (26 novembre) : jamais recopiées. Son
#   histoire (auteurs, années) est déjà en base dans « L’histoire de l’hymne
#   national du Cameroun » ; la leçon du 26 novembre porte donc sur ce que la
#   page ajoute : les emblèmes nationaux.
# - Les devoirs « Nos Maths », exercices 126, 127 et 130 : ce n’est pas une
#   leçon.
# - Ce qui est incertain dans la transcription n’est pas demandé : « sa
#   culture » dans la définition du missionnaire, « goudronnées » et « mauvaise
#   prise en charge » dans le tableau des villes.
# - Dans la liste des fléaux sociaux, la prostitution et le féminicide ne sont
#   pas repris : sujets trop lourds pour un jeu de questions à 9 ans ; le
#   résumé dit « entre autres ».
#
# DOUBLON ÉVITÉ : « Les villes du Cameroun » et « Les activités de l’homme au
# village et en ville » existent déjà. La leçon du 24 novembre ne parle que des
# problèmes comparés de la ville et du village : elle s’appelle « Les problèmes
# des villes et des villages ».
#
# DATES : « L’endurance » n’est pas datée ; elle est entre la page du 18 et
# celle du 19 novembre : 2026-11-18. « Les fléaux sociaux » n’est pas datée ;
# elle suit la page du 30 novembre : 2026-11-30.
#
# CORRIGÉ PAR RAPPORT AU CAHIER :
# - « Né en 1715, l’islam… » : l’islam est bien plus ancien ; 1715 est l’année
#   où il entre au Cameroun, et c’est seulement cela que la leçon enseigne.
# - « Le christianisme arrive en 1845 » : Joseph Merrick est à Bimbia dès
#   1843 ; la leçon dit que le christianisme arrive avec les missionnaires
#   protestants, Merrick en 1843, puis Saker en 1845.
# - « Un Dieu appelé Jésus Christ » : les chrétiens croient en Dieu et en
#   Jésus-Christ ; la leçon l’écrit ainsi.
# - Saker « ouvre la 1re école du Cameroun » : Merrick avait déjà ouvert une
#   école à Bimbia ; la leçon dit que Saker ouvre une école à Douala.
# - « Le climat est le temps qu’il fait dans une région » : c’est le temps
#   qu’il fait habituellement, d’une année à l’autre. L’altitude et la
#   proximité de la mer ne sont pas des éléments mais des choses qui changent
#   le climat ; la leçon le dit ainsi.
# - Le climat équatorial « connaît également 2 saisons » : le type guinéen en
#   a quatre ; le nombre de saisons du climat équatorial n’est donc pas
#   demandé. « Type soudanais » est écrit « soudanien ».
# - « Les européens vont décider de les esxplorer » : de les exploiter.
# - « L’éducation modèle » : c’est l’éducateur modèle.
# - Vérifié : Pallottins allemands à Douala en 1890 avec le père Heinrich
#   Vieter, première mission à Marienberg sur la Sanaga ; conférence de Berlin
#   du 15 novembre 1884 au 26 février 1885, convoquée par Bismarck ; Théodore
#   Datouo élu président de l’Assemblée nationale le 17 mars 2026.

HG = 'Histoire-Géographie'
EC = 'ECM'

LECONS = [
    # ------------------------------------------------------- 16 novembre
    L(HG, 'Les religions au Cameroun', 'Histoire', '2026-11-16',
      'Une religion est un ensemble de croyances fondées sur la foi et les rites. Au Cameroun, il '
      'en existe trois. L’animisme est la première : on croit aux éléments de la nature et aux '
      'ancêtres. L’islam entre au Cameroun en 1715 avec des commerçants et des bergers. Le '
      'christianisme arrive avec les missionnaires. Aujourd’hui, toutes ces religions vivent '
      'ensemble.',
      'b31e-religions-couv', ['l’animisme', 'l’islam', 'le christianisme'],

      N('definition',
        'Une religion est un ensemble de croyances fondées sur la foi et les rites. Au Cameroun, '
        'il en existe trois.',
        'b31e-religions-def', F('La religion', 'des croyances', 'la foi', 'les rites',
                                '3 religions au Cameroun'),
        ('simple', 'Une religion, c’est ce que des personnes croient, et les gestes qu’elles '
                   'font ensemble pour prier.'),
        ('visuel', 'Trois portes d’un même quartier : chacune mène à une religion différente.'),
        Q('Sur quoi une religion est-elle fondée ?', 'sur la foi et les rites',
          'sur l’argent et le travail', 'sur les jeux et la fête'),
        V('Au Cameroun, il existe trois religions.', True),
        T('Une religion est un ensemble de {{1}}.', 'croyances'),
        Q('Combien de religions le cahier compte-t-il au Cameroun ?', '3', '2', '5', n=3),
        V('Une religion, ce sont seulement des fêtes.', False, n=4,
          e='Non. C’est un ensemble de croyances fondées sur la foi et les rites.')),

      N('definition',
        'L’animisme a été la première religion pratiquée au Cameroun. On croit aux éléments de '
        'la nature et aux ancêtres.',
        'b31e-religions-animisme', F('L’animisme', '1re religion du Cameroun',
                                     'les éléments de la nature', 'les ancêtres'),
        ('simple', 'Avant l’islam et le christianisme, les peuples du Cameroun pratiquaient '
                   'déjà l’animisme.'),
        ('visuel', 'Un grand arbre, une rivière, et le souvenir des grands-parents : voilà ce '
                   'que respecte l’animisme.'),
        Q('Quelle a été la première religion du Cameroun ?', 'l’animisme', 'l’islam',
          'le christianisme'),
        V('L’animisme fait croire aux ancêtres.', True),
        T('L’animisme fait croire aux éléments de la {{1}} et aux {{2}}.', 'nature', 'ancêtres'),
        Q('À quoi croit un animiste ?', 'à la nature et aux ancêtres',
          'à un seul livre venu d’Europe', 'aux machines et aux villes', n=3),
        V('L’animisme est arrivé au Cameroun après le christianisme.', False, n=4,
          e='Non. C’est la toute première religion pratiquée au Cameroun.')),

      N('date',
        'L’islam est la croyance en un Dieu appelé Allah. Il entre au Cameroun en 1715 avec des '
        'commerçants et des bergers installés dans les monts Mandara.',
        'b31e-religions-islam', F('L’islam', 'Dieu : Allah', 'entre au Cameroun en 1715',
                                  'monts Mandara → Adamaoua', 'le jihad : guerre sainte'),
        ('histoire', 'Des commerçants et des bergers s’installent dans les monts Mandara, puis '
                     'convertissent les peuples jusqu’à l’Adamaoua, parfois par le jihad.'),
        ('simple', 'Le jihad, dans ce récit, veut dire guerre sainte.'),
        Q('En quelle année l’islam entre-t-il au Cameroun ?', '1715', '1845', '1884'),
        V('Les musulmans appellent Dieu Allah.', True),
        T('L’islam entre au Cameroun en {{1}}.', '1715'),
        Q('Qui fait entrer l’islam au Cameroun ?', 'des commerçants et des bergers',
          'des missionnaires anglais', 'des explorateurs allemands', n=3),
        Q('Jusqu’où l’islam se répand-il depuis les monts Mandara ?', 'jusqu’à l’Adamaoua',
          'jusqu’à Douala', 'jusqu’à Limbé', n=4),
        V('Le jihad est une fête de mariage.', False, n=4,
          e='Non. Dans la leçon, le jihad est une guerre sainte.')),

      N('relation',
        'Le christianisme est la croyance en Dieu et en Jésus-Christ. Il arrive avec les '
        'missionnaires. Aujourd’hui, toutes ces religions vivent ensemble au Cameroun.',
        'b31e-religions-christ', F('Le christianisme', 'Dieu et Jésus-Christ',
                                   'apporté par les missionnaires', 'catholiques, protestants',
                                   'toutes cohabitent'),
        ('simple', 'Les missionnaires, catholiques et protestants comme Alfred Saker, ont fait '
                   'connaître Jésus-Christ aux peuples.'),
        ('analogie', 'Comme des voisins de familles différentes dans la même cour : les '
                     'religions cohabitent.'),
        Q('Qui a apporté le christianisme au Cameroun ?', 'les missionnaires',
          'les bergers du Nord', 'les chasseurs pygmées'),
        V('Au Cameroun, les religions cohabitent aujourd’hui.', True),
        T('Le christianisme a été apporté par les {{1}}.', 'missionnaires'),
        Q('Que veut dire « les religions cohabitent » ?', 'elles vivent ensemble',
          'elles se font la guerre', 'elles ont disparu', n=3),
        V('Le christianisme est la plus ancienne religion du Cameroun.', False, n=4,
          e='Non. La plus ancienne est l’animisme.')),
      ),

    # ------------------------------------------------------- 17 novembre
    L(HG, 'Le climat du Cameroun', 'Géographie', '2026-11-17',
      'Le climat est le temps qu’il fait habituellement dans une région : vents, températures, '
      'pluies. Le Cameroun a deux grands climats. Le climat tropical, plutôt sec, règne dans le '
      'Grand Nord : type sahélien à Maroua (steppe) et type soudanien à Ngaoundéré (savane). Le '
      'climat équatorial, humide, règne dans le Grand Sud : type guinéen (forêt dense) et type '
      'camerounien (côte et plateaux de l’Ouest).',
      'b31e-climat-couv', ['climat tropical', 'climat équatorial', 'la carte'],

      N('definition',
        'Le climat est le temps qu’il fait habituellement dans une région. Il dépend des vents, '
        'des températures, des pluies, de l’altitude et de la mer.',
        'b31e-climat-def', F('Le climat', 'les vents', 'les températures', 'les pluies',
                             'l’altitude, la mer'),
        ('simple', 'La météo, c’est le temps d’aujourd’hui ; le climat, c’est le temps qu’il '
                   'fait d’habitude, année après année.'),
        ('visuel', 'En montagne il fait plus frais ; près de la mer l’air est plus humide.'),
        Q('Qu’est-ce que le climat ?', 'le temps qu’il fait d’habitude dans une région',
          'la pluie d’un seul jour', 'la hauteur d’une montagne'),
        V('Les pluies font partie du climat.', True),
        T('Le climat dépend des vents, des températures et des {{1}}.', 'pluies'),
        Q('Lequel ne sert pas à décrire le climat ?', 'le nombre d’écoles', 'les pluies',
          'les températures', 'les vents', n=3),
        V('Le climat ne dépend pas de la proximité de la mer.', False, n=4,
          e='Non. La proximité de la mer et l’altitude changent le climat.')),

      N('liste',
        'Au Cameroun règnent deux grands ensembles climatiques : le climat tropical et le climat '
        'équatorial.',
        'b31e-climat-deux', P('Deux grands climats', ('tropical', 'Grand Nord'),
                              ('équatorial', 'Grand Sud')),
        ('simple', 'Le Nord a un climat tropical, le Sud un climat équatorial.'),
        ('visuel', 'Sur la carte : en haut, le tropical ; en bas, l’équatorial.'),
        Q('Combien de grands ensembles climatiques le Cameroun a-t-il ?', '2', '3', '5'),
        V('Le climat équatorial règne dans le Grand Sud.', True),
        T('Le climat {{1}} règne dans le Grand Nord.', 'tropical'),
        A('Relie chaque climat à sa région.', ('tropical', 'Grand Nord'),
          ('équatorial', 'Grand Sud')),
        V('Le climat tropical règne dans le Grand Sud.', False, n=4,
          e='Non. Le tropical règne dans le Grand Nord ; l’équatorial dans le Grand Sud.')),

      N('liste',
        'Le climat tropical est plutôt sec et a deux saisons. Type sahélien, très sec, à Maroua : '
        'la steppe. Type soudanien, peu humide, à Ngaoundéré : la savane.',
        'b31e-climat-tropical', P('Le climat tropical', ('sahélien', 'Maroua, steppe'),
                                  ('soudanien', 'Ngaoundéré, savane')),
        ('simple', 'Plus on monte vers le nord, plus il fait sec : à Maroua, il ne pousse que '
                   'la steppe.'),
        ('visuel', 'La steppe : de l’herbe rare. La savane : de hautes herbes et quelques '
                   'arbres.'),
        Q('Quel type de climat trouve-t-on à Maroua ?', 'le type sahélien', 'le type guinéen',
          'le type camerounien'),
        V('Le climat tropical a deux saisons.', True),
        T('À Maroua se développe la {{1}}.', 'steppe'),
        T('À Ngaoundéré se développe la {{1}}.', 'savane', n=3),
        Q('Lequel est le plus sec ?', 'le type sahélien', 'le type soudanien',
          'le type guinéen', n=4),
        V('La forêt dense pousse à Maroua.', False, n=4,
          e='Non. À Maroua, très sec, se développe la steppe.')),

      N('liste',
        'Le climat équatorial est humide. Type guinéen sur le plateau Sud-Camerounais : forêt '
        'dense. Type camerounien sur la côte et les hauts plateaux de l’Ouest.',
        'b31e-climat-equatorial', P('Le climat équatorial', ('guinéen', 'plateau du Sud'),
                                    ('camerounien', 'côte et Ouest')),
        ('simple', 'Au sud il pleut beaucoup : la forêt dense pousse bien.'),
        ('visuel', 'Sur la côte, la mangrove : des arbres aux longues racines dans l’eau '
                   'salée.'),
        Q('Comment est le climat équatorial ?', 'humide', 'très sec', 'glacé'),
        V('Le type camerounien règne sur la côte.', True),
        T('Sur le plateau Sud-Camerounais se développe la forêt {{1}}.', 'dense'),
        Q('Que trouve-t-on sur la côte, en plus de la forêt dense ?', 'la mangrove',
          'la steppe', 'le désert', n=3),
        Q('Où règne le type camerounien ?', 'sur la côte et les plateaux de l’Ouest',
          'à Maroua et dans le Grand Nord', 'à Ngaoundéré seulement', n=4),
        V('Le type guinéen est un climat tropical.', False, n=4,
          e='Non. Le type guinéen est un climat équatorial, comme le type camerounien.')),
      ),

    # ------------------------------------------------------- 18 novembre
    L(HG, 'Les premiers missionnaires au Cameroun', 'Histoire', '2026-11-18',
      'Un missionnaire va apporter sa religion dans un autre pays. Les '
      'premiers protestants : le Jamaïcain Joseph Merrick, à Bimbia en 1843, puis '
      'l’Anglais Alfred Saker, à Douala en 1845, qui fonde Victoria (Limbé). Les premiers '
      'missionnaires catholiques : les pères pallottins allemands, à Douala en 1890, avec le '
      'père Heinrich Vieter ; leur première mission est Marienberg, sur la Sanaga.',
      'b31e-mission-couv', ['Joseph Merrick', 'Alfred Saker', 'les pallottins'],

      N('definition',
        'Un missionnaire est une personne qui quitte son pays ou sa famille pour aller apporter '
        'sa religion dans un autre pays.',
        'b31e-mission-def', F('Le missionnaire', 'quitte son pays', 'va dans un autre pays',
                              'apporte sa religion'),
        ('simple', 'Le missionnaire part loin de chez lui pour faire connaître sa religion.'),
        ('histoire', 'Au XIXe siècle, des missionnaires venus de Jamaïque, d’Angleterre et '
                     'd’Allemagne arrivent sur la côte du Cameroun.'),
        Q('Que vient apporter un missionnaire ?', 'sa religion', 'des armes', 'des esclaves'),
        V('Un missionnaire quitte son pays.', True),
        T('Un missionnaire apporte sa {{1}} dans un autre pays.', 'religion'),
        Q('Qui est un missionnaire ?', 'un religieux venu d’un autre pays',
          'un berger du Grand Nord', 'un député de Yaoundé', n=3),
        V('Un missionnaire reste toute sa vie dans son village natal.', False, n=4,
          e='Non. Il quitte son pays ou sa famille pour aller dans un autre pays.')),

      N('date',
        'Premier missionnaire protestant : le Jamaïcain Joseph Merrick arrive à Bimbia en 1843. '
        'Il ouvre une école et apprend la langue isubu.',
        'b31e-mission-merrick', F('Joseph Merrick', 'Jamaïcain', 'Bimbia, 1843',
                                  'ouvre une école', 'apprend l’isubu'),
        ('simple', 'Pour parler aux habitants de Bimbia, Merrick apprend leur langue, l’isubu.'),
        ('histoire', 'Merrick est le premier de la liste ; Alfred Saker arrive deux ans plus '
                     'tard.'),
        Q('D’où vient Joseph Merrick ?', 'de la Jamaïque', 'd’Allemagne', 'de France'),
        V('Joseph Merrick s’installe à Bimbia.', True),
        T('Joseph Merrick arrive à Bimbia en {{1}}.', '1843'),
        Q('Quelle langue Joseph Merrick apprend-il ?', 'l’isubu', 'l’allemand', 'l’arabe', n=3),
        Q('Qu’ouvre Joseph Merrick à Bimbia ?', 'une école', 'un hôpital', 'une usine', n=4),
        V('Joseph Merrick était un missionnaire catholique.', False, n=4,
          e='Non. Il fait partie des premiers missionnaires protestants.')),

      N('date',
        'L’Anglais Alfred Saker arrive à Douala en 1845. Il bâtit l’église Bethel, ouvre une '
        'école, traduit la Bible en douala et fonde Victoria (Limbé).',
        'b31e-mission-saker', F('Alfred Saker', 'Anglais, Douala, 1845', 'l’église Bethel',
                                'la Bible en douala', 'fonde Victoria (Limbé)'),
        ('simple', 'Saker fonde la ville de Victoria, aujourd’hui Limbé, pour accueillir des '
                   'esclaves libérés.'),
        ('pas_a_pas', 'Saker : 1. arrive à Douala ; 2. bâtit Bethel ; 3. ouvre une école ; '
                      '4. traduit la Bible ; 5. fonde Victoria.'),
        Q('En quelle année Alfred Saker arrive-t-il à Douala ?', '1845', '1843', '1890'),
        V('Alfred Saker a traduit la Bible en langue douala.', True),
        T('Alfred Saker arrive à Douala en {{1}}.', '1845'),
        Q('Quel est le nom actuel de Victoria ?', 'Limbé', 'Kribi', 'Bimbia', n=3),
        Q('Pour qui Saker fonde-t-il Victoria ?', 'des esclaves libérés',
          'des soldats allemands', 'des commerçants arabes', n=4),
        V('Alfred Saker était allemand.', False, n=4,
          e='Non. Alfred Saker était anglais.')),

      N('date',
        'Premiers missionnaires catholiques : les pères pallottins allemands arrivent à Douala '
        'en 1890 avec le père Heinrich Vieter. Leur 1re mission : Marienberg, sur la Sanaga.',
        'b31e-mission-pallottins', F('Les pallottins', 'catholiques allemands',
                                     'Douala, 1890', 'père Heinrich Vieter',
                                     'Marienberg, sur la Sanaga'),
        ('simple', 'Les protestants arrivent les premiers ; les catholiques allemands arrivent '
                   'en 1890.'),
        ('pas_a_pas', 'Range les dates : 1843 Merrick, 1845 Saker, 1890 les pallottins.'),
        Q('Qui sont les premiers missionnaires catholiques ?', 'les pères pallottins',
          'Merrick et Saker', 'les bergers peuls'),
        V('Les pallottins étaient allemands.', True),
        T('Les pallottins arrivent à Douala en {{1}}.', '1890'),
        C('Range dans l’ordre d’arrivée.', 'Joseph Merrick', 'Alfred Saker', 'les pallottins'),
        Q('Sur quel fleuve est Marienberg ?', 'la Sanaga', 'le Wouri', 'la Bénoué', n=4),
        V('Les pallottins sont arrivés avant Alfred Saker.', False, n=4,
          e='Non. Saker arrive en 1845, les pallottins en 1890.')),
      ),

    L(EC, 'L’endurance', 'Éducation morale', '2026-11-18',
      'L’endurance est le courage de supporter la fatigue, la souffrance ou les difficultés sans '
      'abandonner : c’est tenir jusqu’au bout. Je dois finir mes exercices même s’ils sont longs '
      'et difficiles, continuer à travailler même fatigué, ne pas me plaindre pour un petit '
      'bobo, et travailler dur pour réussir et être la fierté de ma famille et de mon pays.',
      'b31e-endurance-couv', ['tenir bon', 'ne pas abandonner', 'travailler dur'],

      N('definition',
        'L’endurance est le courage de supporter la fatigue, la souffrance ou les difficultés '
        'sans abandonner. C’est tenir jusqu’au bout.',
        'b31e-endurance-def', F('L’endurance', 'supporter la fatigue', 'supporter la difficulté',
                                'ne pas abandonner', 'tenir jusqu’au bout'),
        ('analogie', 'Comme un coureur qui finit la course même quand ses jambes sont '
                     'lourdes.'),
        ('simple', 'Être endurant, c’est continuer quand c’est dur, au lieu de tout lâcher.'),
        Q('Qu’est-ce que l’endurance ?', 'tenir jusqu’au bout', 'abandonner vite',
          'se plaindre toujours'),
        V('L’endurance, c’est ne pas abandonner devant la difficulté.', True),
        T('L’endurance, c’est tenir jusqu’au {{1}}.', 'bout'),
        Q('Ton exercice est long et difficile. Que fais-tu ?', 'je continue jusqu’à la fin',
          'je le laisse et je joue', 'je copie sur mon voisin', n=3),
        V('Être endurant, c’est arrêter dès qu’on est fatigué.', False, n=4,
          e='Non. C’est supporter la fatigue sans abandonner.')),

      N('liste',
        'Je dois finir mes exercices même s’ils sont longs, continuer à travailler même fatigué '
        'et ne pas me plaindre pour un petit bobo.',
        'b31e-endurance-ecole', F('Je suis endurant', 'je finis mes exercices',
                                  'je continue, même fatigué', 'pas de plainte pour un bobo'),
        ('histoire', 'Paul s’écorche le genou en jouant. Il souffle, se relève et retourne en '
                     'classe sans pleurer : il est endurant.'),
        ('simple', 'Un petit bobo n’est pas une raison pour tout arrêter.'),
        Q('Que fait un élève endurant ?', 'il finit son travail', 'il dort en classe',
          'il pleure pour un rien'),
        V('Un élève endurant continue même quand il est fatigué.', True),
        T('Je ne dois pas me {{1}} pour un petit bobo.', 'plaindre'),
        Q('Lequel montre de l’endurance ?', 'refaire un calcul jusqu’à le réussir',
          'déchirer sa feuille de colère', 'rentrer avant la fin', n=3),
        V('Un enfant endurant pleure pour chaque petit bobo.', False, n=4,
          e='Non. Il ne se plaint pas pour un petit bobo.')),

      N('relation',
        'Je dois travailler dur pour réussir et être la fierté de ma famille et de mon pays.',
        'b31e-endurance-fierte', F('Pourquoi tenir bon ?', 'pour réussir',
                                   'fierté de ma famille', 'fierté de mon pays'),
        ('simple', 'Le travail dur d’aujourd’hui, c’est la réussite de demain.'),
        ('visuel', 'Un bulletin réussi, et toute la famille sourit.'),
        Q('Pourquoi dois-je travailler dur ?', 'pour réussir', 'pour me fatiguer',
          'pour punir les autres'),
        V('En travaillant dur, je peux être la fierté de mon pays.', True),
        T('Je travaille dur pour être la {{1}} de ma famille.', 'fierté'),
        Q('De qui puis-je être la fierté ?', 'de ma famille et de mon pays',
          'de personne', 'de mes seuls jouets', n=3),
        V('Réussir ne demande aucun effort.', False, n=4,
          e='Non. Pour réussir, il faut travailler dur.')),
      ),

    # ------------------------------------------------------- 19 novembre
    L(EC, 'La dictature', 'Éducation civique', '2026-11-19',
      'La dictature est un système où une seule personne ou un petit groupe prend tout le '
      'pouvoir et commande. Il n’y a pas de vote, le chef décide seul, les gens n’ont pas le '
      'droit de parler librement ni de critiquer, et il existe un seul parti politique. Les '
      'conséquences : les gens vivent dans la peur, il y a des conflits et des guerres, et le '
      'développement est bloqué.',
      'b31e-dictature-couv', ['un seul chef', 'pas de vote', 'la peur'],

      N('definition',
        'La dictature est un système de gestion où une seule personne ou un petit groupe prend '
        'tout le pouvoir et commande.',
        'b31e-dictature-def', F('La dictature', 'une seule personne', 'ou un petit groupe',
                                'prend tout le pouvoir'),
        ('analogie', 'Comme un jeu où un seul enfant fixe toutes les règles et où personne '
                     'd’autre n’a le droit de parler.'),
        ('simple', 'Dans une dictature, le pouvoir n’est pas partagé.'),
        Q('Dans une dictature, qui a le pouvoir ?', 'une personne ou un petit groupe',
          'tous les citoyens', 'les enfants'),
        V('Dans une dictature, une seule personne peut prendre tout le pouvoir.', True),
        T('Dans une dictature, un petit groupe prend tout le {{1}}.', 'pouvoir'),
        Q('Quel est le contraire de la dictature ?', 'la démocratie', 'la monarchie',
          'la colonisation', n=3),
        V('Dans une dictature, le pouvoir est partagé entre tous.', False, n=4,
          e='Non. Une seule personne ou un petit groupe prend tout le pouvoir.')),

      N('liste',
        'Ses caractéristiques : pas de vote, le chef décide seul, on n’a pas le droit de parler '
        'librement ni de critiquer, il y a un seul parti politique.',
        'b31e-dictature-traits', F('Les caractéristiques', 'pas de vote', 'le chef décide seul',
                                   'pas de parole libre', 'un seul parti'),
        ('simple', 'Sans vote, le peuple ne peut pas choisir ni changer son chef.'),
        ('pas_a_pas', 'Pour reconnaître une dictature, vérifie : vote ? parole libre ? '
                      'plusieurs partis ? Si c’est non, c’est une dictature.'),
        Q('Dans une dictature, y a-t-il des élections libres ?', 'non, il n’y a pas de vote',
          'oui, chaque année', 'oui, mais pour les enfants'),
        V('Dans une dictature, il existe un seul parti politique.', True),
        T('Dans une dictature, le chef décide {{1}}.', 'seul'),
        Q('Lequel est une caractéristique de la dictature ?', 'on ne peut pas critiquer le chef',
          'tout le monde vote librement', 'il y a plusieurs partis', n=3),
        V('Dans une dictature, chacun peut critiquer librement le chef.', False, n=4,
          e='Non. Les gens n’ont pas le droit de parler librement ni de critiquer.')),

      N('liste',
        'Les conséquences de la dictature : les gens vivent dans la peur, il y a des conflits et '
        'des guerres, et le développement est bloqué.',
        'b31e-dictature-consequences', F('Les conséquences', 'la peur', 'conflits et guerres',
                                         'développement bloqué'),
        ('simple', 'Quand on a peur de parler, on n’ose plus rien proposer : le pays avance '
                   'mal.'),
        ('visuel', 'Une route coupée par une barrière : c’est le développement bloqué.'),
        Q('Comment vivent les gens dans une dictature ?', 'dans la peur', 'dans la joie',
          'dans la liberté'),
        V('La dictature peut entraîner des guerres.', True),
        T('Dans une dictature, le développement est {{1}}.', 'bloqué'),
        Q('Laquelle est une conséquence de la dictature ?', 'des conflits et des guerres',
          'plus de libertés', 'des élections libres', n=3),
        V('La dictature aide le pays à se développer vite.', False, n=4,
          e='Non. Le développement est bloqué.')),
      ),

    # ------------------------------------------------------- 23 novembre
    L(HG, 'La conférence de Berlin', 'Histoire', '2026-11-23',
      'L’Afrique a d’énormes richesses : les Européens veulent les '
      'exploiter par la colonisation. Pour éviter les conflits entre eux, le chancelier allemand '
      'Otto von Bismarck convoque la conférence de Berlin, du 15 novembre 1884 au 26 février '
      '1885. Son but : fixer les règles de la colonisation de l’Afrique. 14 pays y prennent '
      'part, dont la France, la Belgique, la Grande-Bretagne et l’Espagne.',
      'b31e-berlin-couv', ['Bismarck', '1884-1885', 'la colonisation'],

      N('relation',
        'L’exploration de l’Afrique a révélé d’énormes richesses : les Européens décident de les '
        'exploiter par la colonisation.',
        'b31e-berlin-richesses', F('Pourquoi coloniser ?', 'l’exploration de l’Afrique',
                                   'd’énormes richesses', 'les exploiter',
                                   'la colonisation'),
        ('pas_a_pas', 'D’abord les explorateurs découvrent les richesses ; ensuite les '
                      'Européens veulent les prendre ; c’est la colonisation.'),
        ('simple', 'Coloniser, c’est aller prendre et diriger le pays d’un autre peuple.'),
        Q('Qu’a révélé l’exploration de l’Afrique ?', 'd’énormes richesses',
          'un continent vide', 'une mer de glace'),
        V('Les Européens voulaient exploiter les richesses de l’Afrique.', True),
        T('Les Européens exploitent l’Afrique par la {{1}}.', 'colonisation'),
        C('Range dans l’ordre.', 'l’exploration', 'la découverte des richesses',
          'la colonisation'),
        V('Les Européens sont venus en Afrique sans s’intéresser à ses richesses.', False, n=4,
          e='Non. Ils voulaient exploiter ses énormes richesses.')),

      N('date',
        'Pour éviter les conflits sur les territoires africains, le chancelier allemand Otto von '
        'Bismarck convoque la conférence de Berlin du 15 novembre 1884 au 26 février 1885.',
        'b31e-berlin-dates', F('La conférence de Berlin', 'convoquée par Bismarck',
                               'du 15 novembre 1884', 'au 26 février 1885'),
        ('histoire', 'Les pays d’Europe risquaient de se battre pour les mêmes terres. Bismarck '
                     'les réunit à Berlin pour discuter.'),
        ('simple', 'Berlin est la capitale de l’Allemagne ; Bismarck en était le chancelier.'),
        Q('Qui convoque la conférence de Berlin ?', 'Otto von Bismarck', 'Alfred Saker',
          'Joseph Merrick'),
        V('La conférence de Berlin commence en 1884.', True),
        T('La conférence de Berlin se termine en {{1}}.', '1885'),
        Q('Pourquoi Bismarck réunit-il cette conférence ?', 'pour éviter les conflits',
          'pour libérer l’Afrique', 'pour fêter Noël', n=3),
        Q('Dans quel pays se tient la conférence ?', 'en Allemagne', 'en France',
          'au Cameroun', n=4),
        V('La conférence de Berlin a eu lieu en 1945.', False, n=4,
          e='Non. Elle a eu lieu du 15 novembre 1884 au 26 février 1885.')),

      N('liste',
        'Le but de la conférence était de fixer les règles de la colonisation de l’Afrique. 14 '
        'pays y prennent part, dont la France, la Belgique, la Grande-Bretagne et l’Espagne.',
        'b31e-berlin-but', F('Le but', 'fixer les règles', 'de la colonisation', '14 pays',
                             'France, Belgique, G.-B., Espagne'),
        ('simple', 'Les Européens se mettent d’accord sur la manière de se partager l’Afrique.'),
        ('analogie', 'Comme des joueurs qui fixent les règles avant de jouer, mais sans '
                     'demander l’avis des Africains.'),
        Q('Quel était le but de la conférence de Berlin ?',
          'fixer les règles de la colonisation', 'construire des écoles',
          'interdire le commerce'),
        V('La France a pris part à la conférence de Berlin.', True),
        T('{{1}} pays prennent part à la conférence de Berlin.', '14'),
        Q('Lequel de ces pays était à la conférence ?', 'la Belgique', 'le Cameroun',
          'le Nigeria', n=3),
        V('Le but de la conférence était de libérer l’Afrique.', False, n=4,
          e='Non. Le but était de fixer les règles de sa colonisation.')),
      ),

    # ------------------------------------------------------- 24 novembre
    L(HG, 'Les problèmes des villes et des villages', 'Géographie', '2026-11-24',
      'Au Cameroun, les villes et les villages ont presque les mêmes problèmes, avec quelques '
      'différences. Au village : pas d’électricité, des routes poussiéreuses ou boueuses, peu '
      'd’écoles et d’enseignants, peu d’hôpitaux, peu de travail en dehors de l’agriculture. En '
      'ville : des coupures d’électricité, des embouteillages, de grandes écoles, beaucoup '
      'd’hôpitaux, mais beaucoup de chômage.',
      'b31e-villages-couv', ['la ville', 'le village', 'les problèmes'],

      N('definition',
        'Au Cameroun, les villes et les villages ont presque les mêmes problèmes, avec quelques '
        'différences entre eux.',
        'b31e-villages-intro', F('Les mêmes problèmes', 'l’électricité, les routes',
                                 'les écoles, la santé', 'le travail'),
        ('simple', 'Que l’on vive en ville ou au village, on a des soucis d’électricité, de '
                   'routes, d’écoles, de santé et de travail.'),
        ('visuel', 'Un tableau à deux colonnes : village d’un côté, ville de l’autre.'),
        Q('Les villes et les villages ont-ils les mêmes problèmes ?',
          'presque, avec des différences', 'non, aucun problème commun',
          'oui, exactement les mêmes'),
        V('Les villes ont aussi des problèmes.', True),
        T('Les villes et les villages ont presque les mêmes {{1}}.', 'problèmes'),
        Q('Lequel n’est pas dans le tableau des problèmes ?', 'la neige', 'la santé',
          'les routes', 'le travail', n=3),
        V('Seuls les villages ont des problèmes.', False, n=4,
          e='Non. Les villes en ont aussi, mais un peu différents.')),

      N('relation',
        'Électricité : pas d’électricité au village, des coupures fréquentes en ville. Routes : '
        'poussiéreuses ou boueuses au village, des embouteillages en ville.',
        'b31e-villages-routes', P('Village ou ville ?', ('pas de courant', 'village'),
                                  ('coupures', 'ville'), ('routes boueuses', 'village'),
                                  ('embouteillages', 'ville')),
        ('visuel', 'Au village, la voiture glisse dans la boue ; en ville, elle attend dans '
                   'l’embouteillage.'),
        ('simple', 'En ville il y a du courant, mais il est souvent coupé.'),
        Q('Quel problème d’électricité a la ville ?', 'des coupures fréquentes',
          'aucun poteau électrique', 'trop de lampes'),
        V('Au village, les routes sont souvent poussiéreuses ou boueuses.', True),
        T('En ville, il y a beaucoup d’{{1}}.', 'embouteillages'),
        A('Relie chaque problème au bon lieu.', ('pas d’électricité', 'au village'),
          ('des embouteillages', 'en ville')),
        V('Au village, le grand problème des routes, ce sont les embouteillages.', False, n=4,
          e='Non. Au village, les routes sont poussiéreuses ou boueuses.')),

      N('relation',
        'Écoles : peu d’écoles et manque d’enseignants au village, de grandes écoles en ville. '
        'Santé : peu d’hôpitaux au village, beaucoup d’hôpitaux en ville.',
        'b31e-villages-ecoles', P('École et santé', ('peu d’écoles', 'village'),
                                  ('grandes écoles', 'ville'), ('peu d’hôpitaux', 'village'),
                                  ('beaucoup d’hôpitaux', 'ville')),
        ('simple', 'Au village, il faut parfois marcher loin pour trouver une école ou un '
                   'centre de santé.'),
        ('visuel', 'Une petite école avec un seul maître, et loin d’elle un centre de santé.'),
        Q('Quel est le problème des écoles au village ?', 'il manque d’enseignants',
          'il y a trop d’écoles', 'les écoles sont trop grandes'),
        V('En ville, il y a beaucoup d’hôpitaux et de centres de santé.', True),
        T('Au village, on manque d’{{1}} et de centres de santé.', 'hôpitaux'),
        Q('Où trouve-t-on les grandes écoles ?', 'en ville', 'au village', 'dans la forêt',
          n=3),
        V('Au village, il y a plus d’hôpitaux qu’en ville.', False, n=4,
          e='Non. Le village manque d’hôpitaux et de centres de santé.')),

      N('relation',
        'Travail : au village, il n’y a pas de travail administratif, on vit de l’agriculture. '
        'En ville, il y a du chômage : beaucoup de personnes sans emploi.',
        'b31e-villages-travail', P('Le travail', ('agriculture', 'village'),
                                   ('chômage', 'ville')),
        ('simple', 'Le chômage, c’est quand on veut travailler mais qu’on ne trouve pas '
                   'd’emploi.'),
        ('analogie', 'Beaucoup de gens arrivent en ville pour chercher du travail, comme '
                     'beaucoup de mains autour d’un petit plat.'),
        Q('De quoi vit-on surtout au village ?', 'de l’agriculture', 'des bureaux',
          'des usines'),
        V('En ville, beaucoup de personnes sont sans emploi.', True),
        T('Être sans emploi, c’est être au {{1}}.', 'chômage'),
        Q('Quel problème de travail a la ville ?', 'le chômage', 'trop de champs',
          'pas d’agriculteurs', n=3),
        V('Au village, il y a beaucoup de travail dans les bureaux.', False, n=4,
          e='Non. Au village, il n’y a pas de travail administratif ; on vit de l’agriculture.')),
      ),

    L(EC, 'L’éducateur modèle', 'Éducation morale', '2026-11-24',
      'L’éducateur modèle est celui qui prêche par l’exemple, à travers son comportement. Ses '
      'qualités sont la ponctualité, l’assiduité, la régularité, l’impartialité, la propreté et '
      'le travail bien fait. Un éducateur modèle est aimé de tous grâce à sa passion pour son '
      'travail.',
      'b31e-educateur-couv', ['l’exemple', 'les qualités', 'la passion'],

      N('definition',
        'L’éducateur modèle est celui qui prêche par l’exemple, à travers son comportement.',
        'b31e-educateur-def', F('L’éducateur modèle', 'prêche par l’exemple',
                                'par son comportement'),
        ('simple', 'Il ne fait pas que dire : il fait lui-même ce qu’il demande aux enfants.'),
        ('histoire', 'Le maître demande d’arriver à l’heure, et il est toujours là le premier : '
                     'il prêche par l’exemple.'),
        Q('Comment l’éducateur modèle enseigne-t-il ?', 'par son exemple', 'par la peur',
          'par les cris'),
        V('L’éducateur modèle montre l’exemple par son comportement.', True),
        T('L’éducateur modèle prêche par l’{{1}}.', 'exemple'),
        Q('Le maître qui prêche par l’exemple…', 'fait ce qu’il demande',
          'dit une chose et fait l’inverse', 'ne vient pas en classe', n=3),
        V('Un éducateur modèle demande aux enfants ce qu’il ne fait jamais lui-même.', False,
          n=4, e='Non. Il prêche par l’exemple.')),

      N('liste',
        'Les qualités d’un éducateur modèle : la ponctualité, l’assiduité, la régularité, '
        'l’impartialité, la propreté et le travail bien fait.',
        'b31e-educateur-qualites', F('Ses qualités', 'ponctualité, assiduité', 'régularité',
                                     'impartialité, propreté', 'le travail bien fait'),
        ('pas_a_pas', 'Ponctuel : à l’heure. Assidu : toujours présent. Impartial : juste avec '
                      'tous les élèves.'),
        ('simple', 'Un bon éducateur est à l’heure, présent, juste, propre, et fait bien son '
                   'travail.'),
        Q('Quelle est une qualité d’un éducateur modèle ?', 'la ponctualité', 'la paresse',
          'le retard'),
        V('L’impartialité est une qualité de l’éducateur modèle.', True),
        T('Être toujours à l’heure, c’est la {{1}}.', 'ponctualité'),
        Q('Un maître juste avec tous les élèves est…', 'impartial', 'absent', 'en retard',
          n=3),
        A('Relie chaque qualité à son sens.', ('ponctualité', 'être à l’heure'),
          ('assiduité', 'être toujours présent'), ('impartialité', 'être juste avec tous')),
        V('La saleté fait partie des qualités de l’éducateur modèle.', False, n=4,
          e='Non. C’est la propreté qui en fait partie.')),

      N('relation',
        'Un éducateur modèle est aimé de tous grâce à sa passion pour son travail.',
        'b31e-educateur-passion', F('Aimé de tous', 'grâce à sa passion',
                                    'pour son travail'),
        ('simple', 'Quand on aime son travail, ça se voit, et les autres vous aiment.'),
        ('visuel', 'Un maître qui sourit en expliquant, et des élèves qui l’écoutent.'),
        Q('Pourquoi l’éducateur modèle est-il aimé de tous ?', 'pour sa passion du travail',
          'parce qu’il crie fort', 'parce qu’il part tôt'),
        V('L’éducateur modèle aime son travail.', True),
        T('L’éducateur modèle est aimé grâce à sa {{1}}.', 'passion'),
        Q('Qui est aimé de tous ?', 'l’éducateur passionné', 'l’éducateur paresseux',
          'l’éducateur toujours absent', n=3),
        V('Un éducateur modèle n’aime pas son travail.', False, n=4,
          e='Non. Il a de la passion pour son travail.')),
      ),

    # ------------------------------------------------------- 26 novembre
    L(EC, 'Les emblèmes nationaux du Cameroun', 'Éducation à la citoyenneté', '2026-11-26',
      'Les emblèmes nationaux sont des symboles qui permettent d’identifier un pays sur le plan '
      'international. Ceux du Cameroun sont les armoiries et le sceau, qui donnent un caractère '
      'officiel à tous les documents, le drapeau, la devise et l’hymne national.',
      'b31e-emblemes-couv', ['le drapeau', 'la devise', 'les armoiries', 'l’hymne national'],

      N('definition',
        'Les emblèmes nationaux sont des symboles qui permettent d’identifier un pays sur le '
        'plan international.',
        'b31e-emblemes-def', F('Les emblèmes nationaux', 'des symboles',
                               'pour reconnaître un pays', 'dans le monde entier'),
        ('analogie', 'Comme le maillot d’une équipe : on la reconnaît de loin.'),
        ('simple', 'Aux Jeux, on reconnaît chaque pays à son drapeau et à son hymne.'),
        Q('À quoi servent les emblèmes nationaux ?', 'à identifier un pays',
          'à payer les impôts', 'à choisir le maire'),
        V('Les emblèmes nationaux sont des symboles.', True),
        T('Les emblèmes nationaux sont des {{1}}.', 'symboles'),
        Q('Un drapeau vert, rouge, jaune au stade : à quoi sert-il ?',
          'à reconnaître le pays', 'à décorer seulement', 'à dire l’heure', n=3),
        V('Les emblèmes nationaux servent à cacher un pays.', False, n=4,
          e='Non. Ils permettent de l’identifier sur le plan international.')),

      N('liste',
        'Les emblèmes du Cameroun sont les armoiries, le sceau, le drapeau, la devise et l’hymne '
        'national.',
        'b31e-emblemes-liste', F('Les emblèmes', 'les armoiries', 'le sceau', 'le drapeau',
                                 'la devise', 'l’hymne national'),
        ('pas_a_pas', 'Compte-les sur tes doigts : armoiries, sceau, drapeau, devise, hymne. '
                      'Cinq.'),
        ('simple', 'L’hymne national est un emblème qu’on chante ; le drapeau, un emblème '
                   'qu’on regarde.'),
        Q('Lequel est un emblème du Cameroun ?', 'le drapeau', 'le stade', 'le marché'),
        V('L’hymne national est un emblème national.', True),
        T('Le drapeau, la {{1}} et l’hymne sont des emblèmes.', 'devise'),
        Q('Lequel n’est pas un emblème national ?', 'le ballon de football', 'le sceau',
          'les armoiries', 'la devise', n=3),
        Q('Combien d’emblèmes le cahier cite-t-il ?', '5', '2', '3', n=4),
        V('Le sceau n’est pas un emblème du Cameroun.', False, n=4,
          e='Non. Le sceau est l’un des emblèmes du Cameroun.')),

      N('relation',
        'Les armoiries et le sceau donnent un caractère officiel à tous les documents.',
        'b31e-emblemes-sceau', P('Officiel', ('les armoiries', 'documents'),
                                 ('le sceau', 'documents')),
        ('simple', 'Un document qui porte le sceau ou les armoiries vient de l’État : il est '
                   'officiel.'),
        ('visuel', 'Un tampon en haut d’une lettre : on sait qu’elle est vraie et officielle.'),
        Q('Que donnent les armoiries et le sceau aux documents ?', 'un caractère officiel',
          'une jolie couleur', 'un prix plus bas'),
        V('Le sceau rend un document officiel.', True),
        T('Le sceau donne un caractère {{1}} aux documents.', 'officiel'),
        Q('Quels emblèmes rendent un document officiel ?', 'les armoiries et le sceau',
          'le drapeau et l’hymne', 'la devise seule', n=3),
        V('Le sceau sert à chanter pendant les fêtes.', False, n=4,
          e='Non. Le sceau donne un caractère officiel aux documents.')),
      ),

    # ------------------------------------------------------- 30 novembre
    L(EC, 'Les fléaux sociaux', 'Éducation morale', '2026-11-30',
      'Un fléau social est un problème qui touche l’ensemble des citoyens d’un pays : le '
      'tribalisme, l’alcoolisme, le vandalisme, la corruption, le népotisme, la drogue, entre '
      'autres. Pour lutter contre eux : être modéré avec l’alcool, éviter la drogue et le tabac, '
      'aimer le travail, être tolérant, aimer soi-même, les autres et les institutions de l’État, '
      'et éviter la mauvaise compagnie.',
      'b31e-fleaux-couv', ['la corruption', 'la drogue', 'la tolérance'],

      N('definition',
        'Un fléau social est un problème qui touche l’ensemble des citoyens d’un pays.',
        'b31e-fleaux-def', F('Un fléau social', 'un problème', 'qui touche tous les citoyens',
                             'd’un pays'),
        ('analogie', 'Comme une maladie qui ne frappe pas une seule maison, mais tout le '
                     'quartier.'),
        ('simple', 'Un fléau social fait du mal à tout le pays, pas à une seule personne.'),
        Q('Qu’est-ce qu’un fléau social ?', 'un problème qui touche tout le pays',
          'une fête nationale', 'une bonne habitude'),
        V('Un fléau social touche l’ensemble des citoyens.', True),
        T('Un fléau social touche l’ensemble des {{1}} d’un pays.', 'citoyens'),
        Q('Lequel est un fléau social ?', 'la corruption', 'la politesse', 'le sport', n=3),
        V('Un fléau social ne touche qu’une seule personne.', False, n=4,
          e='Non. Il touche l’ensemble des citoyens d’un pays.')),

      N('liste',
        'Des fléaux sociaux : le tribalisme, l’alcoolisme, le vandalisme, la corruption, le '
        'népotisme et la consommation de la drogue.',
        'b31e-fleaux-liste', F('Les fléaux sociaux', 'tribalisme, népotisme',
                               'alcoolisme, drogue', 'vandalisme', 'corruption'),
        ('pas_a_pas', 'Tribalisme : préférer sa tribu. Népotisme : favoriser sa famille. '
                      'Vandalisme : casser les biens de tous.'),
        ('simple', 'Corruption : donner ou recevoir de l’argent pour obtenir ce qui n’est pas '
                   'juste.'),
        Q('Casser les tables de l’école, c’est…', 'du vandalisme', 'du tribalisme',
          'du népotisme'),
        V('L’alcoolisme est un fléau social.', True),
        T('Donner de l’argent pour tricher, c’est la {{1}}.', 'corruption'),
        Q('Préférer les gens de sa tribu, c’est…', 'le tribalisme', 'le vandalisme',
          'l’alcoolisme', n=3),
        Q('Un chef qui donne tous les postes à sa famille fait…', 'du népotisme',
          'du vandalisme', 'de l’alcoolisme', n=4),
        V('La consommation de la drogue n’est pas un fléau social.', False, n=4,
          e='Non. La drogue fait partie des fléaux sociaux.')),

      N('liste',
        'Pour lutter contre les fléaux : être modéré avec l’alcool, éviter drogue et tabac, '
        'aimer le travail, être tolérant, aimer les autres, éviter la mauvaise compagnie.',
        'b31e-fleaux-lutte', F('Pour lutter', 'pas de drogue ni tabac', 'aimer le travail',
                               'être tolérant', 'aimer les autres',
                               'fuir la mauvaise compagnie'),
        ('simple', 'Bien choisir ses amis protège : la mauvaise compagnie entraîne vers les '
                   'fléaux.'),
        ('histoire', 'Un camarade te propose une cigarette. Tu dis non et tu t’éloignes : tu '
                     'luttes contre un fléau.'),
        Q('Que dois-je éviter ?', 'la mauvaise compagnie', 'le travail', 'mes parents'),
        V('Être tolérant aide à lutter contre les fléaux sociaux.', True),
        T('Je dois éviter la drogue et le {{1}}.', 'tabac'),
        Q('On te propose de la drogue. Que fais-tu ?', 'je refuse et je m’éloigne',
          'j’essaie un peu', 'je la garde pour plus tard', n=3),
        V('Pour lutter contre les fléaux, il faut détester le travail.', False, n=4,
          e='Non. Il faut avoir l’amour du travail.')),
      ),

    L(EC, 'L’Assemblée nationale', 'Éducation à la citoyenneté', '2026-11-30',
      'L’Assemblée nationale est la chambre basse du Parlement camerounais. Elle compte 180 '
      'députés élus pour un mandat de 5 ans. Son président est l’honorable Théodore Datouo. Elle '
      'a pour rôle de voter les lois et le budget, et de contrôler l’action du gouvernement.',
      'b31e-assemblee-couv', ['180 députés', 'voter les lois', 'le Parlement'],

      N('definition',
        'L’Assemblée nationale est la chambre basse du Parlement camerounais.',
        'b31e-assemblee-def', F('L’Assemblée nationale', 'la chambre basse',
                                'du Parlement camerounais'),
        ('simple', 'Le Parlement a deux chambres ; l’Assemblée nationale est la chambre basse.'),
        ('visuel', 'Une grande salle à Yaoundé où les députés s’assoient pour débattre.'),
        Q('Qu’est-ce que l’Assemblée nationale ?', 'la chambre basse du Parlement',
          'le palais du président', 'un grand marché'),
        V('L’Assemblée nationale fait partie du Parlement.', True),
        T('L’Assemblée nationale est la chambre {{1}} du Parlement.', 'basse'),
        Q('De quoi l’Assemblée nationale fait-elle partie ?', 'du Parlement',
          'de l’armée', 'de l’école', n=3),
        V('L’Assemblée nationale est la chambre haute du Parlement.', False, n=4,
          e='Non. C’est la chambre basse.')),

      N('liste',
        'Elle compte 180 députés élus pour un mandat de 5 ans. Elle a à sa tête un président : '
        'l’honorable Théodore Datouo.',
        'b31e-assemblee-deputes', F('Les députés', '180 députés', 'élus pour 5 ans',
                                    'président : Théodore Datouo'),
        ('simple', 'Le peuple vote pour choisir ses députés ; ils restent 5 ans, puis on vote '
                   'de nouveau.'),
        ('pas_a_pas', 'Retiens deux nombres : 180 députés, 5 ans de mandat.'),
        Q('Combien de députés compte l’Assemblée nationale ?', '180', '100', '18'),
        V('Les députés sont élus.', True),
        T('Les députés sont élus pour un mandat de {{1}} ans.', '5'),
        T('L’Assemblée nationale compte {{1}} députés.', '180', n=3),
        Q('Qui préside l’Assemblée nationale ?', 'Théodore Datouo', 'Alfred Saker',
          'Joseph Merrick', n=4),
        V('Les députés sont élus pour 10 ans.', False, n=4,
          e='Non. Leur mandat dure 5 ans.')),

      N('liste',
        'L’Assemblée nationale a pour rôle de voter les lois, de voter le budget et de contrôler '
        'l’action du gouvernement.',
        'b31e-assemblee-role', F('Son rôle', 'voter les lois', 'voter le budget',
                                 'contrôler le gouvernement'),
        ('simple', 'Les députés font les lois et vérifient que le gouvernement travaille bien.'),
        ('analogie', 'Comme les parents qui vérifient les dépenses de la maison, les députés '
                     'votent le budget du pays.'),
        Q('Que votent les députés ?', 'les lois et le budget', 'les notes des élèves',
          'les prix du marché'),
        V('L’Assemblée nationale contrôle l’action du gouvernement.', True),
        T('L’Assemblée nationale vote les {{1}} et le budget.', 'lois'),
        Q('Lequel est un rôle de l’Assemblée nationale ?', 'contrôler le gouvernement',
          'diriger l’armée', 'construire les routes', n=3),
        V('L’Assemblée nationale ne vote jamais les lois.', False, n=4,
          e='Non. Voter les lois est l’un de ses rôles.')),
      ),
]
