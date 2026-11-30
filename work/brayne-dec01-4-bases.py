# -*- coding: utf-8 -*-
# BRAYNE, cahier de mathématiques en anglais, 16 au 20 novembre 2026 — six
# leçons : les bases de numération et l-arithmétique modulaire.
#
# DÉJÀ EN BASE, NON RÉÉCRIT : le diagramme de Venn du 3 novembre (« Reading a
# Venn diagram », « Questions on a Venn diagram »), les exercices de fractions
# des 4 et 5 novembre et l-évaluation du 6 novembre (fractions et décimaux).
# La proportion et le ratio (23 au 30 novembre) sont écrits ailleurs.
#
# FUSIONS : « Number bases » (16/11) se partage en deux leçons ; la seconde,
# « Changing numbers from one base to another », reçoit aussi « Changing from
# a lower base to another lower base » (17/11), datée du 16/11. « Modular
# arithmetics » et « Addition and subtraction of modulo » (même page, 19/11)
# font une leçon.
#
# CORRIGÉ PAR RAPPORT AU CAHIER :
# - « All numbers are written in base ten » devient : les nombres de tous les
#   jours sont écrits en base dix.
# - 123₄ = (1×4²) + (2×4¹) + (3×1⁰) : le dernier terme est 3×4⁰ (= 3×1).
# - « Quadral » : la leçon dit « quaternary », le nom courant de la base quatre.
# - « Modular arithmetics » : modular arithmetic.
# - Exemples ou exercices du 18/11 NON REPRIS, faux dans l-énoncé : « 128 × 4
#   in base 8 » et « 36 ÷ 3 in base 5 », « 64 ÷ 2 in base 5 », « 83 ÷ 3 in
#   base 6 » ont un chiffre qui n-est pas plus petit que la base ; « 121 ÷ 5
#   in base 7 » ne tombe pas juste (121₇ = 64). La division ne garde que
#   54₈ ÷ 4 = 13₈, juste.
# - Les réponses de l-enfant corrigées par la maîtresse sont suivies : 13 =
#   111₃ ; 111₂ + 101₂ = 1100₂ ; 43₆ × 25₆ = 2043₆ ; et, pour les réponses
#   raturées : 23 = 113₄, 76₉ − 48₉ = 27₉, 212₄ − 103₄ = 103₄.
# Chaque calcul a été refait à la main, et revérifié en passant par la base dix.
#
# SES ERREURS VISÉES : retenir ou emprunter par dix au lieu de la base. Les
# réponses « en base dix » (59, 212, 85, 19, 28, 109, 90, 1075, 780, 1643)
# sont des distracteurs ; et, en modulo, le quotient pris pour le reste.

MA = 'Mathématiques'
NB = 'Number bases'
MO = 'Modular arithmetic'


def VE(affirmation, vrai, n=1, e=None):
    """Le vrai/faux, avec une explication en anglais."""
    return V(affirmation, vrai, n=n, e=e or ('Yes.' if vrai else 'No.'))


