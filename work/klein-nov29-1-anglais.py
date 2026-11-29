# -*- coding: utf-8 -*-
# KLEIN, English Language exercise book, 2 to 27 November 2026 — thirteen
# lessons (twelve in English Language, one in science, written in the same
# book). Loaded by lecons-klein-cahier-nov29.py.
#
# ALREADY IN THE APP, NOT WRITTEN AGAIN: demonstrative adjectives, the
# comparatives and superlatives, and jumbled sentences. What KLEIN got wrong
# in them is in the reading notes (kept off the repository), not here.
#
# CORRECTED FROM THE NOTEBOOK:
#   - « D.O. » is the abbreviation for Divisional Officer (the notebook says
#     « a division officer »);
#   - the notebook writes « offsprings »: the lesson uses « offspring » only in
#     sentences where the child does not have to type it;
#   - regular verbs ending in y: the notebook gives cry → cried and play →
#     played without saying why. The lesson says it: consonant + y → ied,
#     vowel + y → yed.
#
# PRIVATE, NOT COPIED: the name and the address of KLEIN’s school, written in
# his descriptive essay. The repository is public.
#
# A DEFINITION IS ADDED: the notebook lists consonant blends without saying
# what a blend is; the lesson gives the usual meaning (two consonants said
# together, each keeping its sound).

AN = 'Anglais'
SC = 'Sciences et technologies'
GR = 'Grammar'
VO = 'Vocabulary'
SO = 'Sounds'
WR = 'Writing'

