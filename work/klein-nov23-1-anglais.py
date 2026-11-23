# -*- coding: utf-8 -*-
# KLEIN, English textbook, Theme 3 « The school » (pages 48 to 63) — ten
# lessons. Loaded by lecons-klein-cahier-nov23.py.
#
# THE HOMEWORK. The father sent these pages so that KLEIN can do his
# exercises alone. Every exercise of the textbook that can be checked has a
# notion that trains it: the words for 202, 214, 220, 231 and 248, the missing
# numbers of the box, the slant line in two-syllable words, the word that is
# not disyllabic, was or were, shall or will, will be + -ing, the
# first conditional, and the questions on Miyaka, Buba and Ewang, Baba and
# Sunde, and Ngun. The oral work (describe a picture, talk with a desk mate)
# cannot be checked by the app: it is not asked.
#
# WHAT IS NOT ASKED, because it cannot be read surely on the photos:
#   - page 58 is blurred: the passage « The Clean School » and its exercise.
#     The notion on a clean school is built on the theme of the unit
#     (equipment and cleanliness), not on the passage;
#   - two jumbled words of the language game (« deha-maseti », « ereachct »);
#   - Exercise 6 of Unit 12 is set in a table whose groups cannot be told
#     apart surely: only the clear groups are asked.

AN = 'Anglais'
CH = 'Theme 3: The school'

