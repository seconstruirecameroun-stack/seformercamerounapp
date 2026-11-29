# -*- coding: utf-8 -*-
# KLEIN, social studies exercise book, 16 to 27 November 2026 — twelve
# lessons. Loaded by lecons-klein-cahier-nov29.py.
#
# ALREADY IN THE APP, NOT WRITTEN AGAIN: working together and the right to
# transport (30 October). The useful insects (23 November) are written with
# the harmful insects, in the agropastoral part.
#
# NOT READ: one page is blurred (a definition and a list of types, between
# the useful insects and the important dates). Nothing is asked on it.
#
# ADDED, AND SAID SO:
#   - relief: the notebook names hill, plateau, mountain, valley, plain and
#     slope on a drawing; the lesson gives the short usual meaning of each;
#   - sexual abuse: the notebook gives the definition and the consequences.
#     For a child of seven, the lesson adds the one thing he must be able to
#     do: say no, go away, tell a trusted adult. Questions stay on that and on
#     the notebook, nothing more.
#
# CORRECTED FROM THE NOTEBOOK: « montaine forest » is the montane forest;
# Mount « Nai » is Mount Sinai; the National Day is on 20 May.

GEO = 'Géographie'
SC = 'Sciences et technologies'
HIST = 'Histoire'
MOR = 'Éducation morale'
CIV = 'Éducation civique'
DR = 'Droits humains'

