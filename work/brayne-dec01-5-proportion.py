# -*- coding: utf-8 -*-
# BRAYNE, cahier de mathématiques en anglais, 23 au 30 novembre 2026 : la
# proportion et le ratio — cinq leçons, en anglais. La multiplication et la
# division of modulo (20 novembre) sont écrites dans une autre partie.
#
# LES DÉCIMAUX s-écrivent avec le point (22.5), comme ses leçons anglaises de
# mathématiques déjà en base, et le clavier a le point. Les milliers
# s-écrivent avec la virgule anglaise du cahier (24,000 frs) ; dans les
# réponses à taper, sans séparateur (17500).
#
# SES ERREURS, VISÉES : il choisit bien « more » ou « less », puis pose la
# fraction à l-envers (× 3/5 au lieu de × 5/3) ; il oublie la virgule (225 m
# au lieu de 22.5 m) ; au devoir du 23/11, il a divisé par 5 au lieu de 6
# (21,000 frs au lieu de 17,500 frs). Deux notions « Check your answer: should
# it be more or less? » (proportion directe, et augmenter ou diminuer dans un
# rapport) ; la fraction retournée et l-oubli de la virgule sont les
# distracteurs des questions.
#
# FUSIONS ET DATES :
# - le devoir corrigé daté en rouge 23/11/26 (15,000 frs ; 12 pupils) va dans
#   la leçon du 23 novembre ;
# - « Compound proportion » (25/11) et « More on compound proportion »
#   (26/11) font une seule leçon, au 25 novembre ;
# - « Decreasing quantities in a given ratio » (page non datée, entre le 27
#   et le 30) et « Increasing quantities in a given ratio » (30/11) font une
#   seule leçon, au 30 novembre.
#
# CORRIGÉ PAR RAPPORT AU CAHIER :
# - la définition de la proportion inverse commence par « In direct
#   proportion » : la leçon écrit « In indirect or inverse proportion » ;
# - « the relationship that exist » : la leçon écrit « that exists » ;
# - « Simplifying ratio to the lowest term » : la leçon écrit « a ratio » et
#   « its lowest terms » ;
# - l-énoncé des livres porte « 2400frs » ou « 2100frs » ; le tableau et le
#   calcul (2/7 × 2,100 = 600) donnent 2,100 frs, repris ;
# - l-exercice 2 du 24/11 (1,500 frs pour 3 jours) est rangé sous la
#   proportion inverse, mais le salaire et les jours sont en proportion
#   DIRECTE : 5/3 × 1,500 = 2,500 frs (correction rouge de la maîtresse). La
#   leçon le dit dans une notion « not every problem is inverse ».
# Tous les calculs ont été refaits à la main.
#
# LAISSÉ DE CÔTÉ :
# - l-exercice des maçons (NCBS pg 51 Ex 8.3 N° 7) : le tableau se lit, mais
#   la ligne du cahier porte « 56 m [54 m] » et l-encadré de la correction est
#   incertain ; et la réponse, 250/27 = 9 7/27 days, n-est pas pour le CM1 ;
# - « 10:20:50 = 1:2:5 » : la lecture de l-exemple est incertaine ;
# - les exercices Ex 8.6 et 8.7 du 30/11 : montants incertains (4000 ?) et
#   traits rouges de sens incertain ;
# - le nom de la femme de l-exemple des trous d-igname (personnage du
#   manuel) : « a woman » dans la leçon, par prudence.
# Pas de doublon avec les titres en base (aucune leçon de proportion ni de
# ratio).

MA = 'Mathématiques'
PR = 'Proportion and ratio'

