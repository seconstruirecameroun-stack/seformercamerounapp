# -*- coding: utf-8 -*-
# KLEIN, home economics and agropastoral exercise book (28 October to
# 24 November 2026) — two lessons. Loaded by lecons-klein-cahier-nov29.py.
#
# The useful insects come from the social studies book (23 November): they
# are kept next to the harmful insects, where the child meets them together.
#
# ALREADY IN THE APP, NOT WRITTEN AGAIN: the months of the year, the number
# of days in each month, cheating and truancy, the uses of the soil.
#
# Shelved under « Métiers », the subject whose aliases are home economics,
# agropastoral and manual work — like the agropastoral lessons of October.
#
# CORRECTED FROM THE NOTEBOOK: the house fly « causes diarrhoea, dysentery ».
# The fly does not cause them by itself: it carries the germs onto our food.
# The lesson says « spreads ». The tsetse fly and the mosquito are said to
# « cause » sleeping sickness and malaria, as in the notebook: they pass the
# illness when they bite.

ME = 'Métiers'
AG = 'Agropastoral'

LECONS = [
    L(ME, 'Seed germination', AG, '2026-11-20',
      'Seed germination is the process from when a seed is planted until it grows. Six '
      'conditions are necessary for seed germination: good temperature, sunlight, water, air, '
      'good soil, and the seed should be alive.',
      'k29-germ-couv', ['seed', 'water', 'sunlight'],

      N('definition',
        'Seed germination is the process from when a seed is planted until it grows.',
        'k29-germ-def', F('Seed germination', 'a seed is planted', 'it grows'),
        ('simple', 'A small seed goes into the soil, and a few days later a little plant comes '
                   'out: that is germination.'),
        ('visuel', 'A bean in wet cotton: first a small root, then two green leaves.'),
        Q('What is seed germination?', 'from planting a seed until it grows',
          'the way we cook seeds at home', 'the day we sell seeds at market'),
        V('Germination starts when the seed is planted.', True),
        T('Seed germination is the process from when a seed is planted until it {{1}}.',
          'grows'),
        Q('What do we see first when a seed germinates?', 'a small root and a shoot',
          'a ripe fruit', 'a big tree', n=3),
        V('Germination is when a fruit gets ripe.', False, n=4,
          e='No. Germination is when a planted seed starts to grow.')),

      N('liste',
        'Six conditions are necessary for seed germination: good temperature, sunlight, water, '
        'air, good soil, and the seed should be alive.',
        'k29-germ-conditions', F('Conditions', 'good temperature', 'sunlight, water',
                                 'air, good soil', 'a living seed'),
        ('simple', 'A seed needs what you need to live well: water, air, warmth and good food '
                   'from the soil.'),
        ('pas_a_pas', 'Count the six conditions on your fingers: temperature, sunlight, water, '
                      'air, soil, a living seed.'),
        Q('How many conditions does the notebook give?', 'six', 'two', 'ten'),
        V('A seed needs water to germinate.', True),
        T('The seed should be {{1}}.', 'alive'),
        Q('Which one is a condition for seed germination?', 'air', 'salt', 'noise', n=3),
        Q('Which seed will NOT germinate?', 'a dead seed', 'a living seed in good soil',
          'a watered seed in the sun', n=4),
        V('A seed can germinate without water.', False, n=4,
          e='No. Water is one of the six conditions.')),
      ),

    L(ME, 'Harmful insects', AG, '2026-11-24',
      'Harmful insects are insects which cause harm to man and the environment. The tsetse fly '
      'causes sleeping sickness. The house fly spreads diarrhoea and dysentery. The mosquito '
      'causes malaria. The locust eats up plants.',
      'k29-insecte-couv', ['mosquito', 'tsetse fly', 'locust'],

      N('definition',
        'Harmful insects are insects which cause harm to man and the environment.',
        'k29-insecte-def', F('Harmful insects', 'they cause harm', 'to man',
                             'and the environment'),
        ('simple', 'Some insects make us sick, others destroy our crops: they are harmful.'),
        ('visuel', 'A mosquito on an arm, locusts on a maize field.'),
        Q('What are harmful insects?', 'insects which cause harm', 'insects which make honey',
          'insects which sing'),
        V('Harmful insects cause harm to man and the environment.', True),
        T('Harmful insects cause {{1}} to man and the environment.', 'harm'),
        Q('Which insect is harmful?', 'the mosquito', 'the honey bee', 'the butterfly', n=3),
        V('All insects are harmful.', False, n=4,
          e='No. The bee, for example, gives us honey. Only some insects are harmful.')),

      N('relation',
        'The tsetse fly causes sleeping sickness. The mosquito causes malaria. The house fly '
        'spreads diarrhoea and dysentery. The locust eats up plants.',
        'k29-insecte-maux', P('Insect → harm', ('tsetse fly', 'sleeping sickness'),
                              ('mosquito', 'malaria'), ('house fly', 'diarrhoea'),
                              ('locust', 'eats up plants')),
        ('simple', 'One insect, one harm: learn them two by two.'),
        ('histoire', 'A fly sits on rubbish, then on our food: it leaves the germs that give '
                     'diarrhoea. That is why we cover our food.'),
        Q('Which insect causes malaria?', 'the mosquito', 'the locust', 'the house fly'),
        V('The tsetse fly causes sleeping sickness.', True),
        T('The {{1}} eats up plants.', 'locust'),
        A('Match each insect with the harm it does.', ('tsetse fly', 'sleeping sickness'),
          ('mosquito', 'malaria'), ('house fly', 'diarrhoea'), ('locust', 'eats up plants')),
        Q('Why do we cover our food?', 'to keep house flies away', 'to keep it cold',
          'to make it sweet', n=4),
        V('The locust causes malaria.', False, n=4,
          e='No. The mosquito causes malaria. The locust eats up plants.')),
      ),

    L(ME, 'Useful insects', AG, '2026-11-23',
      'Some insects are useful. The honey bee produces honey and wax, used to make candles. '
      'Grasshoppers, crickets and termites serve as food. The butterfly helps to pollinate '
      'flowers. The dragonfly announces the dry season. The praying mantis eats other harmful '
      'insects.',
      'k29-utile-couv', ['honey bee', 'butterfly', 'praying mantis'],

      N('relation',
        'The honey bee produces honey and wax, used to make candles. Grasshoppers, crickets and '
        'termites serve as food.',
        'k29-utile-miel', P('Useful insects', ('honey bee', 'honey and wax'),
                            ('grasshopper', 'food'), ('termite', 'food')),
        ('simple', 'The bee gives us something sweet, and its wax gives us candles.'),
        ('visuel', 'A beehive full of honey, and a candle made of wax.'),
        Q('What does the honey bee produce?', 'honey and wax', 'milk and eggs', 'silk and wool'),
        V('Grasshoppers and termites can serve as food.', True),
        T('Bee wax is used to make {{1}}.', 'candles'),
        Q('Which insect serves as food?', 'the cricket', 'the mosquito', 'the tsetse fly',
          n=3),
        V('The honey bee causes malaria.', False, n=4,
          e='No. The mosquito causes malaria. The honey bee gives honey and wax.')),

      N('relation',
        'The butterfly helps to pollinate flowers. The dragonfly announces the dry season. The '
        'praying mantis eats other harmful insects.',
        'k29-utile-papillon', P('Useful insects', ('butterfly', 'pollinates flowers'),
                                ('dragonfly', 'dry season'), ('praying mantis', 'eats pests')),
        ('simple', 'The praying mantis is a friend of the farmer: it eats the bad insects.'),
        ('visuel', 'A butterfly going from flower to flower.'),
        Q('Which insect helps to pollinate flowers?', 'the butterfly', 'the locust',
          'the house fly'),
        V('The praying mantis eats other harmful insects.', True),
        T('The {{1}} announces the dry season.', 'dragonfly'),
        A('Match each insect with what it does.', ('butterfly', 'pollinates flowers'),
          ('dragonfly', 'announces the dry season'), ('praying mantis', 'eats harmful insects')),
        Q('Why is the praying mantis useful to farmers?', 'it eats harmful insects',
          'it eats the crops', 'it makes honey', n=4),
        V('All insects are useful.', False, n=4,
          e='No. Some are harmful, like the mosquito and the locust.')),
      ),
]
