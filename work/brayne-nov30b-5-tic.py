# -*- coding: utf-8 -*-
# BRAYNE, les deux cahiers d-informatique, 20 au 30 novembre 2026 — sept leçons :
# trois en anglais (cahier I.C.T, matière ICT) et quatre en français (cahier
# T.I.C, matière TIC). Chaque leçon porte en tête « # en » ou « # fr » : le
# script d-assemblage les sépare par langue.
#
# NON RÉÉCRIT (les sujets existent déjà) : l-exercice du 6 novembre (fichiers,
# extension d-une image, frappe, Caps Lock, Enter, Space Bar, édition) et
# l-évaluation du 10 novembre (logiciel de traitement de texte, ses
# composantes, insérer une image, santé et sécurité). Leurs erreurs sont dans
# le compte rendu, hors du dépôt. Le devoir « pages 42 à 49 » du manuel n-est
# pas une leçon.
#
# LE 30 NOVEMBRE, « la création d-un tableau » se fait dans le TABLEUR, avec
# les bordures : ce n-est pas « Insérer un tableau dans un document Word »
# (onglet Insertion), déjà en base. C-est donc une leçon à part.
# « Les fichiers et leurs extensions » est la version française de « Files and
# their extensions » (en anglais, déjà en base) : même sujet, autre langue.
#
# CORRIGÉ PAR RAPPORT AUX CAHIERS :
# - « What is Loyalty? » : le mot est ROYALTY (la redevance payée à l-auteur).
# - « Le calculateur » : le logiciel s-appelle un TABLEUR, et la page une
#   feuille de calcul. Le cahier écrit « une feuille de calcul ou un classeur »
#   comme si c-était la même chose : le classeur est le fichier qui contient
#   les feuilles de calcul. La leçon le dit ainsi.
# - « Le fichier est conservé dans un disque dur (clé USB, CD-ROM) » : la clé
#   USB et le CD-ROM ne sont pas des disques durs ; ce sont, comme lui, des
#   supports où l-on garde les fichiers.
# - « Spreadsheet » s-écrit en un mot ; « a computer paper design » devient
#   « a computer page ».
#
# LAISSÉ DE CÔTÉ : les autres tableurs cités par le cahier (des marques), et
# Publisher dans la liste de Microsoft Office (on garde Excel et Word). Dans
# les sources de mauvaise information, « Facebook » devient « a social
# network » ; « information from local newspapers » n-est pas repris : le
# cahier range aussi les journaux parmi les bonnes sources, et la règle qui
# vaut pour l-enfant est la vérification, pas la taille du journal.
# Le schéma du 30 novembre porte « 1D » [incertain] : le nom d-une cellule
# n-est pas demandé.

ICT = 'ICT'
TIC = 'TIC'
OUTILS_EN = 'ICT tools'
ETHICS = 'Ethics'
ENV = 'Environnement informatique de travail'
OUTILS = 'Production avec les outils TIC'
SANTE = 'Santé, sécurité et éthique'

