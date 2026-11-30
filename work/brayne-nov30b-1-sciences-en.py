# -*- coding: utf-8 -*-
# BRAYNE, Sciences / Health / Environmental Education exercise book, from
# 24 November 2026 — three lessons, in English.
#
# DATES: only the first page is dated (Tuesday, 24 November). The pages after
# it are not dated; they follow it and take the same date, for the order only.
#
# MERGED: « Air », « Composition of air », « The components of air and their
# properties » and « Importance or uses of air » follow each other in the
# book: they make one lesson, « Air, its components and uses ». « Flowers »
# (book nov30f) and the pages « Parts of a Flower » found in the History /
# Geography photos (nov30e, 21.23.14 (2) to 21.23.15, the same text and the
# same diagram) make one lesson, « Flowers ».
#
# NOT DOUBLED: « Air pollution » and « The parts of a plant and their
# functions » are already in the app. This lesson is on air itself, and on
# the flower in detail.
#
# INCOMPLETE: « More life processes in plants » starts at point 4 in the
# photos (transpiration, respiration, wilting, root pressure). Points 1 to 3
# were not photographed: they are not written here.
#
# CORRECTED FROM THE BOOK:
# - The book gives « rare gases 0.07 % » (the figure was crossed out and
#   rewritten). With 78 + 21 + 0.03 the total would not reach 100. The lesson
#   teaches the right value: the rare gases are about 1 % in all, mostly
#   argon. Nitrogen 78 %, oxygen 21 %, carbon dioxide 0.03 % (today about
#   0.04 %) are kept: carbon dioxide is only said to be « a very small part ».
# - The book says helium is « the lightest gas ». Hydrogen is lighter; the
#   lesson says helium is a very light gas, lighter than air.
# - The book says plants take in CO2 and send out O2 during the day for
#   respiration, the reverse at night. That is photosynthesis, not
#   respiration: plants breathe (take in O2, send out CO2) day and night; in
#   daylight they also make food, taking in CO2 and giving out O2.
# - The book says the stigma « is the female reproductive organ ». The female
#   organ is the pistil; the stigma is one part of it (with the style and the
#   ovary).
# - The book says the filament « links the anthers to the style ». The
#   filament holds up (carries) the anther; it is not linked to the style.
# - The book says the style links the stigma « and the whole plant ». It links
#   the stigma to the ovary.
# - The book says pollen grains « are » the male sex cells and that pollen
#   grains form the stamen with anther and filament. The stamen is the anther
#   and the filament; the pollen grains are made in the anther and carry the
#   male sex cells. The ovary holds the ovules, where the egg cells are.
# - « A flower is always brightly coloured »: many flowers are, not all; the
#   lesson says « often ». « Pistles » is written pistil.

SC = 'Sciences'
AIR = 'Air'
PLANTES = 'Plants'