LECONS = [
    # ------------------------------------------------------- 16 November
    L(MA, 'Number bases and their names', NB, '2026-11-16',
      'The numbers we use every day are written in base ten. In any base, each digit must be '
      'smaller than the base. Base two is binary, three ternary, four quaternary, five pental, '
      'six hexal, seven septal, eight octal, nine nonal, ten denary or decimal. To count in a '
      'base, make groups of the base: in base three, 3 = 10₃ and 16 = 121₃; in base five, '
      '17 = 32₅ and 25 = 100₅.',
      'b41d-bases-couv', ['binary', 'base ten', 'groups'],

      N('definition',
        'The numbers we use every day are in base ten. In any base, each digit must be smaller '
        'than the base: base five uses only 0, 1, 2, 3 and 4.',
        'b41d-bases-chiffres', F('Digits of a base', 'base ten: 0 to 9', 'base five: 0 to 4',
                                 'base two: 0 and 1'),
        ('simple', 'In base five there is no digit 5: five ones already make one group.'),
        ('analogie', 'Like a hand of five fingers: when the hand is full, you start a new hand.'),
        Q('Which digits can a number in base five use?', '0, 1, 2, 3 and 4',
          '0, 1, 2, 3, 4 and 5', '1, 2, 3, 4 and 5'),
        VE('In base two, the only digits are 0 and 1.', True),
        T('In any base, each digit must be {{1}} than the base.', 'smaller'),
        Q('Which number cannot be written in base six?', '362', '254', '105', n=3,
          e='362 has the digit 6, and base six only uses 0 to 5.'),
        Q('Which one is a number in base three?', '1021', '1231', '3012', n=4,
          e='Base three only uses 0, 1 and 2: 1021.'),
        VE('128 can be a number in base eight.', False, n=4,
           e='No. 8 is not smaller than 8: base eight only uses the digits 0 to 7.')),

      N('liste',
        'Base two is binary, three ternary, four quaternary, five pental, six hexal, seven '
        'septal, eight octal, nine nonal, ten denary or decimal.',
        'b41d-bases-noms', P('Names of bases', ('2', 'binary'), ('3', 'ternary'),
                             ('8', 'octal'), ('10', 'denary')),
        ('simple', 'Each base has a name. Octal is base eight, like the eight arms of an '
                   'octopus.'),
        ('pas_a_pas', 'Learn them in order: binary, ternary, quaternary, pental, hexal, septal, '
                      'octal, nonal, denary.'),
        Q('What is the name of base two?', 'binary', 'ternary', 'octal'),
        VE('Base eight is called octal.', True),
        T('Base three is called {{1}}.', 'ternary'),
        A('Match each base with its name.', ('base five', 'pental'), ('base seven', 'septal'),
          ('base nine', 'nonal')),
        Q('Which base is called denary or decimal?', 'base ten', 'base two', 'base nine', n=4),
        VE('Hexal is the name of base eight.', False, n=4,
           e='No. Hexal is base six; base eight is octal.')),

      N('relation',
        'To count in a base, make groups of the base. In base three, 3 objects make one group '
        'and nothing left: 3 = 10₃. In base five, 17 is 3 groups and 2 left: 32₅.',
        'b41d-bases-compter', F('Counting in base five', '17 objects', '3 groups of five',
                                '2 left over', '17 = 32₅'),
        ('visuel', 'Draw 17 rings. Circle them five by five: 3 circles, 2 rings alone. Write 3, '
                   'then 2.'),
        ('analogie', 'Like packing eggs in boxes of five: 3 full boxes and 2 loose eggs.'),
        Q('In base three, how is 3 written?', '10₃', '3₃', '11₃',
          e='3 objects make one group of three and nothing left: 10₃.'),
        VE('In base five, 17 is written 32₅.', True,
           e='Yes. 17 is 3 groups of five and 2 left.'),
        T('15 ÷ 4 = 3 R3, so 15 = {{1}} in base four.', '33'),
        Q('How is 23 written in base four?', '113₄', '53₄', '23₄', n=3,
          e='23 is 5 fours and 3 left; 5 fours are 1 sixteen and 1 four: 113₄.'),
        Q('Why is 53₄ wrong for 23?', 'base four has no digit 5', 'it should be 35₄',
          'base four has no digit 3', n=4),
        VE('In base three, 16 objects make 5 groups of three and 1 left.', True, n=4,
           e='Yes. 5 × 3 = 15, and 1 is left.')),

      N('relation',
        'When the groups also fill a group, start a new place. In base five, 25 is five fives, '
        'one big group: 25 = 100₅. In base three, 16 = 121₃.',
        'b41d-bases-place', F('A new place', '25 = 5 groups of five', '5 groups = 1 big group',
                              '25 = 100₅'),
        ('pas_a_pas', '16 in base three: 16 ÷ 3 = 5 R1. Then 5 ÷ 3 = 1 R2. Then 1 ÷ 3 = 0 R1. '
                      'Write 1, 2, 1: 121₃.'),
        ('analogie', 'Five boxes of five eggs fill one crate: one crate, no box, no egg. That is '
                     '100₅.'),
        Q('How is 25 written in base five?', '100₅', '50₅', '55₅'),
        VE('In base three, 16 is written 121₃.', True,
           e='Yes. 16 = 1 nine + 2 threes + 1.'),
        T('In base five, 25 = {{1}}.', '100'),
        Q('In base three, what do 3 groups of three make?', 'one group of nine', 'thirty',
          'three ones', n=3),
        VE('In base five, 25 is written 50₅.', False, n=4,
           e='No. 5 is not a digit of base five: five fives make 100₅.')),
      ),

    # ------------------------------------------------------- 16 and 17 November
    L(MA, 'Changing numbers from one base to another', NB, '2026-11-16',
      'To change a number in a lower base to base ten, multiply each digit by its place value '
      'and add: 123₄ = 16 + 8 + 3 = 27. To change base ten to a lower base, divide again and '
      'again by the base and write the remainders, read from the last to the first: 17 = 21₈ '
      'and 13 = 111₃. To change from one lower base to another, go through base ten: '
      '125₆ = 53 = 104₇.',
      'b41d-conv-couv', ['place value', 'remainders', 'base ten'],

      N('relation',
        'To change to base ten, multiply each digit by its place value and add: 123₄ = '
        '(1×4×4) + (2×4) + (3×1) = 16 + 8 + 3 = 27.',
        'b41d-conv-vers-dix', F('123₄ to base ten', '1 × 4 × 4 = 16', '2 × 4 = 8', '3 × 1 = 3',
                                '16 + 8 + 3 = 27'),
        ('pas_a_pas', 'From the right: the units place is worth 1, the next 4, the next '
                      '4 × 4 = 16. Multiply each digit by its place, then add.'),
        ('analogie', 'Like money: 1 note of 16, 2 coins of 4, 3 coins of 1. Count: 27.'),
        Q('What is 123₄ in base ten?', '27', '6', '123',
          e='(1×16) + (2×4) + (3×1) = 16 + 8 + 3 = 27.'),
        VE('In base four, the third place from the right is worth 4 × 4 = 16.', True),
        T('231₅ = 50 + 15 + 1 = {{1}} in base ten.', '66'),
        Q('What is 625₈ in base ten?', '405', '13', '625', n=3,
          e='(6×64) + (2×8) + (5×1) = 384 + 16 + 5 = 405.'),
        VE('To change 123₄ to base ten, add its digits: 1 + 2 + 3 = 6.', False, n=4,
           e='No. Multiply each digit by its place value first: 16 + 8 + 3 = 27.')),

      N('relation',
        'To change base ten to a lower base, divide again and again by the base and write the '
        'remainders. Read them from the last to the first: 17 = 21₈.',
        'b41d-conv-depuis-dix', F('17 to base eight', '17 ÷ 8 = 2 R1', '2 ÷ 8 = 0 R2',
                                  'read up: 21₈'),
        ('pas_a_pas', '236 to base five: 236 ÷ 5 = 47 R1; 47 ÷ 5 = 9 R2; 9 ÷ 5 = 1 R4; '
                      '1 ÷ 5 = 0 R1. Read up: 1421₅.'),
        ('visuel', 'Write the divisions in a column, remainders on the right. An arrow goes up '
                   'from the last remainder.'),
        Q('What is 13 in base three?', '111₃', '011₃', '13₃',
          e='13 ÷ 3 = 4 R1; 4 ÷ 3 = 1 R1; 1 ÷ 3 = 0 R1: 111₃.'),
        VE('To change 17 to base eight, we divide by 8.', True),
        T('17 ÷ 8 = 2 R1 and 2 ÷ 8 = 0 R2, so 17 = {{1}} in base eight.', '21'),
        Q('The remainders of 236 by 5 are 1, 2, 4, 1. What is 236 in base five?', '1421₅',
          '1241₅', '236₅', n=3, e='Read the remainders from the last to the first: 1421₅.'),
        Q('When do you stop dividing?', 'when the quotient is 0', 'when the remainder is 0',
          'after two divisions', n=4),
        VE('You read the remainders from the first one to the last one.', False, n=4,
           e='No. Read from the last remainder up to the first: 17 = 21₈.')),

      N('relation',
        'To change from one lower base to another, go through base ten. 125₆ to base seven: '
        '125₆ = 36 + 12 + 5 = 53, then 53 = 104₇.',
        'b41d-conv-deux-bases', F('125₆ to base seven', 'Step I: 125₆ = 53',
                                  'Step II: 53 ÷ 7 = 7 R4', '7 ÷ 7 = 1 R0; 1 ÷ 7 = 0 R1',
                                  'answer: 104₇'),
        ('analogie', 'Like going from one village to another by the main road: base ten is the '
                     'main road.'),
        ('pas_a_pas', '123₄ to base three: Step I, 123₄ = 27. Step II, 27 ÷ 3 = 9 R0, '
                      '9 ÷ 3 = 3 R0, 3 ÷ 3 = 1 R0, 1 ÷ 3 = 0 R1: 1000₃.'),
        Q('What is the first step to change 125₆ to base seven?', 'change 125₆ to base ten',
          'divide 125 by 7', 'add 6 and 7'),
        VE('123₄ changed to base three is 1000₃.', True,
           e='Yes. 123₄ = 27, and 27 = 1000₃.'),
        T('Step I: 125₆ = 36 + 12 + 5 = {{1}} in base ten.', '53'),
        Q('What is 125₆ in base seven?', '104₇', '125₇', '53₇', n=3,
          e='125₆ = 53, and 53 ÷ 7 = 7 R4, 7 ÷ 7 = 1 R0, 1 ÷ 7 = 0 R1: 104₇.'),
        VE('To change 125₆ to base seven, just change the little 6 into a 7.', False, n=4,
           e='No. The digits change too: 125₆ = 53 = 104₇.')),
      ),

    # ------------------------------------------------------- 17 November
    L(MA, 'Adding and subtracting in bases', NB, '2026-11-17',
      'Add and subtract in a base like in base ten, column by column, from the right. But we '
      'group by the base, not by ten. When a sum reaches the base, divide it by the base: '
      'write the remainder and carry 1. When we borrow, we borrow the base: in base eight, we '
      'borrow 8. Examples: 111₂ + 101₂ = 1100₂; 24₉ + 35₉ = 60₉; 632₈ − 547₈ = 63₈.',
      'b41d-plus-couv', ['carry', 'borrow', 'the base'],

      N('relation',
        'To add in a base, start from the right. When a column reaches the base, divide by the '
        'base: write the remainder, carry 1. 24₉ + 35₉: 4 + 5 = 9 = 1 R0, so 60₉.',
        'b41d-plus-retenue', F('24₉ + 35₉', '4 + 5 = 9 = 1 R0', 'write 0, carry 1',
                               '2 + 3 + 1 = 6', 'answer: 60₉'),
        ('simple', 'In base nine, 9 is a full group. You cannot write 9: you write 0 and carry '
                   '1, like 10 in base ten.'),
        ('pas_a_pas', '324₆ + 234₆: 4 + 4 = 8 = 1 R2; 2 + 3 + 1 = 6 = 1 R0; 3 + 2 + 1 = 6 = '
                      '1 R0; carry 1: 1002₆.'),
        Q('What is 24₉ + 35₉?', '60₉', '59₉', '61₉',
          e='4 + 5 = 9 = 1 R0: write 0, carry 1; 2 + 3 + 1 = 6. 59 is the base-ten answer.'),
        VE('In base nine, when a column makes 9, you write 0 and carry 1.', True),
        T('23₄ + 11₄: 3 + 1 = 4 = 1 R0, write 0, carry 1; 2 + 1 + 1 = 4. Answer: {{1}} in '
          'base four.', '100'),
        Q('What is 324₆ + 234₆?', '1002₆', '558₆', '552₆', n=3,
          e='Divide each sum by 6 and carry: 1002₆. 558 is the base-ten answer.'),
        Q('In 23₄ + 11₄, why is 34₄ wrong?', 'base four has no digit 4', 'it should be 43₄',
          'you must subtract', n=4),
        VE('In base six, 4 + 4 = 8, so we write 8.', False, n=4,
           e='No. 8 = 1 R2 in base six: write 2 and carry 1.')),

      N('relation',
        'In base two, 1 + 1 = 2 = 1 R0: write 0 and carry 1. So 111₂ + 101₂ = 1100₂.',
        'b41d-plus-binaire', F('111₂ + 101₂', '1 + 1 = 2: write 0, carry 1',
                               '1 + 0 + 1 = 2: write 0, carry 1',
                               '1 + 1 + 1 = 3: write 1, carry 1', 'answer: 1100₂'),
        ('simple', 'Base two only has 0 and 1. As soon as you get 2, it is a full group: carry '
                   'it.'),
        ('visuel', 'Check in base ten: 111₂ = 7 and 101₂ = 5. 7 + 5 = 12, and 12 = 1100₂.'),
        Q('What is 111₂ + 101₂?', '1100₂', '212₂', '0102₂',
          e='Carry each 2: 1100₂. 212 is base-ten adding, and 2 is not a digit in base two.'),
        VE('In base two, 1 + 1 = 10₂.', True, e='Yes. 2 = 1 R0: write 0, carry 1.'),
        T('111₂ + 101₂ = {{1}} in base two.', '1100'),
        Q('In base two, 1 + 1 + 1 = 3. What do you write and carry?', 'write 1, carry 1',
          'write 3, carry 0', 'write 0, carry 3', n=3, e='3 = 1 R1 in base two.'),
        VE('111₂ + 101₂ = 212₂.', False, n=4,
           e='No. 2 is not a digit in base two. Carry each 2: 1100₂.')),

      N('relation',
        'To subtract in a base, when a digit is too small, borrow 1 from the next column: it is '
        'worth the base, not ten. 632₈ − 547₈: 8 + 2 = 10, 10 − 7 = 3. Answer: 63₈.',
        'b41d-moins-emprunt', F('632₈ − 547₈', '2 − 7? borrow 8: 10 − 7 = 3',
                                '2 − 4? borrow 8: 10 − 4 = 6', '5 − 5 = 0', 'answer: 63₈'),
        ('analogie', 'In base eight, a bundle holds 8 sticks. When you open a bundle, you get 8 '
                     'sticks, not 10.'),
        ('visuel', 'Check in base ten: 632₈ = 410 and 547₈ = 359. 410 − 359 = 51, and '
                   '51 = 63₈.'),
        Q('What is 632₈ − 547₈?', '63₈', '85₈', '163₈',
          e='Borrow 8, not 10: 63₈. 85 is the base-ten answer.'),
        VE('In base eight, a borrowed 1 is worth 8.', True),
        T('56₇ − 34₇ = {{1}} in base seven.', '22'),
        Q('54₆ − 35₆: 4 − 5 cannot. After borrowing, what is the 4 worth?', '10 (6 + 4)',
          '14 (10 + 4)', '9 (5 + 4)', n=3, e='You borrow 6, not 10: 6 + 4 = 10.'),
        Q('What is 54₆ − 35₆?', '15₆', '19₆', '21₆', n=4,
          e='4 − 5? Borrow 6: 10 − 5 = 5. Then 4 − 3 = 1: 15₆. 19 is the base-ten answer.'),
        VE('In base nine, 76₉ − 48₉ = 28₉.', False, n=4,
           e='No. Borrow 9, not 10: 9 + 6 = 15, 15 − 8 = 7; 6 − 4 = 2. The answer is 27₉.')),

      N('relation',
        'To check a subtraction in a base, add the answer to the number you took away: '
        '212₄ − 103₄ = 103₄, because 103₄ + 103₄ = 212₄.',
        'b41d-moins-preuve', F('Check a subtraction', '212₄ − 103₄ = 103₄',
                               'check: 103₄ + 103₄', '= 212₄: it is right'),
        ('simple', 'Adding and subtracting undo each other, in every base.'),
        ('pas_a_pas', '103₄ + 103₄: 3 + 3 = 6 = 1 R2, write 2, carry 1; 0 + 0 + 1 = 1; '
                      '1 + 1 = 2. Answer: 212₄.'),
        Q('How do you check 212₄ − 103₄ = 103₄?', 'add 103₄ and 103₄', 'add 212₄ and 103₄',
          'take 103₄ from 103₄'),
        VE('212₄ − 103₄ = 103₄.', True),
        T('76₉ − 48₉ = 27₉, because 27₉ + 48₉ = {{1}} in base nine.', '76'),
        Q('In base four, 3 + 3 = 6. What do you write?', '2, and carry 1', '6, and carry 0',
          '12, and carry 0', n=3, e='6 = 1 R2 in base four: write 2, carry 1.'),
        VE('212₄ − 103₄ = 109₄.', False, n=4,
           e='No. 9 is not a digit in base four. Borrow 4, not 10: 103₄.')),
      ),

    # ------------------------------------------------------- 18 November
    L(MA, 'Multiplying and dividing in bases', NB, '2026-11-18',
      'To multiply in a base, multiply like in base ten, but divide each product by the base: '
      'write the remainder and carry the quotient. 15₉ × 6 = 103₉ and 43₆ × 25₆ = 2043₆. To '
      'divide in a base, start from the left; a remainder goes to the next digit as remainder '
      '× base + digit: 54₈ ÷ 4 = 13₈.',
      'b41d-fois-couv', ['multiply', 'divide', 'carry'],

      N('relation',
        'To multiply in a base, divide each product by the base: write the remainder and carry '
        'the quotient. 15₉ × 6: 5 × 6 = 30 = 3 R3, write 3, carry 3.',
        'b41d-fois-retenue', F('15₉ × 6', '5 × 6 = 30 = 3 R3', 'write 3, carry 3',
                               '1 × 6 + 3 = 9 = 1 R0', 'answer: 103₉'),
        ('pas_a_pas', '30 ÷ 9 = 3 R3: write the remainder 3, carry the quotient 3. Then '
                      '1 × 6 + 3 = 9 = 1 R0: write 0, carry 1. Answer: 103₉.'),
        ('visuel', 'Check in base ten: 15₉ = 14. 14 × 6 = 84, and 84 = 81 + 3 = 103₉.'),
        Q('What is 15₉ × 6?', '103₉', '90₉', '93₉',
          e='5 × 6 = 30 = 3 R3; 1 × 6 + 3 = 9 = 1 R0: 103₉. 90 is the base-ten answer.'),
        VE('In base nine, 30 = 3 R3: write 3 and carry 3.', True),
        T('In base nine, 30 ÷ 9 = 3 R{{1}}.', '3'),
        Q('In base eight, 3 × 4 = 12. What do you write and carry?', 'write 4, carry 1',
          'write 2, carry 1', 'write 12, carry 0', n=3, e='12 ÷ 8 = 1 R4: write 4, carry 1.'),
        VE('In base nine, 5 × 6 = 30, so we write 0 and carry 3.', False, n=4,
           e='No. That is carrying by ten. In base nine, 30 = 3 R3: write 3, carry 3.')),

      N('relation',
        'With two digits, multiply by each digit, then add the two lines in the base. '
        '43₆ × 25₆ = 343₆ + 1300₆ = 2043₆.',
        'b41d-fois-deux', F('43₆ × 25₆', '43₆ × 5 = 343₆', '43₆ × 2 = 130₆ → 1300₆',
                            '343₆ + 1300₆ = 2043₆'),
        ('pas_a_pas', '43₆ × 5: 3 × 5 = 15 = 2 R3; 4 × 5 + 2 = 22 = 3 R4: 343₆. 43₆ × 2: '
                      '3 × 2 = 6 = 1 R0; 4 × 2 + 1 = 9 = 1 R3: 130₆.'),
        ('visuel', 'Check in base ten: 43₆ = 27 and 25₆ = 17. 27 × 17 = 459, and '
                   '459 = 2043₆.'),
        Q('What is 43₆ × 25₆?', '2043₆', '1553₆', '1075₆',
          e='343₆ + 1300₆ = 2043₆. 1075 is the base-ten answer.'),
        VE('In base six, 3 × 5 = 15 = 2 R3.', True, e='Yes. 15 ÷ 6 = 2 R3.'),
        T('43₆ × 25₆ = {{1}} in base six.', '2043'),
        Q('What is 65₇ × 12₇?', '1143₇', '780₇', '1133₇', n=3,
          e='163₇ + 650₇ = 1143₇. 780 is the base-ten answer.'),
        VE('343₆ + 1300₆ = 1643₆.', False, n=4,
           e='No. 3 + 3 = 6 = 1 R0 in base six: write 0, carry 1. The answer is 2043₆.')),

      N('relation',
        'To divide in a base, start from the left. A remainder goes to the next digit as '
        'remainder × base + digit. 54₈ ÷ 4: 5 ÷ 4 = 1 R1; 1 × 8 + 4 = 12; 12 ÷ 4 = 3: 13₈.',
        'b41d-divise', F('54₈ ÷ 4', '5 ÷ 4 = 1 R1', '1 × 8 + 4 = 12', '12 ÷ 4 = 3',
                         'answer: 13₈'),
        ('simple', 'The remainder 1 in base eight is worth 8 units, not 10. So the next number '
                   'is 8 + 4 = 12, not 14.'),
        ('visuel', 'Check: 13₈ × 4. 3 × 4 = 12 = 1 R4; 1 × 4 + 1 = 5. You get back 54₈.'),
        Q('In 54₈ ÷ 4, 5 ÷ 4 = 1 R1. What do you divide next?', '12 (1 × 8 + 4)',
          '14 (1 × 10 + 4)', '4'),
        VE('54₈ ÷ 4 = 13₈.', True),
        T('54₈ ÷ 4: 1 × 8 + 4 = {{1}}, and 12 ÷ 4 = 3.', '12'),
        Q('How can you check 54₈ ÷ 4 = 13₈?', 'multiply 13₈ by 4', 'add 13₈ and 4',
          'divide 13₈ by 4', n=3),
        VE('In base eight, a remainder of 1 is worth 10 at the next digit.', False, n=4,
           e='No. In base eight it is worth 8: 1 × 8 + 4 = 12.')),
      ),

    # ------------------------------------------------------- 19 November
    L(MA, 'Modular arithmetic: adding and subtracting', MO, '2026-11-19',
      'Modular arithmetic is remainder arithmetic. The 7 days of the week make a clock in '
      'modulo 7: Monday 0, Tuesday 1, Wednesday 2, Thursday 3, Friday 4, Saturday 5, Sunday 6. '
      'To add days, count clockwise; to subtract, count anti-clockwise. With numbers, add or '
      'subtract normally, divide by the modulo and take the remainder: 8 + 9 = 17 = 2 R5, so '
      '5 mod 6.',
      'b41d-mod-couv', ['remainder', 'modulo', 'days of the week'],

      N('definition',
        'Modular arithmetic is remainder arithmetic. The 7 days of the week make a clock in '
        'modulo 7: Monday 0, Tuesday 1, Wednesday 2 … Sunday 6.',
        'b41d-mod-horloge', P('Clock of days', ('0', 'Monday'), ('2', 'Wednesday'),
                              ('5', 'Saturday'), ('6', 'Sunday')),
        ('analogie', 'Like the days of the week: after Sunday, Monday comes back. The clock '
                     'turns and starts again.'),
        ('visuel', 'A circle with 7 places: 0 Monday, 1 Tuesday, 2 Wednesday, 3 Thursday, '
                   '4 Friday, 5 Saturday, 6 Sunday.'),
        Q('What is another name for modular arithmetic?', 'remainder arithmetic',
          'place value arithmetic', 'base ten arithmetic'),
        VE('On the clock of days, Monday is 0.', True),
        T('The days of the week make a clock in modulo {{1}}.', '7'),
        Q('On the clock of days, which number is Friday?', '4', '5', '7', n=3),
        VE('On the clock of days, Sunday is 7.', False, n=4,
           e='No. Sunday is 6: the places go from 0 to 6, and 7 brings you back to Monday.')),

      N('relation',
        'When adding days, count clockwise. Monday + 6 days = Sunday. Wednesday + 10 days = '
        'Saturday: 2 + 10 = 12 = 1 R5, and 5 is Saturday.',
        'b41d-mod-jours-plus', F('Adding days', 'count clockwise', 'Monday + 6 days = Sunday',
                                 'Wednesday + 10 = Saturday'),
        ('pas_a_pas', 'Wednesday is 2. 2 + 10 = 12. 12 ÷ 7 = 1 R5. Place 5 is Saturday.'),
        ('simple', 'Each 7 days is one full turn: you come back to the same day.'),
        Q('What is Monday + 6 days?', 'Sunday', 'Saturday', 'Monday'),
        VE('Wednesday + 10 days = Saturday.', True),
        T('Wednesday is 2. 2 + 10 = 12, and 12 ÷ 7 = 1 R{{1}}.', '5'),
        Q('Which way do you count when you add days?', 'clockwise', 'anti-clockwise',
          'from the centre', n=3),
        Q('What is Friday + 7 days?', 'Friday', 'Thursday', 'Saturday', n=4,
          e='7 days is one full turn: you come back to Friday.'),
        VE('Monday + 6 days = Saturday.', False, n=4,
           e='No. Monday is 0; 0 + 6 = 6, and 6 is Sunday.')),

      N('relation',
        'When subtracting days, count anti-clockwise. Tuesday − 3 days = Saturday. Saturday − 7 '
        'days = Saturday: 7 days is one full turn.',
        'b41d-mod-jours-moins', F('Subtracting days', 'count anti-clockwise',
                                  'Tuesday − 3 days = Saturday', 'Saturday − 7 = Saturday'),
        ('pas_a_pas', 'From Tuesday, go back 3: Monday, Sunday, Saturday.'),
        ('analogie', 'Like walking back around the clock: one step back for each day.'),
        Q('What is Tuesday − 3 days?', 'Saturday', 'Friday', 'Sunday'),
        VE('Saturday − 7 days = Saturday.', True),
        T('When we subtract days, we count {{1}}.', 'anti-clockwise'),
        Q('From Tuesday, going back one day, which day do you reach?', 'Monday', 'Wednesday',
          'Saturday', n=3),
        VE('When we subtract days, we count clockwise.', False, n=4,
           e='No. We count anti-clockwise when we subtract.')),

      N('relation',
        'To add or subtract in a modulo, work normally, divide the answer by the modulo and take '
        'the remainder. 8 + 9 = 17, 17 ÷ 6 = 2 R5: 5 mod 6.',
        'b41d-mod-plus-moins', F('8 + 9 in mod 6', '8 + 9 = 17', '17 ÷ 6 = 2 R5',
                                 'answer: 5 mod 6'),
        ('simple', 'The answer is the remainder, not the quotient. It is always smaller than '
                   'the modulo.'),
        ('pas_a_pas', '36 − 9 in mod 6: 36 − 9 = 27; 27 ÷ 6 = 4 R3. The answer is 3 mod 6.'),
        Q('What is 8 + 9 in mod 6?', '5', '2', '17', e='17 ÷ 6 = 2 R5: take the remainder, 5.'),
        VE('3 + 4 in mod 12 is 7.', True, e='Yes. 7 is smaller than 12: 7 ÷ 12 = 0 R7.'),
        T('36 − 9 = 27 and 27 ÷ 6 = 4 R3, so 36 − 9 = {{1}} mod 6.', '3'),
        Q('What is 19 − 11 in mod 8?', '0', '1', '8', n=3,
          e='19 − 11 = 8; 8 ÷ 8 = 1 R0: the answer is 0 mod 8.'),
        Q('In mod 6, which answer is not possible?', '6', '5', '0', n=4,
          e='The remainder is always smaller than 6: 0, 1, 2, 3, 4 or 5.'),
        VE('36 − 9 in mod 6 is 4.', False, n=4,
           e='No. 4 is the quotient. Take the remainder: 27 ÷ 6 = 4 R3, so 3 mod 6.')),
      ),

    # ------------------------------------------------------- 20 November
    L(MA, 'Multiplying and dividing in modulo', MO, '2026-11-20',
      'To multiply in a modulo, multiply normally, divide the product by the modulo and take '
      'the remainder: 7 × 5 = 35 = 5 R5, so 5 mod 6. To divide in a modulo, divide normally, '
      'then divide the quotient by the modulo and take the remainder: 144 ÷ 12 = 12, '
      '12 ÷ 5 = 2 R2, so 2 mod 5.',
      'b41d-modx-couv', ['product', 'quotient', 'modulo'],

      N('relation',
        'To multiply in a modulo, multiply normally, divide the product by the modulo and take '
        'the remainder. 7 × 5 = 35, 35 ÷ 6 = 5 R5: 5 mod 6.',
        'b41d-modx-fois', F('7 × 5 in mod 6', '7 × 5 = 35', '35 ÷ 6 = 5 R5',
                            'answer: 5 mod 6'),
        ('pas_a_pas', '43 × 12 in mod 5: 43 × 12 = 516. 516 ÷ 5 = 103 R1. The answer is '
                      '1 mod 5.'),
        ('simple', 'Same rule as adding: do the sum, then keep only the remainder.'),
        Q('What is 7 × 5 in mod 6?', '5', '35', '6', e='35 ÷ 6 = 5 R5: the remainder is 5.'),
        VE('43 × 12 = 516.', True),
        T('516 ÷ 5 = 103 R1, so 43 × 12 = {{1}} mod 5.', '1'),
        Q('What is 43 × 12 in mod 5?', '1', '103', '516', n=3,
          e='516 ÷ 5 = 103 R1: the answer is the remainder, 1.'),
        VE('43 × 12 in mod 5 is 103.', False, n=4,
           e='No. 103 is the quotient. Take the remainder: 516 ÷ 5 = 103 R1, so 1 mod 5.')),

      N('relation',
        'To divide in a modulo, divide normally, then divide the quotient by the modulo and take '
        'the remainder. 144 ÷ 12 = 12, 12 ÷ 5 = 2 R2: 2 mod 5.',
        'b41d-modx-divise', F('144 ÷ 12 in mod 5', '144 ÷ 12 = 12', '12 ÷ 5 = 2 R2',
                              'answer: 2 mod 5'),
        ('pas_a_pas', '24 ÷ 6 in mod 4: 24 ÷ 6 = 4; 4 ÷ 4 = 1 R0. The answer is 0 mod 4.'),
        ('simple', 'Two divisions: first the normal one, then by the modulo. Keep the last '
                   'remainder.'),
        Q('What is 24 ÷ 6 in mod 4?', '0', '1', '4', e='24 ÷ 6 = 4; 4 ÷ 4 = 1 R0: 0 mod 4.'),
        VE('144 ÷ 12 in mod 5 is 2.', True, e='Yes. 144 ÷ 12 = 12, and 12 ÷ 5 = 2 R2.'),
        T('24 ÷ 6 = 4, and 4 ÷ 4 = 1 R0, so 24 ÷ 6 = {{1}} mod 4.', '0'),
        Q('In 144 ÷ 12 in mod 5, what do you divide by 5?', 'the quotient 12',
          'the number 144', 'the number 5', n=3),
        VE('24 ÷ 6 in mod 4 is 1.', False, n=4,
           e='No. 1 is the quotient of 4 ÷ 4. The remainder is 0: 0 mod 4.')),
      ),
]