LECONS = [
    # ------------------------------------------------------- 16 November
    L(AN, 'Pronouns', GR, '2026-11-16',
      'A pronoun is a word that replaces a noun. There are five types of pronouns: personal or '
      'subject pronouns, relative pronouns, possessive pronouns, reflexive pronouns, and '
      'indefinite or compound pronouns. Personal pronouns have singular forms, I, you, he, she, '
      'it, and plural forms, we, you, they.',
      'k29-pron-couv', ['I, you, he', 'we, they'],

      N('definition',
        'A pronoun is a word that replaces a noun: instead of saying Mary again, we say she.',
        'k29-pron-def', F('A pronoun', 'a word that replaces', 'a noun', 'Mary → she'),
        ('simple', 'A pronoun saves us from saying the same name again and again.'),
        ('visuel', 'Mary is my sister. She is kind. The word she takes the place of Mary.'),
        Q('What is a pronoun?', 'a word that replaces a noun', 'an action word',
          'a word opposite in meaning'),
        V('In Mary is kind, she sings well, the word she is a pronoun.', True),
        T('A pronoun is a word that replaces a {{1}}.', 'noun'),
        Q('Which word is a pronoun?', 'they', 'table', 'run', n=3),
        V('A pronoun is an action word.', False, n=4,
          e='No. An action word is a verb. A pronoun replaces a noun.')),

      N('liste',
        'There are five types of pronouns: personal or subject, relative, possessive, reflexive, '
        'and indefinite or compound pronouns.',
        'k29-pron-types', F('Types of pronouns', 'personal or subject', 'relative', 'possessive',
                            'reflexive', 'indefinite or compound'),
        ('simple', 'Five families of pronouns. You start with the personal ones.'),
        ('pas_a_pas', 'Count on your fingers: personal, relative, possessive, reflexive, '
                      'indefinite. Five.'),
        Q('How many types of pronouns are in the notebook?', 'five', 'three', 'two'),
        V('Relative pronouns are one type of pronoun.', True),
        T('Personal pronouns are also called {{1}} pronouns.', 'subject'),
        Q('Which one is NOT a type of pronoun in the notebook?', 'action pronouns',
          'reflexive pronouns', 'possessive pronouns', n=3),
        Q('Indefinite pronouns are also called…', 'compound pronouns', 'relative pronouns',
          'personal pronouns', n=4),
        V('Possessive pronouns are a type of pronoun.', True, n=4)),

      N('relation',
        'Personal pronouns have singular and plural forms. Singular: I, you, he, she, it. '
        'Plural: we, you, they.',
        'k29-pron-perso', P('Singular → plural', ('I', 'we'), ('you', 'you'),
                            ('he, she, it', 'they')),
        ('simple', 'Singular is for one. Plural is for more than one.'),
        ('pas_a_pas', 'I becomes we. He, she or it becomes they. You stays you.'),
        Q('What is the plural of I?', 'we', 'they', 'you'),
        V('They is the plural of he, she and it.', True),
        T('The plural of I is {{1}}.', 'we'),
        A('Match each singular pronoun with its plural.', ('I', 'we'), ('she', 'they'),
          ('you', 'you')),
        Q('Which pronoun is plural?', 'they', 'she', 'it', n=4),
        V('You is the same in the singular and in the plural.', True, n=4)),

      N('relation',
        'A personal pronoun replaces the noun in the sentence: my mother cooks, so she cooks; '
        'the goat eats grass, so it eats grass.',
        'k29-pron-remplace', P('Replace the noun', ('my mother', 'she'), ('my father', 'he'),
                               ('the goat', 'it'), ('the children', 'they')),
        ('simple', 'Ask: who is it? A boy or a man: he. A girl or a woman: she. A thing or an '
                   'animal: it. Many: they.'),
        ('visuel', 'A dog barks. It barks. The dog becomes it.'),
        Q('My mother is cooking. … is cooking.', 'She', 'He', 'It'),
        V('The book is on the table. It is on the table.', True),
        T('My father is tall and {{1}} is strong.', 'he'),
        Q('The children are happy. … are happy.', 'They', 'We', 'It', n=3),
        Q('The goat eats grass. … eats grass.', 'It', 'She', 'They', n=4),
        V('My brother is sick. She is sick.', False, n=4,
          e='No. My brother is a boy: he is sick.')),
      ),

    L(AN, 'Initial, medial and final sounds', SO, '2026-11-16',
      'Every word is made of sounds. The initial sound is the first sound of a word: r in '
      'rabbit, b in book. The medial sound is the sound found in the middle of a word: e in leg, '
      'oo in book. The final sound is the end sound of a word: g in bag, d in wind.',
      'k29-son-couv', ['initial', 'medial', 'final'],

      N('definition',
        'The initial sound is the first sound of a word: r in rabbit, b in book, c in cat, p in '
        'pan.',
        'k29-son-initial', F('Initial sound', 'the first sound', 'rabbit: r', 'book: b',
                             'antelope: a'),
        ('simple', 'Say the word and stop at once: the sound you hear is the initial sound.'),
        ('visuel', 'A rabbit jumps: r… rabbit.'),
        Q('What is the initial sound of rabbit?', 'r', 't', 'a'),
        V('The initial sound is the first sound of a word.', True),
        T('The initial sound of book is {{1}}.', 'b'),
        Q('Which word has the initial sound i?', 'insect', 'antelope', 'pan', n=3),
        Q('What is the initial sound of antelope?', 'a', 'e', 't', n=4),
        V('The initial sound of cat is t.', False, n=4,
          e='No. The initial sound of cat is c. The t is the final sound.')),

      N('definition',
        'The medial sound is the sound found in the middle of a word: e in leg, a in cat, o in '
        'top, oo in book.',
        'k29-son-medial', F('Medial sound', 'in the middle', 'leg: e', 'cat: a', 'book: oo'),
        ('simple', 'Medial means in the middle, between the first and the last sound.'),
        ('pas_a_pas', 'Say the word slowly: l… e… g. The sound between the first and the last '
                      'is the medial sound.'),
        Q('What is the medial sound of leg?', 'e', 'l', 'g'),
        V('The medial sound is in the middle of a word.', True),
        T('The medial sound of cat is {{1}}.', 'a'),
        Q('What is the medial sound of green?', 'ee', 'gr', 'n', n=3),
        Q('What is the medial sound of look?', 'oo', 'l', 'k', n=4),
        V('The medial sound of top is t.', False, n=4,
          e='No. In top, the medial sound is o.')),

      N('definition',
        'The final sound is the end sound of a word: l in hospital, g in bag, sh in fish, tch in '
        'catch.',
        'k29-son-final', F('Final sound', 'the end sound', 'bag: g', 'fish: sh', 'catch: tch'),
        ('simple', 'Final means last: the sound you hear when the word ends.'),
        ('visuel', 'A fish swims away: fi… sh. The sh is at the end.'),
        Q('What is the final sound of bag?', 'g', 'b', 'a'),
        V('The final sound is the end sound of a word.', True),
        T('The final sound of wind is {{1}}.', 'd'),
        Q('What is the final sound of fish?', 'sh', 'f', 'i', n=3),
        Q('What is the final sound of leaf?', 'f', 'l', 'ea', n=4),
        V('The final sound of hospital is h.', False, n=4,
          e='No. H is the initial sound. The final sound is l.')),

      N('relation',
        'In a word, the initial sound comes first, the medial sound in the middle and the final '
        'sound at the end: in dog, d, o and g.',
        'k29-son-dog', P('dog', ('initial', 'd'), ('medial', 'o'), ('final', 'g')),
        ('simple', 'First, middle, last: initial, medial, final.'),
        ('pas_a_pas', 'Say d… o… g. The first is initial, the middle one is medial, the last one '
                      'is final.'),
        Q('In dog, which sound is in the middle?', 'o', 'd', 'g'),
        V('In dog, the final sound is g.', True),
        T('In pen, the medial sound is {{1}}.', 'e'),
        C('Put the sounds of dog in order.', 'd', 'o', 'g'),
        Q('In map, which one is the initial sound?', 'm', 'a', 'p', n=4),
        V('The medial sound comes at the end of the word.', False, n=4,
          e='No. The medial sound is in the middle; the final sound is at the end.')),
      ),

    L(AN, 'Words for the classroom and the computer room', VO, '2026-11-16',
      'Some words related to the classroom are cupboard, chalkboard, chalk, duster, ruler, '
      'bags, tables, chairs, water bottles, charts, pupils and teachers. In the computer room we '
      'find computers, tables or desks, chairs, cables and sockets, distributors, USB keys and '
      'CD-ROMs.',
      'k29-salle-couv', ['cupboard', 'chalkboard', 'computers'],

      N('liste',
        'Some words related to my classroom: cupboard, chalkboard, chalk, duster, ruler, bags, '
        'tables, chairs, water bottles and charts.',
        'k29-salle-classe', F('My classroom', 'cupboard, chalkboard', 'chalk, duster, ruler',
                              'tables, chairs, bags', 'water bottles, charts'),
        ('simple', 'Look around your classroom: every thing you see has a name in English.'),
        ('visuel', 'Charts on the wall, a cupboard in the corner, chalk near the board.'),
        Q('Where do we keep books and brooms in the classroom?', 'in the cupboard',
          'on the chalkboard', 'in the water bottle'),
        V('Charts are hung on the walls of the classroom.', True),
        T('The teacher writes with chalk on the {{1}}.', 'chalkboard'),
        A('Match each thing with its use.', ('cupboard', 'keep things'),
          ('duster', 'wipe the board'), ('ruler', 'draw lines'),
          ('water bottle', 'carry water')),
        Q('Which word is NOT related to the classroom?', 'swimming pool', 'cupboard', 'chalk',
          n=4),
        V('A duster is used to wipe the chalkboard.', True, n=4)),

      N('liste',
        'In the computer room we find computers, tables or desks, chairs, cables and sockets, '
        'distributors, USB keys and CD-ROMs.',
        'k29-salle-info', F('Computer room', 'computers', 'tables or desks, chairs',
                            'cables and sockets', 'USB key, CD-ROM'),
        ('simple', 'Cables bring electricity from the sockets to the computers.'),
        ('visuel', 'A USB key in the computer: it keeps our work.'),
        Q('What do we find in the computer room?', 'computers', 'beds', 'cooking pots'),
        V('Cables and sockets are found in the computer room.', True),
        T('We plug the cable into the {{1}}.', 'socket'),
        Q('Which thing keeps our work?', 'a USB key', 'a chair', 'a socket', n=3),
        Q('Which one is NOT found in the computer room?', 'a cow', 'a USB key',
          'a distributor', n=4),
        V('A CD-ROM is a kind of chair.', False, n=4,
          e='No. A CD-ROM is a disc that keeps information for the computer.')),
      ),

    # ------------------------------------------------------- 18 November
    L(AN, 'Words from Miyaka’s school', VO, '2026-11-18',
      'Words from the text Miyaka’s school, page 51. Vendors are people who sell things, for '
      'example food stuffs or books. Items are the various articles sold by vendors. D.O. is '
      'the abbreviation for Divisional Officer. A road junction is a place where roads meet or '
      'cross each other. A headmistress is a female head teacher who controls a primary school.',
      'k29-mots-couv', ['vendors', 'road junction', 'headmistress'],

      N('definition',
        'Vendors are people who sell things, for example food stuffs or books. Items are the '
        'various articles sold by vendors.',
        'k29-mots-vendeurs', P('Words', ('vendors', 'people who sell'),
                               ('items', 'articles sold')),
        ('simple', 'At break, the vendors sell; the bread and the sweets they sell are items.'),
        ('visuel', 'A woman behind a table of bread and books: she is a vendor.'),
        Q('Who are vendors?', 'people who sell things', 'people who teach',
          'people who clean'),
        V('Items are the various articles sold by vendors.', True),
        T('Vendors are people who {{1}} things.', 'sell'),
        Q('What are items?', 'the articles sold by vendors', 'the pupils of a school',
          'the roads of a town', n=3),
        Q('In Miyaka’s school, where do vendors sell food?', 'at the canteen', 'in the office',
          'at the road junction', n=4),
        V('Vendors are people who buy things.', False, n=4,
          e='No. Vendors are people who sell things.')),

      N('definition',
        'D.O. is the abbreviation for Divisional Officer. A road junction is a place where roads '
        'meet or cross each other.',
        'k29-mots-carrefour', P('Words', ('D.O.', 'Divisional Officer'),
                                ('road junction', 'roads meet')),
        ('simple', 'An abbreviation is a short way to write a long name.'),
        ('visuel', 'Two roads crossing like the letter X: that is a road junction.'),
        Q('What does D.O. stand for?', 'Divisional Officer', 'Doctor’s Office',
          'Director of Order'),
        V('A road junction is a place where roads meet or cross each other.', True),
        T('A road junction is a place where roads {{1}}.', 'meet'),
        Q('Miyaka’s school is not far from…', 'the D.O.’s office', 'the hospital',
          'the market', n=3),
        Q('Where is Miyaka’s school?', 'at a road junction', 'in a forest', 'near the sea',
          n=4),
        V('D.O. is the abbreviation for Divisional Officer.', True, n=4)),

      N('definition',
        'A headmistress is a female head teacher who controls a primary school.',
        'k29-mots-directrice', F('Headmistress', 'a female head teacher', 'she controls',
                                 'a primary school'),
        ('simple', 'A woman at the head of the school is a headmistress; a man is a '
                   'headmaster.'),
        ('visuel', 'A lady in her office, who watches over the whole school.'),
        Q('Who is a headmistress?', 'a female head teacher', 'a female vendor', 'a pupil'),
        V('A headmistress controls a primary school.', True),
        T('A headmistress is a {{1}} head teacher.', 'female'),
        Q('A man who heads a school is a…', 'headmaster', 'headmistress', 'vendor', n=3),
        V('A headmistress is a male head teacher.', False, n=4,
          e='No. She is a female head teacher.')),
      ),

    L(AN, 'Steps in building a good house', VO, '2026-11-18',
      'To build a good house, we follow steps in order: prepare the building site, build the '
      'foundation, build the walls, roof the house, complete the rough framing, the plumbing '
      'and the electrical connections, the dry walls and interior fixtures, the finishing and '
      'the interior work, and at last install bathroom fixtures, mirrors, showers and doors.',
      'k29-maison-couv', ['the site', 'the foundation', 'the roof'],

      N('relation',
        'First we prepare the building site, then we build the foundation, then the walls, and '
        'then we roof the house.',
        'k29-maison-debut', F('First steps', '1 prepare the site', '2 build the foundation',
                              '3 build the walls', '4 roof the house'),
        ('simple', 'A house grows from the ground up: the foundation, then the walls, then the '
                   'roof.'),
        ('pas_a_pas', 'Clear the land. Dig and pour the foundation. Raise the walls on it. Put '
                      'the roof on the walls.'),
        Q('What is the first step in building a house?', 'prepare the building site',
          'roof the house', 'install the doors'),
        V('We build the foundation before the walls.', True),
        T('After the walls, we {{1}} the house.', 'roof'),
        C('Put the first steps in order.', 'prepare the site', 'build the foundation',
          'build the walls', 'roof the house'),
        Q('What comes just after preparing the site?', 'build the foundation',
          'roof the house', 'install mirrors', n=4),
        V('We roof the house before building the walls.', False, n=4,
          e='No. The walls come first; the roof sits on the walls.')),

      N('relation',
        'Then we complete the rough framing, the plumbing and the electrical connections, the '
        'dry walls and the interior fixtures.',
        'k29-maison-milieu', F('Middle steps', 'rough framing', 'plumbing and electricity',
                               'dry walls, interior fixtures'),
        ('simple', 'Plumbing brings the water pipes; electrical connections bring light.'),
        ('visuel', 'Pipes for water and wires for light hidden inside the walls.'),
        Q('Which step brings water pipes and electricity?', 'plumbing and electrical connections',
          'roofing the house', 'preparing the site'),
        V('Plumbing is about water pipes.', True),
        T('The electrical {{1}} bring light into the house.', 'connections'),
        C('Put these steps in order.', 'build the foundation', 'plumbing and electricity',
          'install the doors'),
        Q('What does plumbing bring into a house?', 'water pipes', 'the roof', 'mirrors', n=4),
        V('Electrical connections bring water to the house.', False, n=4,
          e='No. Electrical connections bring electricity; plumbing brings water.')),

      N('relation',
        'At last we complete the finishing and the interior work, then install bathroom '
        'fixtures, mirrors, showers and doors.',
        'k29-maison-fin', F('Last steps', 'the finishing', 'the interior work',
                            'bathroom fixtures', 'mirrors, showers, doors'),
        ('simple', 'The beautiful things come at the end, when the house is strong.'),
        ('visuel', 'A new mirror and a shower in the bathroom: the house is almost ready.'),
        Q('What is the last step in the notebook?', 'install showers and doors',
          'prepare the site', 'build the walls'),
        V('Mirrors and showers are installed at the end.', True),
        T('At the end we install the {{1}} and the doors.', 'showers'),
        Q('How many steps are there in the notebook?', 'ten', 'four', 'twenty', n=3),
        Q('Why do we follow the steps in order?', 'each step needs the one before',
          'to finish quickly', 'to buy fewer things', n=4),
        V('We install the doors before building the foundation.', False, n=4,
          e='No. The doors come near the end; the foundation comes at the start.')),
      ),

    # ------------------------------------------------------- 19 November
    L(AN, 'Relative pronouns', GR, '2026-11-19',
      'Relative pronouns are words that join two sentences to form one. Who and whom are used '
      'for people. Whose shows that something belongs to someone. Which is used for things. '
      'That is used for things and for people: I saw a car that is red.',
      'k29-rel-couv', ['who', 'whose', 'which'],

      N('definition',
        'Relative pronouns are words that join two sentences to form one: this is the man, he '
        'killed the lion → this is the man who killed the lion.',
        'k29-rel-def', F('Relative pronouns', 'who, whom', 'whose', 'which', 'that'),
        ('simple', 'A relative pronoun is a little bridge between two sentences.'),
        ('pas_a_pas', 'Take two sentences about the same man. Take away he in the second one, '
                      'put who instead, and join them.'),
        Q('What do relative pronouns do?', 'They join two sentences', 'They name a place',
          'They show an action'),
        V('Who, which and that are relative pronouns.', True),
        T('Relative pronouns join two {{1}} to form one.', 'sentences'),
        Q('Which word is a relative pronoun?', 'which', 'table', 'quickly', n=3),
        V('A relative pronoun cuts one sentence into two.', False, n=4,
          e='No. It joins two sentences to form one.')),

      N('relation',
        'Who and whom are used for people: this is the man who killed the lion; the boy whom we '
        'saw is my friend.',
        'k29-rel-who', P('For people', ('who', 'the man who…'), ('whom', 'the boy whom…')),
        ('simple', 'When you speak about a person, use who or whom.'),
        ('visuel', 'A man and a lion: this is the man who killed the lion.'),
        Q('This is the man … killed the lion.', 'who', 'which', 'whose'),
        V('Who is used for people.', True),
        T('This is the man {{1}} killed the lion.', 'who'),
        Q('The boy … we saw is in my class.', 'whom', 'which', 'whose', n=3),
        Q('Which relative pronoun is used for people?', 'who', 'which', n=4),
        V('We use which for people.', False, n=4,
          e='No. Which is used for things; who is used for people.')),

      N('relation',
        'Whose shows that something belongs to someone: the boy whose mother is sick is my '
        'classmate.',
        'k29-rel-whose', F('Whose', 'something belongs', 'the boy whose mother', 'is sick'),
        ('simple', 'Whose means: his, her or their.'),
        ('pas_a_pas', 'The mother of the boy is sick: she is his mother. Say: the boy whose '
                      'mother is sick.'),
        Q('The boy … mother is sick is my classmate.', 'whose', 'who', 'which'),
        V('Whose shows that something belongs to someone.', True),
        T('I met a man {{1}} job is to create video games.', 'whose'),
        Q('Which word shows that something belongs to someone?', 'whose', 'which', 'that',
          n=3),
        Q('The girl … bag is red is my sister.', 'whose', 'who', 'which', n=4),
        V('We say: the boy who mother is sick.', False, n=4,
          e='No. We say: the boy whose mother is sick.')),

      N('relation',
        'Which is used for things: the car which I bought is bad. That is used for things and '
        'for people: I saw a car that is red.',
        'k29-rel-which', P('Which or that', ('which', 'things'), ('that', 'things and people')),
        ('simple', 'For a car, a song or a dog: which or that.'),
        ('histoire', 'The song which I wrote is on the radio. A song is a thing, so we use '
                     'which.'),
        Q('The car … I bought is bad.', 'which', 'who', 'whose'),
        V('That can be used for things and for people.', True),
        T('I saw a car {{1}} is red.', 'that'),
        T('The song {{1}} I wrote is on the radio.', 'which', n=3),
        Q('That is the dog … ate the bone.', 'which', 'who', 'whose', n=4),
        V('We say: the song who I wrote.', False, n=4,
          e='No. A song is a thing: the song which I wrote.')),
      ),

    # ------------------------------------------------------- 20 November
    L(AN, 'The descriptive essay', WR, '2026-11-20',
      'A descriptive essay is a piece of writing which describes a noun or nouns, for example '
      'My school. In the introduction we say what a school is, the name of our school and where '
      'it is found. In the body we say how the building is, how it is painted, the number of '
      'teachers, pupils and classrooms, the things found in the school and its activities.',
      'k29-essai-couv', ['My school', 'introduction', 'body'],

      N('definition',
        'A descriptive essay is a piece of writing which describes a noun or nouns, for example '
        'My school.',
        'k29-essai-def', F('Descriptive essay', 'a piece of writing', 'which describes',
                           'a noun or nouns'),
        ('simple', 'You paint a picture with words: the reader sees your school without going '
                   'there.'),
        ('visuel', 'A page titled My school, full of colours, rooms and people.'),
        Q('What is a descriptive essay?', 'writing which describes a noun', 'a list of numbers',
          'a song'),
        V('My school can be the title of a descriptive essay.', True),
        T('A descriptive essay describes a noun or {{1}}.', 'nouns'),
        Q('Which title is good for a descriptive essay?', 'My school', 'Two plus two',
          'Run fast', n=3),
        V('A descriptive essay only gives numbers.', False, n=4,
          e='No. It describes a noun: a person, a place or a thing.')),

      N('relation',
        'The introduction answers three questions: what is a school, what is the name of your '
        'school, and where is it found.',
        'k29-essai-intro', F('Introduction', 'what is a school?', 'the name of the school',
                             'where is it found?'),
        ('simple', 'The introduction presents the school, like when you present a friend.'),
        ('histoire', 'A school is a place where people learn how to read and write. Then give '
                     'its name, then say where it is.'),
        Q('What does the introduction tell?', 'what a school is, its name and place',
          'the colour of the walls', 'the activities'),
        V('A school is a place where people learn how to read and write.', True),
        T('A school is a place where people learn how to read and {{1}}.', 'write'),
        Q('Which question belongs to the introduction?', 'Where is your school found?',
          'How is your school painted?', 'What activities do you do?', n=3),
        Q('Which sentence can start the essay My school?',
          'A school is a place where people learn.', 'I like to eat rice with my sister.',
          'The cat sleeps under the big table.', n=4),
        V('The introduction says where the school is found.', True, n=4)),

      N('relation',
        'The body tells how the school building is, how it is painted, the number of teachers, '
        'pupils and classrooms, the things found and the activities.',
        'k29-essai-corps', F('The body', 'the building, the paint',
                             'teachers, pupils, classrooms', 'things found', 'activities'),
        ('simple', 'The body is the biggest part: it gives all the details.'),
        ('pas_a_pas', 'One sentence for the building and its colours, one for the people, one '
                      'for the places, one for the activities.'),
        Q('Which one belongs to the body of the essay?', 'how the school is painted',
          'what a school is', 'the title'),
        V('The body tells the activities carried out in the school.', True),
        T('There are many {{1}} in my school. They teach us.', 'teachers'),
        A('Match each question with its part of the essay.', ('What is a school?', 'introduction'),
          ('How is it painted?', 'body')),
        Q('Which one is an activity carried out in a school?', 'singing', 'sleeping',
          'cooking at home', n=4),
        V('In the body, we can name the library, the canteen and the playground.', True, n=4)),
      ),

    L(SC, 'The human reproductive system', 'The human body', '2026-11-20',
      'The human reproductive system is an organ system made up of body parts in males and '
      'females that allow the reproduction of offspring like themselves. Thanks to it, parents '
      'can have children who look like them.',
      'k29-repro-couv', ['organ system', 'offspring'],

      N('definition',
        'The human reproductive system is an organ system made up of body parts in males and '
        'females.',
        'k29-repro-def', F('Reproductive system', 'an organ system', 'body parts',
                           'in males and females'),
        ('simple', 'Our body has many systems. This one is made of the body parts that allow '
                   'people to have children.'),
        ('visuel', 'A man and a woman: both have a reproductive system.'),
        Q('What is the human reproductive system?', 'an organ system', 'a type of food',
          'a school subject'),
        V('Both males and females have a reproductive system.', True),
        T('The reproductive system is an {{1}} system.', 'organ'),
        Q('Who has a reproductive system?', 'males and females', 'only men', 'only women',
          n=3),
        V('The reproductive system is made of body parts.', True, n=4)),

      N('relation',
        'The reproductive system allows the reproduction of offspring like themselves: parents '
        'have children who look like them.',
        'k29-repro-role', F('It allows', 'reproduction', 'offspring like', 'themselves'),
        ('simple', 'Offspring means the children or the young ones.'),
        ('visuel', 'A family photo: the children look like their parents.'),
        Q('What does the reproductive system allow?', 'reproduction', 'digestion of food',
          'breathing'),
        V('Offspring means children or young ones.', True),
        T('Parents have {{1}} who look like them.', 'children'),
        Q('Offspring means…', 'children or young ones', 'old people', 'the food we eat', n=3),
        Q('Children look like their parents because…', 'they are their offspring',
          'they eat the same food', 'they sleep in the same house', n=4),
        V('The reproductive system helps us to digest food.', False, n=4,
          e='No. That is the digestive system. The reproductive system allows reproduction.')),
      ),

    # ------------------------------------------------------- 23 November
    L(AN, 'Regular verbs', GR, '2026-11-23',
      'A verb is an action word in a sentence, for example clap, jump, stand, run. There are two '
      'types of verbs: regular and irregular verbs. Regular verbs form their past tense by '
      'adding ed or d at the end: look becomes looked, dance becomes danced. If the verb ends '
      'with a consonant and y, change the y to i and add ed: cry becomes cried.',
      'k29-verbe-couv', ['look → looked', 'cry → cried'],

      N('definition',
        'A verb is an action word in a sentence, for example clap, jump, stand and run.',
        'k29-verbe-def', F('A verb', 'an action word', 'clap, jump', 'stand, run'),
        ('simple', 'If you can do it, it is a verb: jump, run, clap.'),
        ('visuel', 'A boy jumping over a rope: jump is the verb.'),
        Q('What is a verb?', 'an action word', 'a word that replaces a noun',
          'a word opposite in meaning'),
        V('Jump is a verb.', True),
        T('A verb is an {{1}} word.', 'action'),
        Q('Which word is a verb?', 'run', 'table', 'happy', n=3),
        V('Table is a verb.', False, n=4,
          e='No. Table is a noun; a verb is an action word like run.')),

      N('liste',
        'There are two types of verbs: regular verbs and irregular verbs.',
        'k29-verbe-types', P('Two types', ('regular', 'look → looked'),
                             ('irregular', 'see → saw')),
        ('simple', 'Regular verbs follow the rule; irregular verbs do as they like.'),
        ('pas_a_pas', 'Put the verb in the past. If it takes ed, it is regular. If it changes, '
                      'it is irregular.'),
        Q('How many types of verbs are there?', 'two', 'three', 'five'),
        V('Irregular verbs are a type of verb.', True),
        T('The two types of verbs are regular and {{1}}.', 'irregular'),
        Q('Which verb is regular?', 'look', 'see', 'run', n=3),
        V('All verbs take ed in the past.', False, n=4,
          e='No. Only regular verbs take ed. Irregular verbs change their form.')),

      N('relation',
        'Regular verbs add ed in the past: look becomes looked, jump becomes jumped. If the verb '
        'ends in e, add only d: dance becomes danced.',
        'k29-verbe-ed', F('Add ed or d', 'look → looked', 'jump → jumped', 'dance → danced'),
        ('simple', 'Most verbs just take ed. A verb that already ends in e only needs d.'),
        ('pas_a_pas', 'Look at the last letter. Is it e? Add d. If not, add ed.'),
        Q('What is the past tense of look?', 'looked', 'lookd', 'looket'),
        V('Dance becomes danced in the past.', True),
        T('Yesterday I {{1}} over the rope. (jump)', 'jumped'),
        T('We {{1}} at the party. (dance)', 'danced', n=3),
        Q('Which past tense is correct?', 'played', 'playd', 'plaied', n=4),
        V('Dance becomes danceed in the past.', False, n=4,
          e='No. Dance ends in e, so we add only d: danced.')),

      N('relation',
        'If the verb ends with a consonant and y, change the y to i and add ed: cry becomes '
        'cried. Play keeps its y: played.',
        'k29-verbe-y', P('Verbs ending in y', ('cry', 'cried'), ('carry', 'carried'),
                         ('play', 'played')),
        ('pas_a_pas', 'Look at the letter before y. In cry, r is a consonant: y becomes i, then '
                      'ed. In play, a is a vowel: just add ed.'),
        ('simple', 'Cry, carry, study: they all end in ied.'),
        Q('What is the past tense of cry?', 'cried', 'cryed', 'crid'),
        V('Carry becomes carried in the past.', True),
        T('The baby {{1}} all night. (cry)', 'cried'),
        Q('What is the past tense of play?', 'played', 'plaied', 'plaid', n=3),
        Q('What is the past tense of study?', 'studied', 'studyed', 'studed', n=4),
        V('Cry becomes cryed in the past.', False, n=4,
          e='No. Cry becomes cried: the y changes to i.')),
      ),

    L(AN, 'Antonyms', VO, '2026-11-23',
      'Antonyms are words opposite in meaning. Good is the opposite of bad, fat is the opposite '
      'of thin, clean is the opposite of dirty, happy is the opposite of sad, take is the '
      'opposite of give and big is the opposite of small.',
      'k29-anto-couv', ['good ≠ bad', 'big ≠ small'],

      N('definition',
        'Antonyms are words opposite in meaning: good and bad, big and small.',
        'k29-anto-def', F('Antonyms', 'words opposite', 'in meaning', 'good ≠ bad'),
        ('simple', 'An antonym says the contrary: up and down, day and night.'),
        ('visuel', 'A big elephant next to a small mouse.'),
        Q('What are antonyms?', 'words opposite in meaning', 'words with the same meaning',
          'action words'),
        V('Big and small are antonyms.', True),
        T('Antonyms are words {{1}} in meaning.', 'opposite'),
        Q('Which pair are antonyms?', 'happy and sad', 'happy and glad', 'big and large', n=3),
        V('Good and nice are antonyms.', False, n=4,
          e='No. They mean almost the same. The antonym of good is bad.')),

      N('relation',
        'Fat is the opposite of thin, clean of dirty, happy of sad, and take of give.',
        'k29-anto-paires', P('Opposites', ('fat', 'thin'), ('clean', 'dirty'), ('happy', 'sad'),
                             ('take', 'give')),
        ('simple', 'Learn them two by two, like shoes.'),
        ('pas_a_pas', 'Say the word, then ask: what is the contrary? Fat? Thin.'),
        Q('What is the opposite of clean?', 'dirty', 'neat', 'big'),
        V('The opposite of take is give.', True),
        T('The opposite of happy is {{1}}.', 'sad'),
        A('Match each word with its antonym.', ('fat', 'thin'), ('good', 'bad'),
          ('big', 'small')),
        Q('The opposite of fat is…', 'thin', 'big', 'tall', n=4),
        V('The opposite of dirty is sad.', False, n=4,
          e='No. The opposite of dirty is clean.')),
      ),

    L(AN, 'Consonant blends', SO, '2026-11-23',
      'A consonant blend is two consonants that we say together, each keeping its sound: bl in '
      'black, cl in class, fl in flag, gl in glass, pl in play and sl in slow. The blend can be '
      'at the start of a word, like place, or inside it, like apple and replace.',
      'k29-blend-couv', ['bl, cl, fl', 'gl, pl, sl'],

      N('relation',
        'The blends bl and cl: black, blind, blood, block, bless; class, clean, clap, clay, '
        'climb.',
        'k29-blend-bl', P('bl and cl', ('bl', 'black, blood'), ('cl', 'class, clean')),
        ('simple', 'Say b and l together, fast: bl… black.'),
        ('visuel', 'A black block and a clean class.'),
        Q('Which word starts with the blend bl?', 'black', 'class', 'flag'),
        V('Clap starts with the blend cl.', True),
        T('{{1}}ack is a colour. (bl or cl?)', 'bl'),
        Q('Which word has the blend cl?', 'climb', 'blink', 'glue', n=3),
        Q('Which blend starts clean?', 'cl', 'bl', 'fl', n=4),
        V('Blood starts with the blend cl.', False, n=4, e='No. Blood starts with bl.')),

      N('relation',
        'The blends fl and gl: flag, flower, float, fly, flash; glass, glad, glow, glue.',
        'k29-blend-fl', P('fl and gl', ('fl', 'flag, flower'), ('gl', 'glass, glue')),
        ('simple', 'Say f and l together: fl… flag. Say g and l together: gl… glass.'),
        ('visuel', 'A flower in a glass of water.'),
        Q('Which word starts with the blend fl?', 'flower', 'glass', 'clap'),
        V('Glue starts with the blend gl.', True),
        T('The {{1}}ag is green, red and yellow. (fl or gl?)', 'fl'),
        Q('Which word has the blend gl?', 'glad', 'flat', 'blind', n=3),
        Q('Which blend starts glass?', 'gl', 'fl', 'cl', n=4),
        V('Fly starts with the blend gl.', False, n=4, e='No. Fly starts with fl.')),

      N('relation',
        'The blends pl and sl: play, place, plait, apple, replace, reply; slow, slide, sleep, '
        'slip, slice, slate.',
        'k29-blend-pl', P('pl and sl', ('pl', 'play, apple'), ('sl', 'slow, slide')),
        ('simple', 'pl and sl can be at the start, like play, or in the middle, like apple.'),
        ('visuel', 'A child on a slide eating an apple.'),
        Q('Which word has the blend pl?', 'apple', 'slow', 'clap'),
        V('Slide starts with the blend sl.', True),
        T('We {{1}}ay football at break. (pl or sl?)', 'pl'),
        Q('In which word is the blend pl inside the word?', 'replace', 'play', 'place', n=3),
        Q('Which blend starts sleep?', 'sl', 'pl', 'fl', n=4),
        V('Apple has the blend sl.', False, n=4,
          e='No. Apple has the blend pl, in the middle.')),
      ),

    # ------------------------------------------------------- 25 November
    L(AN, 'Irregular verbs', GR, '2026-11-25',
      'Irregular verbs are verbs that change their form completely in the past or remain '
      'unchanged. Have becomes had, is becomes was, come becomes came, see becomes saw, write '
      'becomes wrote, speak becomes spoke, sleep becomes slept, buy becomes bought, catch '
      'becomes caught, drink becomes drank, run becomes ran. Put remains put.',
      'k29-irreg-couv', ['see → saw', 'buy → bought'],

      N('definition',
        'Irregular verbs change their form completely in the past, or remain unchanged: see '
        'becomes saw, put remains put.',
        'k29-irreg-def', F('Irregular verbs', 'change completely', 'see → saw',
                           'or stay the same', 'put → put'),
        ('simple', 'They do not take ed: you have to learn them by heart.'),
        ('pas_a_pas', 'Say the verb, then its past, ten times, like a song: see, saw; buy, '
                      'bought.'),
        Q('What do irregular verbs do in the past?', 'change their form or stay the same',
          'always add ed at the end', 'always add ing at the end'),
        V('Put remains put in the past.', True),
        T('The past tense of see is {{1}}.', 'saw'),
        Q('Which verb is irregular?', 'see', 'look', 'jump', n=3),
        V('Irregular verbs always add ed in the past.', False, n=4,
          e='No. That is what regular verbs do.')),

      N('relation',
        'Have becomes had, is becomes was, come becomes came, see becomes saw, write becomes '
        'wrote and speak becomes spoke.',
        'k29-irreg-un', P('Past tense', ('have, is', 'had, was'), ('come, see', 'came, saw'),
                          ('write, speak', 'wrote, spoke')),
        ('simple', 'Six verbs to know by heart, two by two.'),
        ('histoire', 'Yesterday I came home, I saw my mother, I wrote my homework and I spoke '
                     'to my father.'),
        Q('What is the past tense of come?', 'came', 'comed', 'comes'),
        V('The past tense of write is wrote.', True),
        T('Yesterday I {{1}} a letter. (write)', 'wrote'),
        A('Match each verb with its past tense.', ('have', 'had'), ('is', 'was'),
          ('speak', 'spoke'), ('see', 'saw')),
        Q('He … to the teacher yesterday. (speak)', 'spoke', 'speaked', 'speak', n=4),
        V('The past tense of have is haved.', False, n=4,
          e='No. The past tense of have is had.')),

      N('relation',
        'Sleep becomes slept, buy becomes bought, catch becomes caught, drink becomes drank, run '
        'becomes ran and put stays put.',
        'k29-irreg-deux', P('Past tense', ('sleep, buy', 'slept, bought'),
                            ('catch, drink', 'caught, drank'), ('run, put', 'ran, put')),
        ('simple', 'Bought and caught rhyme: buy and catch go together.'),
        ('histoire', 'Last night I slept well. This morning I drank tea, I ran to school and I '
                     'caught the ball at break.'),
        Q('What is the past tense of buy?', 'bought', 'buyed', 'buys'),
        V('The past tense of catch is caught.', True),
        T('I {{1}} well last night. (sleep)', 'slept'),
        T('He {{1}} to school yesterday. (run)', 'ran', n=3),
        A('Match each verb with its past tense.', ('drink', 'drank'), ('catch', 'caught'),
          ('buy', 'bought')),
        Q('Yesterday she … a cup of water. (drink)', 'drank', 'drinked', 'drinks', n=4),
        V('The past tense of put is putted.', False, n=4,
          e='No. Put stays put in the past.')),
      ),

    # ------------------------------------------------------- 26 November
    L(AN, 'Auxiliary verbs', GR, '2026-11-26',
      'Auxiliary verbs are helping verbs. They come before the main verbs in sentences. The '
      'helping verbs are to be: I am, you are, he, she or it is, we are, they are; to have: I '
      'have, he, she or it has; and to do: I do, he, she or it does.',
      'k29-aux-couv', ['to be', 'to have', 'to do'],

      N('definition',
        'Auxiliary verbs are helping verbs. They come before the main verb in a sentence: I am '
        'eating, she has eaten.',
        'k29-aux-def', F('Auxiliary verbs', 'helping verbs', 'before the main verb',
                         'to be, to have, to do'),
        ('simple', 'The auxiliary helps the main verb, like a friend who carries half of your '
                   'bag.'),
        ('visuel', 'I am eating: am helps eating.'),
        Q('What are auxiliary verbs?', 'helping verbs', 'opposite words', 'naming words'),
        V('Auxiliary verbs come before the main verb.', True),
        T('Auxiliary verbs are {{1}} verbs.', 'helping'),
        Q('Which one is an auxiliary verb?', 'to have', 'to jump', 'to run', n=3),
        Q('In I am eating, which is the auxiliary?', 'am', 'eating', 'I', n=4),
        V('Auxiliary verbs come after the main verb.', False, n=4,
          e='No. They come before the main verb.')),

      N('relation',
        'To be: I am, you are, he, she or it is, we are, they are.',
        'k29-aux-be', P('To be', ('I', 'am'), ('he, she, it', 'is'), ('we, you, they', 'are')),
        ('simple', 'I goes with am. He, she and it go with is. All the others take are.'),
        ('pas_a_pas', 'Find the pronoun first, then choose am, is or are.'),
        Q('I … happy.', 'am', 'is', 'are'),
        V('We say: they are.', True),
        T('She {{1}} my sister.', 'is'),
        A('Match each pronoun with to be.', ('I', 'am'), ('it', 'is'), ('they', 'are')),
        Q('We … in the classroom.', 'are', 'is', 'am', n=4),
        V('We say: he are.', False, n=4, e='No. We say: he is.')),

      N('relation',
        'To have: I have, you have, he, she or it has, we have, they have. To do: I do, he, she '
        'or it does.',
        'k29-aux-have', P('He, she, it', ('to have', 'has'), ('to do', 'does')),
        ('simple', 'With he, she and it, have becomes has and do becomes does.'),
        ('pas_a_pas', 'Is the subject he, she or it? Write has or does. If not, write have or '
                      'do.'),
        Q('She … a new bag.', 'has', 'have', 'haves'),
        V('We say: he does his homework.', True),
        T('My father {{1}} a car.', 'has'),
        T('He {{1}} his homework every day. (do)', 'does', n=3),
        Q('They … a big house.', 'have', 'has', 'does', n=4),
        V('We say: she do her homework.', False, n=4,
          e='No. With she, we say: she does.')),
      ),
]