LECONS = [
    # ------------------------------------------------------- 24 November
    L(SC, 'Air, its components and uses', AIR, '2026-11-24',
      'Air is a mixture of gases. It has weight, has no shape, occupies any space it meets and '
      'expands when heated. Air is about 78 % nitrogen, 21 % oxygen, a very small part of '
      'carbon dioxide and about 1 % of rare gases like argon and helium. Oxygen is used for '
      'breathing and burning, plants use carbon dioxide to make food, nitrogen helps the soil, '
      'and aeroplanes and birds move in the air.',
      'b31s-air-couv', ['air', 'oxygen', 'nitrogen'],

      N('definition',
        'Air is a mixture of gases. Moving air is wind; a very strong wind is a hurricane.',
        'b31s-air-def', F('What is air?', 'a mixture of gases', 'moving air: wind',
                          'very strong wind: hurricane'),
        ('simple', 'We cannot see air, but we feel it when the wind blows on our face.'),
        ('visuel', 'Trees bending in a strong wind, and leaves flying.'),
        Q('What is air?', 'a mixture of gases', 'a kind of water', 'a solid'),
        V('Air is made of only one gas.', False,
          e='No. Air is a mixture of different gases.'),
        T('Air is a {{1}} of gases.', 'mixture'),
        Q('What do we call air moving very strongly?', 'a hurricane', 'a cloud', 'a rainbow',
          n=3),
        V('Wind is air that moves.', True, n=4)),

      N('liste',
        'Characteristics of air: it has weight, it has no shape, it occupies any space it '
        'meets, and it expands when heated and contracts when cooled.',
        'b31s-air-caract', F('Air', 'has weight', 'has no shape', 'occupies any space',
                             'expands when heated'),
        ('simple', 'Blow into a balloon: the air fills it and takes its shape.'),
        ('histoire', 'Tom left his ball in the hot sun. It grew hard: the air inside had '
                     'expanded.'),
        Q('What happens to air when it is heated?', 'it expands', 'it disappears',
          'it becomes water'),
        V('Air has a fixed shape.', False, e='No. Air has no shape: it takes the shape of '
          'what holds it.'),
        T('Air expands when {{1}} and contracts when cooled.', 'heated'),
        Q('Why does a balloon get bigger when we blow?', 'air occupies the space inside',
          'the balloon eats the air', 'air has no weight', n=3),
        Q('Which one is a characteristic of air?', 'it has weight', 'it has a colour',
          'it has a fixed shape', n=4),
        V('Air occupies any space it meets.', True, n=4)),

      N('relation',
        'Air is about 78 % nitrogen and 21 % oxygen. Carbon dioxide is a very small part, and '
        'the rare gases, like argon, make about 1 %.',
        'b31s-air-composition', P('Air is made of', ('nitrogen', 'about 78 %'),
                                  ('oxygen', 'about 21 %'), ('rare gases', 'about 1 %'),
                                  ('carbon dioxide', 'very little')),
        ('visuel', 'Cut a cake in 100 pieces: 78 for nitrogen, 21 for oxygen, 1 for the rest.'),
        ('simple', 'Nitrogen is the most abundant gas in air; carbon dioxide is the least.'),
        Q('Which gas is the most abundant in air?', 'nitrogen', 'oxygen', 'carbon dioxide'),
        V('Oxygen is about 21 % of air.', True),
        T('Nitrogen is about {{1}} % of air.', '78'),
        Q('Which is the smallest part of air?', 'carbon dioxide', 'nitrogen', 'oxygen', n=3),
        Q('About how much of air are the rare gases?', 'about 1 %', 'about 50 %',
          'about 78 %', n=4),
        V('There is more oxygen than nitrogen in air.', False, n=4,
          e='No. Nitrogen (about 78 %) is much more than oxygen (about 21 %).')),

      N('relation',
        'Oxygen is the most active part of air. Nitrogen is the most abundant. Argon does not '
        'burn. Helium is a very light gas.',
        'b31s-air-proprietes', P('Each gas', ('oxygen', 'most active'),
                                 ('nitrogen', 'most abundant'), ('argon', 'does not burn'),
                                 ('helium', 'very light')),
        ('simple', 'Balloons filled with helium float up, because helium is lighter than air.'),
        ('pas_a_pas', 'Active: oxygen. Abundant: nitrogen. Does not burn: argon. Light: '
                      'helium.'),
        Q('Which gas is the most active part of air?', 'oxygen', 'argon', 'helium'),
        V('Argon does not burn.', True),
        T('{{1}} is the most active part of air.', 'oxygen', e='Oxygen is the most active part '
          'of air.'),
        A('Match each gas with its property.', ('oxygen', 'most active'),
          ('argon', 'does not burn'), ('helium', 'very light')),
        Q('Why does a helium balloon float up?', 'helium is lighter than air',
          'helium is heavier than air', 'helium burns', n=4),
        V('Nitrogen is the least abundant gas in air.', False, n=4,
          e='No. Nitrogen is the most abundant.')),

      N('relation',
        'Oxygen is used for breathing, burning, rusting and decaying. Plants use carbon dioxide '
        'to make their food (photosynthesis). Nitrogen improves soil fertility.',
        'b31s-air-usages', P('Uses of the gases', ('oxygen', 'breathing, burning'),
                             ('carbon dioxide', 'food of plants'),
                             ('nitrogen', 'soil fertility')),
        ('simple', 'Cover a candle with a glass: when the oxygen is finished, the flame dies.'),
        ('visuel', 'A green leaf in the sun taking in carbon dioxide to make food.'),
        Q('Which gas do we need for breathing?', 'oxygen', 'carbon dioxide', 'helium'),
        V('Plants use carbon dioxide to make their food.', True),
        T('Plants make their food by {{1}}.', 'photosynthesis'),
        Q('Why does a covered candle go out?', 'it has no more oxygen', 'it has too much oxygen',
          'the glass is cold', n=3),
        Q('Which gas helps to improve soil fertility?', 'nitrogen', 'helium', 'argon', n=4),
        V('Iron can rust without oxygen.', False, n=4,
          e='No. Oxygen is needed for rusting.')),

      N('liste',
        'Air is also used to move: birds fly in the air, and helicopters, aeroplanes, jets and '
        'rockets use air as a mode of transportation.',
        'b31s-air-transport', F('Moving in the air', 'birds fly', 'helicopters', 'aeroplanes',
                                'jets and rockets'),
        ('simple', 'A bird spreads its wings and the air holds it up.'),
        ('visuel', 'A bird and an aeroplane side by side in the blue sky.'),
        Q('Which one uses air as a mode of transportation?', 'an aeroplane', 'a canoe',
          'a train'),
        V('Birds fly in the air.', True),
        T('A {{1}} travels in the air with turning blades on top.', 'helicopter'),
        Q('Which animal moves in the air?', 'a bird', 'a fish', 'a goat', n=3),
        V('A rocket travels on the sea.', False, n=4,
          e='No. A rocket travels in the air.')),
      ),

    L(SC, 'More life processes in plants', PLANTES, '2026-11-24',
      'Four life processes in plants (points 4 to 7 of the book): transpiration is sending out '
      'excess water through tiny holes called stomata. Respiration is taking in oxygen; plants '
      'breathe day and night, and in daylight they also make food. Wilting is the drying up of '
      'a plant for lack of water. Root pressure, with transpiration, carries water and minerals '
      'to all parts of the plant.',
      'b31s-vie-couv', ['stomata', 'wilting', 'roots'],

      N('definition',
        'Transpiration is the process by which plants send out excess water through tiny holes '
        'called stomata.',
        'b31s-vie-transpiration', F('Transpiration', 'excess water goes out', 'through stomata',
                                    'tiny holes in leaves'),
        ('simple', 'Plants also sweat: the water leaves through tiny holes in the leaves.'),
        ('visuel', 'A plastic bag tied on a leafy branch, full of water drops the next day.'),
        Q('What are stomata?', 'tiny holes in the leaves', 'the roots of a plant',
          'the seeds of a plant'),
        V('In transpiration, plants send out excess water.', True),
        T('Plants send out excess water through tiny holes called {{1}}.', 'stomata'),
        Q('A bag on a branch fills with water drops. Why?', 'the leaves send out water',
          'it rained inside', 'the bag makes water', n=3),
        V('Transpiration is taking in food through the stomata.', False, n=4,
          e='No. It is sending out excess water through the stomata.')),

      N('relation',
        'Respiration is taking in oxygen and sending out carbon dioxide. Man and animals breathe '
        'all the time. Plants too, but in daylight they also take in CO2 and send out O2.',
        'b31s-vie-respiration', P('Day and night', ('day', 'plants give O2'),
                                  ('night', 'plants give CO2'), ('man', 'takes in O2')),
        ('simple', 'Plants breathe day and night. In the sun they also make food, and that '
                   'gives out more oxygen.'),
        ('pas_a_pas', 'Breathing: in with oxygen, out with carbon dioxide. Making food in the '
                      'sun: in with CO2, out with O2.'),
        Q('Which gas do living things take in when they breathe?', 'oxygen', 'carbon dioxide',
          'helium'),
        V('Man and animals send out carbon dioxide all the time.', True),
        T('In respiration, living things take in {{1}}.', 'oxygen'),
        Q('During the day, what do green plants send out most?', 'oxygen', 'carbon dioxide',
          'water vapour only', n=3),
        Q('At night, a plant only breathes. What does it send out?', 'carbon dioxide',
          'oxygen only', 'helium gas', n=4),
        V('Plants stop breathing at night.', False, n=4,
          e='No. Plants breathe day and night; at night they only breathe.')),

      N('definition',
        'Wilting is the drying up of plants due to lack of water or not enough water.',
        'b31s-vie-fletrir', F('Wilting', 'drying up of a plant', 'lack of water',
                              'leaves go soft and droop'),
        ('simple', 'A plant that gets no water bends its head and its leaves go soft.'),
        ('histoire', 'Mary forgot to water her flowers. Two days later they drooped. She '
                     'watered them and they stood up again.'),
        Q('What causes wilting?', 'lack of water', 'too much sunlight on a fruit',
          'too many leaves'),
        V('Wilting is the drying up of plants.', True),
        T('A plant wilts when it lacks {{1}}.', 'water'),
        Q('A plant is wilting. What should you do?', 'give it water', 'cut its roots',
          'cover it with plastic', n=3),
        V('A plant wilts because it has too much water.', False, n=4,
          e='No. It wilts because of lack of water.')),

      N('definition',
        'Root pressure is the force in the roots which, with transpiration, carries water and '
        'minerals to all the parts of the plant.',
        'b31s-vie-pression', F('Root pressure', 'a force in the roots', 'with transpiration',
                               'water and minerals', 'go up the plant'),
        ('analogie', 'The roots push like a pump, and the leaves pull like a straw.'),
        ('visuel', 'Arrows going up from the roots, through the stem, to the leaves.'),
        Q('What does root pressure carry up the plant?', 'water and minerals', 'oxygen only',
          'seeds and fruits'),
        V('Root pressure works together with transpiration.', True),
        T('Root pressure is a force in the {{1}} of plants.', 'roots'),
        Q('Where does root pressure carry water?', 'to all parts of the plant',
          'out of the soil only', 'back into the ground', n=3),
        V('Root pressure carries water down into the soil.', False, n=4,
          e='No. It carries water and minerals up to the parts of the plant.')),
      ),

    L(SC, 'Flowers', PLANTES, '2026-11-24',
      'A flower is the reproductive part of a plant. It is often brightly coloured to attract '
      'insects and birds. Examples: hibiscus, sunflower, rose, marigold, daisy. The pistil '
      '(stigma, style, ovary) is the female part; the stamen (anther, filament) is the male '
      'part. Anthers make pollen; the sticky stigma holds it. Petals attract, sepals protect, '
      'the stalk attaches the flower to the plant.',
      'b31s-fleur-couv', ['flower', 'petals', 'pollen'],

      N('definition',
        'A flower is the reproductive part of a plant. It is often brightly coloured to attract '
        'insects and birds, and it is used for decoration.',
        'b31s-fleur-def', F('A flower', 'reproductive part', 'bright colours',
                            'attracts insects, birds', 'used for decoration'),
        ('simple', 'The flower is the part of the plant that makes the seeds of new plants.'),
        ('visuel', 'A bee landing on a bright red flower.'),
        Q('What is a flower?', 'the reproductive part of a plant', 'the root of a plant',
          'the food of a plant'),
        V('Bright colours help flowers attract insects and birds.', True),
        T('A flower is the {{1}} part of a plant.', 'reproductive'),
        Q('Why are many flowers brightly coloured?', 'to attract insects and birds',
          'to frighten animals', 'to drink more water', n=3),
        V('Flowers are used for decoration.', True, n=4)),

      N('liste',
        'Some types of flowers: hibiscus, sunflower, rose, queen of the night, marigold, daisy, '
        'lantana and forget-me-not.',
        'b31s-fleur-types', F('Some flowers', 'hibiscus, sunflower', 'rose, marigold',
                              'daisy, lantana', 'queen of the night'),
        ('simple', 'The hibiscus grows in many Cameroonian compounds.'),
        ('visuel', 'A big yellow sunflower beside a red hibiscus.'),
        Q('Which one is a flower?', 'the hibiscus', 'the cassava', 'the mango'),
        V('The rose is a type of flower.', True),
        T('The big yellow flower that faces the sun is the {{1}}.', 'sunflower'),
        Q('Which one is NOT a flower in the notebook?', 'the yam', 'the marigold',
          'the lantana', n=3),
        V('The forget-me-not is a type of flower.', True, n=4)),

      N('relation',
        'The pistil is the female part of the flower: stigma, style and ovary. The stamen is '
        'the male part: the anther and the filament.',
        'b31s-fleur-organes', P('Two organs', ('pistil', 'female part'), ('stamen', 'male part'),
                                ('pistil', 'stigma, style, ovary'),
                                ('stamen', 'anther, filament')),
        ('simple', 'Pistil: female, in the middle. Stamens: male, around it.'),
        ('visuel', 'A flower cut in two: the pistil in the centre, the stamens around it.'),
        Q('What is the female reproductive organ of a flower?', 'the pistil', 'the stigma',
          'the stamen', e='The pistil. The stigma is only one part of it.'),
        V('The stamen is made of the anther and the filament.', True),
        T('The stigma, the style and the ovary form the {{1}}.', 'pistil'),
        A('Match each part with its organ.', ('stigma', 'pistil'), ('anther', 'stamen')),
        Q('Which part belongs to the stamen?', 'the anther', 'the ovary', 'the style', n=4),
        V('The stigma alone is the female organ of the flower.', False, n=4,
          e='No. The female organ is the pistil; the stigma is one part of it.')),

      N('relation',
        'The anthers make pollen grains, which carry the male sex cells. The filament holds up '
        'the anther.',
        'b31s-fleur-etamine', P('The stamen', ('anther', 'makes pollen'),
                                ('filament', 'holds the anther')),
        ('analogie', 'The filament is like a stick, and the anther is the little bag on top.'),
        ('visuel', 'A thin stalk with a yellow head covered in pollen dust.'),
        Q('What do the anthers produce?', 'pollen grains', 'egg cells', 'nectar only'),
        V('The filament holds up the anther.', True),
        T('Pollen grains are made in the {{1}}.', 'anthers'),
        Q('What does the filament do?', 'it holds up the anther', 'it links anther and style',
          'it makes the egg cells', n=3,
          e='It holds up the anther. It is not linked to the style.'),
        V('The filament links the anther to the style.', False, n=4,
          e='No. The filament carries the anther; it does not touch the style.')),

      N('relation',
        'The stigma is sticky to hold pollen grains. The style holds the stigma up and links it '
        'to the ovary. The ovary holds the ovules with the egg cells.',
        'b31s-fleur-pistil', P('The pistil', ('stigma', 'sticky, holds pollen'),
                               ('style', 'holds the stigma'), ('ovary', 'egg cells')),
        ('simple', 'Pollen sticks on the stigma like dust on honey.'),
        ('pas_a_pas', 'Top: the sticky stigma. Middle: the style. Bottom: the ovary with the '
                      'ovules.'),
        Q('Why is the stigma sticky?', 'to hold pollen grains', 'to catch flies',
          'to keep water'),
        V('The ovary holds the egg cells needed for reproduction.', True),
        T('The stigma is {{1}} so as to hold pollen grains.', 'sticky'),
        A('Match each part with its job.', ('stigma', 'holds pollen'),
          ('style', 'holds the stigma up'), ('ovary', 'has the egg cells')),
        Q('What does the style link the stigma to?', 'the ovary', 'the anther', 'the roots',
          n=4),
        V('The stigma produces pollen grains.', False, n=4,
          e='No. The anthers produce pollen; the stigma holds it.')),

      N('relation',
        'The petals (corolla) are bright and attractive, to bring pollination. The sepals '
        '(calyx) protect the flower and its ovary. The stalk attaches the flower to the plant.',
        'b31s-fleur-petales', P('Other parts', ('petals', 'attract'), ('sepals', 'protect'),
                                ('stalk', 'attaches')),
        ('simple', 'Bright petals call the bees; the green sepals cover the flower bud.'),
        ('visuel', 'A flower bud closed in green sepals, then open with red petals.'),
        Q('What do bright petals do?', 'attract insects and birds', 'make pollen',
          'hold the egg cells'),
        V('The stalk attaches the flower to the plant.', True),
        T('The sepals are also called the {{1}}.', 'calyx'),
        A('Match each part with its job.', ('petals', 'attract'), ('sepals', 'protect'),
          ('stalk', 'attaches')),
        Q('What is another name for the petals?', 'the corolla', 'the calyx', 'the stigma',
          n=4),
        V('The sepals make the pollen grains.', False, n=4,
          e='No. The sepals protect the flower; the anthers make pollen.')),
      ),
]