LECONS = [
    # ------------------------------------------------------------ Unit 9
    L(AN, 'Population of the school', CH, '2026-11-23',
      'The school community is made of pupils, teachers, the head teacher, cleaners and other '
      'workers. Pupils come to school to learn, read and write. A teacher guides them. The head '
      'teacher makes sure the school goes on well. Cleaners keep the school clean. Parents, the '
      'guard and the vendors at the canteen are also part of the school.',
      'k23-pop-couv', ['pupils', 'teachers', 'head teacher'],

      N('definition',
        'Pupils come to school to learn, read and write. A teacher guides pupils to learn to '
        'read and to write.',
        'k23-pop-eleves', F('Pupils and teachers', 'pupils learn, read and write',
                            'a teacher guides the pupils'),
        ('simple', 'Pupils are the children who learn. The teacher is the grown-up who helps '
                   'them learn.'),
        ('visuel', 'A class: the pupils sit at their desks, the teacher stands at the '
                   'chalkboard.'),
        Q('Who comes to school to learn, read and write?', 'pupils', 'cleaners', 'vendors'),
        V('A teacher guides pupils to learn to read and to write.', True),
        T('We are {{1}}. We come to school to learn.', 'pupils'),
        Q('Who guides pupils to learn to read and to write?', 'a teacher', 'a guard',
          'a vendor', n=3),
        V('Pupils are the leaders of tomorrow.', True, n=4,
          e='Yes. The book says: we are the leaders of tomorrow.')),

      N('relation',
        'The head teacher makes sure the school goes on well. Cleaners keep the school clean: '
        'cleanliness is next to godliness.',
        'k23-pop-chef', P('Who does what', ('head teacher', 'school goes on well'),
                          ('cleaners', 'keep it clean')),
        ('simple', 'The head teacher is the chief of the school. Cleaners sweep and mop so that '
                   'the school is neat.'),
        ('histoire', 'In the morning the cleaners sweep the classrooms. Then the head teacher '
                     'walks round to check that all goes well.'),
        Q('Who makes sure the school goes on well?', 'the head teacher', 'the pupils',
          'the vendors'),
        V('Cleaners keep the school clean.', True),
        T('The head {{1}} controls the whole school.', 'teacher'),
        A('Match each person with what he or she does.', ('pupils', 'learn, read and write'),
          ('teacher', 'guides the pupils'), ('head teacher', 'controls the school'),
          ('cleaners', 'keep the school clean')),
        V('Cleaners guide the pupils to learn to read.', False, n=4,
          e='No. Cleaners keep the school clean; teachers guide the pupils.')),

      N('liste',
        'Other people are part of the school: the parents, the guard, and the vendors who sell '
        'food at the canteen during break.',
        'k23-pop-autres', F('Other members', 'the parents', 'the guard',
                            'vendors at the canteen'),
        ('simple', 'Not only pupils and teachers: the guard watches the gate and vendors sell '
                   'food at break.'),
        ('visuel', 'At break, pupils queue at the canteen where vendors sell bread and '
                   'puff-puff.'),
        Q('Who sells food items at the canteen during break?', 'vendors', 'teachers', 'pupils'),
        V('The guard is a member of the school community.', True),
        T('Vendors sell food at the {{1}} during break.', 'canteen'),
        Q('Your mother and father are known as…', 'parents', 'headmistress', 'population',
          n=3),
        Q('A woman who heads a primary school is a…', 'headmistress', 'headmaster', 'cleaner',
          n=4),
        V('A man who heads a primary school is a headmistress.', False, n=4,
          e='No. A man is a headmaster; a woman is a headmistress.')),

      N('relation',
        'Primary school children are called pupils. A group of people gathered together is '
        'called a population.',
        'k23-pop-mots', P('The right word', ('school children', 'pupils'),
                          ('people together', 'population')),
        ('simple', 'Pupils is the word for children at school. Population means all the people '
                   'in one place.'),
        ('pas_a_pas', 'Read the description. Then choose, in the brackets, the word that means '
                      'the same thing, and underline it.'),
        Q('Primary school children are called…', 'pupils', 'head-teacher'),
        V('A group of people gathered together is called a population.', True),
        T('The jumbled word pulips gives {{1}}.', 'pupils'),
        T('The jumbled word prnaets gives {{1}}.', 'parents', n=3),
        Q('Rearrange the letters pulaiotnpo.', 'population', 'pollution', 'pupil', n=4),
        V('A group of people gathered together is called parents.', False, n=4,
          e='No. It is called a population.')),

      N('relation',
        'Miyaka’s school has 170 pupils and 10 workers: a head-mistress, six teachers, two '
        'cleaners and one guard. Its population is 180.',
        'k23-pop-miyaka', F('Miyaka’s school', '6 classes, 170 pupils',
                            '1 head-mistress, 6 teachers', '2 cleaners, 1 guard',
                            'population: 180'),
        ('pas_a_pas', 'Add the six classes: 35 + 33 + 28 + 27 + 25 + 22 = 170 pupils. Then add '
                      'the 10 workers: 170 + 10 = 180.'),
        ('simple', 'The population is everybody: the pupils and the workers together.'),
        Q('What is the name of Miyaka’s school?', 'Government School Sanyere',
          'Government School Miyaka', 'Class Three School'),
        V('Miyaka is a Class Three pupil.', True),
        T('Miyaka’s school has {{1}} classes. (write the number in words)', 'six'),
        Q('How many pupils are there in Miyaka’s school?', '170', '35', '180', n=3),
        Q('What is the total population, pupils and workers together?', '180', '170', '10',
          n=4),
        V('There are 22 pupils in Class Six.', True, n=4)),
      ),

    L(AN, 'Numbers from 201 to 250', CH, '2026-11-23',
      'In English, we read 201 as two hundred and one. After two hundred we always say and, '
      'then the rest of the number: 214 is two hundred and fourteen. Between the tens and the '
      'units we put a hyphen: 231 is two hundred and thirty-one. 250 is two hundred and fifty.',
      'k23-nb-couv', ['201', 'two hundred', 'and'],

      N('definition',
        'After two hundred, we say and, then the rest of the number: 202 is two hundred and two, '
        '214 is two hundred and fourteen.',
        'k23-nb-and', F('201 to 220', '201 two hundred and one', '202 two hundred and two',
                        '214 two hundred and fourteen', '220 two hundred and twenty'),
        ('pas_a_pas', 'The 2 at the front says two hundred. Then say and. Then read the last two '
                      'digits: 14 is fourteen.'),
        ('simple', 'The little word and always comes after hundred.'),
        Q('How do we write 202 in words?', 'two hundred and two', 'two hundred two',
          'twenty-two'),
        V('214 is written two hundred and fourteen.', True),
        T('220 is two hundred and {{1}}.', 'twenty'),
        T('214 is two {{1}} and fourteen.', 'hundred', n=3),
        Q('Which one is correct for 209?', 'two hundred and nine', 'two hundred nine',
          'two and nine hundred', n=4),
        V('We write 205 as two hundred five.', False, n=4,
          e='No. Do not forget and: two hundred and five.')),

      N('relation',
        'From 221, the tens and the units are joined by a hyphen: 231 is two hundred and '
        'thirty-one, 248 is two hundred and forty-eight.',
        'k23-nb-tiret', F('With a hyphen', '231 two hundred and thirty-one',
                          '248 two hundred and forty-eight', '250 two hundred and fifty'),
        ('simple', 'Thirty-one, forty-eight: a small line joins the two parts.'),
        ('visuel', 'In forty-eight, forty and eight hold hands with a little line.'),
        Q('How do we write 231 in words?', 'two hundred and thirty-one',
          'two hundred and thirteen', 'two hundred thirty one'),
        V('248 is two hundred and forty-eight.', True),
        T('231 is two hundred and {{1}}.', 'thirty-one'),
        T('248 is two hundred and {{1}}.', 'forty-eight', n=3),
        Q('What is two hundred and forty-two in figures?', '242', '224', '204', n=3),
        V('We write forty eight without a hyphen.', False, n=4,
          e='No. We write forty-eight, with a hyphen.'),
        Q('What is two hundred and fifty in figures?', '250', '215', '205', n=4)),

      N('relation',
        'In the box, the numbers go up one by one: 201, 202, 203. The missing number between '
        '203 and 205 is 204.',
        'k23-nb-suite', F('Count on', '201, 202, 203', '203, 204, 205', '248, 249, 250'),
        ('simple', 'Each number is one more than the number before it.'),
        ('pas_a_pas', 'Look at the number before the gap and add one. Check that it is one less '
                      'than the number after the gap.'),
        Q('Which number is missing? 203, …, 205', '204', '206', '202'),
        V('The number after 249 is 250.', True),
        T('210, {{1}}, 212', '211'),
        T('237, 238, {{1}}', '239', n=3),
        C('Put these numbers in order.', '229', '230', '231', '232'),
        Q('Which number is missing? 245, …, 247', '246', '244', '248', n=4),
        V('The number before 241 is 242.', False, n=4,
          e='No. The number before 241 is 240.')),

      N('definition',
        'We can also write the words in figures: two hundred and twenty-six is 226, two hundred '
        'and forty-one is 241.',
        'k23-nb-chiffres', F('Words to figures', 'two hundred and twenty-six', '= 226',
                             'two hundred and forty-one', '= 241'),
        ('pas_a_pas', 'Two hundred gives 2. Twenty-six gives 26. Put them side by side: 226.'),
        ('simple', 'Words and figures say the same number in two ways.'),
        Q('What is two hundred and twenty-six in figures?', '226', '206', '262'),
        V('Two hundred and thirteen is 213.', True),
        T('Two hundred and forty-one is {{1}}.', '241'),
        A('Match the words with the figures.', ('two hundred and twelve', '212'),
          ('two hundred and twenty', '220'), ('two hundred and two', '202')),
        Q('Two hundred and eighteen is…', '218', '280', '208', n=4),
        V('Two hundred and thirty is 203.', False, n=4,
          e='No. It is 230. 203 is two hundred and three.')),
      ),

    L(AN, 'Words with two syllables', CH, '2026-11-23',
      'A disyllabic word is a word with two syllables. We show the syllables with a slant line: '
      'tea/cher, clea/ners, of/fice, can/teen, class/room, play/ground. A word like class, desk '
      'or book has only one syllable. A word like u/ri/nal has three.',
      'k23-syl-couv', ['tea/cher', 'class/room', 'play/ground'],

      N('definition',
        'A disyllabic word has two syllables. We show them with a slant line (/): tea/cher, '
        'lear/ners, clea/ners.',
        'k23-syl-def', F('Two syllables', 'tea/cher', 'lear/ners', 'clea/ners', 'pu/pils'),
        ('simple', 'Clap your hands as you say the word: tea-cher. Two claps, two syllables.'),
        ('pas_a_pas', 'Say the word slowly and clap each part. Put a slant line between the two '
                      'parts.'),
        Q('How many syllables are there in teacher?', 'two', 'one', 'three'),
        V('Cleaners has two syllables: clea/ners.', True),
        Q('Where is the slant line in learners?', 'lear/ners', 'l/earners', 'learne/rs', n=2),
        T('A word with two syllables is a {{1}} word.', 'disyllabic', n=3),
        Q('Which word is disyllabic?', 'pupils', 'book', 'desk', n=4),
        V('Desk is a disyllabic word.', False, n=4,
          e='No. Desk has only one syllable.')),

      N('liste',
        'Office, canteen, toilet, classroom and playground have two syllables: of/fice, '
        'can/teen, toi/let, class/room, play/ground.',
        'k23-syl-lieux', F('Places', 'of/fice', 'can/teen', 'toi/let', 'class/room',
                           'play/ground'),
        ('simple', 'Two claps for each place of the school: can-teen, toi-let.'),
        ('visuel', 'Class and room: two small words glued together make classroom.'),
        Q('How do we cut canteen?', 'can/teen', 'ca/nteen', 'cant/een'),
        V('Playground is cut play/ground.', True),
        Q('How do we cut office?', 'of/fice', 'o/ffice', 'offi/ce', n=2),
        A('Match each word with its cut.', ('classroom', 'class/room'), ('toilet', 'toi/let'),
          ('canteen', 'can/teen')),
        Q('Which one is NOT disyllabic? road, canteen, toilet', 'road', 'canteen', 'toilet',
          n=4),
        Q('Which one is NOT disyllabic? classroom, class, garden', 'class', 'classroom',
          'garden', n=4),
        V('Field has two syllables.', False, n=4, e='No. Field has only one syllable.')),

      N('relation',
        'Some school words have one syllable: class, chalk, pen, desk, book, bag. Others have '
        'two: pen/cil, dus/ter, ru/ler, buck/et, pa/per.',
        'k23-syl-un-deux', P('One or two', ('desk, book, bag', 'one syllable'),
                             ('pen/cil, ru/ler', 'two syllables')),
        ('simple', 'Bag: one clap. Ru-ler: two claps.'),
        ('pas_a_pas', 'Copy the word. Clap it. If you clap twice, put a slant line between the '
                      'two parts.'),
        Q('How do we cut pencil?', 'pen/cil', 'pe/ncil', 'penc/il'),
        V('Chalk has only one syllable.', True),
        Q('How do we cut ruler?', 'ru/ler', 'r/uler', 'rule/r', n=2),
        Q('Which word has more than one syllable?', 'duster', 'floor', 'chalk', n=3),
        A('Match each word with its cut.', ('bucket', 'buck/et'), ('paper', 'pa/per'),
          ('flower', 'flow/er')),
        Q('Which word has only one syllable?', 'book', 'paper', 'bucket', n=4),
        V('Classroom has three syllables.', False, n=4,
          e='No. Classroom has two: class/room.')),

      N('relation',
        'Activity words ending in -ing have two syllables too: typ/ing, sin/ging, chee/ring, '
        'dra/wing. Urinal has three: u/ri/nal.',
        'k23-syl-ing', F('Activities', 'typ/ing', 'sin/ging', 'chee/ring', 'dra/wing'),
        ('simple', 'The -ing at the end is often the second clap: typ-ing.'),
        ('visuel', 'A pupil typing on the computer: typ… ing.'),
        Q('How does the book cut typing?', 'typ/ing', 't/yping', 'typi/ng'),
        V('The book cuts drawing like this: dra/wing.', True),
        Q('How many syllables are there in singing?', 'two', 'one', 'three', n=2),
        Q('Which word has three syllables?', 'urinal', 'toilet', 'office', n=3),
        Q('Which one is NOT disyllabic? toilet, classroom, urinal', 'urinal', 'toilet',
          'classroom', n=4),
        V('Cheering has two syllables.', True, n=4)),
      ),

    L(AN, 'The past continuous tense', CH, '2026-11-23',
      'The past continuous tense shows an action that was still going on in the past. It is '
      'made with was or were and a verb ending in -ing: she was sweeping the floor, they were '
      'doing their homework. We use was when there is only one person, and were when there are '
      'more than one.',
      'k23-pc-couv', ['was sweeping', 'were doing'],

      N('definition',
        'The past continuous tense shows an action still going on in the past: she was sweeping '
        'the floor.',
        'k23-pc-def', F('Past continuous', 'was or were', '+ verb with -ing',
                        'she was sweeping'),
        ('simple', 'It tells what someone was in the middle of doing at that moment.'),
        ('histoire', 'When the head teacher came in, Opango was making a noise: the noise was '
                     'going on at that very moment.'),
        Q('Which sentence is in the past continuous?', 'She was sweeping the floor.',
          'She sweeps the floor.', 'She will sweep the floor.'),
        V('Opango was making a noise is in the past continuous tense.', True),
        T('She was {{1}} the floor. (sweep)', 'sweeping'),
        Q('The past continuous is made with was or were and…', 'a verb ending in -ing',
          'a verb ending in -ed', 'will', n=3),
        V('The past continuous tense talks about tomorrow.', False, n=4,
          e='No. It talks about an action going on in the past.')),

      N('relation',
        'We use was when there is only one person, and were when there are more than one: Adu '
        'was crying, they were jubilating.',
        'k23-pc-was-were', P('Was or were', ('I, he, she, Adu', 'was'),
                             ('we, you, they', 'were')),
        ('simple', 'One person: was. Many people: were. With you, always were.'),
        ('pas_a_pas', 'Find who does the action. One person? Write was. More than one? Write '
                      'were. Then add the verb with -ing.'),
        Q('Adu … when we arrived.', 'was crying', 'were crying'),
        V('We say: the visitors were watching us.', True),
        T('Zina and Wendo {{1}} doing their homework.', 'were'),
        T('People {{1}} covering their mouths and nostrils.', 'were', n=3),
        Q('They … for seeing their friend succeed.', 'were jubilating', 'was jubilating',
          n=3),
        Q('I … writing when the head teacher came to our class.', 'was', 'were', n=4),
        V('We say: they was playing football.', False, n=4,
          e='No. They are more than one: they were playing football.')),

      N('relation',
        'To make the -ing verb, we add -ing to the main verb: sweep becomes sweeping. When the '
        'verb ends in e, the e goes: make becomes making.',
        'k23-pc-ing', F('Add -ing', 'sweep → sweeping', 'do → doing', 'make → making',
                        'write → writing'),
        ('pas_a_pas', 'Take the verb. If it ends in e, take off the e: make gives mak. Then add '
                      '-ing: making.'),
        ('simple', 'Most verbs just take -ing at the end: watch, watching.'),
        Q('What is the -ing form of write?', 'writing', 'writeing', 'writting'),
        V('Make becomes making.', True),
        T('They were {{1}} football. (play)', 'playing'),
        T('Opango was {{1}} a noise. (make)', 'making', n=3),
        Q('Which -ing form is correct?', 'covering', 'coverring', 'coverying', n=4),
        V('Watch becomes watcheing.', False, n=4, e='No. Watch becomes watching.')),
      ),

    # ----------------------------------------------------------- Unit 10
    L(AN, 'Structure of the school', CH, '2026-11-23',
      'A school is made of many structures. The head teacher receives parents in the office. We '
      'learn in the classroom. The toilet prevents pollution. We buy food at the canteen and '
      'play in the playground during break. A school can also have a library, a computer room, '
      'a court, a dining shed and an assembly ground.',
      'k23-str-couv', ['office', 'classroom', 'playground'],

      N('relation',
        'The head teacher receives parents and teachers in the office. We learn to read and '
        'write in a classroom.',
        'k23-str-bureau', P('Places', ('office', 'receive parents'),
                            ('classroom', 'learn to read')),
        ('simple', 'The office is the room of the head teacher. The classroom is our room.'),
        ('visuel', 'A desk with a computer: the office. Rows of benches and a chalkboard: the '
                   'classroom.'),
        Q('Where does the head teacher receive parents?', 'in the office', 'in the toilet',
          'in the canteen'),
        V('We learn to read and write in a classroom.', True),
        T('We learn to read and write in a {{1}}.', 'classroom'),
        Q('Who receives parents and teachers in the office?', 'the head teacher',
          'the cleaner', 'the vendor', n=3),
        V('The head teacher receives parents in the playground.', False, n=4,
          e='No. The head teacher receives them in the office.')),

      N('relation',
        'We go to the canteen to buy food during break. We play in the playground with our '
        'friends during break.',
        'k23-str-recre', P('At break', ('canteen', 'buy food'),
                           ('playground', 'play with friends')),
        ('simple', 'Break time: first we eat at the canteen, then we play in the playground.'),
        ('visuel', 'Umbrellas and food at the canteen; a slide and swings in the playground.'),
        Q('Where do we buy food during break?', 'at the canteen', 'in the office',
          'in the library'),
        V('I play in the playground with my friends during break.', True),
        T('We go to the {{1}} to buy food during break.', 'canteen'),
        A('Match each place with its use.', ('canteen', 'buy food'),
          ('playground', 'play with friends'), ('office', 'receive parents'),
          ('classroom', 'learn to read')),
        V('We buy food in the toilet.', False, n=4,
          e='No. We buy food at the canteen.')),

      N('definition',
        'We urinate and excrete in the toilet. This prevents pollution.',
        'k23-str-toilette', F('The toilet', 'urinate and excrete', 'it prevents pollution',
                              'keep it clean'),
        ('simple', 'When everybody uses the toilet, the school stays clean and nobody gets '
                   'sick.'),
        ('visuel', 'A small house with three doors: boys, girls and teachers.'),
        Q('Why do we use the toilet?', 'to prevent pollution', 'to buy food',
          'to read books'),
        V('Using the toilet prevents pollution.', True),
        T('Using the toilet prevents {{1}}.', 'pollution'),
        Q('Which place helps to keep the school free from pollution?', 'the toilet',
          'the court', 'the canteen', n=3),
        V('The rhyme says a good school has clean toilets too.', True, n=4)),

      N('liste',
        'A school can also have a library for books, a computer room, a court, a dining shed '
        'and an assembly ground.',
        'k23-str-autres', F('More structures', 'library: books', 'computer room: computers',
                            'court: ball games', 'dining shed, assembly'),
        ('simple', 'Each structure has its own use: we read in the library, we use computers in '
                   'the computer room.'),
        ('visuel', 'Shelves full of books: the library. Rows of screens: the computer room.'),
        Q('Where do we take books to read?', 'in the library', 'in the toilet',
          'in the canteen'),
        V('We take books to read from the school library.', True),
        T('We take books to read from the school {{1}}.', 'library'),
        A('Match each structure with its use.', ('library', 'read books'),
          ('computer room', 'use computers'), ('dining shed', 'eat our food')),
        Q('Which one is NOT a structure of a school?', 'a palace', 'a library', 'a court',
          n=4),
        V('A computer room has many computers.', True, n=4)),

      N('relation',
        'In the dialogue, Buba and Ewang find their school cleaned during the weekend: the '
        'computer room, library, offices, playgrounds and flower gardens.',
        'k23-str-dialogue', F('Buba and Ewang', 'cleaned at the weekend', 'computer room',
                              'library, offices', 'playgrounds, gardens'),
        ('simple', 'Buba is surprised because the school looks new and clean.'),
        ('histoire', 'Buba wanted to go round the whole school. Ewang said: do not worry, I will '
                     'go with you. Let us get to class now.'),
        Q('Who are the two pupils in the dialogue?', 'Buba and Ewang', 'Baba and Sunde',
          'Adu and Zina'),
        V('The school was cleaned during the weekend.', True),
        T('Ewang says: our school is the {{1}}.', 'cleanest'),
        Q('Why was Buba surprised?', 'The school looked different', 'He was late',
          'He lost his bag', n=3),
        Q('Which place is NOT named in the dialogue?', 'the canteen', 'the library',
          'the computer room', n=4),
        V('Buba wished it were break time to go round the whole school.', True, n=4)),
      ),

    L(AN, 'The future tense', CH, '2026-11-23',
      'The future tense is used to talk about actions that are still to occur. It is formed with '
      'shall or will plus the main verb: I shall play football tomorrow, he will read the new '
      'story book. It can also be formed with be going to plus the main verb: Tom is going to '
      'visit his sick friend.',
      'k23-fut-couv', ['shall', 'will', 'going to'],

      N('definition',
        'The future tense talks about actions still to occur. It is formed with shall or will '
        'plus the main verb: I shall play, he will read.',
        'k23-fut-def', F('Future tense', 'shall or will', '+ main verb',
                         'I shall play football'),
        ('simple', 'Tomorrow, this evening, next week: the action has not happened yet.'),
        ('pas_a_pas', 'Write shall or will. Then write the verb as it is, with no -s, no -ed and '
                      'no -ing: will visit.'),
        Q('Which sentence is in the future tense?', 'I shall play football tomorrow.',
          'I played football yesterday.', 'I am playing football.'),
        V('He will read the new story book this evening is in the future.', True),
        T('Our class {{1}} do computer lessons tomorrow.', 'will'),
        T('The school bus will {{1}} at the station soon. (reach)', 'reach', n=3),
        Q('The future tense talks about actions that…', 'are still to occur',
          'happened yesterday', 'are already finished', n=4),
        V('After will, we add -ing to the verb: will visiting.', False, n=4,
          e='No. After will, the verb stays as it is: will visit.')),

      N('relation',
        'We often use shall with I and we, and will with you, he, she, it and they: we shall '
        'join, the headmistress will organise.',
        'k23-fut-shall', P('Shall or will', ('I, we', 'shall'), ('you, he, she, they', 'will')),
        ('simple', 'I and we like shall. Everybody else takes will.'),
        ('pas_a_pas', 'Find who does the action. I or we? Write shall. Anybody else? Write '
                      'will. Then add the verb.'),
        Q('We … join the other members of the group during break.', 'shall', 'shalls', 'are'),
        V('The headmistress will organise a school open day.', True),
        T('When {{1}} you visit your grandparents?', 'will'),
        T('The headmistress will {{1}} a school open day. (organise)', 'organise', n=3),
        Q('Which one is correct?', 'The school bus will reach the station soon.',
          'The school bus will reaches the station soon.',
          'The school bus will reached the station soon.', n=4),
        V('We say: I shall play football tomorrow.', True, n=4)),

      N('relation',
        'We can also use be going to plus the main verb: I am going to collect, he is going to '
        'revise, we are going to greet.',
        'k23-fut-going', P('Be going to', ('I', 'am going to'), ('he, she, Tom', 'is going to'),
                           ('we, you, they', 'are going to')),
        ('simple', 'Going to also tells what will happen soon.'),
        ('pas_a_pas', 'I goes with am, he and she with is, we and they with are. Then going to, '
                      'then the verb.'),
        Q('Tom … visit his sick friend this afternoon.', 'is going to', 'are going to',
          'am going to'),
        V('We are going to greet the visitors is in the future.', True),
        T('I am {{1}} to collect the books.', 'going'),
        T('He {{1}} going to revise his lessons.', 'is', n=3),
        Q('Which one is correct?', 'We are going to greet the visitors.',
          'We is going to greet the visitors.', 'We am going to greet the visitors.', n=4),
        V('We say: I is going to collect.', False, n=4,
          e='No. With I, we say: I am going to collect.')),
      ),

    # ----------------------------------------------------------- Unit 11
    L(AN, 'Equipment in the school', CH, '2026-11-23',
      'School equipment helps us to learn and to keep the school clean. We sit on chairs and '
      'write on tables. The teacher writes on the chalkboard and we use a duster to wipe it. '
      'Every class has a drinking bucket. We throw dirt into the dustbin. An eraser, a pointer, '
      'a ruler and a bottle are also school equipment.',
      'k23-eq-couv', ['chalkboard', 'bucket', 'dustbin'],

      N('relation',
        'We sit on the chairs and write on the tables. The teacher writes on the chalkboard.',
        'k23-eq-classe', P('In the classroom', ('chairs', 'we sit on them'),
                           ('tables', 'we write on them'), ('chalkboard', 'teacher writes')),
        ('simple', 'Chairs are for sitting, tables are for writing, the chalkboard is for the '
                   'teacher.'),
        ('visuel', 'A wooden chair, a table, and the big black board on the wall.'),
        Q('What do we sit on in the classroom?', 'the chairs', 'the chalkboard',
          'the dustbin'),
        V('The teacher writes on the chalkboard.', True),
        T('We sit on the chairs and write on the {{1}}.', 'tables'),
        A('Match each thing with its use.', ('chair', 'to sit on'), ('table', 'to write on'),
          ('chalkboard', 'the teacher writes on it')),
        V('We write on the dustbin.', False, n=4,
          e='No. We write on the tables; we throw dirt into the dustbin.')),

      N('relation',
        'Every class has a drinking bucket. We throw dirt into the dustbin.',
        'k23-eq-seau', P('Bucket or dustbin', ('bucket', 'drinking water'),
                         ('dustbin', 'dirt')),
        ('simple', 'Clean water in the bucket, dirt in the dustbin: never mix them.'),
        ('visuel', 'A blue bucket with a lid for water, a green bin for papers and dirt.'),
        Q('Where do we throw dirt?', 'into the dustbin', 'into the drinking bucket',
          'under the table'),
        V('Every class has a drinking bucket.', True),
        T('We throw dirt into the {{1}}.', 'dustbin'),
        Q('What do we keep in the drinking bucket?', 'clean water', 'dirty papers', 'old chalk', n=3),
        V('We throw dirt into the drinking bucket.', False, n=4,
          e='No. Dirt goes into the dustbin. The bucket holds clean drinking water.')),

      N('liste',
        'We use a duster to wipe the chalkboard, an eraser to rub out, a pointer to show on the '
        'board, and a bottle for water.',
        'k23-eq-petit', F('Small equipment', 'duster: wipe the board', 'eraser: rub out',
                          'pointer: show', 'bottle: water'),
        ('simple', 'Each small thing has one job in the classroom.'),
        ('visuel', 'Three pupils hold up a duster, a bottle and an eraser.'),
        Q('What do we use to wipe the chalkboard?', 'a duster', 'a pointer', 'a bottle'),
        V('We use an eraser to rub out a mistake.', True),
        T('We use a {{1}} to wipe the chalkboard.', 'duster'),
        A('Match each thing with its use.', ('duster', 'wipe the board'), ('eraser', 'rub out'),
          ('pointer', 'show on the board'), ('bottle', 'carry water')),
        Q('Which one is NOT school equipment?', 'a cooking pot', 'a duster', 'a pointer',
          n=4),
        V('A pointer is used to drink water.', False, n=4,
          e='No. A pointer is used to show things on the board.')),

      N('definition',
        'A clean school is a healthy school: we sweep the classroom, wipe the board and the '
        'tables, and put the dirt into the dustbin.',
        'k23-eq-propre', F('A clean school', 'sweep the classroom', 'wipe the board',
                           'dirt into the dustbin'),
        ('simple', 'Dirt brings sickness. When the school is clean, the pupils stay healthy.'),
        ('pas_a_pas', 'First sweep the floor. Then put the dirt into the dustbin. Then wash '
                      'your hands.'),
        Q('Why do we keep the school clean?', 'to stay healthy', 'to make noise',
          'to lose our books'),
        V('We sweep the classroom to keep it clean.', True),
        T('We sweep the {{1}} to keep it clean.', 'classroom'),
        C('Put the cleaning in order.', 'sweep the floor', 'put the dirt in the dustbin',
          'wash your hands'),
        Q('What do we use to sweep the floor?', 'a broom', 'a pointer', 'a ruler', n=4),
        V('A dirty school can make pupils sick.', True, n=4)),
      ),

    L(AN, 'The future continuous tense', CH, '2026-11-23',
      'The future continuous tense shows actions that will be in progress at a particular '
      'moment in the future. It is formed with will or shall, plus be, plus a main verb ending '
      'in -ing: I shall be playing football, Tom will be singing with the school choir, he will '
      'not be studying this weekend.',
      'k23-fc-couv', ['will be playing', 'shall be'],

      N('definition',
        'The future continuous shows an action that will be in progress at a moment in the '
        'future: I shall be playing football.',
        'k23-fc-def', F('Future continuous', 'will or shall', '+ be', '+ verb with -ing'),
        ('simple', 'Tomorrow at 2 pm, the action will be going on: I shall be eating.'),
        ('pas_a_pas', 'Write will or shall. Then write be. Then the verb with -ing.'),
        Q('Which sentence is in the future continuous?', 'I shall be playing football.',
          'I was playing football.', 'I play football.'),
        V('Tom will be going to school is in the future continuous.', True),
        T('I shall be {{1}} football. (play)', 'playing'),
        Q('The future continuous is made with will or shall, be and…', 'a verb with -ing',
          'a verb with -ed', 'was', n=3),
        V('The future continuous talks about the past.', False, n=4,
          e='No. It talks about an action in progress in the future.')),

      N('relation',
        'We put will be or shall be before the -ing verb: we shall be eating, Tom will be '
        'singing, my parents will be leaving.',
        'k23-fc-ex', P('Will be + -ing', ('we', 'shall be eating'), ('Tom', 'will be singing'),
                       ('my parents', 'will be leaving')),
        ('simple', 'Never forget the little word be between will and the -ing verb.'),
        ('pas_a_pas', 'Look at the verb in the brackets: sing. Write will be, then singing.'),
        Q('Tom … with the school choir.', 'will be singing', 'will singing',
          'was be singing'),
        V('We shall be eating tomorrow at 2 pm.', True),
        T('Tom will {{1}} singing with the school choir.', 'be'),
        T('I shall be {{1}} the teacher’s table next week. (clean)', 'cleaning', n=3),
        T('My parents will be {{1}} for Douala. (leave)', 'leaving', n=3),
        Q('Which one is correct?', 'We shall be eating at 2 pm.', 'We shall eating at 2 pm.',
          'We shall be eat at 2 pm.', n=4),
        V('He will not be studying this weekend means he will study.', False, n=4,
          e='No. Will not be studying means he will not study this weekend.')),

      N('relation',
        'In the story, Ngun’s school did not have enough equipment. The Parent-Teachers’ '
        'Association helped: benches and blackboards were repaired, new buckets bought.',
        'k23-fc-ngun', F('Ngun’s story', 'not enough equipment', 'a PTA meeting',
                         'benches repaired', 'new water buckets'),
        ('histoire', 'Ngun told his parents. His mother spoke at the PTA meeting. A week later, '
                     'workers repaired the benches and the blackboards.'),
        ('simple', 'When we tell grown-ups about a problem, they can help us solve it.'),
        Q('What was the problem in Ngun’s school?', 'There was not enough equipment',
          'There were too many teachers', 'The school was too big'),
        V('Ngun told his parents about the situation.', True),
        T('Workers came to repair the {{1}}.', 'benches'),
        Q('Who was invited to the meeting?', 'the Mayor', 'the President', 'the doctor', n=3),
        Q('What did Ngun and his schoolmates promise?', 'to work harder always',
          'to stop coming to school', 'to buy new benches', n=4),
        V('After the meeting, new drinking water buckets were bought.', True, n=4)),
      ),

    # ----------------------------------------------------------- Unit 12
    L(AN, 'Activities in the school', CH, '2026-11-23',
      'Many activities go on in the school. We type information in the computer room, sing the '
      'National Anthem every Monday and Friday, cheer up our classmates when they give correct '
      'answers and draw during club activities. We also study, hoist the flag and play. Playing '
      'helps us build our muscles and mind.',
      'k23-act-couv', ['typing', 'singing', 'drawing'],

      N('relation',
        'We use the computer to learn how to type information. Every Monday and Friday, we '
        'sing the National Anthem.',
        'k23-act-chant', P('Activities', ('computer room', 'type information'),
                           ('Monday, Friday', 'National Anthem')),
        ('simple', 'At the computer we type; at the flag we sing the National Anthem.'),
        ('visuel', 'Pupils in a straight line in front of the flag, singing.'),
        Q('What do we do in the computer room?', 'we type information', 'we sing the anthem',
          'we eat our food'),
        V('Every Monday and Friday, we sing the National Anthem.', True),
        T('We use the computer to learn how to {{1}} information.', 'type'),
        Q('On which days do we sing the National Anthem?', 'Monday and Friday',
          'Tuesday and Thursday', 'Saturday and Sunday', n=3),
        V('We sing the National Anthem only on Sundays.', False, n=4,
          e='No. We sing it every Monday and Friday.')),

      N('relation',
        'We cheer up our classmates when they give correct answers. We do drawing during club '
        'and classroom activities.',
        'k23-act-bravo', P('Activities', ('cheering', 'correct answers'),
                           ('drawing', 'club activities')),
        ('simple', 'When a friend gives a good answer, the class claps to cheer him up.'),
        ('visuel', 'Pupils clapping their hands; two pupils drawing at a table.'),
        Q('When do we cheer up our classmates?', 'when they give correct answers',
          'when they come late', 'when they fight'),
        V('We do drawing during club activities.', True),
        T('We {{1}} up our classmates when they give correct answers.', 'cheer'),
        A('Match each activity with what we use.', ('typing', 'the computer'),
          ('singing', 'the National Anthem'), ('drawing', 'paper and pencil'),
          ('hoisting', 'the flag')),
        Q('Which one is a school activity?', 'writing in books', 'building a roof',
          'palace dance', n=4),
        V('In reading books, washing dresses, tilling, the school activity is reading books.',
          True, n=4)),

      N('relation',
        'In the dialogue, Sunde learned new words, read stories, built sentences, played '
        'handball and did manual activities. Playing builds our muscles and mind.',
        'k23-act-dialogue', F('Baba and Sunde', 'new words, stories', 'sentences, handball',
                              'manual activities', 'muscles and mind'),
        ('simple', 'Playing is also important: it makes the body strong and the mind awake.'),
        ('histoire', 'Baba asked: what happens to someone who cannot do an activity? Sunde '
                     'said: we work as a team and encourage one another.'),
        Q('Which game did Sunde play at school?', 'handball', 'football', 'tennis'),
        V('Playing helps us build our muscles and mind.', True),
        T('Playing helps to build our muscles and {{1}}.', 'mind'),
        Q('What do they do when someone cannot do an activity?',
          'They work as a team and help him', 'They laugh at him', 'They send him home', n=3),
        Q('Why is playing important?', 'It builds our muscles and mind', 'It makes us lazy',
          'It wastes our time', n=4),
        V('Sunde did not do any activity at school that day.', False, n=4,
          e='No. Sunde learned new words, read stories and played handball.')),

      N('liste',
        'Singing, hoisting, studying and washing are words related to school activities.',
        'k23-act-mots', F('School activities', 'singing', 'hoisting the flag', 'studying',
                          'washing'),
        ('simple', 'To hoist the flag is to raise it up the pole.'),
        ('visuel', 'Two pupils pull the rope and the flag goes up the pole.'),
        Q('What do we do with the flag?', 'we hoist it', 'we wash it', 'we hide it'),
        V('Studying is a school activity.', True),
        T('We are {{1}} the flag. (hoist)', 'hoisting'),
        Q('Which word is a school activity?', 'studying', 'driving', 'tilling', n=3),
        Q('Which one is NOT a school activity?', 'driving a car', 'studying', 'singing', n=4),
        V('Hoisting means raising the flag up the pole.', True, n=4)),
      ),

    L(AN, 'The first conditional tense', CH, '2026-11-23',
      'The first conditional tense talks about possible future events and their results. It has '
      'two parts: the if-clause, which takes the simple present form of the verb, and the '
      'statement, which takes will plus the verb in the base form: if we study hard, we will '
      'pass the examination.',
      'k23-cond-couv', ['if it rains', 'will'],

      N('definition',
        'The first conditional talks about a possible future event and its result: if it rains, '
        'I will not go to my friend’s house.',
        'k23-cond-def', F('First conditional', 'if + present', 'will + verb',
                          'if it rains, I will stay'),
        ('simple', 'If this happens, then that will happen.'),
        ('histoire', 'If we study hard, we will pass the examination: studying is the event, '
                     'passing is the result.'),
        Q('Which sentence is a first conditional?', 'If we study hard, we will pass.',
          'We studied hard yesterday.', 'We are studying now.'),
        V('If it rains, I will not go is a first conditional sentence.', True),
        T('If we study hard, we {{1}} pass the examination.', 'will'),
        Q('The first conditional talks about…', 'possible future events and their results',
          'things that happened last year', 'what we are doing now', n=3),
        V('The first conditional has three parts.', False, n=4,
          e='No. It has two parts: the if-clause and the statement.')),

      N('relation',
        'The if-clause takes the simple present: if I study. The statement takes will plus the '
        'verb: my parents will be happy.',
        'k23-cond-parties', P('Two parts', ('if-clause', 'simple present'),
                              ('statement', 'will + verb')),
        ('simple', 'After if: no will. In the other part: will.'),
        ('pas_a_pas', 'Find the part with if and write the verb in the present. In the other '
                      'part, write will and the verb.'),
        Q('If I … hard, my parents will be happy.', 'study', 'studied', 'studies'),
        V('In the if-clause, we use the simple present.', True),
        T('If I {{1}} hard, my parents will be happy.', 'study'),
        Q('If we dirty the class, our teacher … us.', 'will punish', 'would punish', 'will',
          n=3),
        Q('Your parents … you if you keep your books well.', 'will reward', 'rewards',
          'would reward', n=4),
        Q('If we do not respect hygiene measures, we … become sick.', 'will', 'could', 'can',
          n=4, e='We will become sick: in the first conditional, the statement takes will.'),
        V('She will miss the bus if she does not leave early.', True, n=4)),

      N('relation',
        'The if-clause can come first or last: if my parents have more money, they will buy '
        'shoes; she will miss the bus if she does not leave early.',
        'k23-cond-ordre', F('Two orders', 'If…, … will…', '… will… if…'),
        ('simple', 'You can start with if, or put if in the middle. The meaning is the same.'),
        ('visuel', 'Two cards: if it rains and I will stay. Swap them: the sentence still '
                   'works.'),
        Q('Which sentence is correct?', 'She will miss the bus if she does not leave early.',
          'She miss the bus if she will not leave early.',
          'She missed the bus if she leaves early.'),
        V('The if-clause can come at the end of the sentence.', True),
        T('They will buy shoes {{1}} they have more money.', 'if'),
        C('Put the words in order.', 'If it rains,', 'I will stay', 'at home.'),
        Q('If my parents … more money, they will buy new shoes.', 'have', 'will have', 'had',
          n=4),
        V('We say: if it will rain, I stay at home.', False, n=4,
          e='No. We say: if it rains, I will stay at home.')),
      ),
]
