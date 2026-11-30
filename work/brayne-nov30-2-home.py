# -*- coding: utf-8 -*-
# BRAYNE, Home Economics exercise book, 17 to 27 November 2026 — six lessons,
# in English. Loaded by lecons-brayne-cahier-nov30.py.
#
# The book also holds citizenship lessons (patriotism, civil defence, women’s
# rights): they are shelved under ECM. Laundry, stains and smoking go to
# Sciences, like his lesson on meals from the same book.
#
# NOT COPIED: the brand names of detergents (they are written in the notebook;
# a brand is not a lesson). « Marijuana » is kept as the notebook’s example of
# a mental disorder caused by smoking, without more.
#
# The lessons after 27 November are not dated in the book; they follow it and
# take the same date, for the order only.

SC = 'Sciences'
ECM = 'ECM'
HE = 'Home economics'
CIT = 'Citizenship'

LECONS = [
    # ------------------------------------------------------- 17 November
    L(SC, 'Laundry equipment and laundry materials', HE, '2026-11-17',
      'Laundry equipment are things used during laundry that last for a long time (durable), '
      'like the basin, the brush, the ironing table and the drying line. Laundry materials, '
      'also called cleaning agents, do not last long (non-durable): water, soap, bleaches, '
      'starch and detergents. Hard water does not form lather with soap; soft water does.',
      'b30-linge-couv', ['basin', 'soap', 'drying line'],

      N('relation',
        'Laundry equipment last for a long time (durable): basin, brush, ironing table, drying '
        'line. Laundry materials do not last long (non-durable).',
        'b30-linge-durable', P('Laundry', ('equipment', 'durable'), ('materials', 'non-durable')),
        ('simple', 'The basin stays for years; the soap finishes after a few washings.'),
        ('visuel', 'A basin and a drying line, next to a bar of soap getting smaller.'),
        Q('Which one is laundry equipment?', 'the drying line', 'the soap', 'the starch'),
        V('Laundry equipment are durable.', True),
        T('Laundry materials are {{1}}: they do not last long.', 'non-durable'),
        A('Match each thing with its group.', ('basin', 'equipment'), ('soap', 'material'),
          ('ironing table', 'durable thing')),
        Q('Laundry materials are also called…', 'cleaning agents', 'drying lines',
          'ironing tables', n=4),
        V('Soap lasts as long as a basin.', False, n=4,
          e='No. Soap is a material: it does not last long.')),

      N('relation',
        'There are two types of water in laundry: hard water does not form lather with soap; '
        'soft water forms lather with soap.',
        'b30-linge-eau', P('Two waters', ('hard water', 'no lather'), ('soft water', 'lather')),
        ('simple', 'Lather is the white foam that soap makes in water.'),
        ('pas_a_pas', 'Rub soap in the water. Foam? Soft water. No foam? Hard water.'),
        Q('Which water forms lather with soap?', 'soft water', 'hard water'),
        V('Hard water does not form lather with soap.', True),
        T('Soft water forms {{1}} with soap.', 'lather'),
        Q('What is lather?', 'the foam made by soap', 'a kind of stain', 'a drying line',
          n=3),
        V('Hard water makes a lot of lather.', False, n=4,
          e='No. Hard water does not form lather; soft water does.')),

      N('liste',
        'Detergents remove dirt and some stains; they can be liquid or powder. Bleaches whiten '
        'linen and cotton, remove stains and sterilise.',
        'b30-linge-agents', P('Cleaning agents', ('detergents', 'remove dirt'),
                              ('bleaches', 'whiten, sterilise')),
        ('simple', 'The detergent washes; the bleach makes white things white again.'),
        ('visuel', 'A white shirt soaking in a basin with bleach.'),
        Q('What do bleaches do?', 'whiten linen and cotton', 'make clothes dirty',
          'dry the clothes'),
        V('Detergents can be liquid or powder.', True),
        T('Detergents remove {{1}} and some stains.', 'dirt'),
        Q('Which cleaning agent also sterilises?', 'bleach', 'starch', 'water', n=3),
        V('Bleaches are used to make coloured clothes darker.', False, n=4,
          e='No. Bleaches whiten linen and cotton and remove stains.')),

      N('definition',
        'Local cleaning materials are detergents and soap made locally in our homes, like wood '
        'ash and liquid soap.',
        'b30-linge-local', F('Local materials', 'made at home', 'wood ash', 'liquid soap'),
        ('simple', 'Our grandmothers washed with wood ash before soap was sold in shops.'),
        ('visuel', 'Ash from the kitchen fire kept in a tin for washing.'),
        Q('Which one is a local cleaning material?', 'wood ash', 'a drying line',
          'an ironing table'),
        V('Local cleaning materials are made in our homes.', True),
        T('Wood {{1}} is a local cleaning material.', 'ash'),
        Q('Where are local cleaning materials made?', 'in our homes', 'in other countries',
          'at school only', n=3),
        V('Liquid soap can be made locally.', True, n=4)),
      ),

    # ------------------------------------------------------- 24 November
    L(SC, 'Stains', HE, '2026-11-24',
      'A stain is a mark or spot on a cloth which makes it look bad. Vegetable stains come from '
      'plants: fruits, cocoa, coffee. Animal stains contain proteins which harden or set: egg, '
      'blood, milk. Grease stains come from engine oil; mineral stains from paint, ink, rust '
      'and polish. Fresh stains are removed more easily than old ones.',
      'b30-tache-couv', ['coffee', 'blood', 'ink'],

      N('definition',
        'A stain is a mark or spot on a cloth which makes it look bad.',
        'b30-tache-def', F('A stain', 'a mark or spot', 'on a cloth',
                           'it makes it look bad'),
        ('simple', 'A drop of coffee on a white shirt leaves a stain.'),
        ('visuel', 'A brown spot on a white school shirt.'),
        Q('What is a stain?', 'a mark or spot on a cloth', 'a kind of soap',
          'a hole in a cloth'),
        V('A stain makes a cloth look bad.', True),
        T('A stain is a mark or {{1}} on a cloth.', 'spot'),
        Q('Which one leaves a stain?', 'a drop of coffee', 'clean water', 'fresh air', n=3),
        V('A stain makes a cloth look new.', False, n=4,
          e='No. A stain makes a cloth look bad.')),

      N('relation',
        'Vegetable stains come from plants: fruits, cocoa, coffee. Animal stains contain '
        'proteins which harden or set: egg, blood, milk.',
        'b30-tache-types', P('Types of stains', ('vegetable', 'fruits, coffee'),
                             ('animal', 'egg, blood, milk')),
        ('simple', 'From a plant: vegetable stain. From an animal: animal stain.'),
        ('pas_a_pas', 'Ask where the stain comes from: a fruit or a drink? Vegetable. An egg or '
                      'milk? Animal.'),
        Q('Which is a vegetable stain?', 'coffee', 'blood', 'egg'),
        V('Animal stains contain proteins.', True),
        T('Animal stains contain {{1}} which harden or set.', 'proteins'),
        A('Match each stain with its type.', ('cocoa', 'vegetable'), ('milk', 'animal')),
        Q('Which stain is an animal stain?', 'blood', 'fruit juice', 'coffee', n=4),
        V('Egg is a vegetable stain.', False, n=4,
          e='No. Egg comes from an animal: it is an animal stain.')),

      N('relation',
        'Other stains are grease stains, from engine oil, and mineral stains, from paint, ink, '
        'rust and polish.',
        'b30-tache-autres', P('Other stains', ('grease', 'engine oil'),
                              ('mineral', 'paint, ink, rust')),
        ('simple', 'The mechanic’s overall has grease stains; the pupil’s shirt has ink stains.'),
        ('visuel', 'A blue ink spot on a shirt pocket.'),
        Q('Ink makes which kind of stain?', 'a mineral stain', 'an animal stain',
          'a vegetable stain'),
        V('Engine oil makes a grease stain.', True),
        T('Rust makes a {{1}} stain.', 'mineral'),
        Q('Which one is a mineral stain?', 'paint', 'milk', 'cocoa', n=3),
        V('Engine oil makes an animal stain.', False, n=4,
          e='No. Engine oil makes a grease stain.')),

      N('relation',
        'Stain removing agents include lemon juice, bleaches, vinegar, cold water, sunlight, '
        'common salt, fresh tomatoes and glycerine. Fresh stains are removed more easily.',
        'b30-tache-enlever', F('Stain removers', 'lemon juice, vinegar', 'cold water, salt',
                               'sunlight, bleaches', 'fresh stains: easier'),
        ('simple', 'Wash a stain at once: the older it is, the harder it is to remove.'),
        ('pas_a_pas', 'The treatment depends on the nature of the stain, its type, and how long '
                      'it has been on the garment.'),
        Q('Which one is a stain removing agent?', 'lemon juice', 'engine oil', 'ink'),
        V('Fresh stains are removed more easily than old ones.', True),
        T('Cold {{1}} is a stain removing agent.', 'water'),
        Q('What does the treatment of a stain depend on?', 'its type and how long it stayed',
          'the colour of the basin', 'the day of the week', n=3),
        Q('When is it best to remove a stain?', 'at once, while it is fresh',
          'after one month', 'never', n=4),
        V('An old stain is easier to remove than a fresh one.', False, n=4,
          e='No. Fresh stains are removed more easily.')),
      ),

    # ------------------------------------------------------- 27 November
    L(ECM, 'Patriotism', CIT, '2026-11-27',
      'Patriotism is the love one has for his or her country and the willingness to sacrifice '
      'for it. A person who is patriotic is called a patriot. Patriotism brings cooperation, '
      'builds a strong nation and makes people work together for peace and harmony. In terms '
      'of war, it can lead to loss of lives, family frustration, a decrease in population and '
      'the separation of families.',
      'b30-patrie-couv', ['love of country', 'a patriot'],

      N('definition',
        'Patriotism is the love one has for his or her country and the willingness to sacrifice '
        'for it. A patriotic person is called a patriot.',
        'b30-patrie-def', F('Patriotism', 'love for the country', 'willing to sacrifice',
                            'a patriot'),
        ('simple', 'A patriot loves Cameroon and is ready to give his best for it.'),
        ('visuel', 'Pupils standing straight while the flag goes up.'),
        Q('What is patriotism?', 'the love one has for his country', 'the love of money',
          'a kind of sport'),
        V('A patriotic person is called a patriot.', True),
        T('A person who is patriotic is called a {{1}}.', 'patriot'),
        Q('Which action shows patriotism?', 'respecting the national flag',
          'destroying public property', 'cheating at exams', n=3),
        V('Patriotism is the hatred of one’s country.', False, n=4,
          e='No. It is the love of one’s country.')),

      N('relation',
        'Patriotism brings cooperation, builds a strong nation and makes people work together '
        'for peace and harmony.',
        'b30-patrie-avantages', F('Advantages', 'cooperation', 'a strong nation',
                                  'peace and harmony'),
        ('simple', 'When everybody loves the country, everybody works for it together.'),
        ('histoire', 'The whole quarter cleaned the road for the National Day: they worked '
                     'together for their country.'),
        Q('Which one is an advantage of patriotism?', 'it builds a strong nation',
          'it causes war', 'it separates families'),
        V('Patriotism brings cooperation.', True),
        T('Patriotism builds a strong {{1}}.', 'nation'),
        Q('Patriots work together for…', 'peace and harmony', 'war', 'their own money', n=3),
        V('Patriotism makes people work alone.', False, n=4,
          e='No. It makes people work together for peace and harmony.')),

      N('liste',
        'In terms of war, patriotism can lead to loss of lives, family frustration, a decrease '
        'in population and the separation of families.',
        'b30-patrie-guerre', F('In times of war', 'loss of lives', 'family frustration',
                               'fewer people', 'families separated'),
        ('simple', 'When patriots go to war for their country, some families lose their '
                   'loved ones.'),
        ('pas_a_pas', 'Four disadvantages: lives lost, frustration, fewer people, families '
                      'separated.'),
        Q('Which one is a disadvantage of patriotism in times of war?', 'loss of lives',
          'cooperation', 'a strong nation'),
        V('War can separate families.', True),
        T('In war, patriotism can lead to a decrease in {{1}}.', 'population'),
        Q('Which word is NOT a disadvantage in the notebook?', 'harmony', 'loss of lives',
          'family frustration', n=3),
        V('The disadvantages of patriotism come in times of war.', True, n=4)),
      ),

    L(ECM, 'Civil defence and safety', CIT, '2026-11-27',
      'Defence is the act of protecting someone or something from attack or danger. Safety is '
      'the condition or feeling of being free and secured. Civil defence is the effort of the '
      'national defence forces to protect citizens from attacks by thieves, terrorists or '
      'foreign military. In Cameroon, the army, the police and the gendarmes protect citizens. '
      'Anyone outside civil defence is a civilian.',
      'b30-defense-couv', ['army', 'police', 'gendarmes'],

      N('definition',
        'Defence is protecting someone or something from attack or danger. Safety is the '
        'condition or feeling of being free and secured.',
        'b30-defense-def', P('Two words', ('defence', 'protect from danger'),
                             ('safety', 'free and secured')),
        ('simple', 'Defence is what we do; safety is how we feel when it works.'),
        ('visuel', 'A fence around the house: it defends, and the family feels safe.'),
        Q('What is safety?', 'the feeling of being free and secured', 'a kind of weapon',
          'a war between countries'),
        V('Defence protects someone from attack or danger.', True),
        T('Safety is the feeling of being free and {{1}}.', 'secured'),
        Q('What does defence protect us from?', 'attack or danger', 'good food',
          'our friends', n=3),
        V('Safety means living in danger.', False, n=4,
          e='No. Safety is being free and secured.')),

      N('definition',
        'Civil defence is the effort of the national defence forces to protect citizens from '
        'attacks by thieves, terrorists or foreign military.',
        'b30-defense-civile', F('Civil defence', 'national defence forces', 'protect citizens',
                                'from thieves, terrorists'),
        ('simple', 'The forces of the nation work so that we can live in peace.'),
        ('pas_a_pas', 'Who protects? The defence forces. Whom? The citizens. Against what? '
                      'Thieves, terrorists, foreign military.'),
        Q('Whom does civil defence protect?', 'the citizens', 'the thieves', 'the terrorists'),
        V('Civil defence protects citizens from terrorists.', True),
        T('Civil defence protects {{1}} from attacks.', 'citizens'),
        Q('Who protects the citizens of Cameroon?', 'the army, the police and the gendarmes',
          'the vendors and the farmers', 'the pupils', n=3),
        V('A person who is not part of civil defence is called a civilian.', True, n=4)),

      N('relation',
        'The police protect people and their properties within the country. The gendarmes also '
        'fight armed robbery and terrorism. The army fights foreign attacks and protects the '
        'borders.',
        'b30-defense-forces', P('Who does what', ('police', 'inside the country'),
                                ('gendarmes', 'armed robbery'), ('army', 'the borders')),
        ('simple', 'Police inside, army at the borders, gendarmes against armed robbers.'),
        ('visuel', 'Soldiers at the border, a policeman in town, gendarmes on the road.'),
        Q('Who protects the national borders?', 'the army', 'the police', 'the civilians'),
        V('The police protect people and their properties within the country.', True),
        T('The army protects the national {{1}}.', 'borders'),
        A('Match each force with its work.', ('police', 'people inside the country'),
          ('gendarmes', 'armed robbery'), ('army', 'foreign attacks')),
        Q('Who fights armed robbery and terrorism, according to the notebook?', 'the gendarmes',
          'the vendors', 'the teachers', n=4),
        V('The army is called a civilian.', False, n=4,
          e='No. A civilian is a person who is not part of civil defence.')),
      ),

    L(ECM, 'Women’s rights', CIT, '2026-11-27',
      'Women’s rights are the liberty and freedom which enable women to integrate in society: '
      'political, social and economic rights. Social rights allow a woman to socialise and '
      'interact in society; they are celebrated on Women’s Day, 8th March. Women may become '
      'managers, directors and head teachers, choose their worship, join social organisations '
      'and marry a husband of their choice.',
      'b30-femme-couv', ['8 March', 'freedom', 'equal rights'],

      N('definition',
        'Women’s rights are the liberty and freedom which enable women to integrate in society: '
        'political, social and economic rights.',
        'b30-femme-def', F('Women’s rights', 'liberty and freedom', 'political', 'social',
                           'economic'),
        ('simple', 'A woman can take part in everything in society, like a man.'),
        ('visuel', 'A woman voting, a woman teaching, a woman directing a company.'),
        Q('What are women’s rights?', 'the liberty and freedom of women in society',
          'the duties of women at home only', 'a kind of tax'),
        V('Women have political, social and economic rights.', True),
        T('Women’s rights enable women to integrate in {{1}}.', 'society'),
        Q('Which one is a type of women’s rights?', 'economic rights', 'animal rights',
          'road rights', n=3),
        V('Women have no economic rights.', False, n=4,
          e='No. Women have political, social and economic rights.')),

      N('liste',
        'Women have the right to become managers and directors, to be head teachers, to choose '
        'their worship, to join social organisations and to marry a husband of their choice.',
        'b30-femme-droits', F('Women can', 'be managers, directors', 'be head teachers',
                              'choose their worship', 'join organisations'),
        ('simple', 'A girl can become what she wants when she grows up.'),
        ('histoire', 'Our school has a headmistress: she has the right to lead the school.'),
        Q('Which is a right of women in the notebook?', 'to become head teachers',
          'to stop going to school', 'to obey only'),
        V('Women have the right to marry a husband of their choice.', True),
        T('Women can become managers and {{1}} of companies.', 'directors'),
        Q('When is International Women’s Day?', '8th March', '1st May', '20th May', n=3),
        Q('Which right lets a woman choose her religion?', 'a form of worship of her choice',
          'the right to vote', 'the right to work', n=4),
        V('Women cannot join social organisations.', False, n=4,
          e='No. They have the right to join social organisations.')),
      ),

    L(SC, 'Smoking', 'Health', '2026-11-27',
      'Smoking is inhaling and exhaling the smoke of dangerous substances, like cigarettes and '
      'pipes. A smoker is a person who smokes. Cigarettes are made from tobacco, which contains '
      'dangerous substances called nicotine and tar. Smoking causes lung cancer and heart '
      'diseases, wastes money, can lead to mental disorders and causes air pollution.',
      'b30-tabac-couv', ['tobacco', 'nicotine', 'say no'],

      N('definition',
        'Smoking is inhaling and exhaling the smoke of dangerous substances, like cigarettes and '
        'pipes. Tobacco contains nicotine and tar.',
        'b30-tabac-def', F('Smoking', 'taking in smoke', 'and sending it out',
                           'tobacco: nicotine, tar'),
        ('simple', 'The smoke goes into the lungs and leaves poison there.'),
        ('visuel', 'A cigarette, and the smoke going into dark lungs.'),
        Q('What dangerous substances does tobacco contain?', 'nicotine and tar',
          'vitamins and water', 'milk and sugar'),
        V('Cigarettes are made from tobacco.', True),
        T('A person who smokes is called a {{1}}.', 'smoker'),
        Q('What does inhaling mean?', 'taking in', 'sending out', 'eating', n=3),
        V('Tobacco is good for the lungs.', False, n=4,
          e='No. Tobacco contains nicotine and tar, which are dangerous.')),

      N('liste',
        'Smoking causes lung cancer and heart diseases, wastes money, can lead to mental '
        'disorders and causes air pollution.',
        'b30-tabac-effets', F('Effects', 'lung cancer', 'heart diseases', 'wastes money',
                              'air pollution'),
        ('simple', 'Smoking harms the smoker, his money and the air of everybody.'),
        ('pas_a_pas', 'Four effects: the lungs and the heart, the money, the mind, the air.'),
        Q('Which disease does smoking cause?', 'lung cancer', 'malaria', 'a cold'),
        V('Smoking wastes money.', True),
        T('Smoking causes air {{1}}.', 'pollution'),
        Q('Which organ is harmed by lung cancer?', 'the lungs', 'the eyes', 'the hair', n=3),
        V('Smoking makes the heart stronger.', False, n=4,
          e='No. Smoking causes heart diseases.')),

      N('liste',
        'To prevent smoking: avoid bad friends and smokers, avoid moving late at night, obey '
        'your teachers, parents and guardians, and avoid alcohol.',
        'b30-tabac-prevenir', F('Say no to smoking', 'avoid bad friends', 'avoid smokers',
                                'obey your parents', 'avoid alcohol'),
        ('simple', 'If someone offers you a cigarette, say no and walk away.'),
        ('histoire', 'An older boy offered Tom a cigarette. Tom said no, left, and told his '
                     'father.'),
        Q('A friend offers you a cigarette. What do you do?', 'say no and walk away',
          'take it to try', 'hide it in your bag'),
        V('Avoiding smokers helps to prevent smoking.', True),
        T('Obey your teachers, parents and {{1}}.', 'guardians'),
        Q('Which one helps to prevent smoking?', 'avoiding bad friends',
          'moving late at night', 'drinking alcohol', n=3),
        V('Drinking alcohol helps to prevent smoking.', False, n=4,
          e='No. We must avoid alcohol too.')),
      ),
]
