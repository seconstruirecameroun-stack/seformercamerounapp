# -*- coding: utf-8 -*-
# KLEIN, mathematics exercise book (in English), 27 November to 2 December
# 2026, and his workbook pages 64 to 71 (Exercise 6.4 and the Monthly
# Evaluation) — four lessons on money. Loaded by lecons-klein-cahier-dec02.py.
#
# THE HOMEWORK AND THE EVALUATION. Exercise 6.4 is half done and the Monthly
# Evaluation is blank: the lessons train exactly what they ask, with the
# same kind of numbers, and some of their own questions.
#
# HIS MISTAKES, TRAINED HERE (from his workbook and his corrected exercises):
#   - columns not lined up: apple 250 + watermelon 1300 written 3850 instead
#     of 1550; cup 125 read as 1250, so 2750 instead of 1625;
#   - the change worked out with an addition (2000 + 2750) instead of a
#     subtraction: balance = amount given − bill;
#   - gain: selling price and cost price swapped (marked 1/2).
#
# Every sum was worked out by hand before being written here.

MA = 'Mathématiques'
CH = 'Money'

LECONS = [
    # ------------------------------------------------------- 27 November
    L(MA, 'Bills: adding what we buy', CH, '2026-11-27',
      'A bill is the total amount of money spent to buy goods or to pay for a service. To find '
      'a bill, we write the items and their prices in a column, units under units, tens under '
      'tens, hundreds under hundreds, and we add. If we buy many of the same item, we multiply '
      'the price by the number of items.',
      'k02-bill-couv', ['items', 'prices', 'bill'],

      N('definition',
        'A bill is the total amount of money spent to buy goods or to pay for a service.',
        'k02-bill-def', F('A bill', 'the total amount', 'spent to buy goods', 'or pay a service'),
        ('simple', 'You buy many things: the bill is what they cost all together.'),
        ('visuel', 'A shopkeeper writes pen, pencil, ruler, then the total at the bottom.'),
        Q('What is a bill?', 'the total money spent', 'the money given back',
          'the price of one item'),
        V('To find a bill, we add the prices of the items.', True),
        T('A bill is the {{1}} amount of money spent.', 'total'),
        Q('Pens for 300 frs, a pencil for 50 frs and a ruler for 200 frs. What is the bill?',
          '550 frs', '505 frs', '350 frs', n=3),
        V('A bill is the money the shopkeeper gives back to you.', False, n=4,
          e='No. That is the balance, or change. The bill is the total you spend.')),

      N('relation',
        'To add prices, we put them in a column: units under units, tens under tens, hundreds '
        'under hundreds. 250 + 1300 = 1550.',
        'k02-bill-colonne', F('Line up the columns', '   250', '+ 1300', '= 1550'),
        ('pas_a_pas', 'Write 1300. Under it write 250, with the 0 under the 0. Add the units, '
                      'then the tens, then the hundreds, then the thousands: 1550.'),
        ('simple', 'If the columns are not straight, the answer is wrong, even if you add well.'),
        Q('An apple costs 250 frs and a watermelon 1300 frs. How much for both?', '1550 frs',
          '3850 frs', '1300 frs'),
        V('When we add, the units must be under the units.', True),
        T('250 + 1300 = {{1}}', '1550'),
        T('A cup costs 125 frs and a bucket 1500 frs. Together: {{1}} frs.', '1625', n=3),
        Q('Which mistake gives 3850 for 250 + 1300?', 'the columns are not lined up',
          'he multiplied the prices', 'he took one price away', n=4),
        V('125 + 1500 = 2750.', False, n=4,
          e='No. Put 125 under the last three digits of 1500: 125 + 1500 = 1625.')),

      N('relation',
        'A bill of several items: a pen 200, a pencil 50, a book 200 and a ruler 100 give 550 frs. '
        'A ruler 200, an exercise book 500 and a chair 5300 give 6000 frs.',
        'k02-bill-liste', F('Add them all', 'pen 200 + pencil 50', 'book 200 + ruler 100',
                             'bill = 550 frs'),
        ('pas_a_pas', 'Add two prices, then add the next one to your answer, and so on: '
                      '200 + 50 = 250, + 200 = 450, + 100 = 550.'),
        ('simple', 'Take the prices one by one, and keep the total as you go.'),
        Q('A pen 200, a pencil 50, a book 200 and a ruler 100. What is the bill?', '550 frs',
          '450 frs', '650 frs'),
        V('A ruler 200, an exercise book 500 and a chair 5300 cost 6000 frs.', True),
        T('200 + 50 + 200 + 100 = {{1}}', '550'),
        T('An orange 100 frs and a bottle of juice 650 frs: the bill is {{1}} frs.', '750', n=3),
        Q('Sandwich 125, biscuits 250, a ruler 100. What is the bill?', '475 frs', '375 frs',
          '575 frs', n=4),
        V('The bill for a ruler 200 and an exercise book 500 is 750 frs.', False, n=4,
          e='No. 200 + 500 = 700 frs.')),

      N('relation',
        'For many of the same item, we multiply: 3 pens at 200 frs cost 3 × 200 = 600 frs; 12 '
        'eggs at 60 frs cost 720 frs.',
        'k02-bill-fois', F('Many of the same', '3 pens × 200 = 600', '2 sugar × 450 = 900',
                            '12 eggs × 60 = 720'),
        ('pas_a_pas', 'Count how many you buy. Multiply that number by the price of one.'),
        ('simple', 'Three pens at 200 is 200 + 200 + 200 = 600: multiplying is faster.'),
        Q('Three pens at 200 frs each. What do they cost?', '600 frs', '203 frs', '400 frs'),
        V('2 packets of sugar at 450 frs each cost 900 frs.', True),
        T('3 × 200 = {{1}}', '600'),
        T('12 eggs at 60 frs each cost {{1}} frs.', '720', n=3),
        Q('4 yoghurts at 250 frs each cost…', '1000 frs', '254 frs', '750 frs', n=4),
        Q('6 cups of egussi at 250 frs a cup cost…', '1500 frs', '256 frs', '1250 frs', n=4),
        V('4 exercise books at 1000 frs each cost 1004 frs.', False, n=4,
          e='No. 4 × 1000 = 4000 frs.')),
      ),

    # ------------------------------------------------------- 30 November
    L(MA, 'Balance: the change we get back', CH, '2026-11-30',
      'The balance, or change, is the money we get back after paying. Balance = Amount − Bill: '
      'we take the bill away from the money we gave. If you buy a biscuit for 300 frs and '
      'popcorn for 250 frs and give 1000 frs, the bill is 550 frs and the balance is 450 frs.',
      'k02-balance-couv', ['amount', 'bill', 'balance'],

      N('definition',
        'The balance, or change, is the money we get back. Balance = Amount − Bill.',
        'k02-balance-def', F('The balance', 'the change we get back', 'Amount − Bill'),
        ('simple', 'You give more than the price: the shopkeeper gives you the rest.'),
        ('visuel', 'A child gives 1000 frs, buys for 550 frs, and gets 450 frs back.'),
        Q('How do we find the balance?', 'Amount − Bill', 'Amount + Bill', 'Bill × 2'),
        V('The balance is the money we get back.', True),
        T('Balance = Amount {{1}} Bill. (write the sign: plus or minus)', 'minus'),
        Q('Another word for balance is…', 'change', 'bill', 'price', n=3),
        V('To find the change, we add the money given and the bill.', False, n=4,
          e='No. We take the bill away: Balance = Amount − Bill.')),

      N('relation',
        'Biscuit 300 frs and popcorn 250 frs: the bill is 550 frs. With 1000 frs, the balance is '
        '1000 − 550 = 450 frs.',
        'k02-balance-exemple', F('Bill, then balance', '300 + 250 = 550', '1000 − 550 = 450'),
        ('pas_a_pas', 'First find the bill by adding. Then take the bill away from the money '
                      'given.'),
        ('simple', 'Two steps: add, then take away.'),
        Q('You give 1000 frs for a bill of 550 frs. What is your change?', '450 frs', '1550 frs',
          '550 frs'),
        V('First we find the bill, then the balance.', True),
        T('1000 − 550 = {{1}}', '450'),
        C('Put the steps in order.', 'add the prices', 'find the bill',
          'take the bill away from the amount'),
        Q('A cup 125 and a bucket 1500, paid with 2000 frs. What is the change?', '375 frs',
          '4750 frs', '1625 frs', n=4),
        V('With 2000 frs and a bill of 1625 frs, the change is 3625 frs.', False, n=4,
          e='No. 3625 is an addition. The change is 2000 − 1625 = 375 frs.')),

      N('relation',
        'Check your change: it is always LESS than the money you gave. A change bigger than the '
        'money given means you added instead of taking away.',
        'k02-balance-verifier', F('Check your answer', 'change < money given',
                                  'bigger? you added!'),
        ('simple', 'The shopkeeper never gives back more than you gave.'),
        ('pas_a_pas', 'Look at your answer. Is it smaller than the money given? Good. Is it '
                      'bigger? Do a subtraction instead.'),
        Q('Ngongang gave 2000 frs. Which change can be right?', '375 frs', '4750 frs',
          '2750 frs'),
        V('The change is always less than the money given.', True),
        T('Ngwen took 2000 frs and spent 1375 frs. She took back {{1}} frs.', '625'),
        Q('Seraphine took 10000 frs and spent 4750 frs. What balance did she bring home?',
          '5250 frs', '14750 frs', '6250 frs', n=3),
        Q('A house girl took 1000 frs and spent 825 frs. Her balance is…', '175 frs',
          '1825 frs', '275 frs', n=4),
        V('If you spend 750 frs from 1000 frs, your change is 1750 frs.', False, n=4,
          e='No. 1750 is bigger than 1000: it cannot be change. 1000 − 750 = 250 frs.')),

      N('relation',
        'How many can we buy? With 1000 frs, we can buy 10 rulers at 100 frs, or 5 rulers at '
        '200 frs.',
        'k02-balance-combien', F('How many?', '1000 ÷ 100 = 10', '1000 ÷ 200 = 5'),
        ('pas_a_pas', 'Count by the price until you reach the money: 200, 400, 600, 800, '
                      '1000. That is 5 rulers.'),
        ('simple', 'Share the money by the price of one item.'),
        Q('Rulers cost 100 frs. How many rulers can Mandeng buy with 1000 frs?', '10', '100',
          '900'),
        V('With 1000 frs, you can buy 5 rulers at 200 frs each.', True),
        T('1000 ÷ 200 = {{1}}', '5'),
        Q('Oranges cost 100 frs. How many oranges for 500 frs?', '5', '50', '400', n=3),
        V('With 1000 frs, you can buy 2 rulers at 100 frs.', False, n=4,
          e='No. 100 fits ten times in 1000: you can buy 10 rulers.')),
      ),

    L(MA, 'Reading a price list', CH, '2026-11-30',
      'A price list shows items and their prices. We can find the most expensive item, which '
      'has the biggest price, and the cheapest, which has the smallest. We can arrange the '
      'prices in ascending order, from the smallest to the largest, and find how much more one '
      'item costs than another by taking away.',
      'k02-liste-couv', ['most expensive', 'cheapest', 'ascending'],

      N('relation',
        'The most expensive item has the biggest price; the cheapest has the smallest. A chair '
        'at 5300 frs is the most expensive, an orange at 100 frs the cheapest.',
        'k02-liste-cher', P('In the list', ('most expensive', 'chair 5300'),
                            ('cheapest', 'orange 100')),
        ('simple', 'Expensive costs a lot; cheap costs little.'),
        ('visuel', 'A chair, a bucket, a bottle of juice, a ruler and an orange in a row.'),
        Q('Chair 5300, bucket 1050, juice 650, orange 100. Which is the most expensive?',
          'the chair', 'the bucket', 'the orange'),
        V('In that list, the orange is the cheapest item.', True),
        T('The cheapest item has the {{1}} price.', 'smallest'),
        Q('Which is cheaper: a pen at 200 frs or a pencil at 50 frs?', 'the pencil', 'the pen',
          n=3),
        V('The most expensive item has the smallest price.', False, n=4,
          e='No. The most expensive item has the biggest price.')),

      N('relation',
        'Ascending order goes from the smallest to the largest: 100, 200, 500, 650, 1050, 5300.',
        'k02-liste-ordre', F('Ascending order', 'smallest first', '100, 200, 500',
                             '650, 1050, 5300'),
        ('simple', 'Ascending means going up, like climbing stairs.'),
        ('pas_a_pas', 'Find the smallest price and write it. Cross it out. Find the next '
                      'smallest, and so on.'),
        Q('What does ascending order mean?', 'from the smallest to the largest',
          'from the largest to the smallest', 'in any order'),
        V('100, 200, 500, 650 is in ascending order.', True),
        T('In ascending order, the smallest number comes {{1}}.', 'first'),
        C('Put the prices in ascending order.', '100', '650', '1050', '5300'),
        Q('Which list is in ascending order?', '50, 100, 200, 250', '250, 200, 100, 50',
          '100, 50, 250, 200', n=4),
        V('5300, 1050, 650 is in ascending order.', False, n=4,
          e='No. It goes down: that is descending order.')),

      N('relation',
        'How much more expensive? We take away: a bucket at 1050 frs is 1050 − 650 = 400 frs more '
        'expensive than a bottle of juice at 650 frs.',
        'k02-liste-plus', F('How much more?', 'big price − small price', '1050 − 650 = 400'),
        ('pas_a_pas', 'Take the bigger price, take away the smaller one: the answer is the '
                      'difference.'),
        ('simple', 'How much more means: what is the difference?'),
        Q('A bucket costs 1050 frs and a juice 650 frs. How much more is the bucket?', '400 frs',
          '1700 frs', '650 frs'),
        V('To find how much more expensive, we take away.', True),
        T('1050 − 650 = {{1}}', '400'),
        Q('A chair 5300 frs and an exercise book 500 frs. How much more is the chair?',
          '4800 frs', '5800 frs', '5300 frs', n=3),
        V('A bucket at 1050 frs is 1700 frs more expensive than a juice at 650 frs.', False, n=4,
          e='No. 1700 is the sum. The difference is 1050 − 650 = 400 frs.')),
      ),

    # ----------------------------------------------------- 1–2 December
    L(MA, 'Gain and loss', CH, '2026-12-01',
      'Gain, or profit, is when the selling price (SP) is more than the cost price (CP): '
      'Gain = SP − CP. Loss, or deficit, is when the cost price is greater than the selling '
      'price: Loss = CP − SP. A radio bought for 3500 frs and sold for 4000 frs gives a gain of '
      '500 frs; a bag bought for 9000 frs and sold for 8525 frs gives a loss of 475 frs.',
      'k02-gain-couv', ['cost price', 'selling price', 'gain or loss'],

      N('definition',
        'The cost price (CP) is what the seller paid. The selling price (SP) is what the buyer '
        'pays him.',
        'k02-gain-prix', P('Two prices', ('cost price', 'what I paid'),
                           ('selling price', 'what I sell for')),
        ('simple', 'You buy oranges at the market: that is the cost price. You sell them: that '
                   'is the selling price.'),
        ('pas_a_pas', 'Read the problem: the word costs or buys gives the cost price; the word '
                      'sells or sold gives the selling price.'),
        Q('A bag of oranges costs 7500 frs and is sold for 10000 frs. What is the cost price?',
          '7500 frs', '10000 frs', '2500 frs'),
        V('The selling price is the money the seller gets when he sells.', True),
        T('SP means selling {{1}}.', 'price'),
        Q('In that problem, what is the selling price?', '10000 frs', '7500 frs', '2500 frs',
          n=3),
        V('The cost price is the money the seller gets from the buyer.', False, n=4,
          e='No. That is the selling price. The cost price is what the seller paid.')),

      N('relation',
        'Gain is when the selling price is more than the cost price: Gain = SP − CP. A radio: '
        'SP 4000 frs, CP 3500 frs, gain 500 frs.',
        'k02-gain-gain', F('Gain or profit', 'SP is more than CP', 'Gain = SP − CP',
                           '4000 − 3500 = 500'),
        ('simple', 'You sell for more than you paid: you win money.'),
        ('pas_a_pas', 'Find SP and CP first. Write SP on top, CP below, and take away.'),
        Q('A radio is bought for 3500 frs and sold for 4000 frs. What is the gain?', '500 frs',
          '7500 frs', '3500 frs'),
        V('Gain = SP − CP.', True),
        T('A bag of oranges costs 7500 frs and is sold for 10000 frs. The profit is {{1}} frs.',
          '2500'),
        Q('Bought for 1500 frs, sold for 2000 frs. What is the profit?', '500 frs', '3500 frs',
          '1500 frs', n=3),
        Q('Which line is right for the bag of oranges?', 'SP 10000, CP 7500, gain 2500',
          'SP 7500, CP 10000, gain 2500', 'SP 7500, CP 10000, gain 17500', n=4),
        V('There is a gain when the cost price is more than the selling price.', False, n=4,
          e='No. Then it is a loss. A gain is when SP is more than CP.')),

      N('relation',
        'Loss is when the cost price is greater than the selling price: Loss = CP − SP. A bag: '
        'CP 9000 frs, SP 8525 frs, loss 475 frs.',
        'k02-gain-perte', F('Loss or deficit', 'CP is more than SP', 'Loss = CP − SP',
                            '9000 − 8525 = 475'),
        ('simple', 'You sell for less than you paid: you lose money.'),
        ('pas_a_pas', 'Put CP on top, SP below, and take away. 9000 − 8525 = 475.'),
        Q('A man buys a bag for 9000 frs and sells it for 8525 frs. What is the loss?', '475 frs',
          '17525 frs', '525 frs'),
        V('Loss = CP − SP.', True),
        T('A woman buys kola nuts for 8000 frs and sells them for 7500 frs. Her loss is {{1}} frs.',
          '500'),
        Q('Another word for loss is…', 'deficit', 'profit', 'bill', n=3),
        Q('Bought for 2000 frs, sold for 1500 frs. Is it a gain or a loss?', 'a loss of 500 frs',
          'a gain of 500 frs', 'a loss of 3500 frs', n=4),
        V('Another word for gain is deficit.', False, n=4,
          e='No. Another word for gain is profit; deficit means loss.')),
      ),
]