LECONS = [
    # ------------------------------------------------------- 16 November
    L(GEO, 'Relief', 'Geography', '2026-11-16',
      'Relief is the different physical features found on land. It shows how high or low an '
      'area is. Examples of relief are the mountain, the hill, the plateau, the valley, the '
      'plain and the slope.',
      'k29-relief-couv', ['mountain', 'valley', 'plain'],

      N('definition',
        'Relief is the different physical features found on land: it shows how high or low an '
        'area is.',
        'k29-relief-def', F('Relief', 'physical features', 'found on land', 'high or low'),
        ('simple', 'Look at the land around you: up, down, flat. That is relief.'),
        ('visuel', 'A line that goes up a mountain, down into a valley, flat on a plain.'),
        Q('What is relief?', 'the physical features found on land', 'the food we eat',
          'the people of a town'),
        V('Relief shows how high or low an area is.', True),
        T('Relief shows how high or {{1}} an area is.', 'low'),
        Q('Which one is an example of relief?', 'a hill', 'a car', 'a school', n=3),
        V('Relief is the weather of a place.', False, n=4,
          e='No. Relief is the shape of the land: high or low.')),

      N('relation',
        'A mountain is very high land; a hill is lower than a mountain. A plateau is high flat '
        'land, and a slope is the side of a hill.',
        'k29-relief-haut', P('High land', ('mountain', 'very high land'),
                             ('hill', 'lower, smaller'), ('plateau', 'high and flat'),
                             ('slope', 'side of a hill')),
        ('simple', 'The mountain is the giant, the hill is its little brother.'),
        ('visuel', 'A plateau looks like a table: high, with a flat top.'),
        Q('Which is the highest?', 'a mountain', 'a hill', 'a valley'),
        V('A plateau is high and flat.', True),
        T('A hill is lower than a {{1}}.', 'mountain'),
        A('Match each relief with what it is.', ('mountain', 'very high land'),
          ('plateau', 'high and flat'), ('slope', 'side of a hill')),
        Q('What is the side of a hill called?', 'a slope', 'a plain', 'a valley', n=4),
        V('A hill is higher than a mountain.', False, n=4,
          e='No. A mountain is higher than a hill.')),

      N('relation',
        'A valley is low land between hills or mountains. A plain is low flat land.',
        'k29-relief-bas', P('Low land', ('valley', 'between hills'), ('plain', 'low and flat')),
        ('simple', 'Valley and plain are down below; mountain and hill are up high.'),
        ('visuel', 'A river runs in the valley between two hills.'),
        Q('What is a valley?', 'low land between hills', 'very high land',
          'high flat land'),
        V('A plain is low flat land.', True),
        T('A {{1}} is low land between hills or mountains.', 'valley'),
        Q('Where is it easiest to build a big field of crops?', 'on a plain',
          'on a mountain top', 'on a steep slope', n=3),
        Q('Which relief is low and flat?', 'a plain', 'a plateau', 'a hill', n=4),
        V('A valley is at the top of a mountain.', False, n=4,
          e='No. A valley is low land between hills or mountains.')),
      ),

    L(SC, 'Conservation of water creatures', 'Animals', '2026-11-16',
      'We conserve water creatures when we avoid water pollution: we do not throw dirt, '
      'chemicals or oil in water. We do not remove aquatic animals from water. We can also '
      'create aquariums and ponds to keep them.',
      'k29-eau-couv', ['fish', 'clean water', 'pond'],

      N('liste',
        'To conserve water creatures, we avoid water pollution: do not throw dirt, chemicals or '
        'oil in water.',
        'k29-eau-pollution', F('Clean water', 'no dirt', 'no chemicals', 'no oil'),
        ('simple', 'Fish breathe in the water. Dirty water kills them.'),
        ('visuel', 'A black oil stain on a river, and fish floating dead.'),
        Q('What must we NOT throw in water?', 'dirt, chemicals and oil', 'nothing at all',
          'only clean sand'),
        V('Oil in the water harms fish.', True),
        T('We must avoid water {{1}}.', 'pollution'),
        Q('Which action protects water creatures?', 'keeping the river clean',
          'throwing rubbish in the river', 'pouring oil in the stream', n=3),
        V('Throwing chemicals in a river helps the fish.', False, n=4,
          e='No. Chemicals poison the water and kill the fish.')),

      N('liste',
        'We do not remove aquatic animals from water. We can create aquariums and ponds to keep '
        'them.',
        'k29-eau-mare', F('Keep them alive', 'leave them in water', 'an aquarium',
                          'a pond'),
        ('simple', 'Aquatic animals live in water: out of the water they die.'),
        ('visuel', 'A glass box with water and fish: an aquarium.'),
        Q('What is an aquarium?', 'a glass tank of water for fish', 'a kind of tall tree',
          'a market for fish'),
        V('Aquatic animals live in water.', True),
        T('We can create aquariums and {{1}} to keep water creatures.', 'ponds'),
        Q('Which animal is a water creature?', 'a fish', 'a goat', 'a hen', n=3),
        V('We should take fish out of the water to play with them.', False, n=4,
          e='No. Aquatic animals must stay in water.')),
      ),

    L(SC, 'The importance of animals', 'Animals', '2026-11-16',
      'Animals are used as food, like fish and meat; for transportation, like the horse, the '
      'camel and the donkey; as security guards, like the dog; as a source of income; for '
      'farming, like the ox and the donkey; for decoration, with horns and skins; and as a '
      'source of material to make bags, shoes and dresses.',
      'k29-animaux-couv', ['food', 'transport', 'security'],

      N('liste',
        'Animals give us food, like fish and meat, and transport, like the horse, the camel and '
        'the donkey.',
        'k29-animaux-nourriture', P('Animals give', ('fish, meat', 'food'),
                                    ('horse, camel', 'transport')),
        ('simple', 'We eat fish and meat; we ride on horses and camels.'),
        ('visuel', 'A donkey carrying bags of maize to the market.'),
        Q('Which animal is used for transport?', 'the camel', 'the fish', 'the hen'),
        V('Fish and meat are food from animals.', True),
        T('The horse, the camel and the donkey are used for {{1}}.', 'transportation'),
        Q('Which one is food from animals?', 'meat', 'rice', 'cassava', n=3),
        V('We use fish for transport.', False, n=4,
          e='No. Fish is food. The horse, the camel and the donkey carry us.')),

      N('liste',
        'The dog is a security guard. The ox and the donkey help in farming. Animals are also a '
        'source of income.',
        'k29-animaux-travail', P('Animals at work', ('dog', 'security guard'),
                                 ('ox, donkey', 'farming'), ('selling animals', 'income')),
        ('simple', 'The dog guards the house; the ox pulls the plough; selling a goat brings '
                   'money.'),
        ('visuel', 'A dog at the gate, barking at a stranger.'),
        Q('Which animal is a security guard?', 'the dog', 'the ox', 'the camel'),
        V('The ox helps in farming.', True),
        T('Animals are a source of {{1}} when we sell them.', 'income'),
        A('Match each animal with its use.', ('dog', 'security guard'), ('ox', 'farming'),
          ('camel', 'transport')),
        Q('What does source of income mean?', 'a way to get money', 'a kind of food',
          'a type of house', n=4),
        V('The dog is used for farming in the notebook.', False, n=4,
          e='No. The dog is a security guard; the ox and the donkey help in farming.')),

      N('liste',
        'Horns and skins are used for decoration. Animal skins are a source of material to '
        'make bags, shoes and dresses.',
        'k29-animaux-peaux', F('Horns and skins', 'decoration', 'bags', 'shoes, dresses'),
        ('simple', 'Leather is the skin of an animal: it makes bags and shoes.'),
        ('visuel', 'Horns hung on a wall, a leather bag and leather shoes.'),
        Q('What can we make with animal skins?', 'bags and shoes', 'bread and cake', 'water and juice'),
        V('Horns are used for decoration.', True),
        T('Animal skins are used to make bags, shoes and {{1}}.', 'dresses'),
        Q('Which part of an animal is used for decoration?', 'the horns', 'the milk',
          'the eggs', n=3),
        V('Animals are useful only as food.', False, n=4,
          e='No. They also carry us, guard us, help us farm and give us skins.')),
      ),

    # ------------------------------------------------------- 18 November
    L(HIST, 'Terms in a school year', 'Time', '2026-11-18',
      'A complete school year has three terms. The first term begins in September and ends in '
      'December: it is the longest term. The second term goes from January to April. The third '
      'term goes from April to June: it is the shortest term.',
      'k29-trim-couv', ['first term', 'second term', 'third term'],

      N('definition',
        'A complete school year has three terms.',
        'k29-trim-def', F('A school year', 'three terms'),
        ('simple', 'The school year is cut into three parts, with holidays between them.'),
        ('visuel', 'A long road cut into three pieces: term one, term two, term three.'),
        Q('How many terms are there in a school year?', 'three', 'two', 'four'),
        V('A complete school year has three terms.', True),
        T('A complete school year has {{1}} terms.', 'three'),
        Q('What separates the terms?', 'holidays', 'exams only', 'nothing', n=3),
        V('A school year has five terms.', False, n=4, e='No. It has three terms.')),

      N('relation',
        'The first term goes from September to December: it is the longest. The second term '
        'goes from January to April. The third term goes from April to June: it is the '
        'shortest.',
        'k29-trim-mois', P('The terms', ('first term', 'Sept. to Dec.'),
                           ('second term', 'Jan. to April'), ('third term', 'April to June')),
        ('simple', 'We start in September, and the year ends in June.'),
        ('pas_a_pas', 'Term one: Sept., Oct., Nov., Dec. Term two: Jan. to April. Term three: '
                      'April to June.'),
        Q('Which term is the longest?', 'the first term', 'the second term', 'the third term'),
        V('The third term is the shortest.', True),
        T('The first term is the {{1}} term.', 'longest'),
        A('Match each term with its months.', ('first term', 'September to December'),
          ('second term', 'January to April'), ('third term', 'April to June')),
        Q('In which month does the school year begin?', 'September', 'January', 'June', n=4),
        V('The first term is the shortest.', False, n=4,
          e='No. The first term is the longest; the third term is the shortest.')),
      ),

    L(MOR, 'Faithfulness and truthfulness', 'Good behaviour', '2026-11-18',
      'Faithfulness means putting others first and being loyal to family, friends and others. '
      'Its characteristics are loyalty, love, honesty and commitment. Truthfulness is the act '
      'of telling the truth or being truthful. A truthful child never tells lies, does not '
      'cheat and is confident of himself or herself.',
      'k29-fidele-couv', ['loyalty', 'honesty', 'the truth'],

      N('definition',
        'Faithfulness means putting others first and being loyal to family, friends and '
        'others.',
        'k29-fidele-def', F('Faithfulness', 'putting others first', 'being loyal',
                            'to family and friends'),
        ('simple', 'A faithful friend stays with you, in good times and bad times.'),
        ('histoire', 'When his friend was sick, Ali visited him every day: Ali is faithful.'),
        Q('What does faithfulness mean?', 'putting others first and being loyal',
          'telling lies', 'staying away from school'),
        V('A faithful friend is loyal.', True),
        T('Faithfulness means being {{1}} to family and friends.', 'loyal'),
        Q('Which child is faithful?', 'one who stays with his friend when he is sick',
          'one who laughs at his friend', 'one who forgets his friend', n=3),
        V('Faithfulness means thinking only of yourself.', False, n=4,
          e='No. It means putting others first.')),

      N('liste',
        'The characteristics of faithfulness are loyalty, love, honesty and commitment.',
        'k29-fidele-traits', F('Faithfulness is', 'loyalty', 'love', 'honesty',
                               'commitment'),
        ('simple', 'Four words to know: loyalty, love, honesty, commitment.'),
        ('pas_a_pas', 'L for loyalty and love, H for honesty, C for commitment.'),
        Q('Which one is a characteristic of faithfulness?', 'loyalty', 'laziness', 'anger'),
        V('Honesty is a characteristic of faithfulness.', True),
        T('Loyalty, love, honesty and {{1}} are signs of faithfulness.', 'commitment'),
        Q('How many characteristics does the notebook give?', 'four', 'two', 'six', n=3),
        V('Cheating is a characteristic of faithfulness.', False, n=4,
          e='No. Honesty is; cheating is the opposite.')),

      N('relation',
        'Truthfulness is telling the truth. A truthful child never tells lies, does not cheat '
        'and is confident of himself or herself.',
        'k29-fidele-verite', F('A truthful child', 'never tells lies', 'does not cheat',
                               'is confident'),
        ('simple', 'Say what really happened, even when it is hard.'),
        ('histoire', 'Paul broke a cup and told his mother at once. She was proud of him: he '
                     'is truthful.'),
        Q('What is truthfulness?', 'telling the truth', 'telling stories',
          'keeping quiet always'),
        V('A truthful child does not cheat.', True),
        T('A truthful child never tells {{1}}.', 'lies'),
        Q('Which child is truthful?', 'Paul, who says he broke the cup',
          'Ben, who hides the broken cup', 'Tom, who blames his sister', n=3),
        Q('A truthful child is…', 'confident of himself', 'afraid of everybody',
          'always lying', n=4),
        V('A truthful child copies his friend’s answers.', False, n=4,
          e='No. A truthful child does not cheat.')),
      ),

    L(CIV, 'Vigilante groups', 'Security', '2026-11-18',
      'A vigilante group is a group of people who volunteer to maintain peace and security in '
      'the community. They assist the police and other law enforcement agencies to arrest '
      'criminals, and they protect and preserve people and property.',
      'k29-vigil-couv', ['volunteers', 'peace', 'security'],

      N('definition',
        'A vigilante group is a group of people who volunteer to maintain peace and security in '
        'the community.',
        'k29-vigil-def', F('Vigilante group', 'volunteers', 'peace and security',
                           'in the community'),
        ('simple', 'Neighbours who watch over the quarter at night, without being paid.'),
        ('visuel', 'Men with torches walking around the quarter at night.'),
        Q('What is a vigilante group?', 'people who volunteer to keep peace',
          'a group of thieves', 'a football team'),
        V('Members of a vigilante group are volunteers.', True),
        T('A vigilante group maintains peace and {{1}} in the community.', 'security'),
        Q('Where does a vigilante group work?', 'in the community', 'in another country',
          'only in schools', n=3),
        V('A vigilante group is paid by thieves.', False, n=4,
          e='No. Its members volunteer to keep peace and security.')),

      N('liste',
        'Vigilante groups assist the police to arrest criminals, and they protect and preserve '
        'people and property.',
        'k29-vigil-roles', F('Their roles', 'assist the police', 'arrest criminals',
                             'protect people', 'protect property'),
        ('simple', 'They help the police; they do not replace them.'),
        ('visuel', 'A vigilante calls the police when he sees a thief.'),
        Q('Who do vigilante groups assist?', 'the police', 'the criminals', 'the thieves'),
        V('Vigilante groups protect people and property.', True),
        T('They assist the police to arrest {{1}}.', 'criminals'),
        Q('Which is a role of a vigilante group?', 'protecting property', 'stealing goats',
          'closing the schools', n=3),
        V('Vigilante groups help criminals to escape.', False, n=4,
          e='No. They help the police to arrest criminals.')),
      ),

    # ------------------------------------------------------- 20 November
    L(MOR, 'Greeting', 'Good behaviour', '2026-11-20',
      'A greeting is an action, or gesture, you do or a word you say when you meet someone. We '
      'greet by words, by a handshake, by waving, by an elbow bump, by bowing for boys, by '
      'curtseying for girls, by a high five and by embracing.',
      'k29-salut-couv', ['handshake', 'waving', 'bowing'],

      N('definition',
        'A greeting is an action, or gesture, you do or a word you say when you meet someone.',
        'k29-salut-def', F('A greeting', 'a gesture you do', 'or a word you say',
                           'when you meet someone'),
        ('simple', 'Good morning, hello, a wave: all these are greetings.'),
        ('visuel', 'Two children meet at the school gate and say good morning.'),
        Q('What is a greeting?', 'a gesture or word when you meet someone',
          'a kind of food we eat', 'a game we play at break'),
        V('Good morning is a greeting.', True),
        T('We greet someone when we {{1}} him or her.', 'meet'),
        Q('Which one is a greeting?', 'Good morning, Madam!', 'Give me your pen!',
          'Go away!', n=3),
        V('A greeting can only be a word.', False, n=4,
          e='No. It can also be a gesture: a handshake, a wave, a bow.')),

      N('liste',
        'Ways of greeting: words, handshake, waving, elbow bump, bowing for boys, curtseying '
        'for girls, high five and embracing.',
        'k29-salut-facons', F('Ways of greeting', 'words, handshake', 'waving, elbow bump',
                              'bowing, curtseying', 'high five, embracing'),
        ('simple', 'Boys bow; girls curtsey; friends give a high five.'),
        ('visuel', 'A girl bends her knees a little in front of an elder: she curtseys.'),
        Q('How do girls greet in the notebook?', 'by curtseying', 'by bowing',
          'by shouting'),
        V('Boys greet by bowing.', True),
        T('We shake {{1}} to greet someone.', 'hands'),
        A('Match each way of greeting with what we do.', ('handshake', 'hold hands'),
          ('waving', 'move the hand'), ('embracing', 'hug')),
        Q('How many ways of greeting are in the notebook?', 'eight', 'two', 'twelve', n=4),
        V('An elbow bump is a way of greeting.', True, n=4)),
      ),

    L(DR, 'The right to culture', 'Rights', '2026-11-20',
      'Culture is the way of life of a group of people. We have the right to know and practise '
      'our culture, to love and respect our culture, and to respect other people’s culture.',
      'k29-culture-couv', ['culture', 'way of life'],

      N('definition',
        'Culture is the way of life of a group of people.',
        'k29-culture-def', F('Culture', 'the way of life', 'of a group of people'),
        ('simple', 'Our food, our dances, our language, our clothes: all that is our culture.'),
        ('visuel', 'Dancers in traditional dress at a village festival.'),
        Q('What is culture?', 'the way of life of a group of people', 'a kind of food we cook',
          'a school subject'),
        V('Dances and languages are part of culture.', True),
        T('Culture is the way of {{1}} of a group of people.', 'life'),
        Q('Which one is part of culture?', 'traditional dances', 'the weather', 'the sea',
          n=3),
        V('Culture is the money of a group of people.', False, n=4,
          e='No. Culture is their way of life.')),

      N('liste',
        'We have the right to know and practise our culture, to love and respect our culture, '
        'and to respect other people’s culture.',
        'k29-culture-droits', F('We have the right to', 'know and practise it',
                                'love and respect it', 'respect other cultures'),
        ('simple', 'Love your culture, and respect the culture of others too.'),
        ('histoire', 'At the cultural day, Mary danced her dance and clapped for her friends '
                     'who danced theirs.'),
        Q('Which right do we have?', 'to know and practise our culture',
          'to laugh at other cultures', 'to forget our culture'),
        V('We must respect other people’s culture.', True),
        T('We have the right to know and {{1}} our culture.', 'practise'),
        Q('Mary’s friend dances another dance. What should Mary do?', 'respect it',
          'laugh at it', 'stop the dance', n=3),
        V('We should laugh at other people’s culture.', False, n=4,
          e='No. We have to respect other people’s culture.')),
      ),

    # ------------------------------------------------------- 23 November
    L(GEO, 'Vegetation', 'Geography', '2026-11-23',
      'Vegetation is all the types of plants that grow in a particular area. There are five '
      'types: the savanna grassland, the mangrove forest, the tropical evergreen forest, the '
      'montane forest and the desert vegetation.',
      'k29-veg-couv', ['savanna', 'mangrove', 'forest'],

      N('definition',
        'Vegetation is all the types of plants that grow in a particular area.',
        'k29-veg-def', F('Vegetation', 'all the plants', 'of a particular area'),
        ('simple', 'Grass, bushes and trees of one place make its vegetation.'),
        ('visuel', 'From a plane: green forest here, yellow grass there.'),
        Q('What is vegetation?', 'all the plants of an area', 'all the animals of an area',
          'all the rivers of an area'),
        V('Vegetation is made of plants.', True),
        T('Vegetation is all the types of {{1}} that grow in an area.', 'plants'),
        Q('Which one is part of vegetation?', 'trees', 'houses', 'cars', n=3),
        V('Vegetation means the animals of a place.', False, n=4,
          e='No. Vegetation means the plants of a place.')),

      N('liste',
        'The five types of vegetation are the savanna grassland, the mangrove forest, the '
        'tropical evergreen forest, the montane forest and the desert vegetation.',
        'k29-veg-types', F('Types', 'savanna grassland', 'mangrove forest',
                           'tropical evergreen forest', 'montane forest', 'desert vegetation'),
        ('simple', 'Savanna has tall grass; the evergreen forest stays green all year.'),
        ('pas_a_pas', 'Five types: grass (savanna), salt water (mangrove), always green '
                      '(evergreen), mountains (montane), very dry (desert).'),
        Q('How many types of vegetation are in the notebook?', 'five', 'two', 'nine'),
        V('The mangrove forest is a type of vegetation.', True),
        T('The savanna {{1}} is a type of vegetation.', 'grassland'),
        A('Match each vegetation with what it is like.', ('savanna', 'tall grass'),
          ('evergreen forest', 'green all year'), ('desert', 'very dry')),
        Q('Which forest grows on mountains?', 'the montane forest', 'the mangrove forest',
          'the savanna', n=4),
        V('The desert vegetation has many big green trees.', False, n=4,
          e='No. The desert is very dry: there are very few plants.')),
      ),

    # ------------------------------------------------------- 25 November
    L(HIST, 'Important dates and events', 'Time', '2026-11-25',
      '1st January is New Year’s Day. 11th February is Youth Day. 8th March is Women’s Day. 1st '
      'May is Labour Day. 20th May is the National Day. 5th October is Teachers’ Day. 25th '
      'December is Christmas Day.',
      'k29-dates-couv', ['11 February', '20 May', '25 December'],

      N('relation',
        '1st January is New Year’s Day, 11th February is Youth Day and 8th March is Women’s '
        'Day.',
        'k29-dates-un', P('Dates', ('1 January', 'New Year’s Day'), ('11 February', 'Youth Day'),
                          ('8 March', 'Women’s Day')),
        ('simple', 'The year begins with New Year’s Day; the youth have their day in '
                   'February.'),
        ('visuel', 'Pupils marching on 11 February for Youth Day.'),
        Q('When is Youth Day?', '11th February', '1st May', '25th December'),
        V('8th March is Women’s Day.', True),
        T('Youth Day is on the {{1}} of February.', '11th'),
        Q('Which day is on 1st January?', 'New Year’s Day', 'Christmas Day', 'Labour Day',
          n=3),
        V('Women’s Day is on 11th February.', False, n=4,
          e='No. Women’s Day is on 8th March. 11th February is Youth Day.')),

      N('relation',
        '1st May is Labour Day, 20th May is the National Day, 5th October is Teachers’ Day and '
        '25th December is Christmas Day.',
        'k29-dates-deux', P('Dates', ('1 May', 'Labour Day'), ('20 May', 'National Day'),
                            ('5 October', 'Teachers’ Day'), ('25 December', 'Christmas Day')),
        ('simple', 'May has two big days: Labour Day on the 1st, National Day on the 20th.'),
        ('visuel', 'Flags everywhere on 20 May for the National Day.'),
        Q('When is the National Day?', '20th May', '1st May', '5th October'),
        V('25th December is Christmas Day.', True),
        T('Christmas Day is on the {{1}} of December.', '25th'),
        A('Match each date with its event.', ('1st May', 'Labour Day'),
          ('20th May', 'National Day'), ('25th December', 'Christmas Day')),
        Q('Which day honours workers?', 'Labour Day', 'Youth Day', 'Christmas Day', n=4),
        V('The National Day is on 1st May.', False, n=4,
          e='No. 1st May is Labour Day. The National Day is on 20th May.')),
      ),

    L(MOR, 'The Ten Commandments', 'Religious education', '2026-11-25',
      'The Ten Commandments are the laws of God that guide human beings to live a good life. '
      'God gave them to Moses on Mount Sinai. They say: have only one God, do not take God’s '
      'name in vain, keep the Sabbath day holy, honour your father and mother, do not kill, do '
      'not commit adultery, do not steal, do not lie, do not desire what belongs to your '
      'neighbour.',
      'k29-comm-couv', ['Moses', 'Mount Sinai', 'ten'],

      N('definition',
        'The Ten Commandments are the laws of God that guide human beings to live a good life. '
        'God gave them to Moses on Mount Sinai.',
        'k29-comm-def', F('Ten Commandments', 'laws of God', 'given to Moses',
                          'on Mount Sinai'),
        ('simple', 'Ten rules from God to help people live a good life.'),
        ('histoire', 'Moses climbed Mount Sinai and came down with the ten laws of God.'),
        Q('To whom did God give the Ten Commandments?', 'Moses', 'Noah', 'David'),
        V('God gave the commandments on Mount Sinai.', True),
        T('There are {{1}} commandments.', 'ten'),
        Q('On which mountain were they given?', 'Mount Sinai', 'Mount Cameroon', 'Mount Kenya', n=3),
        V('The commandments were given on Mount Cameroon.', False, n=4,
          e='No. They were given on Mount Sinai.')),

      N('liste',
        'You shall have only one God, not call God’s name in vain, keep the Sabbath day holy, '
        'and honour your father and mother.',
        'k29-comm-dieu', F('Commandments 1 to 4', 'only one God', 'God’s name not in vain',
                           'keep the Sabbath holy', 'honour your parents'),
        ('simple', 'The first ones speak of God; the fourth one speaks of our parents.'),
        ('pas_a_pas', 'One: one God. Two: his name. Three: the Sabbath. Four: father and '
                      'mother.'),
        Q('Which commandment speaks of our parents?', 'honour your father and mother',
          'you shall not steal', 'you shall not kill'),
        V('We must keep the Sabbath day holy.', True),
        T('Honour your father and your {{1}}.', 'mother'),
        Q('What is the first commandment in the notebook?', 'You shall have only one God',
          'You shall not lie', 'You shall not steal', n=3),
        V('The commandments ask us to honour our father and mother.', True, n=4)),

      N('liste',
        'You shall not kill, not steal, not lie, and not desire what belongs to your '
        'neighbour.',
        'k29-comm-autres', F('Commandments 5 to 10', 'do not kill', 'do not steal',
                             'do not lie', 'do not desire', 'your neighbour’s things'),
        ('simple', 'Respect the life and the things of others, and tell the truth.'),
        ('histoire', 'Ben found a pen that was not his. He gave it back: he did not steal.'),
        Q('Which one is a commandment?', 'You shall not steal', 'You shall eat rice',
          'You shall play football'),
        V('One commandment says: you shall not lie.', True),
        T('You shall not {{1}}: give back what is not yours.', 'steal'),
        Q('Ben finds a pen that is not his. What should he do?', 'give it back',
          'keep it secretly', 'throw it away', n=3),
        V('The commandments allow us to take our neighbour’s things.', False, n=4,
          e='No. You shall not desire what belongs to your neighbour.')),
      ),

    # ------------------------------------------------------- 27 November
    L(MOR, 'Sexual abuse', 'Protection', '2026-11-27',
      'Sexual abuse is the act of forcing someone to have sexual intercourse. It leads to '
      'unwanted pregnancy, abortion, death, the spread of diseases, more school drop-outs and '
      'frustration. Your body belongs to you: if someone touches you in a way you do not like, '
      'say no, go away and tell a trusted adult.',
      'k29-abus-couv', ['my body', 'say no', 'tell an adult'],

      N('definition',
        'Sexual abuse is the act of forcing someone to have sexual intercourse.',
        'k29-abus-def', F('Sexual abuse', 'forcing someone', 'it is never allowed'),
        ('simple', 'Nobody has the right to force another person. It is wrong and it is '
                   'punished by the law.'),
        ('visuel', 'A big red stop sign: nobody may force you.'),
        Q('What is sexual abuse?', 'forcing someone to have sexual intercourse',
          'a kind of sickness of the eyes', 'a game played at school'),
        V('Sexual abuse is wrong and forbidden.', True),
        T('Sexual abuse is the act of {{1}} someone.', 'forcing'),
        Q('Is it ever allowed to force someone?', 'No, never', 'Yes, sometimes',
          'Yes, if he is older', n=3),
        V('A child who is abused has done something wrong.', False, n=4,
          e='No. The child is never guilty. The adult who abuses is the one who is wrong.')),

      N('liste',
        'Sexual abuse leads to unwanted pregnancy, abortion, death, the spread of diseases, '
        'more school drop-outs and frustration.',
        'k29-abus-suites', F('It leads to', 'unwanted pregnancy', 'spread of diseases',
                             'school drop-outs', 'frustration'),
        ('simple', 'Abuse hurts the body and the heart, and it can stop a child from going to '
                   'school.'),
        ('pas_a_pas', 'Learn the list: pregnancy, abortion, death, diseases, drop-outs, '
                      'frustration.'),
        Q('Which one is a consequence of sexual abuse?', 'the spread of diseases',
          'good results at school', 'a happy life'),
        V('Sexual abuse can make children leave school.', True),
        T('Sexual abuse leads to the spread of {{1}}.', 'diseases'),
        Q('What is a school drop-out?', 'a child who stops going to school',
          'a child who comes early', 'a new classroom', n=3),
        V('Sexual abuse has no consequences.', False, n=4,
          e='No. It leads to pregnancy, diseases, drop-outs and frustration.')),

      N('relation',
        'Your body belongs to you. If someone touches you in a way you do not like, say no, go '
        'away and tell a trusted adult.',
        'k29-abus-proteger', F('Protect yourself', 'say no', 'go away',
                               'tell a trusted adult'),
        ('simple', 'You are never in trouble for telling. Tell your parents or your teacher.'),
        ('pas_a_pas', 'One: say no, loudly. Two: go away. Three: tell your mother, your father '
                      'or your teacher. Keep telling until someone helps you.'),
        Q('Someone touches you in a way you do not like. What do you do?',
          'say no, go away and tell an adult', 'keep it a secret',
          'say nothing and stay'),
        V('Your body belongs to you.', True),
        T('Say no, go away and {{1}} a trusted adult.', 'tell'),
        Q('Who is a trusted adult?', 'your parents or your teacher', 'a stranger in the street',
          'nobody', n=3),
        V('If someone asks you to keep a bad touch secret, you must obey.', False, n=4,
          e='No. Bad secrets must be told. Tell a trusted adult.')),
      ),

    L(SC, 'Contagious diseases', 'Health', '2026-11-27',
      'Contagious diseases are diseases that easily cross from one person to another, for '
      'example Covid 19, measles, smallpox, chickenpox, monkeypox, the common cold, '
      'tuberculosis, mumps and hepatitis. To prevent them: wash and prepare food properly, wash '
      'your hands often, clean common surfaces, sneeze into your sleeve, do not share personal '
      'items, get vaccinated and go to the hospital when sick.',
      'k29-conta-couv', ['wash hands', 'vaccines', 'hospital'],

      N('definition',
        'Contagious diseases are diseases that easily cross from one person to another.',
        'k29-conta-def', F('Contagious diseases', 'they cross easily', 'from one person',
                           'to another'),
        ('simple', 'One sick child in class can give the sickness to the others.'),
        ('visuel', 'A child sneezes; tiny drops fly to his neighbour.'),
        Q('What are contagious diseases?', 'diseases that pass from person to person',
          'diseases nobody can catch', 'kinds of food'),
        V('A contagious disease can pass from one person to another.', True),
        T('Contagious diseases cross easily from one {{1}} to another.', 'person'),
        Q('Why do we stay home when we have a contagious disease?',
          'not to give it to others', 'to play games', 'to eat more', n=3),
        V('A contagious disease stays with one person only.', False, n=4,
          e='No. It passes easily from one person to another.')),

      N('liste',
        'Examples of contagious diseases are Covid 19, measles, smallpox, chickenpox, '
        'monkeypox, the common cold, tuberculosis, mumps and hepatitis.',
        'k29-conta-exemples', F('Examples', 'Covid 19, measles', 'smallpox, chickenpox',
                                'monkeypox, common cold', 'tuberculosis, mumps',
                                'hepatitis'),
        ('simple', 'The common cold is the one you know best: it passes when we sneeze.'),
        ('pas_a_pas', 'Group them: the pox family (small, chicken, monkey), then cold, measles, '
                      'mumps, TB, hepatitis, Covid.'),
        Q('Which one is a contagious disease?', 'measles', 'a broken leg', 'a toothache'),
        V('The common cold is a contagious disease.', True),
        T('Covid 19 is caused by the corona {{1}}.', 'virus'),
        Q('Which one is NOT a contagious disease?', 'a broken arm', 'chickenpox',
          'tuberculosis', n=3),
        Q('What does TB stand for?', 'tuberculosis', 'tooth bite', 'too bad', n=4),
        V('Mumps is a contagious disease.', True, n=4)),

      N('liste',
        'To prevent them: wash your hands often, prepare food properly, cough and sneeze into '
        'your sleeve, do not share personal items, get vaccinated, go to the hospital.',
        'k29-conta-prevenir', F('Prevention', 'wash your hands often', 'sneeze into your sleeve',
                                'do not share clothes', 'get vaccinated',
                                'go to the hospital'),
        ('simple', 'Clean hands and a vaccine are the two best shields.'),
        ('pas_a_pas', 'Before eating: wash your hands. When you sneeze: into your sleeve. When '
                      'you are sick: go to the hospital.'),
        Q('Where should you sneeze?', 'into your sleeve', 'on your friend',
          'on the food'),
        V('Getting vaccinated helps to prevent contagious diseases.', True),
        T('Wash your {{1}} often.', 'hands'),
        Q('Which action prevents contagious diseases?', 'cleaning common surfaces',
          'sharing your clothes', 'sneezing on the table', n=3),
        Q('What should you do when you are sick?', 'go to the hospital', 'share your cup',
          'go to a crowded party', n=4),
        V('We can share our underwear with friends.', False, n=4,
          e='No. Personal items like underwear and clothes are not shared.')),
      ),
]
