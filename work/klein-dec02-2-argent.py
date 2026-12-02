# -*- coding: utf-8 -*-
# KLEIN, money in English — nine small steps, one idea each. Loaded by
# lecons-klein-cahier-dec02.py. Replaces the four first lessons
# (klein-dec02-1-maths.py), which KLEIN had not started (no answer recorded).
#
# THE FATHER ASKED: FINER, CLEARER. Each step teaches one gesture only, from the
# market words to gain and loss, and every notion has a help sentence in French
# (« En français : … ») so that KLEIN understands the rule, then answers in
# English as at school.
#
# Same sources and same targets as before: his exercise book (27 Nov to 2 Dec),
# his workbook pages 64 to 71 (Exercise 6.4, Monthly Evaluation), and his three
# mistakes — crooked columns, change worked out with an addition, selling price
# and cost price swapped. Every sum was worked out by hand.

MA = 'Mathématiques'
CH = 'Money'

LECONS = [
    L(MA, 'Money 1: the words of the market', CH, '2026-11-27',
      'At the market we use a few words. An item is a thing we buy; its price is what it '
      'costs; the bill is the total we pay. The amount is the money we give, and the change, '
      'or balance, is the money we get back.',
      'k03-mots-couv', ['item', 'price', 'bill', 'change'],

      N('definition',
        'An item is a thing we buy. Its price is how much it costs. The bill is the total we pay '
        'for all the items.',
        'k03-mots-item', F('Market words', 'item: a thing we buy', 'price: what it costs',
                           'bill: the total we pay'),
        ('simple', 'A pen is an item. 200 frs is its price. Pen + ruler together make the bill.'),
        ('simple', 'En français : l’article, c’est ce qu’on achète ; le prix, ce qu’il coûte ; la '
                   'facture, le total à payer.'),
        Q('A pen, a ruler and an apple are…', 'items', 'prices', 'bills'),
        V('The price tells how much an item costs.', True),
        T('The {{1}} is the total we pay.', 'bill'),
        A('Match each word with its meaning.', ('item', 'a thing we buy'),
          ('price', 'what it costs'), ('bill', 'the total we pay')),
        V('The bill is the price of only one item.', False, n=4,
          e='No. The bill is the total of all the items.')),

      N('definition',
        'The amount is the money we give to the seller. The change, or balance, is the money he '
        'gives back to us.',
        'k03-mots-monnaie', F('More words', 'amount: money we give', 'change: money back',
                              'balance = change'),
        ('simple', 'You give 1000 frs: that is the amount. The seller gives you 450 frs back: '
                   'that is the change.'),
        ('simple', 'En français : le montant, c’est l’argent que tu donnes ; la monnaie, c’est ce '
                   'que le vendeur te rend.'),
        Q('You give 1000 frs to the seller. 1000 frs is the…', 'amount', 'bill', 'price'),
        V('Change and balance mean the same thing.', True),
        T('The money we get back is the {{1}}.', 'change'),
        Q('The seller gives you back 450 frs. This is your…', 'change', 'bill', 'price', n=3),
        V('The change is the money we give to the seller.', False, n=4,
          e='No. That is the amount. The change is the money we get back.')),
      ),

    L(MA, 'Money 2: putting numbers in columns', CH, '2026-11-27',
      'Before adding prices, we write them in columns, from the right: units under units, tens '
      'under tens, hundreds under hundreds, thousands under thousands. If the columns are '
      'crooked, the answer is wrong even if we add well.',
      'k03-col-couv', ['units', 'tens', 'hundreds'],

      N('relation',
        'To add, we write the numbers from the right: units under units, tens under tens, '
        'hundreds under hundreds.',
        'k03-col-regle', F('Line up from the right', 'th  h  t  u', ' 1  3  0  0',
                           '    2  5  0'),
        ('pas_a_pas', 'Write the big number. Under it, write the small one so that its last '
                      'digit is under the last digit of the big one.'),
        ('simple', 'En français : on aligne à droite, les unités sous les unités, les dizaines '
                   'sous les dizaines.'),
        Q('In 1300 + 250, the 0 of 250 goes under…', 'the last 0 of 1300', 'the 1 of 1300',
          'the 3 of 1300'),
        V('Units go under units.', True),
        T('In 250, the digit 0 is in the {{1}} column.', 'units'),
        Q('In 1300 + 250, the 5 of 250 goes under…', 'a 0 of 1300, in the tens',
          'the 3 of 1300', 'the 1 of 1300', n=3),
        V('We line the numbers up from the left.', False, n=4,
          e='No. We line them up from the right: units under units.')),

      N('relation',
        'Crooked columns give a wrong answer: 250 placed under the left of 1300 gives 3800, '
        'instead of 1550.',
        'k03-col-faute', F('A crooked column', '1300 + 250', 'crooked: 3800 ✗',
                           'straight: 1550 ✓'),
        ('simple', 'The numbers were right, only their places were wrong.'),
        ('simple', 'En français : si les colonnes sont tordues, le résultat est faux, même si tu '
                   'additionnes bien.'),
        Q('Why is 1300 + 250 = 3800 wrong?', 'the columns were not lined up',
          '1300 is too big', 'we must multiply'),
        V('Crooked columns can give a wrong answer.', True),
        T('Lined up well, 1300 + 250 = {{1}}', '1550'),
        Q('The digit 1 of 125 is in which column?', 'hundreds', 'units', 'thousands', n=3),
        V('125 + 1500 = 2750.', False, n=4,
          e='No. 125 was moved one column to the left. Lined up: 125 + 1500 = 1625.')),
      ),

    L(MA, 'Money 3: adding two prices', CH, '2026-11-27',
      'We add column by column, starting with the units on the right: 200 + 500 = 700, '
      '250 + 1300 = 1550. When a column makes 10 or more, we write its units and carry 1 to the '
      'next column: 275 + 150 = 425.',
      'k03-add-couv', ['units first', 'carry 1'],

      N('relation',
        'We add column by column, starting with the units on the right: 200 + 500 = 700 and '
        '250 + 1300 = 1550.',
        'k03-add-simple', F('Add from the right', '1 units', '2 tens', '3 hundreds',
                            '4 thousands'),
        ('pas_a_pas', '250 + 1300: units 0 + 0 = 0, tens 5 + 0 = 5, hundreds 2 + 3 = 5, '
                      'thousands 1. The answer is 1550.'),
        ('simple', 'En français : on additionne colonne par colonne, en commençant par les '
                   'unités, à droite.'),
        Q('Where do we start adding?', 'with the units', 'with the thousands', 'in the middle'),
        V('200 + 500 = 700.', True),
        T('300 + 250 = {{1}}', '550'),
        T('An apple 250 frs and a watermelon 1300 frs cost {{1}} frs together.', '1550', n=3),
        Q('A ruler 200 frs and an exercise book 500 frs cost…', '700 frs', '300 frs',
          '2500 frs', n=4),
        V('300 + 400 = 800.', False, n=4, e='No. 300 + 400 = 700.')),

      N('relation',
        'When a column makes 10 or more, we write its units and carry 1 to the next column: '
        '275 + 150 = 425.',
        'k03-add-retenue', F('Carrying', 'units: 5 + 0 = 5', 'tens: 7 + 5 = 12',
                             'write 2, carry 1', 'hundreds: 2 + 1 + 1 = 4'),
        ('pas_a_pas', 'Tens: 7 + 5 = 12. Write the 2, put a small 1 above the hundreds. Then '
                      'hundreds: 2 + 1 + the carried 1 = 4. Answer: 425.'),
        ('simple', 'En français : quand une colonne fait 10 ou plus, on écrit les unités et on '
                   'retient 1 dans la colonne suivante.'),
        Q('In 275 + 150, the tens make 12. What do we write?', '2, and we carry 1', '12',
          '1, and we carry 2'),
        V('275 + 150 = 425.', True),
        T('125 + 250 = {{1}}', '375'),
        T('650 + 1050 = {{1}}', '1700', n=3),
        Q('An orange 100 frs and a juice 650 frs cost…', '750 frs', '650 frs', '1650 frs', n=4),
        V('When a column makes 12, we write 12 in that column.', False, n=4,
          e='No. We write 2 and carry 1 to the next column.')),
      ),

    L(MA, 'Money 4: a bill of many items', CH, '2026-11-27',
      'For a bill of many items, we add the prices one by one: 200 + 50 = 250, + 200 = 450, '
      '+ 100 = 550. For many of the same item, we add the price many times, or we multiply: '
      '3 pens at 200 frs cost 3 × 200 = 600 frs.',
      'k03-plus-couv', ['one by one', '3 × 200'],

      N('relation',
        'For a bill of many items, we add the prices one by one: 200 + 50 = 250, then + 200 = '
        '450, then + 100 = 550.',
        'k03-plus-liste', F('One by one', '200 + 50 = 250', '250 + 200 = 450',
                            '450 + 100 = 550'),
        ('pas_a_pas', 'Add the first two prices. Keep the answer. Add the next price to it. Go '
                      'on until the last price.'),
        ('simple', 'En français : pour plusieurs articles, on ajoute les prix un par un, en '
                   'gardant le total.'),
        Q('A pen 200, a pencil 50, a book 200, a ruler 100. What is the bill?', '550 frs',
          '450 frs', '650 frs'),
        V('We can add the prices one by one.', True),
        T('200 + 50 + 200 = {{1}}', '450'),
        Q('A ruler 200, an exercise book 500, a chair 5300. The bill is…', '6000 frs',
          '5500 frs', '6500 frs', n=3),
        Q('Sandwich 125, biscuits 250, a ruler 100. The bill is…', '475 frs', '375 frs',
          '575 frs', n=4),
        V('To find a bill, we take one price away from another.', False, n=4,
          e='No. A bill is an addition of all the prices.')),

      N('relation',
        'For many of the same item, we add the price many times, or we multiply: 200 + 200 + 200 '
        '= 3 × 200 = 600 frs.',
        'k03-plus-fois', F('Same item, many times', '200 + 200 + 200', '= 3 × 200',
                           '= 600 frs'),
        ('pas_a_pas', 'Count how many you buy. Multiply that number by the price of one.'),
        ('simple', 'En français : trois stylos à 200, c’est 200 + 200 + 200, ou 3 fois 200 : '
                   '600 F.'),
        Q('Three pens at 200 frs each cost…', '600 frs', '203 frs', '400 frs'),
        V('2 packets of sugar at 450 frs each cost 900 frs.', True),
        T('3 × 200 = {{1}}', '600'),
        T('12 eggs at 60 frs each cost {{1}} frs.', '720', n=3),
        Q('4 yoghurts at 250 frs each cost…', '1000 frs', '254 frs', '750 frs', n=4),
        V('4 exercise books at 1000 frs each cost 1004 frs.', False, n=4,
          e='No. 4 × 1000 = 4000 frs.')),
      ),

    L(MA, 'Money 5: the change', CH, '2026-11-30',
      'The change, or balance, is amount − bill: we take the bill away from the money we gave. '
      'With 1000 frs and a bill of 550 frs, the change is 450 frs. The change is always '
      'smaller than the money given: if it is bigger, we added instead of taking away.',
      'k03-monnaie-couv', ['amount − bill', 'check it'],

      N('relation',
        'Change = amount − bill. We take the bill away from the money we gave: 1000 − 550 = 450.',
        'k03-monnaie-calcul', F('The change', 'amount − bill', '1000 − 550 = 450'),
        ('pas_a_pas', 'First find the bill. Then write the money given on top, the bill under '
                      'it, and take away.'),
        ('simple', 'En français : la monnaie, c’est l’argent donné moins la facture. On '
                   'soustrait, on n’additionne pas.'),
        Q('How do we find the change?', 'amount − bill', 'amount + bill', 'bill × 2'),
        V('To find the change, we take away.', True),
        T('1000 − 550 = {{1}}', '450'),
        C('Put the steps in order.', 'add the prices', 'find the bill',
          'take the bill from the amount'),
        Q('A cup 125 and a bucket 1500, paid with 2000 frs. The change is…', '375 frs',
          '4750 frs', '1625 frs', n=4),
        V('To find the change, we add the amount and the bill.', False, n=4,
          e='No. We take the bill away from the amount.')),

      N('relation',
        'Check your change: it is always smaller than the money you gave. If it is bigger, you '
        'added instead of taking away.',
        'k03-monnaie-verifier', F('Check your change', 'change < money given',
                                  'bigger? you added!'),
        ('simple', 'The seller never gives back more than you gave him.'),
        ('simple', 'En français : la monnaie est toujours plus petite que l’argent donné. Si elle '
                   'est plus grande, tu as additionné.'),
        Q('Ngongang gave 2000 frs. Which change can be right?', '375 frs', '4750 frs',
          '2750 frs'),
        V('The change is always smaller than the money given.', True),
        T('Ngwen took 2000 frs and spent 1375 frs. Her change is {{1}} frs.', '625'),
        Q('Seraphine took 10000 frs and spent 4750 frs. Her balance is…', '5250 frs',
          '14750 frs', '6250 frs', n=3),
        Q('A girl took 1000 frs and spent 825 frs. Her balance is…', '175 frs', '1825 frs',
          '275 frs', n=4),
        V('Spending 750 frs from 1000 frs leaves 1750 frs.', False, n=4,
          e='No. 1750 is bigger than 1000. 1000 − 750 = 250 frs.')),
      ),

    L(MA, 'Money 6: how many can I buy?', CH, '2026-11-30',
      'To find how many items we can buy, we count by the price until we reach our money: with '
      '1000 frs, 200, 400, 600, 800, 1000 makes 5 rulers at 200 frs. Counting by the price is a '
      'division: 1000 ÷ 200 = 5, and 1000 ÷ 100 = 10.',
      'k03-combien-couv', ['count by the price', '1000 ÷ 200'],

      N('relation',
        'To find how many we can buy, we count by the price until we reach our money: 200, 400, '
        '600, 800, 1000 makes 5 rulers.',
        'k03-combien-compter', F('Count by the price', '200, 400, 600', '800, 1000',
                                 '= 5 rulers'),
        ('pas_a_pas', 'Say the price, then add the price again and again. Count how many times '
                      'you said a number. Stop at your money.'),
        ('simple', 'En français : on compte de 200 en 200 jusqu’à 1000 : cinq bonds, donc cinq '
                   'règles.'),
        Q('Rulers cost 200 frs. How many can you buy with 1000 frs?', '5', '10', '800'),
        V('Counting 200, 400, 600, 800, 1000 makes 5 steps.', True),
        T('With 1000 frs, rulers at 100 frs: {{1}} rulers.', '10'),
        Q('Oranges cost 100 frs. How many for 500 frs?', '5', '50', '400', n=3),
        Q('Pens cost 250 frs. How many for 1000 frs?', '4', '2', '750', n=4),
        V('With 1000 frs you can buy 2 rulers at 100 frs.', False, n=4,
          e='No. 100 fits ten times in 1000: 10 rulers.')),

      N('relation',
        'Counting by the price is a division: 1000 ÷ 200 = 5 and 1000 ÷ 100 = 10.',
        'k03-combien-diviser', F('A division', '1000 ÷ 200 = 5', '1000 ÷ 100 = 10'),
        ('simple', 'Dividing tells how many times the price fits in the money.'),
        ('simple', 'En français : combien de fois le prix rentre dans mon argent ? C’est une '
                   'division.'),
        Q('Which tells how many 100 frs rulers 1000 frs buys?', '1000 ÷ 100', '1000 − 100',
          '1000 + 100'),
        V('1000 ÷ 200 = 5.', True),
        T('1000 ÷ 100 = {{1}}', '10'),
        Q('500 ÷ 100 = …', '5', '50', '400', n=3),
        V('To find how many we can buy, we add the money and the price.', False, n=4,
          e='No. We divide the money by the price.')),
      ),

    L(MA, 'Money 7: reading a price list', CH, '2026-11-30',
      'A price list shows items and their prices. The most expensive item has the biggest '
      'price, the cheapest the smallest. Ascending order goes from the smallest price to the '
      'largest. To find how much more one item costs, we take the smaller price away from the '
      'bigger one.',
      'k03-liste-couv', ['most expensive', 'cheapest', 'ascending'],

      N('relation',
        'The most expensive item has the biggest price; the cheapest has the smallest. A chair at '
        '5300 frs is the most expensive, an orange at 100 frs the cheapest.',
        'k03-liste-cher', P('In the list', ('most expensive', 'chair 5300'),
                            ('cheapest', 'orange 100')),
        ('simple', 'Expensive costs a lot; cheap costs little.'),
        ('simple', 'En français : le plus cher a le plus grand prix ; le moins cher a le plus '
                   'petit.'),
        Q('Chair 5300, bucket 1050, juice 650, orange 100. Which is the most expensive?',
          'the chair', 'the bucket', 'the orange'),
        V('In that list, the orange is the cheapest item.', True),
        T('The cheapest item has the {{1}} price.', 'smallest'),
        Q('Which is cheaper: a pen at 200 frs or a pencil at 50 frs?', 'the pencil', 'the pen',
          n=3),
        Q('Ascending order means…', 'from the smallest to the largest',
          'from the largest to the smallest', 'in any order', n=4),
        V('The most expensive item has the smallest price.', False, n=4,
          e='No. The most expensive item has the biggest price.')),

      N('relation',
        'Ascending order: 100, 200, 500, 650, 1050, 5300. How much more? Take away: a bucket at '
        '1050 frs costs 1050 − 650 = 400 frs more than a juice.',
        'k03-liste-ordre', F('Order and difference', '100, 200, 500, 650…',
                             'how much more?', '1050 − 650 = 400'),
        ('pas_a_pas', 'For the order: find the smallest price, write it, cross it out, and go on. '
                      'For how much more: big price minus small price.'),
        ('simple', 'En français : ordre croissant, du plus petit au plus grand ; « combien de '
                   'plus », c’est une soustraction.'),
        C('Put the prices in ascending order.', '100', '650', '1050', '5300'),
        V('To find how much more expensive, we take away.', True),
        T('1050 − 650 = {{1}}', '400'),
        Q('A chair 5300 frs and an exercise book 500 frs. How much more is the chair?',
          '4800 frs', '5800 frs', '5300 frs', n=3),
        V('A bucket at 1050 frs is 1700 frs more expensive than a juice at 650 frs.', False,
          n=4, e='No. 1700 is the sum. The difference is 1050 − 650 = 400 frs.'),
        Q('Which list is in ascending order?', '50, 100, 200, 250', '250, 200, 100, 50',
          '100, 50, 250, 200', n=1)),
      ),

    L(MA, 'Money 8: cost price, selling price and gain', CH, '2026-12-01',
      'The cost price (CP) is what the seller paid; the selling price (SP) is what the buyer '
      'pays him. When SP is more than CP, there is a gain, or profit: Gain = SP − CP. A radio '
      'bought for 3500 frs and sold for 4000 frs gives a gain of 500 frs.',
      'k03-gain-couv', ['cost price', 'selling price', 'gain'],

      N('definition',
        'The cost price (CP) is what the seller paid. The selling price (SP) is what the buyer '
        'pays him.',
        'k03-gain-prix', P('Two prices', ('cost price', 'what I paid'),
                           ('selling price', 'what I sell for')),
        ('pas_a_pas', 'In the problem, the words costs or buys give the cost price; the words '
                      'sells or sold give the selling price.'),
        ('simple', 'En français : le prix d’achat, c’est ce que le vendeur a payé ; le prix de '
                   'vente, ce qu’il reçoit en vendant.'),
        Q('A bag of oranges costs 7500 frs and is sold for 10000 frs. What is the cost price?',
          '7500 frs', '10000 frs', '2500 frs'),
        V('The selling price is the money the seller gets when he sells.', True),
        T('SP means selling {{1}}.', 'price'),
        Q('In that problem, what is the selling price?', '10000 frs', '7500 frs', '2500 frs',
          n=3),
        V('The cost price is the money the seller gets from the buyer.', False, n=4,
          e='No. That is the selling price. The cost price is what the seller paid.')),

      N('relation',
        'When SP is more than CP, there is a gain, or profit: Gain = SP − CP. A radio: SP 4000 '
        'frs, CP 3500 frs, gain 500 frs.',
        'k03-gain-gain', F('Gain or profit', 'SP is more than CP', 'Gain = SP − CP',
                           '4000 − 3500 = 500'),
        ('pas_a_pas', 'First find SP and CP in the sentence. Then write SP on top, CP under it, '
                      'and take away.'),
        ('simple', 'En français : bénéfice = prix de vente moins prix d’achat. Le prix de vente se '
                   'met en haut.'),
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
      ),

    L(MA, 'Money 9: gain or loss?', CH, '2026-12-02',
      'Loss, or deficit, is when the cost price is greater than the selling price: Loss = '
      'CP − SP. A bag bought for 9000 frs and sold for 8525 frs gives a loss of 475 frs. To '
      'know if it is a gain or a loss, we compare the two prices first.',
      'k03-perte-couv', ['loss', 'deficit', 'compare'],

      N('relation',
        'When CP is more than SP, there is a loss, or deficit: Loss = CP − SP. A bag: CP 9000 '
        'frs, SP 8525 frs, loss 475 frs.',
        'k03-perte-perte', F('Loss or deficit', 'CP is more than SP', 'Loss = CP − SP',
                             '9000 − 8525 = 475'),
        ('pas_a_pas', 'Put CP on top, SP under it, and take away. 9000 − 8525 = 475.'),
        ('simple', 'En français : perte = prix d’achat moins prix de vente. Tu as vendu moins cher '
                   'que tu as payé.'),
        Q('A man buys a bag for 9000 frs and sells it for 8525 frs. What is the loss?', '475 frs',
          '17525 frs', '525 frs'),
        V('Loss = CP − SP.', True),
        T('A woman buys kola nuts for 8000 frs and sells them for 7500 frs. Her loss is {{1}} frs.',
          '500'),
        Q('Another word for loss is…', 'deficit', 'profit', 'bill', n=3),
        V('Another word for gain is deficit.', False, n=4,
          e='No. Another word for gain is profit; deficit means loss.')),

      N('relation',
        'Gain or loss? Compare the two prices first: if SP is bigger, it is a gain; if CP is '
        'bigger, it is a loss.',
        'k03-perte-comparer', F('Gain or loss?', 'SP bigger: gain', 'CP bigger: loss'),
        ('pas_a_pas', 'Find CP and SP. Which is bigger? Then take the small one away from the '
                      'big one.'),
        ('simple', 'En français : on compare d’abord. Vendu plus cher : bénéfice. Vendu moins '
                   'cher : perte.'),
        Q('Bought for 2000 frs, sold for 1500 frs. Gain or loss?', 'a loss', 'a gain',
          'neither'),
        V('Bought for 3500 frs, sold for 4000 frs: it is a gain.', True),
        T('Bought for 2000 frs, sold for 1500 frs: the loss is {{1}} frs.', '500'),
        Q('Bought for 1500 frs, sold for 2000 frs. What is it?', 'a gain of 500 frs',
          'a loss of 500 frs', 'a gain of 3500 frs', n=3),
        Q('Which is a loss?', 'bought 9000, sold 8525', 'bought 3500, sold 4000',
          'bought 7500, sold 10000', n=4),
        V('If the cost price is bigger, it is a gain.', False, n=4,
          e='No. If the cost price is bigger, it is a loss.')),
      ),
]
