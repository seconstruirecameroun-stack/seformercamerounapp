# -*- coding: utf-8 -*-
# BRAYNE, English Language exercise book, 9 to 30 November 2026 — fourteen
# lessons, in English.
#
# ALREADY IN THE APP, NOT REWRITTEN: the Grammar and Vocabulary exercise of
# 9 November (adjectives, comparing, relative and possessive pronouns, a/an/the,
# antonyms, synonyms) and the Malaria cloze text: all these subjects have their
# lessons in the base. His mistakes there (an oasis, an hour, the girl who won,
# Which of the girls) come back as reminder questions below, in the present
# tense lesson and in the birthday lesson. The home work (workbook pages) is
# not a lesson.
#
# CORRECTED FROM THE NOTEBOOK:
# - Homophones: the notebook lists rice/rise, prize/price, full/fool, been/beam
#   and steal/steel/stole. Rice/rise, prize/price and full/fool do NOT sound
#   the same (s/z, short/long vowel): the lesson says so and teaches them as
#   look-alikes, not homophones. been/beam, stole and « aid/eight » are left out
#   (eight is taught with its real homophone, ate).
# - Verbs: « the many linking verbs » read as « the main ».
# - Simple past: « we use past participle for actions that have already
#   finished » is imprecise; the lesson says the past participle comes after
#   have, has or had (I have eaten).
# - Homonyms: « a bat: a bird that has teeth » — a bat flies but is not a bird,
#   it is a mammal. « Sentence: well punctuated phrases » becomes « a group of
#   words that makes complete sense ».
# - Narrative sample: « blew off the candles » becomes « blew out ».
# - Adverbs: « modifies a verb, an adjective or another verb » becomes
#   « another adverb »; « ran in to the classroom » becomes « into ».
# - Compound words: « joint » becomes « joined ». The closing note (« compound
#   words maintain their meaning when joined but have different meaning when
#   separated ») is muddled and is not taught. semi-circle and anti-body
#   (prefixes, one uncertain) are not used as examples; father-in-law and
#   sister-in-law are.
# - Similes: « as flat as pancake » becomes « as flat as a pancake »; « the exams
#   was » becomes « were ». The similes with Satan and the bible, the one hidden
#   by an ink stain and « busy as an ant/bee » (uncertain) are left out.
# - Comparison of irregular adverbs: the notebook puts « good / well » and
#   « many / much ». Good and many are adjectives; the adverbs are well and
#   much (same comparative and superlative). « The positive degree do not
#   change » becomes « does not ».
# - Prepositions: « up » (« it’s shining up there ») is used as an adverb and is
#   not taught; the example with his part of town is not copied.
#
# JUMBLED SENTENCES. He scored 2/10 on the farmer story of 26 November and the
# teacher wrote no correction. The lesson keeps only what is certain: left his
# house → first made fire → digging holes → a snake bit his hand → he shouted,
# his wife came → rushed to the hospital → the doctor applied medicine →
# recovered. Two sentences are left out of the ordering questions: « He
# started planting yams » (it could come before or after the digging) and
# « The wife tied his hand with a rope » (tying a snakebite is no longer
# advised in first aid; the lesson does not teach it as a step). The morning
# routine (19 November) is used without the uncertain time 7:30/7:40, and only
# where the order is sure. The other short stories are written for the
# lesson, without names.
#
# PRIVATE DATA: neither his date of birth nor his part of town is used; the
# dates in the examples (3 May, 12 March) are made up. No names of classmates.
#
# DATES. Verbs and the simple present follow the homophones of 16 November
# without a date: they take 16 November. Compound words follow the adverbs of
# 23 November without a date: 23 November. The present tense exercise of
# 17 November is in the present tense lesson. The essay of 27 November gets
# its own lesson (his mistakes in it are the targets).

AN = 'Anglais'
GR = 'Grammar'
VO = 'Vocabulary'
WR = 'Writing'


def VE(affirmation, vrai, n=1, e=None):
    return V(affirmation, vrai, n=n, e=e or ('Yes.' if vrai else 'No.'))


def CE(question, *jetons, n=3, e=None):
    return C(question, *jetons, n=n, e=e or ' Then: '.join(jetons))