LECONS = [
    # ------------------------------------------------------- 23 November
    L(MA, 'Simple or direct proportion', PR, '2026-11-23',
      'In simple or direct proportion, when one quantity increases, the other increases too; '
      'when one decreases, the other decreases too. First say if the answer will be more or '
      'less. More: the bigger number goes on top of the fraction. Less: the smaller number '
      'goes on top. 7 books cost 2,100 frs, so 2 books cost 2/7 × 2,100 = 600 frs.',
      'b41e-direct-couv', ['7 books', '2,100 frs', 'more or less?'],

      N('definition',
        'In simple or direct proportion, an increase in one quantity causes a corresponding '
        'increase in the other; a decrease causes a corresponding decrease.',
        'b41e-direct-def', P('Direct proportion', ('more books', 'more money'),
                             ('fewer books', 'less money')),
        ('simple', 'More books cost more money. Fewer books cost less money.'),
        ('analogie', 'Like oranges at the market: twice as many oranges, twice the price.'),
        Q('In direct proportion, if one quantity increases, the other…', 'increases too',
          'decreases', 'stays the same'),
        V('In direct proportion, fewer books cost less money.', True),
        T('In direct proportion, a decrease in one quantity causes a {{1}} in the other.',
          'decrease'),
        Q('Which pair is in direct proportion?', 'books and their cost',
          'men and the days of one job', 'a ratio and its sign', n=3),
        V('In direct proportion, when one quantity goes up, the other goes down.', False, n=4,
          e='No. In direct proportion, both go up together, or both go down together.')),

      N('relation',
        'Write what you know, then what you look for. More: the bigger number goes on top. '
        'Less: the smaller one. 2 books cost less than 7: 2/7 × 2,100 = 600 frs.',
        'b41e-direct-methode', F('7 books → 2 books', '7 books cost 2,100 frs',
                                 '2 books will cost (less)', '2/7 × 2,100 = 600 frs'),
        ('pas_a_pas', '2,100 ÷ 7 = 300 frs for one book. Then 300 × 2 = 600 frs for 2 books.'),
        ('simple', 'Less: the fraction must be smaller than 1, like 2/7. More: bigger than 1, '
                   'like 18/6.'),
        Q('2 books cost less than 7 books. Which fraction do you use?', '2/7', '7/2'),
        T('7 books cost 2,100 frs. 1 book costs {{1}} frs.', '300'),
        T('2 books cost 2 × 300 = {{1}} frs.', '600', n=3),
        Q('A woman digs 10 holes in 6 days. How many holes in 18 days?', '30 holes',
          'about 3 holes', '180 holes', n=3),
        Q('In 18 days she digs more holes than in 6 days. Which fraction?', '18/6', '6/18',
          n=4)),

      N('relation',
        'A man earns 15,000 frs in 6 days. In 7 days he earns more: 7/6 × 15,000 = 17,500 '
        'frs. One day is worth 15,000 ÷ 6 = 2,500 frs.',
        'b41e-direct-paie', F('6 days → 7 days', '6 days: 15,000 frs', '1 day: 2,500 frs',
                              '7 days: 17,500 frs'),
        ('pas_a_pas', '15,000 ÷ 6 = 2,500 frs for one day. Then 2,500 × 7 = 17,500 frs.'),
        ('simple', 'Divide by 6, not by 5: the 6 days are written in the question.'),
        Q('Which fraction gives the pay for 7 days?', '7/6', '6/7', '7/5'),
        T('15,000 ÷ 6 = {{1}} frs for one day.', '2500'),
        T('In 7 days he earns {{1}} frs.', '17500', n=3),
        Q('He earns 15,000 frs in 6 days. How much in 7 days?', '17,500 frs', '21,000 frs',
          'about 12,857 frs', n=4),
        V('In 7 days he earns less than 15,000 frs.', False, n=4,
          e='No. More days of work give more pay: 17,500 frs.')),

      N('relation',
        '12 pupils clean 30 m. In the same time, 9 pupils clean less: 9/12 × 30 = 45/2 = '
        '22.5 m. The point matters: 22.5 m is not 225 m.',
        'b41e-direct-virgule', F('12 pupils → 9 pupils', '12 pupils clean 30 m',
                                 '9 pupils clean (less)', '9/12 × 30 = 45/2 = 22.5 m'),
        ('pas_a_pas', '9/12 = 3/4. Then 3/4 × 30 = 90/4 = 45/2 = 22.5 m.'),
        ('simple', '22.5 m is 22 metres and a half. Without the point, 225 m is ten times '
                   'too long: longer than the 30 m!'),
        V('In the same time, 9 pupils clean less than 12 pupils.', True),
        T('45 ÷ 2 = {{1}}', '22.5'),
        Q('12 pupils clean 30 m. How many metres do 9 pupils clean?', '22.5 m', '225 m',
          '40 m', n=3),
        V('9 pupils clean 225 m of the field.', False, n=4,
          e='No. They clean less than 30 m: 22.5 m. Do not forget the point.')),

      N('relation',
        'Check your answer: should it be more or less? 2 books cannot cost more than 7 books; '
        '9 pupils cannot clean more than 30 m. A wrong answer often comes from an upside-down '
        'fraction.',
        'b41e-direct-verifier', P('Check your answer', ('fewer pupils', 'less than 30 m'),
                                  ('more days', 'more pay')),
        ('simple', 'Before you write the answer, ask: should it be more or less? Then look '
                   'at your number.'),
        ('analogie', 'Like checking your change at the shop: 2 books cannot cost more than '
                     '7 books.'),
        Q('Should 2 books cost more or less than 7 books?', 'less', 'more'),
        T('Fewer pupils, same time: the answer is {{1}} than 30 m.', 'less'),
        Q('A pupil finds 7,350 frs for 2 books (7 books: 2,100 frs). What went wrong?',
          'the fraction is upside down', 'the point is missing', 'nothing, it is right',
          n=3),
        Q('A pupil writes 225 m for 9 pupils (12 pupils: 30 m). What went wrong?',
          'the point is missing', 'the fraction is upside down', 'nothing, it is right',
          n=4),
        V('For 2 books, an answer bigger than 2,100 frs must be wrong.', True, n=4)),
      ),

    # ------------------------------------------------------- 24 November
    L(MA, 'Indirect or inverse proportion', PR, '2026-11-24',
      'In indirect or inverse proportion, an increase in one quantity causes the other to '
      'decrease, and a decrease causes it to increase. More men finish a job in fewer days. '
      'Say first if the answer is more or less, then put the right number on top. Careful: '
      'pay and days are not inverse: more days of work give more pay.',
      'b41e-inverse-couv', ['more men', 'fewer days', '2 men, 10 days'],

      N('definition',
        'In indirect or inverse proportion, an increase in one quantity causes the other '
        'quantity to decrease, and vice versa.',
        'b41e-inverse-def', P('Inverse proportion', ('more men', 'fewer days'),
                              ('fewer men', 'more days')),
        ('simple', 'More hands make the work quicker: more men, fewer days.'),
        ('analogie', 'Like sharing a cake: more children, smaller pieces.'),
        Q('In inverse proportion, if one quantity increases, the other…', 'decreases',
          'increases too', 'stays the same'),
        V('More men need fewer days to clear the same farm.', True),
        T('In inverse proportion, more men need {{1}} days.', 'fewer'),
        Q('Which pair is in inverse proportion?', 'men and the days of one job',
          'books and their cost', 'days of work and pay', n=3),
        V('In inverse proportion, both quantities increase together.', False, n=4,
          e='No. In inverse proportion, when one increases, the other decreases.')),

      N('relation',
        '2 men clear a farm in 10 days; 4 men take less: 2/4 × 10 = 5 days. 10 men dig a hole '
        'in 12 hours; 5 men take more: 10/5 × 12 = 24 hours.',
        'b41e-inverse-exemples', F('Two examples', '2 men: 10 days',
                                   '4 men (less): 2/4 × 10 = 5', '10 men: 12 hours',
                                   '5 men (more): 10/5 × 12 = 24'),
        ('pas_a_pas', 'Ask: will 4 men take more or less than 10 days? Less. So the small '
                      'number goes on top: 2/4.'),
        ('simple', 'Twice as many men: half the time. Half the men: twice the time.'),
        Q('4 men clear the farm (2 men: 10 days). More or less than 10 days?', 'less',
          'more'),
        T('2/4 × 10 = {{1}} days.', '5'),
        Q('5 men dig the hole (10 men: 12 hours). Which fraction?', '10/5', '5/10', n=3),
        Q('10 men dig a hole in 12 hours. How long for 5 men?', '24 hours', '6 hours',
          '12 hours', n=4)),

      N('relation',
        '56 men did a job in 120 days. To do the same job in 40 days, more men are needed: '
        '120/40 × 56 = 3 × 56 = 168 men.',
        'b41e-inverse-hommes', F('120 days → 40 days', '56 men: 120 days',
                                 '40 days: (more men)', '120/40 × 56 = 168 men'),
        ('simple', '40 days is 3 times shorter than 120 days, so 3 times more men are needed.'),
        ('pas_a_pas', '120 ÷ 40 = 3. Then 56 × 3 = 168 men.'),
        V('Fewer days for the same job need more men.', True),
        T('120 ÷ 40 = {{1}}', '3'),
        T('56 × 3 = {{1}} men.', '168', n=3),
        Q('56 men: 120 days. How many men for 40 days?', '168 men', 'about 19 men', '56 men',
          n=4)),

      N('relation',
        'Not every problem is inverse. A man earns 1,500 frs in 3 days: more days give more '
        'pay, it is direct. 5/3 × 1,500 = 2,500 frs, not 3/5 × 1,500 = 900 frs.',
        'b41e-inverse-piege', P('Which kind?', ('men and days', 'inverse'),
                                ('days and pay', 'direct')),
        ('simple', 'Ask: if one goes up, does the other go up too? Yes: direct. It goes down: '
                   'inverse.'),
        ('pas_a_pas', '1,500 ÷ 3 = 500 frs a day. Then 500 × 5 = 2,500 frs.'),
        Q('A man works more days. His pay…', 'increases', 'decreases', 'stays the same'),
        T('1,500 ÷ 3 = {{1}} frs a day.', '500'),
        Q('Which fraction gives the pay for 5 days (3 days: 1,500 frs)?', '5/3', '3/5', '1/5',
          n=3),
        Q('3 days of work pay 1,500 frs. How much do 5 days pay?', '2,500 frs', '900 frs',
          '300 frs', n=4),
        V('Days of work and pay are in inverse proportion.', False, n=4,
          e='No. More days give more pay: they are in direct proportion.')),
      ),

    # ------------------------------------------------------- 25-26 November
    L(MA, 'Compound proportion', PR, '2026-11-25',
      'In compound proportion, there are more than two quantities. The quantity we are '
      'looking for always comes at the end of each statement. Take the other quantities one '
      'by one: say more or less and write a fraction for each. Then put all the fractions '
      'together in the final arrangement and multiply.',
      'b41e-compose-couv', ['men', 'days', 'final arrangement'],

      N('definition',
        'The quantity we are looking for should always come at the end of each statement. '
        'Compare it with each other quantity, one at a time.',
        'b41e-compose-regle', F('Compound proportion', 'three quantities or more',
                                'the unknown comes at the end', 'one step for each quantity',
                                'then the final arrangement'),
        ('simple', 'Look at one thing at a time: first the men, then the days.'),
        ('analogie', 'Like crossing two rivers: cross the first one, then the second one.'),
        Q('Where does the quantity we look for come in each statement?', 'at the end',
          'at the beginning', 'in the middle'),
        T('The quantity we look for comes at the {{1}} of each statement.', 'end'),
        Q('What is the last step, with all the fractions together?', 'the final arrangement',
          'the first statement', 'the lowest terms', n=3),
        V('In compound proportion, we take all the quantities in one single step.', False,
          n=4, e='No. We take the quantities one by one, then the final arrangement.')),

      N('relation',
        '16 men earn 24,000 frs in 10 days. 20 men earn more: 20/16. 4 days earn less: 4/10. '
        '20/16 × 4/10 × 24,000 = 12,000 frs.',
        'b41e-compose-paie', F('16 men → 20 men', '20 men (more): 20/16',
                               '4 days (less): 4/10', '20/16 × 4/10 × 24,000',
                               '= 12,000 frs'),
        ('pas_a_pas', '24,000 × 20/16 = 30,000. Then 30,000 × 4/10 = 12,000 frs.'),
        ('simple', 'More men earn more, but fewer days earn less: the two steps pull in '
                   'opposite ways.'),
        Q('20 men instead of 16: will they earn more or less?', 'more', 'less'),
        T('24,000 × 20/16 = {{1}} frs.', '30000'),
        Q('4 days instead of 10 days: which fraction?', '4/10', '10/4', n=3),
        Q('16 men earn 24,000 frs in 10 days. What do 20 men earn in 4 days?', '12,000 frs',
          '30,000 frs', '75,000 frs', n=4)),

      N('relation',
        '5 men dig a 130 m trench in 12 days. 2 men take more days: 5/2. A 65 m trench takes '
        'less: 65/130. 5/2 × 65/130 × 12 = 15 days.',
        'b41e-compose-tranchee', F('5 men → 2 men', '2 men (more): 5/2',
                                   '65 m (less): 65/130', '5/2 × 65/130 × 12', '= 15 days'),
        ('pas_a_pas', '65/130 = 1/2. So 5/2 × 1/2 × 12 = 60/4 = 15 days.'),
        ('simple', 'Fewer men: more days. A shorter trench: fewer days.'),
        V('2 men need more days than 5 men to dig the same trench.', True),
        T('65/130 = 1/{{1}}', '2'),
        Q('A 65 m trench instead of 130 m: which fraction?', '65/130', '130/65', n=3),
        Q('5 men dig 130 m in 12 days. How long for 2 men to dig 65 m?', '15 days', '60 days',
          '2.4 days', n=4)),

      N('relation',
        '48 women weed 20 beds in 14 hours. 10 beds need fewer women: 10/20. In 21 hours, '
        'fewer women are needed: 14/21. 10/20 × 14/21 × 48 = 16 women.',
        'b41e-compose-femmes', F('48 women → ?', '10 beds (less): 10/20',
                                 '21 hours (less): 14/21', '10/20 × 14/21 × 48',
                                 '= 16 women'),
        ('simple', 'More hours to do the work: fewer women are needed. Hours and women are '
                   'inverse.'),
        ('pas_a_pas', '10/20 = 1/2 and 14/21 = 2/3. Then 1/2 × 2/3 × 48 = 16 women.'),
        Q('More hours to do the work: are more or fewer women needed?', 'fewer', 'more'),
        T('14/21 = 2/{{1}}', '3'),
        Q('10 beds instead of 20 beds: which fraction?', '10/20', '20/10', n=3),
        Q('48 women: 20 beds in 14 h. How many women for 10 beds in 21 h?', '16 women',
          '36 women', '64 women', n=4)),

      N('relation',
        '48 men working 8 hours a day build a house in 7 days. 14 men take more days: 48/14. '
        '6 hours a day take more days: 8/6. 48/14 × 8/6 × 7 = 32 days.',
        'b41e-compose-maison', F('48 men → 14 men', '14 men (more): 48/14',
                                 '6 hours a day (more): 8/6', '48/14 × 8/6 × 7',
                                 '= 32 days'),
        ('pas_a_pas', '48 × 8 × 7 = 2,688 and 14 × 6 = 84. Then 2,688 ÷ 84 = 32 days.'),
        ('simple', 'Fewer men and shorter working days: both make the job take longer.'),
        Q('14 men instead of 48: more or fewer days?', 'more days', 'fewer days'),
        T('2,688 ÷ 84 = {{1}}', '32'),
        Q('6 hours a day instead of 8: which fraction?', '8/6', '6/8', n=3),
        Q('48 men, 8 h a day: 7 days. 14 men, 6 h a day: how long?', '32 days',
          'about 1.5 days', '7 days', n=4),
        V('Working fewer hours a day makes the job take more days.', True, n=4)),
      ),

    # ------------------------------------------------------- 27 November
    L(MA, 'Ratio and its lowest terms', PR, '2026-11-27',
      'A ratio is the relationship that exists between two or more quantities. The sign “:” '
      'means “is to”: 3 is to 7 is written 3:7 or 3/7. To simplify a ratio to its lowest '
      'terms, write it as a fraction and divide the numerator and the denominator by a '
      'common factor: 6:24 = 1:4 and 150:900 = 1:6.',
      'b41e-ratio-couv', ['3:7', 'is to', 'lowest terms'],

      N('definition',
        'A ratio is the relationship that exists between two or more quantities. The sign “:” '
        'means “is to”: 3 is to 7 = 3:7 or 3/7.',
        'b41e-ratio-def', F('Ratio', '“:” means “is to”', '3 is to 7 = 3:7',
                            '3:7 can be written 3/7', '60 is to 140 = 60:140'),
        ('simple', '3 red beads and 7 blue beads: the ratio of red to blue is 3:7.'),
        ('visuel', 'A row of beads: 3 red ones, then 7 blue ones. 3 is to 7.'),
        Q('What does the sign “:” mean in a ratio?', 'is to', 'is equal to', 'plus'),
        T('A ratio can also be written as a {{1}}, like 3/7.', 'fraction'),
        Q('How do you write “60 is to 140”?', '60:140', '140:60', '60 + 140', n=3),
        V('3:7 is the same as 7:3.', False, n=4,
          e='No. The order matters: 3 is to 7 is written 3:7.')),

      N('definition',
        'To simplify a ratio to its lowest terms, write it as a fraction and divide the '
        'numerator and the denominator by a common factor.',
        'b41e-ratio-regle', F('Lowest terms', 'write it as a fraction',
                              'divide top and bottom', 'by a common factor'),
        ('pas_a_pas', '6:24 = 6/24. Divide 6 and 24 by 6: 1/4. So 6:24 = 1:4.'),
        ('analogie', 'Like equivalent fractions: 6/24 and 1/4 are the same amount.'),
        Q('To simplify a ratio, divide both numbers by…', 'a common factor',
          'two different numbers', 'zero'),
        T('Divide the numerator and the {{1}} by a common factor.', 'denominator'),
        Q('Which number divides both 6 and 24?', '6', '5', '7', n=3),
        V('To simplify 6:24, you may divide only the 6.', False, n=4,
          e='No. Divide both numbers by the same common factor.')),

      N('relation',
        '6:24 = 6/24 = 1/4 = 1:4. 150:900 = 150/900 = 15/90 = 1/6 = 1:6. In its lowest terms, '
        'only 1 divides both numbers.',
        'b41e-ratio-exemples', P('Simplify', ('6:24', '1:4'), ('150:900', '1:6')),
        ('pas_a_pas', '150/900: divide by 10, you get 15/90; then divide by 15, you get 1/6.'),
        ('simple', 'Stop when the only number that divides both is 1.'),
        Q('Simplify 6:24 to its lowest terms.', '1:4', '4:1', '3:12'),
        T('150/900 = 15/{{1}}', '90'),
        A('Match each ratio with its lowest terms.', ('6:24', '1:4'), ('150:900', '1:6'),
          ('60:140', '3:7')),
        Q('Reduce 150:900 to its lowest terms.', '1:6', '6:1', '15:90', n=4),
        V('3:12 is in its lowest terms.', False, n=4,
          e='No. 3 and 12 can both be divided by 3: 3:12 = 1:4.')),
      ),

    # ------------------------------------------------------- 27-30 November
    L(MA, 'Increasing and decreasing in a given ratio', PR, '2026-11-30',
      'To decrease a quantity in a given ratio, form a proper fraction with the ratio, '
      'multiply by the quantity and simplify: 2,000 frs decreased in the ratio 2:5 gives 800 '
      'frs. To increase, form an improper fraction: 800 frs increased in the ratio 2:3 gives '
      '1,200 frs. Check: a decrease gives less, an increase gives more.',
      'b41e-rapport-couv', ['2:5', 'decrease', 'increase'],

      N('relation',
        'To decrease a quantity in a given ratio, form a proper fraction with the ratio, '
        'multiply by the quantity and simplify: 2/5 × 2,000 = 800 frs.',
        'b41e-rapport-diminuer', F('Decrease in 2:5', 'proper fraction: 2/5',
                                   '2/5 × 2,000 frs', '= 800 frs'),
        ('simple', 'A proper fraction is smaller than 1, so the answer becomes smaller.'),
        ('pas_a_pas', '2,000 ÷ 5 = 400. Then 400 × 2 = 800 frs.'),
        Q('To decrease in a ratio, which fraction do you form?', 'a proper fraction',
          'an improper fraction'),
        T('2,000 ÷ 5 = {{1}}', '400'),
        T('2/5 × 2,000 = {{1}} frs', '800', n=3),
        Q('Decrease 2,000 frs in the ratio 2:5.', '800 frs', '5,000 frs', '400 frs', n=4)),

      N('relation',
        'The cost of an article, 150,000 frs, is decreased in the ratio 5:6. The new price is '
        '5/6 × 150,000 = 125,000 frs.',
        'b41e-rapport-prix', F('Decrease in 5:6', 'old price: 150,000 frs',
                               '5/6 × 150,000', '= 125,000 frs'),
        ('pas_a_pas', '150,000 ÷ 6 = 25,000. Then 25,000 × 5 = 125,000 frs.'),
        ('simple', 'The price goes down, so the new price must be less than 150,000 frs.'),
        V('After a decrease, the new price is less than the old price.', True),
        T('150,000 ÷ 6 = {{1}}', '25000'),
        Q('Which fraction decreases a price in the ratio 5:6?', '5/6', '6/5', n=3),
        Q('Decrease 150,000 frs in the ratio 5:6.', '125,000 frs', '180,000 frs',
          '25,000 frs', n=4)),

      N('relation',
        'To increase a quantity in a given ratio, form an improper fraction with the ratio, '
        'multiply by the quantity and simplify: 3/2 × 800 = 1,200 frs.',
        'b41e-rapport-augmenter', F('Increase in 2:3', 'improper fraction: 3/2',
                                    '3/2 × 800 frs', '= 1,200 frs'),
        ('simple', 'An improper fraction is bigger than 1, so the answer becomes bigger.'),
        ('pas_a_pas', '800 ÷ 2 = 400. Then 400 × 3 = 1,200 frs.'),
        Q('To increase in a ratio, which fraction do you form?', 'an improper fraction',
          'a proper fraction'),
        T('800 ÷ 2 = {{1}}', '400'),
        T('3/2 × 800 = {{1}} frs', '1200', n=3),
        Q('Increase 800 frs in the ratio 2:3.', '1,200 frs', 'about 533 frs', '2,400 frs',
          n=4)),

      N('relation',
        'A village has 940 people. Its population is increased in the ratio 4:5. The new '
        'population is 5/4 × 940 = 1,175 people.',
        'b41e-rapport-village', F('Increase in 4:5', 'old: 940 people', '5/4 × 940',
                                  '= 1,175 people'),
        ('pas_a_pas', '940 ÷ 4 = 235. Then 235 × 5 = 1,175 people.'),
        ('simple', 'The village grows, so the new number must be more than 940.'),
        V('After an increase, the village has more people than before.', True),
        T('940 ÷ 4 = {{1}}', '235'),
        Q('Which fraction increases 940 in the ratio 4:5?', '5/4', '4/5', n=3),
        Q('Increase 940 people in the ratio 4:5.', '1,175 people', '752 people',
          '235 people', n=4)),

      N('relation',
        'Check your answer: should it be more or less? A decrease must give less than the '
        'quantity, an increase more. If not, the fraction is upside down.',
        'b41e-rapport-verifier', P('Check your answer', ('decrease', 'less than before'),
                                   ('increase', 'more than before')),
        ('simple', 'Look at your answer before you write it: it must go the right way.'),
        ('analogie', 'Like a lift: “up” must take you higher, “down” must take you lower.'),
        Q('You decrease 2,000 frs. Your answer must be…', 'less than 2,000 frs',
          'more than 2,000 frs'),
        T('An increase gives {{1}} than the quantity.', 'more'),
        Q('A pupil finds 5,000 frs for “decrease 2,000 frs in 2:5”. What went wrong?',
          'the fraction is upside down', 'the point is missing', 'nothing, it is right',
          n=3),
        V('Increasing 800 frs in the ratio 2:3 can give 533 frs.', False, n=4,
          e='No. An increase gives more than 800 frs: 3/2 × 800 = 1,200 frs.')),
      ),
]
