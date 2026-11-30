# -*- coding: utf-8 -*-
# BRAYNE, cahier de Sciences, 16 au 30 novembre 2026 — neuf leçons, en
# français (sept en Sciences, deux en Technologie).
#
# AUCUN DOUBLON avec les titres déjà en base. « Air pollution » (en) porte sur
# la pollution, pas sur la composition de l-air.
#
# FUSIONNÉES : « Le volcan » (23 novembre) et « L-éruption volcanique » (page
# non datée, entre le 25 et le 26 novembre) font une seule leçon, datée du 23
# novembre, jour de la première.
#
# LAISSÉ DE CÔTÉ : la page 2 de « La protection des plantes » est floue ; les
# produits qu-on y devine (bouillie bordelaise, insecticides, fongicides) et
# les « méthodes » ne sont pas sûrs : la leçon s-en tient à la page 1, sans
# rien sur les moyens de protection. Dans « La transmission des mouvements »,
# « machine à coudre » et « moulin à écraser » de la liste finale sont
# incertains : non repris (la machine à coudre reste, sûre, comme exemple de
# courroie simple). La « peinture » comme protection contre la rouille est
# incertaine : non demandée. Les petits signes rouges de la marge ne sont pas
# des notes : rien à en tirer.
#
# CORRIGÉ PAR RAPPORT AU CAHIER :
# - Digestion : le cahier place la bile et le suc pancréatique dans l-estomac.
#   Dans l-estomac agit le suc gastrique ; la bile (du foie) et le suc
#   pancréatique agissent dans l-intestin grêle, avec le suc intestinal.
# - Air : « l-azote nécessaire pour la croissance des plantes » n-est pas
#   repris tel quel : les plantes ne prennent pas l-azote de l-air, elles le
#   prennent dans le sol. La leçon dit seulement que l-azote est le gaz le plus
#   abondant (78 %). « Tous les êtres vivants » devient « les êtres vivants ».
# - Rotation : « sur un axe » devient « autour d-un axe ». Translation : c-est
#   le piston de la seringue (et le liquide qu-il pousse) qui va en ligne droite.
# - Volcan : le cahier dit « magma appelés laves » ; le magma s-appelle lave
#   quand il sort du volcan. « Ouverture sur la croûte » devient « dans la
#   croûte ». L-éruption émet des matériaux « dangereux » (la lave brûle, les
#   gaz et les cendres sont toxiques) plutôt que tous « toxiques ».
# - Transmission : le cahier dit que courroie, chaîne et roues dentées
#   transforment une rotation en translation. Elles TRANSMETTENT une rotation
#   d-une roue à une autre ; c-est le tire-bouchon (vu le 18 novembre) qui
#   transforme une rotation en translation. Ajouté parce que c-est sûr : la
#   courroie croisée inverse le sens de rotation, deux roues dentées qui
#   s-engrènent tournent en sens inverse.
# - Combustion : le cahier la définit comme « décomposition d-un corps » avec
#   deux éléments, et range la chaleur parmi les comburants et le fer parmi
#   les combustibles. Corrigé : brûler, c-est une réaction d-un combustible
#   (papier, bois) avec le comburant, l-oxygène de l-air ; il faut aussi de la
#   chaleur pour la démarrer : trois conditions, le triangle du feu. Le fer
#   reste à sa place dans la combustion lente (la rouille).
# - Organes excréteurs : le cahier fait produire la sueur par les reins. Les
#   reins font l-urine ; la sueur est faite par les glandes sudoripares de la
#   peau, qui est elle-même un organe excréteur.

SC = 'Sciences'
TE = 'Technologie'
SV = 'Science de la vie'
ST = 'Sciences de la Terre'
SP = 'Sciences physiques et chimiques'
SA = 'Sciences agropastorales'
TM = 'Les mouvements'

