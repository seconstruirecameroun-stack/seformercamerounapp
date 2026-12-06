# -*- coding: utf-8 -*-
# KLEIN, the same exercise book (17 November 2026): fruits, meals and insects
# — three lessons. Loaded by lecons-klein-cahier-dec06.py.
#
# Fruits and meals go under « Métiers », chapter « Food », next to « Food and
# its six classes » (home economics). Insects go under « Sciences et
# technologies », chapter « Animals »: the lesson is about the body of the
# insect (no backbone, exoskeleton, three parts). « Harmful insects » and
# « Useful insects » are already in the app and are not written again.
#
# The page on meals carries no date: it sits between the 17th and the 24th of
# November. The date below only gives the order.
#
# KEPT FROM THE NOTEBOOK: « pear » among the stone fruits. In Cameroon the pear
# is the avocado; the lesson writes « avocado (pear) » and never asks about
# the pear alone.

ME = 'Métiers'
SC = 'Sciences et technologies'

LECONS = [
    L(ME, 'Fruits', 'Food', '2026-11-17',
      'A fruit is the sweet and juicy part of a plant that we can eat. There are two types of '
      'fruits. Soft fruits have many tiny seeds: orange, banana, pawpaw, apple. Stone fruits '
      'have one big seed: avocado (pear), mango, plum.',
      'k06-fruit-couv', ['soft fruits', 'stone fruits'],

      N('definition',
        'A fruit is the sweet and juicy part of a plant that we can eat.',
        'k06-fruit-def', F('A fruit', 'the sweet and juicy part', 'of a plant',
                           'that we can eat'),
        ('simple', 'The mango on the tree is the fruit: sweet, juicy, and good to eat.'),
        ('visuel', 'A cut orange: juice comes out when you press it.'),
        Q('What is a fruit?', 'the sweet part of a plant we eat', 'the root of a tree',
          'a kind of meat'),
        V('A fruit is a part of a plant.', True),
        T('A fruit is the sweet and {{1}} part of a plant.', 'juicy'),
        Q('Which one is a fruit?', 'the mango', 'the cassava leaf', 'the fish', n=3),
        V('A fruit is a part of an animal.', False, n=4,
          e='No. A fruit is a part of a plant.')),

      N('liste',
        'There are two types of fruits: soft fruits and stone fruits.',
        'k06-fruit-types', F('Two types of fruits', 'soft fruits', 'stone fruits'),
        ('simple', 'Look at the seeds: many tiny seeds, or one big seed.'),
        ('pas_a_pas', 'Cut the fruit open, look at the seeds, then say: soft fruit or stone '
                      'fruit.'),
        Q('How many types of fruits does the notebook give?', 'two', 'four', 'six'),
        V('Stone fruits are one type of fruit.', True),
        T('The two types are soft fruits and {{1}} fruits.', 'stone'),
        Q('How do we know the type of a fruit?', 'we look at its seeds',
          'we look at its colour', 'we smell it', n=3),
        V('There are three types of fruits.', False, n=4,
          e='No. There are two: soft fruits and stone fruits.')),

      N('relation',
        'Soft fruits are fruits with many tiny seeds, for example the orange, the banana, the '
        'pawpaw and the apple.',
        'k06-fruit-tendres', F('Soft fruits', 'many tiny seeds', 'orange, banana',
                               'pawpaw, apple'),
        ('simple', 'Open a pawpaw: you see many small black seeds. It is a soft fruit.'),
        ('visuel', 'An orange cut in two, with small seeds in its pieces.'),
        Q('What do soft fruits have?', 'many tiny seeds', 'one big seed', 'no skin'),
        V('The pawpaw is a soft fruit.', True),
        T('Soft fruits have many {{1}} seeds.', 'tiny'),
        Q('Which one is a soft fruit?', 'the banana', 'the mango', 'the avocado', n=3),
        V('The orange is a stone fruit.', False, n=4,
          e='No. The orange has many tiny seeds: it is a soft fruit.')),

      N('relation',
        'Stone fruits are fruits that have one big seed, for example the avocado, the mango '
        'and the plum.',
        'k06-fruit-noyau', F('Stone fruits', 'one big seed', 'avocado (pear)', 'mango, plum'),
        ('simple', 'In a mango there is one big hard seed in the middle: it is a stone fruit.'),
        ('analogie', 'The big seed is like a stone hidden inside the fruit.'),
        Q('What does a stone fruit have?', 'one big seed', 'many tiny seeds', 'no seed at all'),
        V('The mango is a stone fruit.', True),
        T('A stone fruit has one {{1}} seed.', 'big'),
        A('Match each fruit with its type.', ('mango', 'stone fruit'), ('orange', 'soft fruit')),
        Q('Which one is a stone fruit?', 'the avocado', 'the orange', 'the banana', n=4)),
      ),

    L(ME, 'Meals', 'Food', '2026-11-18',
      'A meal is food eaten at a specific time. There are three meals in a day: breakfast in '
      'the morning (the first meal), lunch in the afternoon (the second), and supper, or '
      'dinner, in the evening (the last meal of the day).',
      'k06-repas-couv', ['breakfast', 'lunch', 'supper'],

      N('definition',
        'A meal is food eaten at a specific time.',
        'k06-repas-def', F('A meal', 'food eaten', 'at a specific time'),
        ('simple', 'When the family sits down to eat at the same time, that is a meal.'),
        ('visuel', 'A family around a table with plates, at a fixed time of the day.'),
        Q('What is a meal?', 'food eaten at a specific time', 'a cooking pot',
          'a kind of fruit'),
        V('A meal is eaten at a specific time.', True),
        T('A meal is food eaten at a specific {{1}}.', 'time'),
        Q('Which one is a meal?', 'lunch', 'a spoon', 'a kitchen', n=3),
        V('A meal is a kitchen tool.', False, n=4,
          e='No. A meal is food eaten at a specific time.')),

      N('liste',
        'There are three meals taken in a day: breakfast, lunch and supper, also called '
        'dinner.',
        'k06-repas-trois', F('Three meals a day', 'breakfast', 'lunch', 'supper (dinner)'),
        ('pas_a_pas', 'Morning, afternoon, evening: one meal each time.'),
        ('simple', 'Three times a day, we stop to eat: breakfast, lunch, supper.'),
        Q('How many meals do we take in a day?', 'three', 'one', 'five'),
        V('Supper is also called dinner.', True),
        T('The three meals are breakfast, {{1}} and supper.', 'lunch'),
        C('Put the meals in the order of the day.', 'breakfast', 'lunch', 'supper'),
        V('Breakfast is the last meal of the day.', False, n=4,
          e='No. Breakfast is the first meal. Supper is the last.')),

      N('relation',
        'Breakfast is eaten in the morning: it is the first meal. Lunch is eaten in the '
        'afternoon. Supper is eaten in the evening: it is the last meal.',
        'k06-repas-moments', P('When we eat', ('breakfast', 'morning'), ('lunch', 'afternoon'),
                               ('supper', 'evening')),
        ('simple', 'Wake up: breakfast. Back from school: lunch. Before bed: supper.'),
        ('histoire', 'In the morning, before school, we eat bread and drink tea: that is '
                     'breakfast.'),
        Q('When do we eat breakfast?', 'in the morning', 'in the evening', 'at night'),
        V('Lunch is the second meal of the day.', True),
        T('Supper is eaten in the {{1}}.', 'evening'),
        A('Match each meal with its time.', ('breakfast', 'morning'), ('lunch', 'afternoon'),
          ('supper', 'evening')),
        Q('It is evening and the family eats. Which meal is it?', 'supper', 'breakfast',
          'lunch', n=4)),
      ),

    L(SC, 'Insects', 'Animals', '2026-11-17',
      'Insects are small creatures that have no backbone (vertebral column), but a hard '
      'outside called an exoskeleton. Their body has three main parts: the head, the thorax '
      'and the abdomen. Examples: grasshopper, house fly, tsetse fly, locust, wasp, butterfly, '
      'cockroach, beetle, mosquito.',
      'k06-insecte-couv', ['head', 'thorax', 'abdomen'],

      N('definition',
        'Insects are small creatures that have no backbone (vertebral column), but a hard '
        'outside called an exoskeleton.',
        'k06-insecte-def', F('Insects', 'small creatures', 'no backbone', 'a hard outside:',
                             'the exoskeleton'),
        ('simple', 'You have bones inside your body. An insect has none: its hard skin outside '
                   'holds it.'),
        ('analogie', 'The exoskeleton is like a hard coat of armour around the insect.'),
        Q('What is the hard outside of an insect called?', 'the exoskeleton', 'the backbone',
          'the shell of an egg'),
        V('Insects have no backbone.', True),
        T('The hard outside of an insect is called the {{1}}.', 'exoskeleton'),
        Q('What does an insect NOT have?', 'a backbone', 'a head', 'an exoskeleton', n=3),
        V('Insects have a backbone like us.', False, n=4,
          e='No. Insects have no backbone: they have an exoskeleton.')),

      N('liste',
        'The body of an insect is divided into three main parts: the head, the thorax and the '
        'abdomen.',
        'k06-insecte-parties', F('Three body parts', 'head', 'thorax', 'abdomen'),
        ('visuel', 'Look at an ant: a small head, a middle part, and a big back part.'),
        ('pas_a_pas', 'From front to back: head, thorax, abdomen.'),
        Q('How many main parts has the body of an insect?', 'three', 'two', 'six'),
        V('The thorax is a part of an insect.', True),
        T('The three parts are the head, the {{1}} and the abdomen.', 'thorax'),
        C('Put the parts in order, from front to back.', 'head', 'thorax', 'abdomen'),
        V('The abdomen is at the front of the insect.', False, n=4,
          e='No. The head is at the front. The abdomen is at the back.')),

      N('liste',
        'Examples of insects: grasshopper, house fly, tsetse fly, locust, wasp, butterfly, '
        'cockroach, beetle and mosquito.',
        'k06-insecte-exemples', F('Examples', 'grasshopper, locust', 'house fly, tsetse fly',
                                  'butterfly, wasp', 'cockroach, beetle', 'mosquito'),
        ('simple', 'Many small animals around the house are insects: the fly, the cockroach, '
                   'the mosquito.'),
        ('visuel', 'A butterfly on a flower, a grasshopper in the grass, a fly on the table.'),
        Q('Which one is an insect?', 'the cockroach', 'the snake', 'the goat'),
        V('The butterfly is an insect.', True),
        T('The {{1}} is an insect that bites and gives malaria.', 'mosquito'),
        Q('Which list has only insects?', 'wasp, beetle, locust', 'dog, cat, hen',
          'fish, frog, snail', n=3),
        V('The chicken is an insect.', False, n=4,
          e='No. The chicken is a bird. The beetle, the wasp and the fly are insects.')),
      ),
]