LECONS = [
    # ------------------------------------------------------- 20 November
    # en
    L(ICT, 'Spreadsheets and Microsoft Excel', OUTILS_EN, '2026-11-20',
      'A spreadsheet is a computer page with rows and columns used to make the manipulation '
      'and calculation of numbers easy and fast. The most used spreadsheet is Microsoft Excel. '
      'Microsoft Office is a software program which contains Excel, Word and others. A '
      'spreadsheet has vertical columns lettered A, B, C and horizontal rows numbered 1, 2, 3. '
      'Where a row and a column meet is a cell.',
      'b31t-excel-couv', ['rows', 'columns', 'cell'],

      N('definition',
        'A spreadsheet is a computer page with rows and columns, used to make the manipulation '
        'and calculation of numbers easy and fast.',
        'b31t-excel-def', F('A spreadsheet', 'a computer page', 'rows and columns',
                            'numbers: easy and fast'),
        ('simple', 'A spreadsheet is like a big squared page where the computer does the sums '
                   'for you.'),
        ('visuel', 'A grid of little boxes, with numbers inside, and the total at the bottom.'),
        Q('What is a spreadsheet used for?', 'calculating numbers easily',
          'drawing pictures', 'playing music'),
        V('A spreadsheet has rows and columns.', True),
        T('A spreadsheet makes calculation easy and {{1}}.', 'fast'),
        Q('Which work is best done in a spreadsheet?', 'adding up the prices of a list',
          'writing a long letter', 'listening to a song', n=3),
        V('The most used spreadsheet is Microsoft Excel.', True, n=4)),

      N('definition',
        'Microsoft Office is a software program installed in a computer. It contains '
        'sub-programs like Excel and Word.',
        'b31t-excel-office', P('Microsoft Office', ('Excel', 'spreadsheet'),
                               ('Word', 'typing texts')),
        ('analogie', 'Microsoft Office is like a school bag: Excel and Word are books inside '
                     'it.'),
        ('simple', 'One big program, several small programs inside.'),
        Q('Which program is inside Microsoft Office?', 'Excel', 'the keyboard', 'the mouse'),
        V('Microsoft Office is a software program.', True),
        T('Microsoft Office is installed in a {{1}}.', 'computer'),
        A('Match each program with its work.', ('Excel', 'calculating numbers'),
          ('Word', 'typing a text')),
        Q('Excel and Word are…', 'sub-programs of Microsoft Office', 'computer peripherals',
          'kinds of files', n=4),
        V('Excel is a part of the computer you can touch.', False, n=4,
          e='No. Excel is a program, a software: we cannot touch it.')),

      N('liste',
        'To open Microsoft Excel: click on Start menu, click on All Programs, click on '
        'Microsoft Office, then select and click on Microsoft Excel.',
        'b31t-excel-ouvrir', F('Open Excel', '1. Start menu', '2. All Programs',
                               '3. Microsoft Office', '4. Microsoft Excel'),
        ('pas_a_pas', 'Start, All Programs, Microsoft Office, Excel: four clicks and the page '
                      'opens.'),
        ('analogie', 'Like opening the school gate, then the classroom, then your bag, then '
                     'your book.'),
        Q('What do you click on first to open Excel?', 'the Start menu',
          'Microsoft Excel', 'the Space Bar'),
        V('Microsoft Excel is found in Microsoft Office.', True),
        T('Click on Start menu, then on All {{1}}.', 'programs'),
        C('Put the steps to open Excel in order.', 'click on Start menu',
          'click on All Programs', 'click on Microsoft Office', 'click on Microsoft Excel'),
        Q('What comes just after All Programs?', 'Microsoft Office', 'the Start menu',
          'Microsoft Excel', n=4),
        V('The last click is on Microsoft Excel.', True, n=4)),

      N('relation',
        'A spreadsheet has vertical columns lettered A, B, C, D, E and horizontal rows '
        'numbered 1, 2, 3, 4. Where a row and a column meet is a cell.',
        'b31t-excel-cellule', P('In a spreadsheet', ('column', 'letter, vertical'),
                                ('row', 'number, horizontal'), ('cell', 'row meets column')),
        ('visuel', 'Columns stand up like trees; rows lie down like the lines of your book.'),
        ('analogie', 'A cell is like a seat in class: the row and the column tell where it '
                     'is.'),
        Q('How are the columns named?', 'with letters', 'with numbers', 'with colours'),
        V('Rows are numbered 1, 2, 3, 4.', True),
        T('The point where a row and a column meet is a {{1}}.', 'cell'),
        A('Match each word with what it is.', ('column', 'vertical, with a letter'),
          ('row', 'horizontal, with a number'), ('cell', 'where the two meet')),
        Q('Which one is horizontal?', 'a row', 'a column', n=4),
        V('Columns are numbered and rows are lettered.', False, n=4,
          e='No. Columns have letters; rows have numbers.')),
      ),

    # ------------------------------------------------------- 27 November
    # en
    L(ICT, 'Respect of copyright', ETHICS, '2026-11-27',
      'Copyright is the exclusive right of a producer over his work. Royalty is the payment '
      'made to a producer for exploiting his or her work. Piracy is the exploitation of an '
      'author’s work without the permission of the author. People who do such illegal acts '
      'are punishable by law.',
      'b31t-copy-couv', ['copyright', 'royalty', 'piracy'],

      N('definition',
        'Copyright is the exclusive right of a producer over his work.',
        'b31t-copy-def', F('Copyright', 'the right of a producer', 'over his work',
                           'only him: exclusive'),
        ('simple', 'A song, a book or a film belongs to the person who made it.'),
        ('histoire', 'Ama wrote a story. Only Ama can decide who prints it and sells it.'),
        Q('What is copyright?', 'the right of a producer over his work', 'a kind of file',
          'a payment to the teacher'),
        V('Copyright protects the work of a producer.', True),
        T('Copyright is the {{1}} right of a producer over his work.', 'exclusive'),
        Q('Who has the copyright on a song?', 'the person who made it',
          'anybody who hears it', 'the shop that sells radios', n=3),
        V('Copyright means everybody can use a work freely.', False, n=4,
          e='No. Copyright is the right of the producer over his work.')),

      N('definition',
        'Royalty is the payment made to a producer for exploiting his or her work.',
        'b31t-copy-royalty', P('Royalty', ('who is paid?', 'the producer'),
                               ('for what?', 'using his work')),
        ('simple', 'When a radio plays a song, the singer must be paid: that money is the '
                   'royalty.'),
        ('analogie', 'Like paying a farmer for his maize: we pay the producer for his work.'),
        Q('What is a royalty?', 'a payment to a producer', 'a stolen copy', 'a computer key'),
        V('A royalty is paid for using someone’s work.', True),
        T('A royalty is a {{1}} made to a producer.', 'payment'),
        Q('A radio plays a singer’s song. Who gets the royalty?', 'the singer',
          'the listener', 'the neighbour', n=3),
        V('A royalty is money taken from the producer.', False, n=4,
          e='No. The royalty is money paid TO the producer.')),

      N('definition',
        'Piracy is the exploitation of an author’s work without the permission of the author. '
        'People who do such illegal acts are punishable by law.',
        'b31t-copy-piracy', F('Piracy', 'using a work', 'without permission',
                              'illegal', 'punishable by law'),
        ('simple', 'Copying and selling a film without asking its author is piracy.'),
        ('histoire', 'A man copied films and sold them in the market. He was punished by law.'),
        Q('What is piracy?', 'using a work without permission', 'paying the author',
          'buying an original book'),
        V('Piracy is an illegal act.', True),
        T('Piracy is using an author’s work without {{1}}.', 'permission'),
        Q('Which one is piracy?', 'selling copies of a film without asking',
          'buying an original song', 'reading a library book', n=3),
        V('Pirates are punishable by law.', True, n=4),
        V('Piracy is allowed if the copy is cheap.', False, n=4,
          e='No. Without the author’s permission, it is piracy, and it is punishable by law.')),
      ),

    # en
    L(ICT, 'Choosing good information', ETHICS, '2026-11-27',
      'Good information has been verified, and we are sure the news is true. Sources of good '
      'information are television, newspapers, radio and editors who follow ethics before '
      'reporting news. Bad information has not been verified, and we are not sure of it: an '
      'individual post on a social network, a personal website, or information published '
      'decades ago.',
      'b31t-info-couv', ['verified', 'true news', 'sources'],

      N('definition',
        'Good information has been verified, and we are sure the news is true. Its sources: '
        'television, newspapers, radio, editors who follow ethics.',
        'b31t-info-bonne', F('Good information', 'verified', 'sure it is true',
                             'TV, radio, newspapers'),
        ('simple', 'Good information was checked before it was told to us.'),
        ('pas_a_pas', 'Ask: who says it? Was it checked? Is it sure? Three yes: good '
                      'information.'),
        Q('What is good information?', 'information that has been verified',
          'information nobody checked', 'a very old rumour'),
        V('The radio can be a source of good information.', True),
        T('Good information has been {{1}}.', 'verified'),
        Q('Which editors give good information?', 'those who follow ethics',
          'those who invent news', 'those who never check', n=3),
        V('Good information is information we are not sure of.', False, n=4,
          e='No. Good information is verified: we are sure it is true.')),

      N('definition',
        'Bad information has not been verified, and we are not sure of it: an individual post '
        'on a social network, a personal website, news published decades ago.',
        'b31t-info-mauvaise', F('Bad information', 'not verified', 'not sure of it',
                                'a personal post', 'decades-old news'),
        ('simple', 'Anybody can write a post: nobody checked it before you read it.'),
        ('histoire', 'A post said school was closed tomorrow. Tim asked his teacher: it was '
                     'false.'),
        Q('Which one is a source of bad information?', 'an individual post online',
          'the radio news', 'the television news'),
        V('Bad information has not been verified.', True),
        T('Information published {{1}} ago can be bad information.', 'decades'),
        Q('You read a strange post online. What do you do?', 'check it with an adult',
          'share it at once', 'believe it', n=3),
        V('A personal website is always true.', False, n=4,
          e='No. A personal website is a source we are not sure of.')),
      ),

    # ------------------------------------------------------- 27 novembre
    # fr
    L(TIC, 'Les fichiers et leurs extensions', ENV, '2026-11-27',
      'Le fichier est un document conservé sur un support : disque dur, clé USB, CD-ROM. Il '
      'peut représenter une musique, un film, un document, un texte, un tableau. Chaque '
      'fichier est représenté par une icône. JPG : fichier de photographies ; MP3 : fichier de '
      'musique ; MP4 et AVI : fichiers de vidéos ; DOC : fichier de documents.',
      'b31t-fich-couv', ['JPG', 'MP3', 'MP4', 'DOC'],

      N('definition',
        'Le fichier est un document conservé sur un support : un disque dur, une clé USB, un '
        'CD-ROM.',
        'b31t-fich-def', F('Le fichier', 'un document conservé', 'disque dur',
                           'clé USB, CD-ROM'),
        ('simple', 'Un fichier, c’est un document gardé dans l’ordinateur ou sur une clé USB.'),
        ('analogie', 'Le fichier est comme une feuille ; le disque dur est le tiroir où on la '
                     'range.'),
        Q('Où peut-on conserver un fichier ?', 'sur une clé USB', 'dans un stylo',
          'sur une ardoise'),
        V('Un fichier peut être conservé sur un CD-ROM.', True),
        T('Le fichier est un {{1}} conservé dans un disque dur.', 'document'),
        Q('Lequel est un support où l’on garde des fichiers ?', 'le disque dur', 'la souris',
          'l’écran', n=3),
        V('Un fichier ne peut être conservé que sur un CD-ROM.', False, n=4,
          e='Non. Il peut être sur un disque dur, une clé USB ou un CD-ROM.')),

      N('liste',
        'Un fichier peut représenter une musique, un film, un document, un texte ou un '
        'tableau. Chaque fichier est représenté visuellement par une icône.',
        'b31t-fich-icone', F('Un fichier peut être', 'une musique, un film',
                             'un document, un texte', 'un tableau', 'il a une icône'),
        ('visuel', 'Sur l’écran, une petite note pour la musique, une pellicule pour le film.'),
        ('simple', 'L’icône est le petit dessin qui montre le genre de fichier.'),
        Q('Qu’est-ce qui représente un fichier à l’écran ?', 'une icône',
          'une touche du clavier', 'un câble'),
        V('Un fichier peut représenter un film.', True),
        T('Chaque fichier est représenté par une {{1}}.', 'icône'),
        Q('Lequel peut être un fichier ?', 'une musique', 'une chaise', 'un cahier en papier',
          n=3),
        V('Un fichier peut seulement contenir du texte.', False, n=4,
          e='Non. Il peut être une musique, un film, un document, un texte ou un tableau.')),

      N('relation',
        'Les extensions : JPG pour les photographies, MP3 pour la musique, MP4 et AVI pour les '
        'vidéos, DOC pour les documents.',
        'b31t-fich-ext', P('Les extensions', ('JPG', 'photographie'), ('MP3', 'musique'),
                           ('MP4, AVI', 'vidéo'), ('DOC', 'document')),
        ('simple', 'L’extension, après le point, dit ce que contient le fichier : photo.jpg.'),
        ('pas_a_pas', 'Photo : JPG. Musique : MP3. Vidéo : MP4 ou AVI. Document : DOC.'),
        Q('Quelle extension a un fichier de musique ?', 'MP3', 'JPG', 'DOC'),
        V('JPG est l’extension d’un fichier de photographies.', True),
        T('Un fichier de photographies a l’extension {{1}}.', 'jpg'),
        A('Relie chaque extension à son fichier.', ('JPG', 'une photographie'),
          ('MP3', 'une musique'), ('AVI', 'une vidéo'), ('DOC', 'un document')),
        Q('Le fichier « match.mp4 » contient…', 'une vidéo', 'une photographie',
          'un texte', n=4),
        V('DOC est l’extension d’un fichier de musique.', False, n=4,
          e='Non. DOC est pour les documents ; la musique, c’est MP3.')),
      ),

    # fr
    L(TIC, 'Le droit d’auteur', SANTE, '2026-11-27',
      'Le droit d’auteur est un ensemble de droits que possède un auteur sur ses créations. Il '
      'a le droit exclusif de produire, reproduire, publier et vendre ses produits. Sont '
      'protégés : les inventions technologiques, les œuvres littéraires, les films et dessins '
      'animés, les créations musicales. Ceux qui piratent les œuvres de l’esprit sont exposés '
      'à une amende ou à un emprisonnement.',
      'b31t-auteur-couv', ['l’auteur', 'ses œuvres', 'le respect'],

      N('definition',
        'Le droit d’auteur est l’ensemble des droits d’un auteur sur ses créations : lui seul '
        'peut les produire, les reproduire, les publier et les vendre.',
        'b31t-auteur-def', F('Le droit d’auteur', 'des droits sur ses créations',
                             'produire, reproduire', 'publier, vendre', 'lui seul : exclusif'),
        ('simple', 'Ce qu’un auteur a créé lui appartient, comme ton dessin t’appartient.'),
        ('histoire', 'Un chanteur a écrit une chanson. Lui seul décide qui peut la vendre.'),
        Q('Qui peut publier et vendre une création ?', 'son auteur', 'n’importe qui',
          'celui qui l’a copiée'),
        V('Le droit d’auteur protège les créations d’un auteur.', True),
        T('L’auteur a le droit {{1}} de vendre ses produits.', 'exclusif'),
        Q('Que peut faire seul l’auteur d’un livre ?', 'le reproduire et le vendre',
          'rien du tout', 'seulement le lire', n=3),
        V('Tout le monde peut reproduire le livre d’un auteur sans lui demander.', False, n=4,
          e='Non. Reproduire est un droit de l’auteur : il faut sa permission.')),

      N('liste',
        'Les œuvres protégées par le droit d’auteur : les inventions technologiques, les '
        'œuvres littéraires, les films et dessins animés, les créations musicales.',
        'b31t-auteur-oeuvres', F('Œuvres protégées', 'inventions technologiques',
                                 'œuvres littéraires', 'films, dessins animés',
                                 'créations musicales'),
        ('visuel', 'Un livre, un film, un dessin animé et une chanson, côte à côte.'),
        ('simple', 'Tout ce qui sort de l’esprit d’un auteur est protégé.'),
        Q('Laquelle est une œuvre protégée ?', 'un dessin animé', 'un caillou', 'la pluie'),
        V('Les créations musicales sont protégées par le droit d’auteur.', True),
        T('Les œuvres {{1}}, comme les livres, sont protégées.', 'littéraires'),
        Q('Un roman est une œuvre…', 'littéraire', 'musicale', 'technologique', n=3),
        V('Les films ne sont pas protégés par le droit d’auteur.', False, n=4,
          e='Non. Les films et dessins animés sont protégés.')),

      N('relation',
        'Nous respectons les droits des auteurs pour qu’ils vivent de leurs œuvres. Ceux qui '
        'piratent les œuvres de l’esprit sont exposés à une amende ou à un emprisonnement.',
        'b31t-auteur-pirate', P('Pirater', ('la loi punit', 'une amende'),
                                ('ou bien', 'l’emprisonnement')),
        ('simple', 'Acheter l’original, c’est payer l’auteur pour son travail.'),
        ('histoire', 'Un homme vendait des copies de films. La loi l’a puni d’une amende.'),
        Q('À quoi s’exposent ceux qui piratent les œuvres ?', 'à une amende',
          'à une récompense', 'à un diplôme'),
        V('Pirater une œuvre peut mener à l’emprisonnement.', True),
        T('Ceux qui {{1}} les œuvres de l’esprit sont punis.', 'piratent'),
        Q('Pourquoi respecter le droit d’auteur ?', 'pour que l’auteur vive de son œuvre',
          'pour payer moins cher', 'pour copier plus vite', n=3),
        V('Pirater une œuvre est permis si on ne la vend pas cher.', False, n=4,
          e='Non. Pirater est puni : amende ou emprisonnement.')),
      ),

    # ------------------------------------------------------- 30 novembre
    # fr
    L(TIC, 'Le tableur : la feuille de calcul', OUTILS, '2026-11-30',
      'Le tableur est le logiciel qui fait les calculs. Sa page s’appelle une feuille de '
      'calcul : un tableau fait de lignes, identifiées par des nombres, et de colonnes, '
      'identifiées par des lettres. Le fichier du tableur s’appelle un classeur. '
      'L’intersection d’une ligne et d’une colonne forme une cellule.',
      'b31t-tabl-couv', ['lignes', 'colonnes', 'cellule'],

      N('definition',
        'La feuille de calcul est une page de tableau faite de lignes et de colonnes. Le '
        'fichier du tableur, qui la contient, s’appelle un classeur.',
        'b31t-tabl-feuille', P('Le tableur', ('la page', 'feuille de calcul'),
                               ('le fichier', 'un classeur')),
        ('analogie', 'Le classeur est comme un cahier ; chaque feuille de calcul en est une '
                     'page.'),
        ('visuel', 'Une page quadrillée de petites cases, comme un tableau sans fin.'),
        Q('Comment s’appelle la page d’un tableur ?', 'une feuille de calcul',
          'une barre de titre', 'une icône'),
        V('Une feuille de calcul est faite de lignes et de colonnes.', True),
        T('Le fichier du tableur s’appelle un {{1}}.', 'classeur'),
        Q('Quel logiciel est un tableur ?', 'Excel', 'Word', n=3),
        V('Le tableur sert surtout à faire des calculs.', True, n=4)),

      N('relation',
        'Les lignes sont identifiées par des nombres (1, 2, 3) et les colonnes par des lettres '
        '(A, B, C, D).',
        'b31t-tabl-lignes', P('Pour les repérer', ('lignes', '1, 2, 3'),
                              ('colonnes', 'A, B, C, D')),
        ('visuel', 'En haut du tableau, les lettres ; sur le côté gauche, les nombres.'),
        ('simple', 'Ligne : un nombre. Colonne : une lettre.'),
        Q('Par quoi les colonnes sont-elles identifiées ?', 'par des lettres',
          'par des nombres', 'par des couleurs'),
        V('Les lignes sont identifiées par des nombres.', True),
        T('Les colonnes sont identifiées par des {{1}}.', 'lettres'),
        A('Relie chaque repère à ce qu’il nomme.', ('3', 'une ligne'), ('C', 'une colonne')),
        Q('« B » est le nom…', 'd’une colonne', 'd’une ligne', 'd’un fichier', n=4),
        V('Les lignes sont identifiées par des lettres.', False, n=4,
          e='Non. Les lignes ont des nombres ; les colonnes ont des lettres.')),

      N('definition',
        'L’intersection d’une ligne et d’une colonne forme une cellule.',
        'b31t-tabl-cellule', F('La cellule', 'une ligne', '+ une colonne',
                               '= une cellule'),
        ('analogie', 'Comme un croisement de deux routes : là où elles se coupent, c’est la '
                     'cellule.'),
        ('visuel', 'Une case du tableau, coloriée là où une ligne croise une colonne.'),
        Q('Que forme l’intersection d’une ligne et d’une colonne ?', 'une cellule',
          'un classeur', 'une icône'),
        V('Une cellule est à la rencontre d’une ligne et d’une colonne.', True),
        T('L’intersection d’une ligne et d’une colonne forme une {{1}}.', 'cellule'),
        Q('Dans un tableur, où écrit-on un nombre ?', 'dans une cellule',
          'dans la barre d’état', 'sur l’icône', n=3),
        V('Une cellule est faite de deux lignes.', False, n=4,
          e='Non. C’est la rencontre d’UNE ligne et d’UNE colonne.')),
      ),

    # fr
    L(TIC, 'Créer un tableau avec un tableur', OUTILS, '2026-11-30',
      'Pour créer un tableau avec un tableur comme Excel, il faut : sélectionner la zone à '
      'quadriller, cliquer sur l’icône qui représente les bordures, puis choisir l’icône '
      'qui correspond à toutes les bordures. On obtient un tableau.',
      'b31t-cree-couv', ['sélectionner', 'les bordures', 'Excel'],

      N('liste',
        'Pour créer un tableau dans un tableur, on sélectionne d’abord la zone à quadriller, '
        'puis on clique sur l’icône qui représente les bordures.',
        'b31t-cree-debut', F('Pour commencer', '1. sélectionner la zone',
                             '2. l’icône des bordures'),
        ('simple', 'Les bordures sont les traits qui entourent les cellules.'),
        ('visuel', 'Des cellules en bleu, sélectionnées, puis un clic sur l’icône des '
                   'bordures.'),
        Q('Que fait-on en premier ?', 'sélectionner la zone à quadriller',
          'choisir toutes les bordures', 'fermer le tableur'),
        V('On clique sur l’icône qui représente les bordures.', True),
        T('On sélectionne la zone à {{1}}.', 'quadriller'),
        Q('Que sont les bordures ?', 'les traits autour des cellules', 'les lettres des colonnes',
          'les nombres des lignes', n=3),
        V('Dans le tableur, on crée un tableau avec l’onglet Insertion.', False, n=4,
          e='Non. Dans le tableur, on sélectionne la zone, puis on utilise les bordures.')),

      N('liste',
        'Ensuite, on choisit l’icône qui correspond à toutes les bordures : on obtient un '
        'tableau.',
        'b31t-cree-fin', F('Pour finir', '3. toutes les bordures', '4. le tableau est là'),
        ('pas_a_pas', 'Sélectionner, bordures, toutes les bordures : le tableau apparaît.'),
        ('simple', 'Avec toutes les bordures, chaque cellule a ses quatre traits.'),
        Q('Quelle icône choisit-on à la fin ?', 'toutes les bordures', 'insérer une image',
          'enregistrer'),
        V('À la fin, on obtient un tableau.', True),
        T('On choisit l’icône qui correspond à toutes les {{1}}.', 'bordures'),
        C('Range les étapes dans l’ordre.', 'sélectionner la zone à quadriller',
          'cliquer sur l’icône des bordures', 'choisir toutes les bordures',
          'obtenir un tableau'),
        Q('Qu’obtient-on après avoir choisi toutes les bordures ?', 'un tableau',
          'une image', 'une musique', n=4),
        V('On choisit toutes les bordures avant de sélectionner la zone.', False, n=4,
          e='Non. On sélectionne d’abord la zone, ensuite les bordures.')),
      ),
]