LECONS = [
    # ------------------------------------------------------- 16 novembre
    L(SC, 'La digestion', SV, '2026-11-16',
      'La digestion transforme les aliments en un liquide qui passe dans le sang. Elle commence '
      'dans la bouche : les dents mâchent et la salive imbibe les aliments. Ils '
      'descendent par l’œsophage dans l’estomac, où le suc gastrique en fait une bouillie. Dans '
      'l’intestin grêle, la bile, le suc pancréatique et le suc intestinal en font un liquide '
      'qui passe dans le sang. Les déchets sortent par l’anus.',
      'b31f-dig-couv', ['la bouche', 'l’estomac', 'l’intestin grêle'],

      N('definition',
        'La digestion est la transformation des aliments que nous mangeons en un liquide '
        'capable de passer dans le sang.',
        'b31f-dig-def', F('La digestion', 'aliments', '↓', 'liquide', '↓', 'dans le sang'),
        ('simple', 'Ton corps ne peut pas utiliser un morceau de pain : il doit d’abord le '
                   'changer en liquide.'),
        ('analogie', 'Comme le manioc qu’on écrase et qu’on mouille pour en faire une pâte : '
                     'le corps change les aliments pour s’en servir.'),
        Q('En quoi la digestion transforme-t-elle les aliments ?', 'en un liquide',
          'en un gaz', 'en poudre'),
        V('Les aliments digérés passent dans le sang.', True),
        T('La digestion transforme les aliments en un liquide qui passe dans le {{1}}.',
          'sang'),
        Q('Pourquoi faut-il digérer les aliments ?', 'pour qu’ils passent dans le sang',
          'pour qu’ils restent dans la bouche', 'pour qu’ils deviennent plus durs', n=3),
        V('La digestion transforme les aliments en air.', False, n=4,
          e='Non. Elle les transforme en un liquide qui passe dans le sang.')),

      N('relation',
        'La digestion commence dans la bouche : les dents broient les aliments (la mastication) '
        'et la salive les imbibe.',
        'b31f-dig-bouche', P('Dans la bouche', ('les dents', 'broient'),
                             ('la salive', 'imbibe')),
        ('simple', 'Mâcher longtemps, c’est déjà digérer : les morceaux deviennent petits et '
                   'mouillés.'),
        ('visuel', 'Mâche un morceau de pain longtemps : il devient une petite boule molle.'),
        Q('Où commence la digestion ?', 'dans la bouche', 'dans l’estomac', 'dans le sang'),
        V('La mastication est le travail des dents.', True),
        T('Le travail des dents qui broient les aliments s’appelle la {{1}}.', 'mastication'),
        A('Relie chaque partie de la bouche à son travail.', ('les dents', 'broient'),
          ('la salive', 'mouille les aliments'), n=3),
        Q('Que fait la salive ?', 'elle imbibe les aliments', 'elle broie les aliments',
          'elle les envoie dans le sang', n=4),
        V('Ce sont les dents qui imbibent les aliments de salive.', False, n=4,
          e='Non. Les dents broient ; c’est la salive qui mouille les aliments.')),

      N('relation',
        'Par l’œsophage, les aliments arrivent dans l’estomac : le suc gastrique les transforme '
        'en une bouillie blanchâtre.',
        'b31f-dig-estomac', F('L’estomac', 'œsophage → estomac', 'suc gastrique',
                              'une bouillie blanchâtre'),
        ('simple', 'L’œsophage est le tuyau qui va de la gorge à l’estomac.'),
        ('analogie', 'L’estomac est comme une marmite qui remue les aliments dans un jus.'),
        Q('Quel tuyau conduit les aliments à l’estomac ?', 'l’œsophage', 'l’anus',
          'le gros intestin'),
        V('Dans l’estomac, les aliments deviennent une bouillie.', True),
        T('Dans l’estomac, le suc {{1}} transforme les aliments en bouillie.', 'gastrique'),
        Q('Quel suc agit dans l’estomac ?', 'le suc gastrique', 'le suc intestinal',
          'la salive seule', n=3),
        V('La bile agit dans l’estomac.', False, n=4,
          e='Non. Dans l’estomac agit le suc gastrique ; la bile agit dans l’intestin grêle.')),

      N('relation',
        'Dans l’intestin grêle, la bile, le suc pancréatique et le suc intestinal changent la '
        'bouillie en un liquide qui passe dans le sang.',
        'b31f-dig-grele', F('L’intestin grêle', 'la bile', 'le suc pancréatique',
                            'le suc intestinal', '→ un liquide dans le sang'),
        ('simple', 'C’est dans l’intestin grêle que la nourriture devient enfin un liquide '
                   'utile au corps.'),
        ('pas_a_pas', 'La bouillie arrive. Trois sucs la travaillent : la bile, le suc '
                      'pancréatique, le suc intestinal. Le liquide obtenu passe dans le sang.'),
        Q('Où la bouillie devient-elle un liquide qui passe dans le sang ?',
          'dans l’intestin grêle', 'dans la bouche', 'dans l’œsophage'),
        V('Le suc intestinal agit dans l’intestin grêle.', True),
        T('La bile et le suc {{1}} agissent dans l’intestin grêle.', 'pancréatique'),
        Q('Lequel n’agit PAS dans l’intestin grêle ?', 'la salive', 'la bile',
          'le suc intestinal', n=3),
        V('Le liquide fait dans l’intestin grêle sort par l’anus.', False, n=4,
          e='Non. Ce liquide passe dans le sang ; seuls les déchets sortent par l’anus.')),

      N('liste',
        'Les déchets vont dans le gros intestin et sortent du corps par l’anus. Le trajet : '
        'bouche, œsophage, estomac, intestin grêle, gros intestin, anus.',
        'b31f-dig-trajet', F('Le trajet', 'bouche → œsophage', '→ estomac',
                             '→ intestin grêle', '→ gros intestin → anus'),
        ('simple', 'Ce que le corps ne peut pas utiliser devient un déchet : il sort par '
                   'l’anus.'),
        ('visuel', 'Sur le schéma « Appareil digestif », suis le tube du haut en bas : de la '
                   'bouche jusqu’à l’anus.'),
        Q('Par où sortent les déchets de la digestion ?', 'par l’anus', 'par la bouche',
          'par l’estomac'),
        V('Les déchets passent par le gros intestin.', True),
        T('Les déchets sortent du corps par l’{{1}}.', 'anus'),
        C('Range le trajet des aliments.', 'la bouche', 'l’œsophage', 'l’estomac',
          'l’intestin grêle', 'le gros intestin', n=3),
        Q('Après l’estomac, où vont les aliments ?', 'dans l’intestin grêle',
          'dans le gros intestin', 'dans l’œsophage', n=4),
        V('Les aliments passent dans le gros intestin avant l’intestin grêle.', False, n=4,
          e='Non. Ils passent d’abord dans l’intestin grêle, puis les déchets vont au gros '
            'intestin.')),
      ),

    # ------------------------------------------------------- 17 novembre
    L(SC, 'Les composantes de l’air', SP, '2026-11-17',
      'L’air est invisible. Il est fait de plusieurs gaz : l’azote (78 %), le gaz le plus '
      'abondant ; l’oxygène (21 %), nécessaire à la respiration des êtres vivants ; et, pour '
      'environ 1 %, le dioxyde de carbone, l’argon, l’ozone et la vapeur d’eau.',
      'b31f-air-couv', ['l’azote', 'l’oxygène', '78 % et 21 %'],

      N('definition',
        'L’air est invisible. Ce n’est pas un seul gaz : il est composé de plusieurs gaz.',
        'b31f-air-def', F('L’air', 'invisible', 'plusieurs gaz mélangés'),
        ('simple', 'Tu ne vois pas l’air, mais tu le sens quand le vent souffle.'),
        ('analogie', 'L’air est comme une sauce faite de plusieurs ingrédients mélangés.'),
        Q('Comment est l’air ?', 'invisible', 'rouge', 'solide'),
        V('L’air est composé de plusieurs gaz.', True),
        T('L’air est un corps {{1}} : on ne le voit pas.', 'invisible'),
        Q('Comment sais-tu que l’air existe, même sans le voir ?', 'je sens le vent souffler',
          'je le vois briller', 'je peux le toucher comme un mur', n=3),
        V('L’air est fait d’un seul gaz.', False, n=4,
          e='Non. L’air est un mélange de plusieurs gaz.')),

      N('definition',
        'L’azote est le gaz le plus abondant de l’air : il en forme environ 78 %.',
        'b31f-air-azote', F('L’azote', '78 % de l’air', 'le gaz le plus abondant'),
        ('simple', '78 %, c’est plus des trois quarts de l’air.'),
        ('visuel', 'Sur 100 bouteilles d’air, presque 78 seraient de l’azote.'),
        Q('Quel est le gaz le plus abondant de l’air ?', 'l’azote', 'l’oxygène',
          'l’ozone'),
        V('L’azote forme environ 78 % de l’air.', True),
        T('L’azote forme environ {{1}} % de l’air.', '78'),
        Q('Quelle part de l’air est faite d’azote ?', 'plus des trois quarts',
          'moins de la moitié', 'un dixième', n=3),
        V('L’air contient plus d’oxygène que d’azote.', False, n=4,
          e='Non. Il y a environ 78 % d’azote et 21 % d’oxygène.')),

      N('relation',
        'L’oxygène forme environ 21 % de l’air. Il est nécessaire à la respiration des êtres '
        'vivants.',
        'b31f-air-oxygene', F('L’oxygène', '21 % de l’air', 'pour respirer'),
        ('simple', 'Quand tu respires, ton corps prend l’oxygène de l’air.'),
        ('analogie', 'L’oxygène est pour le corps ce que le carburant est pour la moto.'),
        Q('Quel gaz de l’air nous sert à respirer ?', 'l’oxygène', 'l’argon', 'l’azote'),
        V('L’oxygène forme environ 21 % de l’air.', True),
        T('L’oxygène forme environ {{1}} % de l’air.', '21'),
        Q('Pourquoi un animal ne peut-il pas vivre sans air ?', 'il lui faut l’oxygène',
          'il lui faut l’argon', 'il lui faut l’ozone', n=3),
        V('L’oxygène forme la plus grande partie de l’air.', False, n=4,
          e='Non. L’oxygène fait environ 21 % ; c’est l’azote, 78 %, qui est le plus abondant.')),

      N('liste',
        'Il reste environ 1 % : le dioxyde de carbone, l’argon, l’ozone et la vapeur d’eau.',
        'b31f-air-autres', F('Les autres gaz (1 %)', 'le dioxyde de carbone', 'l’argon',
                             'l’ozone', 'la vapeur d’eau'),
        ('pas_a_pas', '78 % d’azote + 21 % d’oxygène = 99 %. Il reste 1 % pour tous les '
                      'autres gaz.'),
        ('simple', 'Ces gaz sont en petite quantité, mais ils font partie de l’air.'),
        Q('Lequel de ces gaz est dans l’air en petite quantité ?', 'l’argon', 'le pétrole',
          'le sel'),
        V('La vapeur d’eau fait partie de l’air.', True),
        T('Les autres gaz de l’air forment environ {{1}} %.', '1'),
        A('Relie chaque gaz à sa part de l’air.', ('l’azote', '78 %'), ('l’oxygène', '21 %'),
          ('les autres gaz', '1 %'), n=3),
        Q('Combien font 78 % + 21 % + 1 % ?', '100 %', '99 %', '90 %', n=4),
        V('Le dioxyde de carbone forme la moitié de l’air.', False, n=4,
          e='Non. Il fait partie du petit reste, environ 1 %, avec l’argon, l’ozone et la '
            'vapeur d’eau.')),
      ),

    # ------------------------------------------------------- 18 novembre
    L(TE, 'Les mouvements de rotation et de translation', TM, '2026-11-18',
      'Le mouvement de rotation est le déplacement circulaire d’un objet autour d’un axe : les '
      'roues d’une voiture, les aiguilles d’une horloge. Le mouvement de translation est le '
      'déplacement d’un objet en ligne droite : le piston d’une seringue. Quand les deux '
      'mouvements sont associés, on parle d’un mécanisme ou système : la poulie, le '
      'tire-bouchon.',
      'b31f-mvt-couv', ['la rotation', 'la translation', 'le mécanisme'],

      N('definition',
        'Le mouvement de rotation est le déplacement circulaire d’un objet autour d’un axe. '
        'Exemples : les roues d’une voiture, les aiguilles d’une horloge.',
        'b31f-mvt-rotation', F('La rotation', 'on tourne en rond', 'autour d’un axe',
                               'roues, aiguilles'),
        ('simple', 'Rotation : l’objet tourne sur place, en rond.'),
        ('visuel', 'Regarde l’aiguille d’une horloge : elle tourne autour du clou du milieu.'),
        Q('Quel objet fait un mouvement de rotation ?', 'la roue d’une voiture',
          'le piston d’une seringue', 'un tiroir qu’on ouvre'),
        V('Les aiguilles d’une horloge tournent.', True),
        T('Le mouvement circulaire autour d’un axe s’appelle la {{1}}.', 'rotation'),
        Q('Autour de quoi tourne une roue ?', 'autour de son axe', 'autour du chauffeur',
          'autour de la route', n=3),
        V('La rotation est un déplacement en ligne droite.', False, n=4,
          e='Non. La rotation est un déplacement en rond, autour d’un axe.')),

      N('definition',
        'Le mouvement de translation est le déplacement d’un objet en ligne droite. Exemple : '
        'le piston d’une seringue, qui pousse le liquide.',
        'b31f-mvt-translation', F('La translation', 'on avance tout droit', '→ → →',
                                  'la seringue'),
        ('simple', 'Translation : l’objet glisse tout droit, sans tourner.'),
        ('visuel', 'Quand on appuie sur une seringue, le piston avance tout droit.'),
        Q('Quel objet fait un mouvement de translation ?', 'le piston d’une seringue',
          'l’aiguille d’une horloge', 'la roue d’un vélo'),
        V('Dans la translation, l’objet avance en ligne droite.', True),
        T('Le déplacement en ligne droite s’appelle la {{1}}.', 'translation'),
        A('Relie chaque objet à son mouvement.', ('la roue', 'rotation'),
          ('la seringue', 'translation'), n=3),
        Q('Un tiroir qu’on tire, c’est quel mouvement ?', 'la translation', 'la rotation',
          n=4),
        V('Les aiguilles d’une horloge font une translation.', False, n=4,
          e='Non. Elles tournent : c’est une rotation.')),

      N('relation',
        'Quand la rotation et la translation sont associées, on parle d’un mécanisme ou '
        'système. Exemples : la poulie, le tire-bouchon.',
        'b31f-mvt-mecanisme', P('Le mécanisme', ('rotation', '+ translation'),
                                ('exemple', 'la poulie'), ('exemple', 'le tire-bouchon')),
        ('simple', 'Le tire-bouchon : on le tourne, et il s’enfonce tout droit dans le '
                   'bouchon.'),
        ('visuel', 'La poulie du puits tourne, et le seau monte tout droit.'),
        Q('Comment appelle-t-on rotation et translation associées ?', 'un mécanisme',
          'une horloge', 'une roue'),
        V('Le tire-bouchon associe rotation et translation.', True),
        T('Rotation et translation associées forment un {{1}}.', 'mécanisme'),
        Q('Avec la poulie d’un puits, que fait le seau ?', 'il monte tout droit',
          'il tourne en rond', 'il reste immobile', n=3),
        Q('Lequel est un mécanisme ?', 'le tire-bouchon', 'la seringue seule', 'un caillou',
          n=4),
        V('Un mécanisme ne fait qu’un seul mouvement.', False, n=4,
          e='Non. Un mécanisme associe deux mouvements : rotation et translation.')),
      ),

    # ------------------------------------------------------- 19 novembre
    L(SC, 'La protection des plantes', SA, '2026-11-19',
      'Les plantes sont menacées par les maladies, les parasites, les insectes ravageurs et les '
      'mauvaises herbes. Ces ennemis les agressent et les empêchent de se développer : c’est '
      'pourquoi il faut les protéger.',
      'b31f-plante-couv', ['les maladies', 'les ravageurs', 'les mauvaises herbes'],

      N('liste',
        'Les plantes sont menacées par les maladies, les parasites, les insectes ravageurs et '
        'les mauvaises herbes.',
        'b31f-plante-ennemis', F('Les ennemis des plantes', 'les maladies', 'les parasites',
                                 'les insectes ravageurs', 'les mauvaises herbes'),
        ('simple', 'Comme nous, les plantes ont des ennemis qui les rendent malades ou '
                   'faibles.'),
        ('visuel', 'Des chenilles qui trouent les feuilles du chou : ce sont des insectes '
                   'ravageurs.'),
        Q('Lequel est un ennemi des plantes ?', 'les insectes ravageurs', 'la pluie douce',
          'le soleil du matin'),
        V('Les mauvaises herbes menacent les plantes.', True),
        T('Les insectes qui abîment les plantes sont des insectes {{1}}.', 'ravageurs'),
        Q('Une chenille mange les feuilles du maïs. Qu’est-elle ?', 'un insecte ravageur',
          'une mauvaise herbe', 'une maladie', n=3),
        V('Les parasites protègent les plantes.', False, n=4,
          e='Non. Les parasites font partie des ennemis des plantes.')),

      N('relation',
        'Ces ennemis agressent les plantes et les empêchent de se développer : il faut donc '
        'protéger les plantes.',
        'b31f-plante-proteger', P('Pourquoi protéger', ('ennemis', 'agressent'),
                                  ('plantes', 'ne poussent pas'),
                                  ('donc', 'il faut protéger')),
        ('simple', 'Une plante attaquée pousse mal et donne peu de récolte.'),
        ('histoire', 'Un champ envahi de mauvaises herbes : le maïs reste petit, car l’herbe '
                     'lui prend sa place.'),
        Q('Que font ces ennemis aux plantes ?', 'ils les empêchent de pousser',
          'ils les font grandir', 'ils les arrosent'),
        V('Une plante attaquée se développe mal.', True),
        T('Les ennemis empêchent les plantes de se {{1}}.', 'développer'),
        Q('Pourquoi l’agriculteur protège-t-il ses plantes ?', 'pour avoir une bonne récolte',
          'pour nourrir les ravageurs', 'pour garder les mauvaises herbes', n=3),
        V('Les plantes n’ont besoin d’aucune protection.', False, n=4,
          e='Non. Elles sont menacées par des ennemis : il faut les protéger.')),
      ),

    # ------------------------------------------------------- 23 novembre
    L(SC, 'Le volcan et l’éruption volcanique', ST, '2026-11-23',
      'Un volcan est une ouverture dans la croûte terrestre d’où sortent gaz, cendres et '
      'magma ; le magma sorti s’appelle la lave. Il est dangereux : gaz, fumées '
      'toxiques et lave. L’éruption est sa période d’activité. Ses signes : le cône se '
      'déforme, la fumée paraît, il fait plus chaud, les animaux s’affolent. On coupe la '
      'ventilation, on met un masque et des habits couvrants, on alerte les secours.',
      'b31f-volcan-couv', ['le cratère', 'la lave', 'l’éruption'],

      N('definition',
        'Le volcan est une ouverture dans la croûte terrestre d’où s’échappent des gaz, des '
        'cendres et du magma. Le magma qui sort s’appelle la lave.',
        'b31f-volcan-def', F('Le volcan', 'une ouverture', 'dans la croûte terrestre',
                             'gaz, cendres, lave'),
        ('simple', 'Sous la terre, la roche fondue s’appelle le magma ; quand elle sort, on '
                   'l’appelle la lave.'),
        ('analogie', 'Comme une marmite qui bout : quand le couvercle se soulève, ce qui est '
                     'dedans jaillit.'),
        Q('Comment s’appelle le magma qui sort du volcan ?', 'la lave', 'la cendre',
          'la fumée'),
        V('Un volcan est une ouverture dans la croûte terrestre.', True),
        T('Le magma qui sort du volcan s’appelle la {{1}}.', 'lave'),
        Q('Qu’est-ce que le magma ?', 'de la roche fondue', 'de l’eau froide',
          'du sable sec', n=3),
        V('Le magma et la lave sont deux choses sans rapport.', False, n=4,
          e='Non. La lave, c’est le magma quand il est sorti du volcan.')),

      N('liste',
        'Coupe d’un volcan : le réservoir de magma en bas, la cheminée qui monte, le cratère en '
        'haut, la coulée de lave, la fumée et la cendre.',
        'b31f-volcan-coupe', F('Coupe d’un volcan', 'fumée et cendre', 'le cratère',
                               'la cheminée', 'la coulée de lave', 'le réservoir'),
        ('pas_a_pas', 'De bas en haut : le magma attend dans le réservoir, monte par la '
                      'cheminée et sort par le cratère.'),
        ('visuel', 'La cheminée est comme un long tuyau ; le cratère est la bouche en haut.'),
        Q('Comment s’appelle l’ouverture en haut du volcan ?', 'le cratère', 'le réservoir',
          'la cheminée'),
        V('Le magma monte par la cheminée.', True),
        T('Le magma monte par la {{1}} du volcan.', 'cheminée'),
        C('Range le trajet du magma, de bas en haut.', 'le réservoir', 'la cheminée',
          'le cratère', n=3),
        Q('Où le magma attend-il sous le volcan ?', 'dans le réservoir', 'dans le cratère',
          'dans la fumée', n=4),
        V('Le cratère est tout en bas du volcan.', False, n=4,
          e='Non. Le cratère est en haut ; le réservoir est en bas.')),

      N('liste',
        'Le volcan menace les habitants : ils peuvent être empoisonnés par les gaz, étouffés '
        'par les fumées toxiques, et la lave détruit tout sur son passage.',
        'b31f-volcan-danger', F('Les dangers', 'gaz qui empoisonnent',
                                'fumées qui étouffent', 'lave qui détruit tout'),
        ('simple', 'Un volcan est dangereux pour l’air qu’on respire et pour les maisons.'),
        ('visuel', 'La lave coule comme une rivière de feu : maisons et champs brûlent.'),
        Q('Que fait la lave sur son passage ?', 'elle détruit tout', 'elle arrose les champs',
          'elle refroidit l’air'),
        V('Les fumées d’un volcan peuvent étouffer les habitants.', True),
        T('Les gaz du volcan peuvent {{1}} les habitants.', 'empoisonner'),
        Q('Pourquoi les fumées du volcan sont-elles dangereuses ?', 'elles sont toxiques',
          'elles sont froides', 'elles sont sucrées', n=3),
        V('Habiter près d’un volcan est sans aucun danger.', False, n=4,
          e='Non. Gaz, fumées toxiques et lave menacent les habitants.')),

      N('definition',
        'Une éruption volcanique est la période d’activité d’un volcan : il rejette de la lave, '
        'des gaz et des cendres, qui sont dangereux.',
        'b31f-volcan-eruption', F('L’éruption', 'le volcan est actif', 'il rejette :',
                                  'lave, gaz, cendres'),
        ('simple', 'Le volcan peut dormir longtemps ; quand il se réveille, c’est l’éruption.'),
        ('visuel', 'Pendant l’éruption, la lave coule et un nuage de cendres monte du '
                   'cratère.'),
        Q('Qu’est-ce qu’une éruption volcanique ?', 'la période où le volcan est actif',
          'un volcan qui dort longtemps', 'la pluie sur un volcan'),
        V('Pendant l’éruption, le volcan rejette des gaz et des cendres.', True),
        T('La période d’activité d’un volcan s’appelle l’{{1}}.', 'éruption'),
        Q('Que rejette un volcan en éruption ?', 'de la lave, des gaz, des cendres',
          'de l’eau douce et du sable', 'des fruits et des feuilles', n=3),
        V('Pendant une éruption, le volcan est calme.', False, n=4,
          e='Non. L’éruption est justement la période où il est actif.')),

      N('liste',
        'Les signes d’une éruption : le cône du volcan se déforme, la fumée apparaît, la '
        'température augmente et les animaux s’affolent.',
        'b31f-volcan-signes', F('Les signes', 'le cône se déforme', 'la fumée apparaît',
                                'il fait plus chaud', 'les animaux s’affolent'),
        ('simple', 'Avant l’éruption, le volcan prévient : il faut savoir lire ses signes.'),
        ('visuel', 'Des oiseaux qui fuient, des chèvres qui crient : les animaux sentent le '
                   'danger.'),
        Q('Lequel annonce une éruption ?', 'les animaux s’affolent', 'il pleut doucement',
          'le soleil se couche'),
        V('L’apparition de fumée est un signe d’éruption.', True),
        T('Avant l’éruption, la {{1}} augmente.', 'température'),
        Q('Les poules s’enfuient, le sol chauffe. Que penser ?', 'une éruption peut venir',
          'il va faire froid', 'la récolte sera bonne', n=3),
        V('Avant une éruption, il fait de plus en plus froid.', False, n=4,
          e='Non. La température augmente.')),

      N('liste',
        'Pendant l’éruption : couper toute ventilation (ventilateurs, climatiseurs, cheminée), '
        'porter un masque, des manches et un pantalon, alerter les secours.',
        'b31f-volcan-securite', F('Se protéger', 'couper la ventilation', 'porter un masque',
                                  'manches et pantalon', 'alerter les secours'),
        ('simple', 'Il faut empêcher les gaz et les cendres d’entrer dans la maison et dans '
                   'le corps.'),
        ('pas_a_pas', '1. Coupe le ventilateur. 2. Mets un masque. 3. Couvre bras et jambes. '
                      '4. Appelle les secours.'),
        Q('Pendant l’éruption, que porte-t-on sur le visage ?', 'un masque', 'des lunettes '
          'de soleil', 'un chapeau de paille'),
        V('Il faut alerter les secours pendant une éruption.', True),
        T('Pendant l’éruption, on porte un {{1}}.', 'masque'),
        Q('Pourquoi couper le ventilateur pendant l’éruption ?',
          'pour ne pas faire entrer les gaz', 'pour avoir plus chaud',
          'pour économiser l’eau', n=3),
        V('Pendant une éruption, on allume le ventilateur pour aérer.', False, n=4,
          e='Non. On coupe toute ventilation pour ne pas faire entrer les gaz.')),
      ),

    # ------------------------------------------------------- 24 novembre
    L(SC, 'Rôle et composition du sang', SV, '2026-11-24',
      'Le sang est un liquide rouge qui coule dans notre corps : environ 3 litres chez un '
      'enfant, 5 litres chez un adulte. Il se compose de globules blancs, qui protègent contre '
      'les microbes et les maladies ; de globules rouges, qui portent l’oxygène aux organes ; '
      'de plaquettes, qui arrêtent les hémorragies ; et de plasma, qui rend le sang fluide et '
      'transporte les substances nutritives.',
      'b31f-sang-couv', ['globules rouges', 'globules blancs', 'plaquettes'],

      N('definition',
        'Le sang est un liquide rouge qui coule dans notre corps. Un enfant en a environ 3 '
        'litres, un adulte environ 5 litres.',
        'b31f-sang-def', P('Le sang', ('un enfant', '3 litres'), ('un adulte', '5 litres')),
        ('simple', 'Le sang circule partout dans le corps, dans des tuyaux très fins.'),
        ('visuel', '3 litres, c’est comme deux grandes bouteilles d’eau.'),
        Q('Combien de litres de sang a un enfant, environ ?', '3 litres', '30 litres',
          '1 verre'),
        V('Un adulte a environ 5 litres de sang.', True),
        T('Un adulte a environ {{1}} litres de sang.', '5'),
        Q('Qui a le plus de sang ?', 'un adulte', 'un enfant', 'les deux pareil', n=3),
        V('Un enfant a plus de sang qu’un adulte.', False, n=4,
          e='Non. Un enfant en a environ 3 litres, un adulte environ 5.')),

      N('relation',
        'Les globules rouges distribuent l’oxygène à tous les organes du corps.',
        'b31f-sang-rouges', F('Les globules rouges', 'portent l’oxygène', 'à tous les organes'),
        ('analogie', 'Les globules rouges sont comme des camions qui livrent l’oxygène.'),
        ('simple', 'Le cœur, le cerveau, les muscles ont tous besoin de l’oxygène qu’ils '
                   'apportent.'),
        Q('Que transportent les globules rouges ?', 'l’oxygène', 'les microbes', 'l’urine'),
        V('Les globules rouges portent l’oxygène aux organes.', True),
        T('Les globules {{1}} distribuent l’oxygène.', 'rouges'),
        Q('Sans globules rouges, que manquerait-il aux organes ?', 'l’oxygène', 'la salive',
          'la sueur', n=3),
        V('Les globules rouges arrêtent les saignements.', False, n=4,
          e='Non. Ce sont les plaquettes ; les globules rouges portent l’oxygène.')),

      N('relation',
        'Les globules blancs protègent le corps contre les microbes et les maladies.',
        'b31f-sang-blancs', F('Les globules blancs', 'protègent le corps',
                              'contre les microbes'),
        ('analogie', 'Les globules blancs sont les soldats du corps : ils combattent les '
                     'microbes.'),
        ('simple', 'Quand un microbe entre dans ton corps, les globules blancs l’attaquent.'),
        Q('Qui défend le corps contre les microbes ?', 'les globules blancs', 'les plaquettes',
          'le plasma'),
        V('Les globules blancs nous protègent des maladies.', True),
        T('Les globules {{1}} combattent les microbes.', 'blancs'),
        Q('Un microbe entre par une plaie. Qui va le combattre ?', 'les globules blancs',
          'les globules rouges', 'le plasma', n=3),
        V('Les globules blancs transportent l’oxygène.', False, n=4,
          e='Non. Ils protègent contre les microbes ; ce sont les globules rouges qui portent '
            'l’oxygène.')),

      N('relation',
        'Les plaquettes arrêtent les hémorragies : elles bouchent la plaie quand on saigne.',
        'b31f-sang-plaquettes', F('Les plaquettes', 'arrêtent', 'les hémorragies'),
        ('simple', 'Une hémorragie, c’est quand le sang coule hors du corps.'),
        ('histoire', 'Tu t’écorches le genou : au bout d’un moment, le sang s’arrête. Ce sont '
                     'les plaquettes.'),
        Q('Que font les plaquettes ?', 'elles arrêtent les hémorragies',
          'elles portent l’oxygène', 'elles chassent les microbes'),
        V('Les plaquettes aident à arrêter le saignement.', True),
        T('Les {{1}} arrêtent les hémorragies.', 'plaquettes'),
        Q('Qu’est-ce qu’une hémorragie ?', 'du sang qui coule hors du corps',
          'un microbe dans le sang', 'un os cassé', n=3),
        V('Les plaquettes rendent le sang fluide.', False, n=4,
          e='Non. C’est le plasma ; les plaquettes arrêtent les hémorragies.')),

      N('relation',
        'Le plasma sanguin rend le sang fluide et transporte les substances nutritives.',
        'b31f-sang-plasma', F('Le plasma', 'rend le sang fluide',
                              'porte les substances nutritives'),
        ('simple', 'Le plasma est la partie liquide du sang, où nagent les globules et les '
                   'plaquettes.'),
        ('analogie', 'Le plasma est comme la rivière qui porte les pirogues.'),
        Q('Que transporte le plasma ?', 'les substances nutritives', 'les cendres',
          'les déchets du gros intestin'),
        V('Le plasma rend le sang fluide.', True),
        T('Le {{1}} est la partie liquide du sang.', 'plasma'),
        A('Relie chaque élément du sang à son rôle.', ('globules rouges', 'oxygène'),
          ('globules blancs', 'microbes'), ('plaquettes', 'hémorragies'),
          ('plasma', 'nutriments'), n=3),
        Q('Le liquide fait par la digestion voyage avec quoi ?', 'le plasma',
          'les plaquettes', 'les globules blancs', n=4),
        V('Le plasma combat les microbes.', False, n=4,
          e='Non. Le plasma rend le sang fluide et porte les nutriments ; les globules blancs '
            'combattent les microbes.')),
      ),

    # ------------------------------------------------------- 25 novembre
    L(TE, 'La transmission des mouvements', TM, '2026-11-25',
      'On peut transmettre une rotation d’une roue à une autre : avec une courroie simple '
      '(machine à coudre), les deux roues tournent dans le même sens ; avec une courroie '
      'croisée (moulin traditionnel), en sens inverse ; avec une chaîne (vélo, moto) ; avec '
      'des roues dentées (jouet à remonter). Le tire-bouchon, lui, transforme une rotation en '
      'translation.',
      'b31f-trans-couv', ['la courroie', 'la chaîne', 'les roues dentées'],

      N('relation',
        'Une courroie simple relie deux poulies, qui tournent dans le même sens. Exemple : la '
        'machine à coudre.',
        'b31f-trans-courroie', F('La courroie simple', 'deux poulies', 'même sens',
                                 'la machine à coudre'),
        ('simple', 'La courroie est une bande qui fait tourner une roue quand l’autre tourne.'),
        ('visuel', 'Sous la machine à coudre, on pédale : la courroie fait tourner la roue '
                   'du haut.'),
        Q('Quel appareil utilise une courroie simple ?', 'la machine à coudre', 'le vélo',
          'la seringue'),
        V('Avec une courroie simple, les deux poulies tournent dans le même sens.', True),
        T('La machine à coudre utilise une {{1}} simple.', 'courroie'),
        Q('Que relie une courroie ?', 'deux poulies', 'deux bouchons', 'deux seringues', n=3),
        V('La courroie simple fait tourner les poulies en sens inverse.', False, n=4,
          e='Non. Avec une courroie simple, elles tournent dans le même sens.')),

      N('relation',
        'Une courroie croisée, en forme de 8, fait tourner la deuxième poulie en sens inverse. '
        'Exemple : le moulin traditionnel.',
        'b31f-trans-croisee', F('La courroie croisée', 'en forme de 8', 'sens inverse',
                                'le moulin traditionnel'),
        ('visuel', 'La courroie croisée dessine un 8 entre les deux poulies.'),
        ('simple', 'Croiser la courroie change le sens de rotation de la deuxième roue.'),
        Q('Quel exemple le cahier donne-t-il pour la courroie croisée ?',
          'le moulin traditionnel', 'le vélo', 'le jouet à remonter'),
        V('La courroie croisée a la forme d’un 8.', True),
        T('Avec une courroie croisée, la deuxième poulie tourne en sens {{1}}.', 'inverse'),
        A('Relie chaque courroie au sens des poulies.', ('courroie simple', 'même sens'),
          ('courroie croisée', 'sens inverse'), n=3),
        Q('Que change une courroie croisée ?', 'le sens de rotation', 'la couleur des roues',
          'la taille des poulies', n=4),
        V('La courroie croisée et la courroie simple donnent le même sens.', False, n=4,
          e='Non. La courroie croisée inverse le sens de rotation.')),

      N('relation',
        'Une chaîne relie deux roues dentées (vélo, moto). Des roues dentées peuvent aussi '
        's’engrener directement : elles tournent alors en sens inverse (jouet à remonter).',
        'b31f-trans-chaine', P('Chaîne et roues', ('la chaîne', 'vélo, moto'),
                               ('roues dentées', 'jouet à remonter')),
        ('simple', 'Sur un vélo, on pédale : la chaîne fait tourner la roue arrière.'),
        ('visuel', 'Deux roues dentées qui s’engrènent : quand l’une tourne à droite, l’autre '
                   'tourne à gauche.'),
        Q('Quel moyen de transport utilise une chaîne ?', 'le vélo', 'la pirogue',
          'la charrette à bras'),
        V('Une chaîne relie deux roues dentées.', True),
        T('Sur un vélo, c’est la {{1}} qui fait tourner la roue arrière.', 'chaîne'),
        Q('Deux roues dentées s’engrènent. Comment tournent-elles ?', 'en sens inverse',
          'dans le même sens', 'elles ne tournent pas', n=3),
        Q('Quel jouet utilise des roues dentées ?', 'le jouet à remonter', 'le ballon',
          'la corde à sauter', n=4),
        V('La moto utilise une courroie croisée.', False, n=4,
          e='Non. Le cahier donne la moto comme exemple de chaîne.')),

      N('relation',
        'Courroie, chaîne et roues dentées transmettent une rotation. Le tire-bouchon, lui, '
        'transforme une rotation en translation.',
        'b31f-trans-transforme', P('Transmettre ou changer', ('courroie, chaîne', 'rotation'),
                                   ('roues dentées', 'rotation'),
                                   ('tire-bouchon', 'translation')),
        ('simple', 'Transmettre, c’est passer le même mouvement à une autre roue. '
                   'Transformer, c’est changer de mouvement.'),
        ('visuel', 'On tourne le tire-bouchon, et la vis s’enfonce tout droit dans le '
                   'bouchon.'),
        Q('Quel objet change une rotation en translation ?', 'le tire-bouchon',
          'la courroie simple', 'la chaîne du vélo'),
        V('Une chaîne de vélo transmet une rotation.', True),
        T('Le tire-bouchon transforme une rotation en {{1}}.', 'translation'),
        Q('On pédale et la roue tourne. Le mouvement a-t-il changé ?',
          'non, c’est toujours une rotation', 'oui, il devient une translation', n=3),
        V('Le tire-bouchon garde une rotation sans la changer.', False, n=4,
          e='Non. On le tourne, et il avance tout droit : la rotation devient une '
            'translation.')),
      ),

    # ------------------------------------------------------- 26 novembre
    L(SC, 'La combustion', SP, '2026-11-26',
      'Une combustion se produit quand un corps brûle. Il faut trois choses : un combustible '
      '(papier, bois), l’oxygène de l’air (le comburant) et de la chaleur. La combustion vive '
      'donne flamme, lumière et chaleur (feu de bois, bougie). La combustion lente, ou '
      'oxydation, abîme peu à peu les métaux comme le fer, avec l’oxygène et l’humidité. On les protège avec un métal inoxydable : chrome, nickel, argent.',
      'b31f-comb-couv', ['le combustible', 'l’oxygène', 'la flamme'],

      N('definition',
        'La combustion, c’est ce qui se passe quand un corps brûle : il réagit avec l’oxygène '
        'de l’air et se transforme.',
        'b31f-comb-def', F('La combustion', 'un corps brûle', 'avec l’oxygène',
                           'il se transforme'),
        ('simple', 'Une feuille de papier qui brûle devient de la cendre : elle s’est '
                   'transformée.'),
        ('visuel', 'Le bois du foyer devient flamme, fumée et cendre.'),
        Q('Qu’est-ce qu’une combustion ?', 'un corps qui brûle', 'de l’eau qui gèle',
          'du sucre qui fond'),
        V('Le bois qui brûle fait une combustion.', True),
        T('Quand un corps brûle, il se produit une {{1}}.', 'combustion'),
        Q('Que devient le papier après la combustion ?', 'de la cendre', 'du papier neuf',
          'de l’eau', n=3),
        V('Après la combustion, le bois reste du bois.', False, n=4,
          e='Non. Il s’est transformé : flamme, fumée et cendre.')),

      N('liste',
        'Pour qu’il y ait combustion, il faut trois choses : un combustible (papier, bois), un '
        'comburant (l’oxygène de l’air) et de la chaleur.',
        'b31f-comb-triangle', P('Le triangle du feu', ('combustible', 'papier, bois'),
                                ('comburant', 'l’oxygène'), ('chaleur', 'l’allumette')),
        ('pas_a_pas', 'Le bois brûle (combustible), l’air lui donne l’oxygène (comburant), '
                      'l’allumette apporte la chaleur.'),
        ('simple', 'S’il manque une des trois choses, le feu s’éteint.'),
        Q('Quel est le comburant d’une combustion ?', 'l’oxygène de l’air', 'le bois',
          'la cendre'),
        V('Le papier est un combustible.', True),
        T('Le corps qui brûle s’appelle le {{1}}.', 'combustible'),
        Q('On met un verre sur une bougie : elle s’éteint. Pourquoi ?',
          'il n’y a plus d’oxygène', 'il fait trop chaud', 'la mèche a grandi', n=3),
        A('Relie chaque condition à son exemple.', ('combustible', 'le bois'),
          ('comburant', 'l’oxygène'), ('chaleur', 'l’allumette'), n=3),
        Q('Combien de conditions faut-il pour une combustion ?', '3', '2', '1', n=4),
        V('La chaleur est le comburant.', False, n=4,
          e='Non. Le comburant est l’oxygène ; la chaleur est la troisième condition.')),

      N('definition',
        'La combustion vive se produit quand un corps brûle vite : elle donne une flamme, de la '
        'lumière et de la chaleur. Exemples : le feu de bois, la bougie.',
        'b31f-comb-vive', F('La combustion vive', 'elle va vite', 'flamme, lumière',
                            'chaleur', 'feu de bois, bougie'),
        ('simple', 'On la voit tout de suite : ça brûle vite et ça éclaire.'),
        ('visuel', 'La bougie allumée : une flamme qui éclaire et qui chauffe.'),
        Q('Lequel est une combustion vive ?', 'le feu de bois', 'la rouille du fer',
          'l’eau qui coule'),
        V('La combustion vive donne une flamme.', True),
        T('La combustion vive donne de la lumière et de la {{1}}.', 'chaleur'),
        Q('Comment reconnaître une combustion vive ?', 'on voit une flamme',
          'elle dure des années', 'elle ne chauffe pas', n=3),
        V('La combustion vive est très lente et invisible.', False, n=4,
          e='Non. Elle va vite et on la voit : flamme, lumière, chaleur.')),

      N('definition',
        'La combustion lente, ou oxydation, abîme peu à peu les métaux oxydables (fer, zinc, '
        'plomb, cuivre…) sous l’effet de l’oxygène de l’air et de l’humidité.',
        'b31f-comb-lente', F('La combustion lente', 'l’oxydation', 'oxygène + humidité',
                             'abîme les métaux'),
        ('simple', 'Une vieille tôle de fer devient rouge et se troue : c’est la rouille.'),
        ('histoire', 'Une brouette laissée sous la pluie rouille en quelques mois.'),
        Q('Quel autre nom donne-t-on à la combustion lente ?', 'l’oxydation', 'la flamme',
          'la fusion'),
        V('L’humidité aide le fer à rouiller.', True),
        T('La combustion lente s’appelle aussi l’{{1}}.', 'oxydation'),
        Q('Quel objet risque le plus de rouiller ?', 'une tôle de fer sous la pluie',
          'un pot en terre au soleil', 'une planche de bois sèche', n=3),
        V('La combustion lente donne une grande flamme.', False, n=4,
          e='Non. Elle n’a pas de flamme : elle abîme les métaux peu à peu.')),

      N('relation',
        'Pour protéger les métaux de l’oxydation, on peut les recouvrir d’un métal inoxydable '
        'comme le chrome, le nickel ou l’argent.',
        'b31f-comb-proteger', F('Protéger les métaux', 'les recouvrir', 'd’un métal inoxydable',
                                'chrome, nickel, argent'),
        ('simple', 'Inoxydable veut dire : qui ne rouille pas.'),
        ('analogie', 'C’est comme un imperméable : il empêche l’air humide de toucher le '
                     'fer.'),
        Q('Lequel est un métal inoxydable ?', 'le chrome', 'le fer', 'le zinc'),
        V('Le nickel peut protéger un métal de la rouille.', True),
        T('Un métal qui ne rouille pas est {{1}}.', 'inoxydable'),
        Q('Pourquoi couvrir le fer de chrome ?', 'pour qu’il ne rouille pas',
          'pour qu’il brûle mieux', 'pour qu’il soit plus lourd', n=3),
        V('Le fer est un métal inoxydable.', False, n=4,
          e='Non. Le fer rouille ; on le protège avec un métal inoxydable.')),
      ),

    # ------------------------------------------------------- 30 novembre
    L(SC, 'Les organes excréteurs', SV, '2026-11-30',
      'Les organes excréteurs éliminent les déchets du corps : gaz carbonique, '
      'urée, eau en trop, selles. Le gros intestin conduit les restes vers l’anus. Les poumons '
      'rejettent le gaz carbonique par le nez et la bouche. Les reins filtrent le sang et font '
      'l’urine. La peau rejette la sueur. Pour les garder en bonne santé : manger sain, faire '
      'du sport, se laver, ne pas se retenir.',
      'b31f-excr-couv', ['les reins', 'les poumons', 'la peau'],

      N('definition',
        'Les organes excréteurs permettent au corps d’éliminer ses déchets : le gaz carbonique, '
        'l’urée, l’eau non utilisée et les selles.',
        'b31f-excr-def', F('Les déchets du corps', 'le gaz carbonique', 'l’urée',
                           'l’eau en trop', 'les selles'),
        ('simple', 'Le corps fabrique des déchets, comme une maison : il doit les sortir.'),
        ('analogie', 'Les organes excréteurs sont les éboueurs du corps.'),
        Q('À quoi servent les organes excréteurs ?', 'à éliminer les déchets',
          'à digérer le pain', 'à voir les couleurs'),
        V('L’urée est un déchet du corps.', True),
        T('Les organes excréteurs permettent d’{{1}} les déchets.', 'éliminer'),
        Q('Lequel est un déchet du corps ?', 'le gaz carbonique', 'l’oxygène',
          'le plasma', n=3),
        V('Le corps garde tous ses déchets.', False, n=4,
          e='Non. Les organes excréteurs les font sortir du corps.')),

      N('relation',
        'Le gros intestin conduit les aliments non utilisés vers l’anus, qui les fait sortir du '
        'corps : ce sont les selles.',
        'b31f-excr-intestin', P('Les selles', ('gros intestin', 'conduit'),
                                ('anus', 'fait sortir')),
        ('simple', 'Ce que le corps n’a pas pris dans les aliments sort sous forme de selles.'),
        ('visuel', 'Revois le schéma de la digestion : le gros intestin finit par l’anus.'),
        Q('Par où sortent les selles ?', 'par l’anus', 'par le nez', 'par la peau'),
        V('Le gros intestin conduit les restes des aliments vers l’anus.', True),
        T('Le gros {{1}} conduit les restes des aliments vers l’anus.', 'intestin'),
        Q('Que contiennent les selles ?', 'les aliments non utilisés', 'le sang propre',
          'l’oxygène', n=3),
        V('Les selles sortent par les reins.', False, n=4,
          e='Non. Elles sortent par l’anus ; les reins font l’urine.')),

      N('relation',
        'Les poumons rejettent le gaz carbonique hors du corps, par le nez et la bouche.',
        'b31f-excr-poumons', F('Les poumons', 'rejettent', 'le gaz carbonique',
                               'par le nez et la bouche'),
        ('simple', 'Quand tu souffles, tu rejettes du gaz carbonique.'),
        ('visuel', 'Souffle sur un miroir froid : la buée vient de l’air que tu rejettes.'),
        Q('Quel déchet les poumons rejettent-ils ?', 'le gaz carbonique', 'l’urée',
          'la sueur salée'),
        V('On rejette le gaz carbonique par le nez et la bouche.', True),
        T('Les {{1}} rejettent le gaz carbonique.', 'poumons'),
        Q('Quand rejettes-tu le gaz carbonique ?', 'quand je souffle', 'quand je mange',
          'quand je dors debout', n=3),
        V('Les poumons font l’urine.', False, n=4,
          e='Non. Les poumons rejettent le gaz carbonique ; les reins font l’urine.')),

      N('relation',
        'Les reins filtrent le sang : ils en retirent l’urée et l’eau non utilisée et les '
        'rejettent sous forme d’urine, par le canal urinaire.',
        'b31f-excr-reins', F('Les reins', 'filtrent le sang', 'urée + eau en trop',
                             '→ l’urine'),
        ('analogie', 'Les reins sont comme un filtre à eau : ils gardent le propre, rejettent '
                     'le sale.'),
        ('simple', 'Quand tu fais pipi, tu rejettes ce que les reins ont filtré.'),
        Q('Que fabriquent les reins ?', 'l’urine', 'la sueur', 'la salive'),
        V('Les reins jouent le rôle de filtre.', True),
        T('Les reins rejettent l’urée sous forme d’{{1}}.', 'urine'),
        Q('Qu’est-ce que les reins retirent du sang ?', 'l’urée et l’eau en trop',
          'les globules rouges', 'l’oxygène', n=3),
        V('Les reins fabriquent la sueur.', False, n=4,
          e='Non. Les reins font l’urine ; la sueur vient des glandes de la peau.')),

      N('relation',
        'La peau est aussi un organe excréteur : ses glandes sudoripares rejettent la sueur, '
        'faite d’eau et d’un peu d’urée.',
        'b31f-excr-peau', F('La peau', 'glandes sudoripares', '→ la sueur'),
        ('simple', 'Quand tu cours au soleil, tu transpires : ta peau rejette de la sueur.'),
        ('visuel', 'La sueur a un goût salé : elle emporte des déchets.'),
        Q('D’où vient la sueur ?', 'des glandes de la peau', 'des reins', 'des poumons'),
        V('La peau est un organe excréteur.', True),
        T('Les glandes {{1}} de la peau font la sueur.', 'sudoripares'),
        A('Relie chaque organe à ce qu’il rejette.', ('les reins', 'l’urine'),
          ('les poumons', 'le gaz carbonique'), ('la peau', 'la sueur'), n=3),
        Q('Après un match de football, que rejette surtout la peau ?', 'la sueur',
          'l’urine', 'les selles', n=4),
        V('La sueur est fabriquée par les reins.', False, n=4,
          e='Non. Elle est fabriquée par les glandes sudoripares de la peau.')),

      N('liste',
        'Pour garder ces organes en bonne santé : manger sain et équilibré, faire du sport, se '
        'laver régulièrement, aller aux toilettes dès que le besoin se fait sentir.',
        'b31f-excr-sante', F('En bonne santé', 'manger sain et équilibré', 'faire du sport',
                             'se laver souvent', 'ne pas se retenir'),
        ('simple', 'Se retenir longtemps d’aller aux toilettes fatigue les organes.'),
        ('pas_a_pas', 'Chaque jour : un repas équilibré, un peu de sport, une douche, et les '
                      'toilettes dès que tu en as besoin.'),
        Q('Que faire quand on a envie d’aller aux toilettes ?', 'y aller tout de suite',
          'se retenir toute la journée', 'attendre le soir'),
        V('Faire du sport aide les organes excréteurs.', True),
        T('Pour garder la peau saine, il faut se {{1}} régulièrement.', 'laver'),
        Q('Quel repas aide le plus ces organes ?', 'un repas sain et équilibré',
          'des bonbons seulement', 'des beignets à chaque repas', n=3),
        V('Se retenir d’aller aux toilettes est bon pour la santé.', False, n=4,
          e='Non. Il faut y aller dès que le besoin se fait sentir.')),
      ),
]