LECONS = [
    # ------------------------------------------------------- 16 November
    L(AN, 'Homophones: same sound, new spelling', VO, '2026-11-16',
      'Homophones are words that have the same pronunciation but different spelling and '
      'meaning: see and sea, meat and meet, right and write, son and sun, two, to and too. We '
      'choose the right one by its meaning. Careful: rice and rise, prize and price, full and '
      'fool look alike but do not sound the same, so they are not homophones.',
      'b41c-homoph-couv', ['see, sea', 'meat, meet', 'two, to, too'],

      N('definition',
        'Homophones are words that have the same pronunciation but different spelling and '
        'meaning, like see and sea, meat and meet, son and sun.',
        'b41c-homoph-def', P('Homophones', ('see', 'sea'), ('meat', 'meet'), ('right', 'write'),
                             ('son', 'sun')),
        ('simple', 'Say them aloud: you hear the same word. Write them: the letters change, and '
                   'so does the meaning.'),
        ('analogie', 'Like twins: they sound alike, but each has its own name and its own life.'),
        Q('What do homophones have in common?', 'the same pronunciation', 'the same spelling',
          'the same meaning'),
        VE('See and sea are homophones.', True,
           e='Yes. They sound the same but are spelt differently.'),
        T('Homophones have the same {{1}} but a different spelling.', 'pronunciation'),
        Q('Which pair are homophones?', 'son and sun', 'son and soon', 'sun and sin', n=3),
        Q('Homophones have…', 'a different spelling and meaning', 'the same spelling and meaning',
          'different sounds', n=4),
        VE('Homophones are always spelt the same way.', False, n=4,
           e='No. Homophones sound the same but are spelt differently.')),

      N('liste',
        'We choose the homophone by its meaning: I write with my right hand; we meet to eat '
        'meat; a piece of bread; peace in the country; a plane in the sky.',
        'b41c-homoph-sens', F('Choose by meaning', 'write a letter', 'my right hand',
                              'a piece of bread', 'peace in the land', 'a plane in the sky'),
        ('pas_a_pas', 'Read the whole sentence. Ask what it means. Then pick the spelling that '
                      'goes with that meaning.'),
        ('visuel', 'A boy writing a letter with his right hand, a plane flying above him.'),
        Q('Choose: I ___ a letter to my uncle.', 'write', 'right'),
        Q('Choose: There are seven days in a ___.', 'week', 'weak'),
        T('Choose sea or see: the boat sails on the {{1}}.', 'sea'),
        T('Choose piece or peace: I eat a {{1}} of bread.', 'piece'),
        A('Match each word with its meaning.', ('flour', 'powder for bread'),
          ('flower', 'part of a plant'), ('tail', 'end of an animal'), ('tale', 'a story')),
        Q('Which sentence is correct?', 'The plane flies in the sky.',
          'The plain flies in the sky.', n=4),
        VE('Two, to and too sound the same.', True, n=4,
           e='Yes. Two, to and too are homophones.')),

      N('relation',
        'Careful: rice and rise, prize and price, full and fool look alike but do not sound the '
        'same. They are not homophones.',
        'b41c-homoph-faux', P('Not homophones', ('rice', 'rise'), ('prize', 'price'),
                              ('full', 'fool')),
        ('simple', 'Rice ends with an s sound; rise ends with a z sound. Full is short; fool is '
                   'long, like in school.'),
        ('pas_a_pas', 'Say the two words aloud. Exactly the same sound? Homophones. A small '
                      'difference? Not homophones.'),
        VE('Rice and rise are homophones.', False,
           e='No. Rice ends with an s sound, rise with a z sound.'),
        Q('Which pair are NOT homophones?', 'full and fool', 'tail and tale', 'sole and soul'),
        T('Full and fool do {{1}} sound the same.', 'not'),
        Q('Which pair are real homophones?', 'waste and waist', 'prize and price',
          'rice and rise', n=3),
        VE('Prize and price sound exactly the same.', False, n=4,
           e='No. Prize ends with a z sound, price with an s sound.'),
        Q('Which word is a homophone of eight?', 'ate', 'aid', 'eat', n=4)),
      ),

    L(AN, 'Verbs: to be and to have', GR, '2026-11-16',
      'A verb is a word that describes an action or the state of being. There are action verbs '
      '(main verbs) and auxiliary verbs (helping verbs). The main auxiliary verbs are to be (am, '
      'is, are, was, were) and to have (has, have, had). In the past we say I, he, she, it was, '
      'but we, you, they were.',
      'b41c-verbe-couv', ['am, is, are', 'was, were', 'has, have, had'],

      N('definition',
        'A verb is a word that describes an action or the state of being. Action verbs are main '
        'verbs; auxiliary verbs are helping verbs.',
        'b41c-verbe-def', P('Verbs', ('action verbs', 'main verbs'),
                            ('auxiliary verbs', 'helping verbs')),
        ('simple', 'Run, eat, write: you can do them, they are action verbs. Am, is, have help '
                   'other verbs.'),
        ('analogie', 'The auxiliary verb is like a helper who carries the bag for the main verb: '
                     'I am eating.'),
        Q('What is a verb?', 'a word for an action or a state', 'a word for a place',
          'a word for a colour'),
        VE('Run, eat and write are action verbs.', True),
        T('Auxiliary verbs are also called {{1}} verbs.', 'helping'),
        Q('Which word is a verb?', 'dance', 'table', 'happy', n=3),
        Q('Am, is and are come from the verb…', 'to be', 'to have', 'to go', n=4),
        VE('Has, have and had come from the verb to be.', False, n=4,
           e='No. They come from the verb to have.')),

      N('liste',
        'To be: I am, you are, he/she/it is, we are, they are. In the past: I was, he/she/it '
        'was, but we, you, they were.',
        'b41c-verbe-etre', F('To be', 'I am → I was', 'he, she, it is → was',
                             'we, you, they are → were'),
        ('simple', 'One person: was. Many people: were. My friend was there; my friends were '
                   'there.'),
        ('pas_a_pas', 'Find the subject. Is it I, he, she, it or one thing? Was. Is it we, you, '
                      'they or many things? Were.'),
        Q('Choose: They ___ at school yesterday.', 'were', 'was'),
        Q('Choose: She ___ my sister.', 'is', 'are', 'am'),
        T('Yesterday, the children {{1}} (to be) happy.', 'were'),
        Q('Which sentence is correct?', 'All my parents were there.',
          'All my parents was there.', n=3),
        Q('With we, you and they, the past of to be is…', 'were', 'was', 'is', n=4),
        VE('We say: my friends was there.', False, n=4,
           e='No. Friends is plural: my friends were there.')),

      N('liste',
        'To have: I have, you have, he/she/it has, we have, they have. In the past it is had '
        'for everybody.',
        'b41c-verbe-avoir', F('To have', 'I, you, we, they have', 'he, she, it has',
                              'past: had for all'),
        ('simple', 'Only he, she and it say has. Everybody says had in the past.'),
        ('visuel', 'A boy holding a ball: he has a ball. Two boys: they have a ball.'),
        Q('Choose: He ___ a new bike.', 'has', 'have'),
        VE('The past tense of have is had.', True),
        T('My mother {{1}} (to have) two sons.', 'has'),
        Q('Choose: Yesterday we ___ rice for lunch.', 'had', 'has', 'have', n=3),
        Q('Which is correct?', 'It has four legs.', 'It have four legs.', n=4),
        VE('We say: they has a big house.', False, n=4,
           e='No. With they we say: they have a big house.')),
      ),

    L(AN, 'The simple present tense: s, es, ies', GR, '2026-11-16',
      'The simple present tense speaks about habitual actions, things we do always or '
      'regularly, and about facts. With he, she, it we add s, es or ies: he writes, she '
      'washes, he watches, it goes, it flies. Verbs in s, ss, sh, ch, o, x take es. A verb in '
      'y after a consonant changes y to i and adds es. With I, you, we, they the verb stays '
      'the same.',
      'b41c-present-couv', ['he watches', 'she washes', 'it flies'],

      N('definition',
        'The simple present tense speaks about habitual actions (things we do always or '
        'regularly) and about facts.',
        'b41c-present-def', F('Simple present', 'habits: I go to school',
                              'every day, always', 'and facts'),
        ('simple', 'Every morning I brush my teeth: it is a habit, so we use the simple '
                   'present.'),
        ('analogie', 'The simple present is like your timetable: it tells what happens again '
                     'and again.'),
        Q('The simple present tense speaks about…', 'habits and facts', 'only tomorrow',
          'only yesterday'),
        VE('«I go to school every day» tells a habit.', True),
        T('We use the simple {{1}} tense for habits and facts.', 'present'),
        Q('Which sentence tells a habit?', 'I brush my teeth every morning.',
          'I brushed my teeth last night.', 'I will brush them tomorrow.', n=3),
        Q('Which sentence is in the simple present?', 'She sings in the choir.',
          'She sang in the choir.', 'She will sing in the choir.', n=4),
        VE('The simple present tells about things we do regularly.', True, n=4)),

      N('relation',
        'With he, she, it we add s: he writes, she plays. Verbs ending in s, ss, sh, ch, o, x '
        'take es: she washes, he watches, it goes.',
        'b41c-present-es', P('He, she, it', ('write', 'writes'), ('wash', 'washes'),
                             ('watch', 'watches'), ('go', 'goes')),
        ('simple', 'Watch ends in ch: we add es, so he watches. Wash ends in sh: she washes.'),
        ('pas_a_pas', 'Look at the end of the verb. s, ss, sh, ch, o or x? Add es. Otherwise, '
                      'just add s.'),
        Q('Choose: He ___ television after school.', 'watches', 'watch', 'watchs'),
        Q('Choose: She ___ the plates.', 'washes', 'wash', 'washs'),
        T('My father {{1}} (to watch) the news.', 'watches'),
        T('The baby {{1}} (to kiss) her mother.', 'kisses'),
        Q('Which verb takes es with he?', 'fix', 'play', 'write', n=3),
        Q('Which is correct?', 'He watches the match.', 'He watch the match.',
          'He watchs the match.', n=4),
        VE('We write: she wash her dress.', False, n=4,
           e='No. Wash ends in sh: she washes her dress.')),

      N('relation',
        'A verb ending in y after a consonant changes y to i and adds es: it flies, he cries. '
        'After a vowel we just add s: she plays, he destroys.',
        'b41c-present-ies', P('Verbs in y', ('fly', 'flies'), ('cry', 'cries'),
                              ('play', 'plays'), ('destroy', 'destroys')),
        ('simple', 'Fly: l is a consonant before y, so it flies. Play: a is a vowel before y, so '
                   'she plays.'),
        ('pas_a_pas', 'See a y at the end? Look at the letter before it. A consonant: y becomes '
                      'ies. A vowel: add s.'),
        Q('Choose: The bird ___ high.', 'flies', 'flys', 'fly'),
        VE('He plays: we just add s because a vowel comes before y.', True),
        T('The baby {{1}} (to cry) at night.', 'cries'),
        Q('Which one is correct?', 'he destroys', 'he destroies', 'he destroyes', n=3),
        Q('Fly with it becomes…', 'it flies', 'it flys', 'it flyes', n=4),
        VE('We write: my brother copys the lesson.', False, n=4,
           e='No. P comes before y: my brother copies the lesson.')),

      N('relation',
        'With I, you, we, they the verb stays the same: I eat an orange, we play, they go. Only '
        'he, she, it change the verb.',
        'b41c-present-same', F('No change', 'I eat an orange', 'we play', 'they go'),
        ('simple', 'They go, but he goes. We wash, but she washes.'),
        ('visuel', 'Two children walking to school: they go. One child alone: he goes.'),
        Q('Choose: They ___ to school by bus.', 'go', 'goes'),
        VE('We say: they goes to school.', False, e='No. With they the verb stays: they go.'),
        T('We {{1}} (to play) football on Saturdays.', 'play'),
        Q('Reminder: I eat ___ orange every day.', 'an', 'a', n=3),
        Q('Reminder: we wait ___ hour for the bus.', 'an', 'a', 'the', n=4),
        VE('With I, you, we and they we do not add s.', True, n=4)),
      ),

    # ------------------------------------------------------- 17 November
    L(AN, 'The simple past tense: regular and irregular', GR, '2026-11-17',
      'The simple past tense tells about actions that took place in the past: yesterday, last '
      'night, last week. Regular verbs add d, ed or ied: danced, shouted, copied. Irregular '
      'verbs change their form: eat, ate; go, went; write, wrote. Some verbs stay the same: '
      'cut, put, read. The past participle comes after have, has or had: I have eaten.',
      'b41c-passe-couv', ['danced', 'went', 'ate'],

      N('definition',
        'The simple past tense describes actions that took place in the past: yesterday, last '
        'night, last week.',
        'b41c-passe-def', F('Simple past', 'yesterday', 'last night', 'last week'),
        ('simple', 'The action is finished. Yesterday I played: the game is over.'),
        ('histoire', 'Last Saturday we celebrated a birthday. We danced and we ate cake. All '
                     'these verbs are in the past.'),
        Q('Which word shows the past?', 'yesterday', 'tomorrow', 'now'),
        VE('Last week is in the past.', True),
        T('Yesterday I {{1}} (to play) football.', 'played'),
        Q('Which sentence is in the simple past?', 'We danced at the party.',
          'We dance at the party.', 'We will dance at the party.', n=3),
        Q('The simple past tells about actions that…', 'took place in the past',
          'will happen tomorrow', 'happen every day', n=4),
        VE('«Last night, I watch a film» is correct.', False, n=4,
           e='No. Last night is in the past: I watched a film.')),

      N('relation',
        'Regular verbs add d, ed or ied: dance → danced, shout → shouted, wash → washed, copy → '
        'copied, destroy → destroyed.',
        'b41c-passe-reg', P('Regular verbs', ('dance', 'danced'), ('shout', 'shouted'),
                            ('copy', 'copied'), ('destroy', 'destroyed')),
        ('pas_a_pas', 'Ends in e? Add d. Ends in a consonant and y? Change y to i and add ed. '
                      'Otherwise add ed.'),
        ('simple', 'Destroy keeps its y because a vowel comes before it: destroyed.'),
        Q('The past tense of copy is…', 'copied', 'copyed', 'copies'),
        VE('The past of move is moved.', True),
        T('At the party, we {{1}} (to celebrate) with cake.', 'celebrated'),
        T('The boy {{1}} (to deny) the story.', 'denied'),
        A('Match each verb with its past.', ('shout', 'shouted'), ('dance', 'danced'),
          ('copy', 'copied')),
        Q('Which past tense is correct?', 'destroyed', 'destroied', 'destroid', n=4),
        VE('Liked and played are in the simple past.', True, n=4,
           e='Yes. Like → liked, play → played.')),

      N('relation',
        'Irregular verbs change their form completely: eat → ate, go → went, write → wrote, see '
        '→ saw, take → took, teach → taught.',
        'b41c-passe-irreg', P('Irregular verbs', ('eat', 'ate'), ('go', 'went'),
                              ('write', 'wrote'), ('teach', 'taught')),
        ('simple', 'There is no rule: we learn them by heart, like a song.'),
        ('analogie', 'An irregular verb is like a chameleon: in the past it changes its whole '
                     'look.'),
        Q('The past tense of go is…', 'went', 'goed', 'gone'),
        Q('The past tense of eat is…', 'ate', 'eated', 'eaten'),
        T('Yesterday I {{1}} (to see) a snake.', 'saw'),
        A('Match each verb with its past.', ('speak', 'spoke'), ('sing', 'sang'),
          ('catch', 'caught'), ('fight', 'fought')),
        Q('Which sentence is correct?', 'She wrote a letter.', 'She writed a letter.',
          'She writes a letter yesterday.', n=4),
        VE('The past tense of drink is drinked.', False, n=4,
           e='No. Drink is irregular: drank.')),

      N('relation',
        'Some verbs stay the same in all forms: cut, put, read, set, hurt. The past participle '
        'comes after have, has or had: I have eaten.',
        'b41c-passe-pp', F('Same in all forms', 'cut, cut, cut', 'put, put, put',
                           'read, read, read', 'I have eaten'),
        ('simple', 'Today I cut the bread; yesterday I cut the bread: the same word.'),
        ('pas_a_pas', 'Is there have, has or had before the verb? Use the past participle: '
                      'eaten, written, gone.'),
        Q('The past tense of cut is…', 'cut', 'cutted', 'cuts'),
        VE('Put stays the same in the past.', True),
        T('I have {{1}} (to eat) my food.', 'eaten'),
        Q('Choose: She has ___ the letter.', 'written', 'wrote', 'write', n=3),
        Q('Which verb stays the same in all forms?', 'hurt', 'run', 'teach', n=4),
        VE('We say: I have went to school.', False, n=4,
           e='No. After have we use the past participle: I have gone.')),
      ),

    # ------------------------------------------------------- 18 November
    L(AN, 'Homonyms: one word, two meanings', VO, '2026-11-18',
      'A homonym is a word that is spelt and pronounced the same but has different meanings. A '
      'bat is a flying animal and a tool for table tennis. Saw is the past of see and a '
      'carpenter’s tool. A fan is a supporter or an instrument that blows air. A mouse is an '
      'animal and part of a computer. Match, left, right, march, sentence and light are '
      'homonyms too.',
      'b41c-homon-couv', ['bat', 'saw', 'fan', 'match'],

      N('definition',
        'A homonym is a word that is spelt and pronounced the same but has different meanings. '
        'Homophones only sound alike; homonyms also look alike.',
        'b41c-homon-def', P('Homonyms', ('bat', 'animal / tool'), ('saw', 'past of see / tool'),
                            ('fan', 'supporter / air')),
        ('analogie', 'Like one key that opens two doors: one word, two meanings.'),
        ('simple', 'He saw a carpenter with a saw. The same word, two meanings.'),
        Q('What is a homonym?', 'one spelling, several meanings', 'two spellings, one sound',
          'a word with no meaning'),
        VE('Saw can be the past of see and a carpenter’s tool.', True),
        T('Homonyms are spelt and {{1}} the same.', 'pronounced'),
        Q('Which word is a homonym?', 'match', 'girl', 'quickly', n=3),
        Q('Which is TRUE?', 'Homonyms have the same spelling.',
          'Homophones have the same spelling.', 'Homonyms sound different.', n=4),
        VE('See and sea are homonyms.', False, n=4,
           e='No. They are spelt differently: they are homophones.')),

      N('liste',
        'A bat is a flying animal (not a bird) and a tool used in table tennis. A mouse is a '
        'small animal and part of a computer. A fan is a supporter and a machine that blows air.',
        'b41c-homon-bat', P('Two meanings', ('bat', 'animal / tool'), ('mouse', 'animal / computer'),
                            ('fan', 'supporter / air')),
        ('simple', 'A bat flies, but it is not a bird: it has fur and teeth and feeds its babies '
                   'with milk.'),
        ('visuel', 'A bat hanging in a tree, next to a table tennis bat on a table.'),
        Q('Which sentence uses fan as a machine?', 'The fan blows cool air.',
          'He is a fan of football.'),
        VE('A bat is a bird.', False, e='No. A bat flies, but it is not a bird: it is a mammal.'),
        T('The mouse is part of a {{1}}.', 'computer'),
        A('Match each one with its meaning.', ('a football fan', 'a supporter'),
          ('an electric fan', 'blows air'), ('a computer mouse', 'part of a computer'), n=3),
        Q('In «He hit the ball with a bat», a bat is…', 'a tool', 'an animal', 'a bird', n=4),
        VE('Mice is the plural of mouse.', True, n=4)),

      N('liste',
        'Left: a side, or the past of leave. Match: a game, or a stick to light fire. March: a '
        'month, or to walk in step. Light: not heavy, or what a lamp gives.',
        'b41c-homon-autres', F('More homonyms', 'left: side / past of leave',
                               'match: game / fire stick', 'march: month / walk',
                               'light: not heavy / lamp'),
        ('simple', 'Read the whole sentence: it tells you which meaning is used.'),
        ('histoire', 'In March, the pupils march to class. She left her bag on her left side.'),
        Q('In «She left at 8:00 am», left is…', 'the past of leave', 'a side of the body',
          'a month'),
        VE('March can be a month of the year.', True),
        T('This bag is {{1}}: it is not heavy.', 'light'),
        Q('Which sentence uses match to light fire?', 'He struck a match to cook.',
          'We watched a football match.', n=3),
        Q('In «Your answer is right», right means…', 'correct', 'a side', 'a law', n=4),
        VE('A sentence is a group of words, or a punishment for a crime.', True, n=4,
           e='Yes. Sentence is a homonym: a group of words that makes sense, or a punishment.')),
      ),

    # ------------------------------------------------------- 19 November
    L(AN, 'Jumbled sentences: the method', WR, '2026-11-19',
      'Jumbled sentences are sentences mixed up in a disorderly manner. To re-arrange them: '
      'read slowly to understand the story, give each sentence a number, read again following '
      'the numbers, correct a wrong number, then copy neatly. Look for the beginning, the '
      'problem, the actions in order and the end. Time words help: first, then, after that, '
      'finally.',
      'b41c-jumble-couv', ['mixed up', 'first, then', 'finally'],

      N('definition',
        'Jumbled sentences are sentences mixed up in a confusing or disorderly manner. We '
        're-arrange them to form a good story.',
        'b41c-jumble-def', F('Jumbled sentences', 'mixed up', 're-arrange them',
                             'make a good story'),
        ('analogie', 'Like the pages of a book dropped on the floor: you pick them up and put '
                     'them back in order.'),
        ('simple', 'The sentences are all there; only their order is wrong.'),
        Q('What are jumbled sentences?', 'sentences mixed up', 'sentences with no verb',
          'very long sentences'),
        VE('In jumbled sentences, the order is wrong.', True),
        T('We re-{{1}} jumbled sentences to form a story.', 'arrange'),
        CE('Put the morning in order.', 'I wake up at 6:00 am.', 'I take my bath.',
           'I wear my uniform.', 'I go to school at 7:00 am.'),
        Q('When we re-arrange jumbled sentences, we get…', 'a good story', 'a new word',
          'a list of verbs', n=4),
        VE('To re-arrange, we change the words of each sentence.', False, n=4,
           e='No. We keep the sentences; we only change their order.')),

      N('liste',
        'The steps: read slowly to understand; give each sentence a number; read again '
        'following the numbers; correct a wrong number; copy the sentences neatly.',
        'b41c-jumble-etapes', F('Five steps', '1 read slowly', '2 give numbers',
                                '3 read by the numbers', '4 correct, 5 copy'),
        ('pas_a_pas', 'Read all, slowly. Number them. Read them in your order. Does it make '
                      'sense? If not, change a number. Then copy.'),
        ('simple', 'Do not copy at once: first understand the whole story.'),
        Q('What do you do first?', 'read slowly to understand', 'copy the sentences',
          'give the last number'),
        VE('You can correct a number that is wrong.', True),
        T('Last, copy the sentences {{1}}.', 'neatly'),
        CE('Put the steps in order.', 'Read slowly.', 'Give each sentence a number.',
           'Read again by the numbers.', 'Copy neatly.'),
        Q('When do you copy the sentences?', 'at the end', 'at the start', 'before reading',
          n=4),
        VE('You copy the sentences before you understand the story.', False, n=4,
           e='No. First you understand and number; you copy at the end.')),

      N('relation',
        'A story has a beginning, a problem, actions in order and an end. Find the first '
        'sentence, then ask each time: what happens next?',
        'b41c-jumble-plan', F('A story', 'beginning: who, where', 'problem',
                              'actions in order', 'end'),
        ('analogie', 'Like your day: you wake up before you go to school, and you sleep at the '
                     'end.'),
        ('pas_a_pas', 'Find who and where: the beginning. Find what goes wrong: the problem. '
                      'Find the help. The end comes last.'),
        Q('Which sentence is the beginning?', 'A boy left his house early.',
          'He went home happy.', 'At last he slept.'),
        VE('«He recovered» can be the first sentence of a story.', False,
           e='No. You recover after a problem: it comes near the end.'),
        T('The {{1}} of the story comes last.', 'end'),
        CE('Put the story in order.', 'A girl went to the river.', 'She fell into the water.',
           'Her brother pulled her out.', 'She went home safe.'),
        Q('In a story, the problem comes…', 'after the beginning', 'before the beginning',
          'after the end', n=4),
        VE('A man sees the doctor before he gets hurt.', False, n=4,
           e='No. First he gets hurt, then he sees the doctor.')),

      N('relation',
        'Time words show the order: first, then, next, after that, finally. First is near the '
        'start; finally is at the end.',
        'b41c-jumble-temps', F('Time words', 'first', 'then, next', 'after that', 'finally'),
        ('simple', 'If a sentence says first, put it early. If it says finally, put it last.'),
        ('visuel', 'A ladder: first on the bottom step, then, after that, finally at the top.'),
        Q('Which time word starts a story?', 'first', 'finally', 'after that'),
        VE('Finally shows the last action.', True),
        Q('Which time word comes at the end?', 'finally', 'first', 'next', n=2),
        CE('Put the sentences in order.', 'First, she washed her hands.',
           'Then she cooked the rice.', 'After that, she ate.',
           'Finally, she washed the plates.'),
        Q('Which word shows the end?', 'finally', 'first', 'then', n=4),
        VE('Then shows that one action comes after another.', True, n=4)),
      ),

    # ------------------------------------------------------- 20 November
    L(AN, 'The narrative composition', WR, '2026-11-20',
      'A narrative composition is a piece of writing about an event which took place in the '
      'past. The narrator may be an observer or an actor. A good narrative essay has a topic, '
      'is written in paragraphs, is coherent and grammatically correct, uses the simple past '
      'tense and transition words: then, after, next, also, soon. Topics: a football match I '
      'watched, a visit to the zoo, my birthday party.',
      'b41c-narr-couv', ['a past event', 'paragraphs', 'simple past'],

      N('definition',
        'A narrative composition is a piece of writing about an event which took place in the '
        'past. The narrator may be an observer or an actor.',
        'b41c-narr-def', F('Narrative composition', 'an event', 'in the past',
                           'observer or actor'),
        ('simple', 'You tell a story that really happened: you saw it, or you were in it.'),
        ('histoire', 'A football match I watched: I am an observer. My birthday party: I am an '
                     'actor.'),
        Q('A narrative composition tells about…', 'an event in the past', 'how to cook rice',
          'the parts of a plant'),
        VE('The narrator can be an actor in the story.', True),
        T('The narrator may be an {{1}} of the event.', 'observer'),
        Q('Which one is a topic for a narrative essay?', 'A visit to the zoo',
          'How to wash a shirt', 'The parts of a plant', n=3),
        Q('In «A football match I watched», the narrator is…', 'an observer', 'a player',
          'the ball', n=4),
        VE('A narrative essay tells about the future.', False, n=4,
           e='No. It tells about an event in the past.')),

      N('liste',
        'A good narrative essay has a topic, is written in paragraphs, is coherent and '
        'grammatically correct, and uses transition words like then, after, next, soon.',
        'b41c-narr-qualites', F('A good essay', 'a topic', 'paragraphs', 'coherent and correct',
                                'transition words'),
        ('pas_a_pas', 'Write the topic. Start each paragraph a little to the right. Use then, '
                      'next, after to link your ideas.'),
        ('simple', 'Coherent means the ideas follow one another in a clear order.'),
        Q('How is a good essay written?', 'in paragraphs', 'in one long line', 'with no topic'),
        VE('A good narrative essay must have a topic.', True),
        T('A good essay is written in {{1}}.', 'paragraphs'),
        Q('Which is a transition word?', 'then', 'table', 'happy', n=3),
        Q('Coherent means the ideas…', 'follow in a clear order', 'are all mixed up',
          'are written in red', n=4),
        VE('A good narrative essay has no transition words.', False, n=4,
           e='No. It uses transition words like then, after, next.')),

      N('relation',
        'The dominant tense of a narrative essay is the simple past: we celebrated, we played, '
        'I liked it, I blew out the candles.',
        'b41c-narr-passe', P('Present → past', ('celebrate', 'celebrated'), ('play', 'played'),
                             ('like', 'liked'), ('blow out', 'blew out')),
        ('simple', 'The party is finished, so we tell it in the past: we played, not we play.'),
        ('histoire', 'In the sample essay: «I blew out the candles and cut the cake.» Blew and '
                     'cut are in the past.'),
        Q('Choose: Last year we ___ football.', 'played', 'play', 'plays'),
        VE('In a narrative essay, most verbs are in the simple past.', True),
        T('At the party, we {{1}} (to dance) a lot.', 'danced'),
        Q('Which sentence fits a narrative essay?', 'I liked my birthday.',
          'I like my birthday.', 'I will like my birthday.', n=3),
        Q('The past tense of blow is…', 'blew', 'blowed', 'blown', n=4),
        VE('«We play volley ball» is in the simple past.', False, n=4,
           e='No. In the past we write: we played volley ball.')),
      ),

    # ------------------------------------------------------- 23 November
    L(AN, 'Adverbs of manner, time, frequency, place', GR, '2026-11-23',
      'An adverb is a word that modifies or describes a verb, an adjective or another adverb. '
      'It tells us how, when, where or how often an action happens. Adverbs of manner often '
      'end in ly: slowly, happily, simply. Adverbs of time: soon, now, later, today. Adverbs '
      'of frequency: always, usually, often, sometimes, never. Adverbs of place: here, there, '
      'everywhere, outside.',
      'b41c-adv-couv', ['slowly', 'soon', 'often', 'here'],

      N('definition',
        'An adverb is a word that modifies or describes a verb, an adjective or another adverb. '
        'It tells how, when, where or how often.',
        'b41c-adv-def', F('Adverbs tell…', 'how', 'when', 'where', 'how often'),
        ('simple', 'The child writes. How? Neatly. Neatly is the adverb.'),
        ('analogie', 'The adverb is like a friend of the verb: it says more about what the verb '
                     'does.'),
        Q('An adverb describes…', 'a verb', 'a name', 'a noun only'),
        VE('An adverb can tell when an action happens.', True),
        T('An adverb can describe a verb, an adjective or another {{1}}.', 'adverb'),
        Q('Which word is an adverb?', 'quickly', 'table', 'girl', n=3),
        Q('In «The child writes neatly», the adverb is…', 'neatly', 'writes', 'child', n=4),
        VE('An adverb can only describe a noun.', False, n=4,
           e='No. It describes a verb, an adjective or another adverb.')),

      N('relation',
        'Adverbs of manner tell how an action is done. Most end in ly: slow → slowly, happy → '
        'happily, easy → easily, simple → simply.',
        'b41c-adv-maniere', P('Manner', ('slow', 'slowly'), ('happy', 'happily'),
                              ('easy', 'easily'), ('simple', 'simply')),
        ('pas_a_pas', 'Take the word and add ly. Ends in y? Change y to i first: happy, '
                      'happily. Ends in le? Simple, simply.'),
        ('visuel', 'A tortoise walking slowly; a child laughing happily.'),
        Q('The adverb of happy is…', 'happily', 'happyly', 'happly'),
        VE('Safe becomes safely.', True),
        T('She ate all the food {{1}}. (quick)', 'quickly'),
        A('Match each word with its adverb.', ('easy', 'easily'), ('slow', 'slowly'),
          ('beautiful', 'beautifully')),
        Q('Which is correct?', 'The pupils ran quickly into the classroom.',
          'The pupils ran quick in to the classroom.', n=4),
        VE('Adverbs of manner tell where an action happens.', False, n=4,
           e='No. They tell how; adverbs of place tell where.')),

      N('liste',
        'Adverbs of time tell when: soon, now, later, today, early. Adverbs of frequency tell '
        'how often: always, usually, often, sometimes, never.',
        'b41c-adv-temps', P('When? How often?', ('soon', 'when'), ('today', 'when'),
                            ('often', 'how often'), ('never', 'how often')),
        ('simple', 'When will we go on holiday? Soon. How often do they play? Sometimes.'),
        ('visuel', 'A calendar with one day circled (time), and a ball every Saturday '
                   '(frequency).'),
        Q('Which adverb tells how often?', 'sometimes', 'here', 'slowly'),
        VE('Soon is an adverb of time.', True),
        Q('Choose the adverb of time: We shall ___ go on holiday.', 'soon', 'here', 'slowly',
          n=2),
        A('Match each adverb with its type.', ('today', 'time'), ('always', 'frequency'),
          ('upstairs', 'place'), ('happily', 'manner')),
        Q('In «They sometimes play football», sometimes tells…', 'how often', 'where', 'how',
          n=4),
        VE('Never is an adverb of frequency.', True, n=4)),

      N('liste',
        'Adverbs of place tell where an action happens: here, there, somewhere, everywhere, '
        'nearby, upstairs, outside.',
        'b41c-adv-lieu', F('Place', 'here, there', 'everywhere', 'nearby, upstairs', 'outside'),
        ('simple', 'Where is the mud when it rains? Everywhere.'),
        ('visuel', 'A house: a cat upstairs, a dog outside, a ball here near the door.'),
        Q('Which adverb tells where?', 'outside', 'often', 'happily'),
        VE('In «There is mud everywhere», everywhere tells where.', True),
        T('I attended school {{1}} for many years. (in this place)', 'here'),
        Q('Which question does an adverb of place answer?', 'Where?', 'When?', 'How often?',
          n=3),
        Q('In «The cat sleeps upstairs», upstairs is an adverb of…', 'place', 'time', 'manner',
          n=4),
        VE('Always is an adverb of place.', False, n=4,
           e='No. Always tells how often: it is an adverb of frequency.')),
      ),

    L(AN, 'Compound words', VO, '2026-11-23',
      'Compound words are made from two or more words joined together to give one meaning: '
      'classroom, policeman, chalkboard. Open compound words are written separately: school '
      'fees, dining table, identity card, birth certificate. Closed compound words are joined '
      'as one: headteacher, bookshop. Hyphenated compound words use a hyphen: father-in-law, '
      'sister-in-law.',
      'b41c-comp-couv', ['classroom', 'school fees', 'father-in-law'],

      N('definition',
        'Compound words are words made from two or more words joined together to give one '
        'meaning: class + room = classroom.',
        'b41c-comp-def', P('Two words, one', ('class + room', 'classroom'),
                           ('police + man', 'policeman'), ('book + shop', 'bookshop')),
        ('analogie', 'Like two bricks joined with cement: they make one wall.'),
        ('simple', 'A bookshop is a shop for books: two words, one new meaning.'),
        Q('What is a compound word?', 'two or more words joined as one', 'a very long word',
          'a word with no vowel'),
        VE('Classroom is made of class and room.', True),
        T('Chalk + board = {{1}}.', 'chalkboard'),
        Q('Which one is a compound word?', 'headteacher', 'teacher', 'quickly', n=3),
        Q('Police + man gives…', 'policeman', 'manpolice', 'policing', n=4),
        VE('Bookshop is made of two words.', True, n=4)),

      N('relation',
        'Three forms: open, written separately (school fees, dining table); closed, joined as '
        'one (policeman, bookshop); hyphenated, with a hyphen (father-in-law).',
        'b41c-comp-formes', P('Three forms', ('open', 'school fees'), ('closed', 'policeman'),
                              ('hyphenated', 'father-in-law')),
        ('pas_a_pas', 'A space between the words? Open. No space? Closed. Little lines between '
                      'them? Hyphenated.'),
        ('visuel', 'An identity card with a space, a chalkboard in one piece, father-in-law with '
                   'two little lines.'),
        Q('Identity card is…', 'an open compound word', 'a closed compound word',
          'a hyphenated word'),
        VE('Father-in-law is a hyphenated compound word.', True),
        T('Sister-in-law is joined by a {{1}}.', 'hyphen'),
        A('Match each word with its form.', ('birth certificate', 'open'),
          ('chalkboard', 'closed'), ('sister-in-law', 'hyphenated')),
        Q('Which is a closed compound word?', 'bookshop', 'dining table', 'father-in-law',
          n=4),
        VE('School fees is a closed compound word.', False, n=4,
           e='No. It is written in two parts: it is an open compound word.')),
      ),

    # ------------------------------------------------------- 24 November
    L(AN, 'Similes with as … as', VO, '2026-11-24',
      'Similes are expressions that compare two or more things with the words as or like: my '
      'dress is as white as snow, my hands are as cold as ice. Many similes use animals: as '
      'brave as a lion, as proud as a peacock, as cunning as a fox, as gentle as a lamb, as '
      'hungry as a wolf. Others use things: as sour as vinegar, as dark as charcoal, as flat as '
      'a pancake.',
      'b41c-simile-couv', ['as white as snow', 'as brave as a lion'],

      N('definition',
        'Similes are expressions that compare two or more things with the words «as» or «like»: '
        'my dress is as white as snow.',
        'b41c-simile-def', F('Simile', 'as … as', 'or like', 'as white as snow'),
        ('simple', 'We say the dress is white, and we show how white: as white as snow.'),
        ('visuel', 'A white dress next to a mountain of snow.'),
        Q('Which words make a simile?', 'as or like', 'and or but', 'on or in'),
        VE('«As cold as ice» is a simile.', True),
        T('My hands are as cold as {{1}}.', 'ice'),
        Q('Which sentence is a simile?', 'The boy is as brave as a lion.', 'The boy is brave.',
          'The boy has a lion.', n=3),
        Q('A simile compares…', 'two things', 'two numbers', 'two dates', n=4),
        VE('«The exams were as easy as ABC» is a simile.', True, n=4,
           e='Yes. It uses as … as. Exams is plural, so we say were.')),

      N('liste',
        'Many similes use animals: as brave as a lion, as proud as a peacock, as cunning as a '
        'fox, as gentle as a lamb, as hungry as a wolf.',
        'b41c-simile-animaux', P('Animal similes', ('brave', 'a lion'), ('proud', 'a peacock'),
                                 ('cunning', 'a fox'), ('gentle', 'a lamb')),
        ('simple', 'Each animal is famous for one thing: the lion for courage, the fox for '
                   'tricks.'),
        ('histoire', 'In the tales, the fox always tricks the others: he is as cunning as a '
                     'fox.'),
        Q('As brave as…', 'a lion', 'a lamb', 'a snail'),
        Q('As gentle as…', 'a lamb', 'a wolf', 'a lion'),
        T('She is as proud as a {{1}}.', 'peacock'),
        A('Match the two parts.', ('as cunning as', 'a fox'), ('as hungry as', 'a wolf'),
          ('as fat as', 'an elephant')),
        Q('Which simile is correct?', 'as cunning as a fox', 'as cunning as a lamb',
          'as gentle as a wolf', n=4),
        VE('A very kind teacher is as gentle as a wolf.', False, n=4,
           e='No. We say as gentle as a lamb.')),

      N('liste',
        'Other similes compare with things: as white as snow, as cold as ice, as dark as '
        'charcoal, as sour as vinegar, as flat as a pancake, as calm as a graveyard.',
        'b41c-simile-choses', F('Thing similes', 'as white as snow', 'as dark as charcoal',
                                'as sour as vinegar', 'as flat as a pancake'),
        ('simple', 'Choose a thing that is very well known for that quality: snow is very '
                   'white, vinegar very sour.'),
        ('visuel', 'A piece of charcoal next to a girl with very black hair.'),
        Q('As sour as…', 'vinegar', 'snow', 'sugar'),
        Q('Her hair is as dark as…', 'charcoal', 'snow', 'milk'),
        T('My dress is as white as {{1}}.', 'snow'),
        Q('The class was very quiet. It was as calm as…', 'a graveyard', 'a market',
          'a football match', n=3),
        Q('Which is written correctly?', 'as flat as a pancake', 'as flat as pancake',
          'as flat like pancake', n=4),
        VE('«As cold as fire» is a good simile.', False, n=4,
           e='No. Fire is hot. We say as cold as ice.')),
      ),

    # ------------------------------------------------------- 25 November
    L(AN, 'Comparison of adverbs', GR, '2026-11-25',
      'Adverbs are compared like adjectives. The positive degree does not change. The '
      'comparative adds -er, -ier, more or less: earlier, more carefully. The superlative adds '
      '-est, -iest, most or least: earliest, most carefully. A few adverbs are irregular: well, '
      'better, best; badly, worse, worst; far, farther, farthest; much, more, most; little, '
      'less, least.',
      'b41c-compadv-couv', ['earlier', 'more carefully', 'better, best'],

      N('relation',
        'Adverbs have three degrees: positive (early), comparative (earlier) and superlative '
        '(earliest). The positive degree does not change.',
        'b41c-compadv-degres', P('Three degrees', ('positive', 'early'),
                                 ('comparative', 'earlier'), ('superlative', 'earliest')),
        ('simple', 'I came early. You came earlier than me. She came the earliest of all.'),
        ('visuel', 'Three children arriving at school: one early, one earlier, one the '
                   'earliest.'),
        Q('Earliest is the…', 'superlative degree', 'positive degree', 'comparative degree'),
        VE('The positive degree does not change.', True),
        T('Earlier is the {{1}} degree.', 'comparative'),
        Q('Which is in the comparative degree?', 'more freely', 'most freely', 'freely', n=3),
        Q('Rapidly is in the…', 'positive degree', 'comparative degree', 'superlative degree',
          n=4),
        VE('Most carefully is a superlative.', True, n=4)),

      N('relation',
        'Short adverbs add -er and -est: early, earlier, earliest. Adverbs in -ly take more and '
        'most: carefully, more carefully, most carefully.',
        'b41c-compadv-reg', F('Regular adverbs', 'early, earlier, earliest', 'carefully',
                              'more carefully', 'most carefully'),
        ('pas_a_pas', 'Does the adverb end in ly, like happily? Put more or most before it. '
                      'Early is short: earlier, earliest.'),
        ('simple', 'We never say happilier: we say more happily.'),
        Q('The comparative of early is…', 'earlier', 'more early', 'earlyer'),
        VE('Most rapidly is a superlative.', True),
        T('She writes {{1}} carefully than her brother.', 'more'),
        Q('Choose: He came the ___ of all the pupils.', 'earliest', 'earlier', 'early', n=3),
        Q('Which is correct?', 'more happily', 'happilier', 'most happier', n=4),
        VE('We say: she writes carefullier.', False, n=4,
           e='No. We say: she writes more carefully.')),

      N('relation',
        'A few adverbs are irregular: well, better, best; badly, worse, worst; far, farther, '
        'farthest; much, more, most; little, less, least.',
        'b41c-compadv-irreg', P('Irregular', ('well', 'better, best'), ('badly', 'worse, worst'),
                                ('far', 'farther, farthest'), ('little', 'less, least')),
        ('simple', 'Good is an adjective (a good song); its adverb is well (she sings well). '
                   'Both give better and best.'),
        ('analogie', 'Like irregular verbs, they change their whole look: well becomes better, '
                     'not weller.'),
        Q('The comparative of well is…', 'better', 'weller', 'more well'),
        Q('The superlative of badly is…', 'worst', 'baddest', 'most badly'),
        T('He speaks English {{1}} than French. (well)', 'better'),
        A('Match each adverb with its superlative.', ('well', 'best'), ('badly', 'worst'),
          ('little', 'least')),
        Q('Choose: She sings ___ than her sister.', 'better', 'gooder', 'more good', n=4),
        VE('The superlative of far is farthest or furthest.', True, n=4)),
      ),

    # ------------------------------------------------------- 26 November
    L(AN, 'Putting a story in order: the farmer', WR, '2026-11-26',
      'Practice: re-arrange the story of a farmer bitten by a snake. The beginning: a farmer '
      'left his house at 8:00 am and first made fire in his bush house. The work: he was '
      'digging holes to plant yams. The problem: a snake bit his hand. The help: he shouted, '
      'his wife came, he was rushed to the hospital, the doctor applied some medicine. The '
      'end: he recovered from the bite.',
      'b41c-fermier-couv', ['a farmer', 'a snake', 'the hospital'],

      N('relation',
        'Start with who, where and when: «A farmer left his house at 8:00 am» comes first. '
        '«He first made fire» comes next: the word first tells us.',
        'b41c-fermier-debut', F('The beginning', 'a farmer left his house', 'at 8:00 am',
                                'he first made fire', 'he dug holes for yams'),
        ('pas_a_pas', 'Which sentence says who the story is about? A farmer: that is the '
                      'beginning. Then look for first.'),
        ('simple', 'He must leave his house before he works in his bush house.'),
        Q('Which sentence starts the farmer’s story?', 'A farmer left his house at 8:00 am.',
          'He recovered from the bite.', 'The doctor applied some medicine.'),
        VE('The word first helps to find an early sentence.', True),
        T('At his bush house, he {{1}} made fire.', 'first'),
        CE('Put the beginning in order.', 'A farmer left his house at 8:00 am.',
           'He first made fire in his bush house.', 'He was digging holes to plant yams.',
           'A snake bit his hand.'),
        Q('Where does «He first made fire» go?', 'near the beginning', 'at the very end',
          'after the hospital', n=4),
        VE('«He recovered from the bite» is the first sentence.', False, n=4,
           e='No. He can only recover after the bite: it is the last sentence.')),

      N('relation',
        'The problem: a snake bit his hand. Help comes in order: he shouted, his wife came, he '
        'was rushed to the hospital, the doctor applied some medicine.',
        'b41c-fermier-aide', F('Problem and help', 'a snake bit his hand',
                               'he shouted, his wife came', 'rushed to the hospital',
                               'the doctor applied medicine'),
        ('pas_a_pas', 'Ask: what must happen before? He is bitten before he shouts. He reaches '
                      'the hospital before the doctor helps.'),
        ('simple', 'Nobody shouts for help before the problem, and the doctor is at the '
                   'hospital, not in the farm.'),
        Q('What happened just after the snake bit him?', 'He shouted for help.',
          'He recovered.', 'He made fire.'),
        VE('The doctor applied medicine before he reached the hospital.', False,
           e='No. He was rushed to the hospital first; then the doctor helped him.'),
        T('He was rushed to the {{1}}.', 'hospital'),
        CE('Put the help in order.', 'A snake bit his hand.', 'He shouted and his wife came.',
           'He was rushed to the hospital.', 'The doctor applied some medicine.'),
        Q('Which comes before «The doctor applied some medicine»?',
          'He was rushed to the hospital.', 'He recovered from the bite.', n=4),
        VE('He shouted before the snake bit him.', False, n=4,
           e='No. The bite is the problem; he shouted after it.')),

      N('relation',
        'The end tells how the story finishes: «He recovered from the bite» comes last, after '
        'the doctor’s medicine.',
        'b41c-fermier-fin', F('The end', 'the doctor helps', 'he recovers',
                              'the story ends'),
        ('simple', 'To recover means to get well again. You get well after the medicine.'),
        ('histoire', 'The farmer went home well. The story is over: nothing comes after.'),
        Q('Which sentence ends the story?', 'He recovered from the bite.',
          'A farmer left his house.', 'He was digging holes.'),
        VE('The end of a story often tells how the problem was solved.', True),
        T('He {{1}} from the bite. (he got well again)', 'recovered'),
        CE('Put the whole story in order.', 'A farmer left his house at 8:00 am.',
           'He first made fire in his bush house.', 'A snake bit his hand.',
           'He shouted and his wife came.', 'He was rushed to the hospital.',
           'He recovered from the bite.'),
        Q('What does «recovered» mean?', 'got well again', 'got sick', 'ran away', n=4),
        VE('«He recovered» comes before «a snake bit his hand».', False, n=4,
           e='No. First the bite, then the help, and he recovered at the end.')),
      ),

    # ------------------------------------------------------- 27 November
    L(AN, 'Telling my birthday party in the past', WR, '2026-11-27',
      'To write «My last birthday party», answer the guiding questions in the past: what is a '
      'birthday party, when were you born, where did you celebrate it, who were present, what '
      'did you share, what did you do, did you like it and why. Use on before a date: born on '
      '3 May. Use were after a plural subject: my parents were there. Put the verbs in the '
      'simple past: we celebrated, we played, I liked it.',
      'b41c-anniv-couv', ['born on 3 May', 'they were', 'we celebrated'],

      N('relation',
        'We use on before a date or a day: I was born on 3 May; the party was on Monday. We use '
        'in for a month or a year: in May, in 2020.',
        'b41c-anniv-on', F('on or in?', 'on 3 May', 'on Monday', 'in May', 'in 2020'),
        ('simple', 'A precise day: on. A whole month or a whole year: in.'),
        ('pas_a_pas', 'Is there a number of the day, or a day of the week? Use on. Only a month '
                      'or a year? Use in.'),
        Q('Choose: I was born ___ 3 May.', 'on', 'in', 'at'),
        VE('We say: born in the 3 May.', False,
           e='No. Before a date we use on: born on 3 May.'),
        T('My party was {{1}} Saturday.', 'on'),
        Q('Choose: She was born ___ June.', 'in', 'on', 'at', n=3),
        Q('Which is correct?', 'I was born on 12 March.', 'I was born in the 12 March.',
          'I was born at 12 March.', n=4),
        VE('We say: in December.', True, n=4)),

      N('relation',
        'After a plural subject we use were: my parents were there, my friends were happy. '
        'After one person or one thing we use was: my brother was there.',
        'b41c-anniv-were', P('was or were?', ('my brother', 'was'), ('my parents', 'were'),
                             ('we', 'were'), ('I', 'was')),
        ('simple', 'Parents is many people: were. One brother: was.'),
        ('pas_a_pas', 'Look at the subject. Does it end in s, or are there two people with '
                      'and? Use were.'),
        Q('Choose: My parents ___ there.', 'were', 'was'),
        VE('«All my parents was there» is correct.', False,
           e='No. Parents is plural: all my parents were there.'),
        T('Yesterday my friends {{1}} (to be) at my party.', 'were'),
        Q('Which subject takes were?', 'my two sisters', 'my sister', 'the cake', n=3),
        Q('Choose: The cake and the juice ___ nice.', 'were', 'was', n=4),
        VE('«My little brother was there» is correct.', True, n=4)),

      N('relation',
        'The guiding questions use question words: when (time), where (place), who (people), '
        'which (one choice in a group): Which of the girls is the tallest?',
        'b41c-anniv-mots', P('Question words', ('when', 'time'), ('where', 'place'),
                             ('who', 'people'), ('which', 'a choice')),
        ('simple', 'Which asks you to choose one in a group: Which of the cakes do you want?'),
        ('pas_a_pas', 'Do you ask about people in general? Who. Do you ask to pick one from a '
                      'group? Which of…'),
        Q('Choose: ___ of the girls is the tallest?', 'Which', 'Who'),
        Q('Choose: ___ were present at your party?', 'Who', 'Which', 'Where'),
        T('At home. The question was: {{1}} did you celebrate it?', 'where'),
        Q('Choose: ___ of these two cakes do you want?', 'Which', 'Who', 'When', n=3),
        Q('Which question asks about the time?', 'When were you born?',
          'Where did you celebrate it?', 'Who were present?', n=4),
        VE('«Who of the girls is more beautiful?» is correct.', False, n=4,
           e='No. To choose one in a group we say: Which of the girls…?')),

      N('relation',
        'Tell the party in the simple past, with time words: first we celebrated, then we '
        'shared cake and juice, after that we danced and played, I liked it.',
        'b41c-anniv-passe', F('Tell it in the past', 'we celebrated', 'we shared',
                              'we danced, we played', 'I liked it'),
        ('simple', 'The party is over: celebrated, played, liked, not celebrate, play, like.'),
        ('histoire', 'We shared cake and juice. Then we danced. After that we played football. '
                     'I liked it because everybody was happy.'),
        Q('Choose: Last Monday we ___ football.', 'played', 'play'),
        VE('«We shared cake and juice» is in the past.', True),
        T('I {{1}} (to like) my party because everybody was happy.', 'liked'),
        CE('Put the guiding questions in order.', 'What is a birthday party?',
           'When were you born?', 'Where did you celebrate it?',
           'Say if you liked it and why.'),
        Q('Which sentence is in the past?', 'We danced and played.', 'We dance and play.',
          'We will dance.', n=4),
        VE('«I like my birthday» is the past form.', False, n=4,
           e='No. In the past we write: I liked my birthday.')),
      ),

    # ------------------------------------------------------- 30 November
    L(AN, 'Prepositions', GR, '2026-11-30',
      'A preposition is a word that tells us the position, place or direction of a noun or '
      'pronoun in a sentence: above, behind, on, under, between, among, into, across, around. '
      'It also tells us when an event takes place: before, after. Other prepositions are '
      'inside, beside, down, near, opposite, about, with and beyond.',
      'b41c-prep-couv', ['on', 'under', 'behind', 'before'],

      N('definition',
        'A preposition tells the position, place or direction of a noun or pronoun: on the '
        'table, under the table, behind the class.',
        'b41c-prep-def', F('Prepositions', 'on the table', 'under the table',
                           'behind the class', 'above the buildings'),
        ('visuel', 'A table: books on it, bags under it, a boy behind it.'),
        ('simple', 'Ask where? The answer often starts with a preposition: under your table.'),
        Q('Which word is a preposition?', 'under', 'run', 'happy'),
        VE('Behind is a preposition.', True),
        T('Put your bags {{1}} your table. (below)', 'under'),
        Q('Choose: Our books are ___ the teacher’s table.', 'on', 'into', 'among', n=3),
        Q('In «The plane flew above the buildings», the preposition is…', 'above', 'flew',
          'buildings', n=4),
        VE('A preposition tells the position of a noun or pronoun.', True, n=4)),

      N('relation',
        'Some prepositions tell when: before and after. Wash your hands after using the toilet; '
        'wash your fruits before eating them.',
        'b41c-prep-temps', P('When?', ('before', 'eating fruits'), ('after', 'using the toilet')),
        ('simple', 'Before: earlier. After: later. First wash the fruit, then eat it.'),
        ('pas_a_pas', 'Which action comes first? Put before in front of the second one: wash '
                      'before eating.'),
        Q('Choose: Wash your hands ___ using the toilet.', 'after', 'before'),
        Q('Choose: Wash your fruits ___ eating them.', 'before', 'after'),
        T('We wash our fruits {{1}} eating them.', 'before'),
        Q('Which prepositions tell when?', 'before and after', 'on and under',
          'into and across', n=3),
        Q('Choose: We go out to play ___ the lesson ends.', 'after', 'under', 'between', n=4),
        VE('On can also tell when: born on 3 May.', True, n=4)),

      N('relation',
        'Into shows movement inside: the thieves broke into a bank. Across means on the other '
        'side: she sells oranges across the road. Between is for two; among for many.',
        'b41c-prep-autres', P('More prepositions', ('into', 'go inside'),
                              ('across', 'other side'), ('between', 'two things'),
                              ('among', 'many')),
        ('simple', 'Between a boy and a girl: two. Among the pupils: many.'),
        ('visuel', 'A woman selling oranges on the other side of the road.'),
        Q('Choose: The thieves broke ___ a bank.', 'into', 'on', 'under'),
        VE('Between is used for two things.', True),
        T('What is the difference {{1}} a boy and a girl?', 'between'),
        Q('Choose: She sells oranges ___ the road.', 'across', 'into', 'between', n=3),
        Q('Choose: I went to the market ___ my mother.', 'with', 'between', 'into', n=4),
        VE('Among is used for two things only.', False, n=4,
           e='No. Among is for many; between is for two.')),
      ),
]
