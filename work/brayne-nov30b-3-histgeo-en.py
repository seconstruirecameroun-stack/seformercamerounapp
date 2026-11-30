# -*- coding: utf-8 -*-
# BRAYNE, History / Geography exercise book, 28 October to 30 November 2026 —
# eight lessons, in English. Loaded with the other parts of the 30 November lot.
#
# SHELVED: the Ghana Empire, human activities, the two slave trade lessons,
# fishing and hunting under Histoire-Géographie; the judiciary and sexual abuse,
# written in the same book, under ECM.
#
# NOT WRITTEN HERE: the three pages « Parts of a Flower » (another part).
#
# ALREADY IN THE APP: « La traite négrière » (in French). The two English
# lessons of the notebook on slavery stay two lessons, with other titles:
# « Slavery and the slave trade » (25 November) and « The slave trade in
# Africa: routes and abolition » (30 November). « The legislative arm of
# government » exists; the judiciary is another arm. « Les activités de
# l’homme au village et en ville » exists in French; the English lesson on the
# three sectors is new.
#
# DATES: sexual abuse is not dated; it follows the judiciary and takes its
# date (30 October). Fishing follows slavery (25 November); hunting follows the
# slave trade in Africa (30 November). For the order only.
#
# NOT ASKED (uncertain in the notebook): the English name of the first slave
# set free (« James Summers »?), the rivers other than the Mungo, the names of
# the fishing companies, one of the ways slaves were gotten (debtors), one
# word of « avoid taking … ». The year of the first date (2026) is kept.
#
# LEFT OUT ON PURPOSE (sexual abuse): « dress decently » and « girls should sit
# with their legs closed ». A child is never guilty of being abused, whatever
# he or she wears or does: the lesson says so and keeps the safe advice only.
# « Rape » is given once in the definition, no question on it.
# LEFT OUT (slave trade): « it brought racism as some Americans and Europeans
# did not want black people in their midst » as a reason for the abolition:
# it is not a reason for the abolition and would teach a wrong idea.
#
# CORRECTED FROM THE NOTEBOOK:
#   - « Ghana was finally called Gold Coast by the British »: it is the other
#     way round. The British colony of the Gold Coast, further south, took the
#     name Ghana at its independence, in honour of the old empire.
#   - Kanem-Bornu is not in the Western Sudan: it grew around Lake Chad,
#     further east. The lesson says « four great empires of the Sudan ».
#   - The first king: « Kayamanghan » is written Kaya Maghan.
#   - « The judiciary implements the law »: the executive implements the
#     laws; the judiciary judges, by the laws, in the courts, and punishes
#     those who break them. In Cameroon the results of the presidential
#     election are proclaimed by the Constitutional Council: the lesson keeps
#     « it proclaims the results of elections » and names the Council.
#   - « The trans-Sahara route took place between countries south of the
#     Sahara »: it went ACROSS the Sahara, from the lands south of it to North
#     Africa. « Europeans abandoned the trans-Sahara route »: Europeans came by
#     sea and took slaves across the Atlantic; the Arab route across the
#     Sahara was older. The deaths in the hot desert are kept.
#   - « Examples of fishes: whale, shrimps, crayfish »: the whale is not a
#     fish (it is a mammal) and shrimps and crayfish are not fish either; the
#     lesson says « animals caught by fishing ».
#   - « Wild animals: … tiger »: there are no tigers in Africa (they live in
#     Asia). The tiger is removed.
#   - « Sugar → sugar »: the raw material is sugar cane.

HG = 'Histoire-Géographie'
ECM = 'ECM'

LECONS = [
    # ------------------------------------------------------- 28 October
    L(HG, 'The Ghana Empire', 'History', '2026-10-28',
      'An empire is a group of countries under one great ruler, an emperor or an empress. '
      'Ghana was the first and the longest empire of the Western Sudan. It was founded by the '
      'Soninke kings; 44 kings ruled it. Its capital was Kumbi Saleh. It grew rich with the '
      'silent trade in gold and salt, good governance, taxes and a strong army. It fell because '
      'of quarrels and the attacks of the Almoravids.',
      'b31h-ghana-couv', ['gold and salt', 'Kumbi Saleh', 'Soninke kings'],

      N('definition',
        'An empire is a group of countries under the rule of a great ruler: an emperor (male) or '
        'an empress (female). Ghana, Mali, Songhai and Kanem-Bornu were great empires.',
        'b31h-ghana-empire', F('An empire', 'many countries', 'one great ruler',
                              'emperor or empress'),
        ('simple', 'A king rules one country. An emperor rules many countries at the same time.'),
        ('pas_a_pas', 'Four empires: Ghana, Mali, Songhai in the west; Kanem-Bornu further east, '
                      'around Lake Chad.'),
        Q('What is an empire?', 'many countries under one great ruler', 'one small village with one chief',
          'a big market'),
        V('A woman who rules an empire is called an empress.', True),
        T('The male ruler of an empire is called an {{1}}.', 'emperor'),
        Q('Which one was NOT one of the four great empires?', 'Rome', 'Mali', 'Songhai', n=3),
        V('Ghana was the first empire of the Western Sudan.', True, n=4)),

      N('liste',
        'The Ghana Empire was founded by the Soninke kings. Its first king was Kaya Maghan, its '
        'capital was Kumbi Saleh, and 44 kings ruled it before it collapsed.',
        'b31h-ghana-rois', F('The Ghana Empire', 'Soninke kings', 'first king: Kaya Maghan',
                            'capital: Kumbi Saleh', '44 kings'),
        ('simple', 'Ghana lasted longer than all the other empires of the Western Sudan.'),
        ('visuel', 'A king on his throne in Kumbi Saleh, with gold all around.'),
        Q('What was the capital of the Ghana Empire?', 'Kumbi Saleh', 'Timbuktu', 'Yaoundé'),
        V('The Ghana Empire was founded by the Soninke kings.', True),
        T('{{1}} kings ruled the Ghana Empire before it collapsed.', '44'),
        Q('Who was the first king of Ghana?', 'Kaya Maghan', 'John Hawkins', 'Rudolf Douala Manga Bell', n=3),
        V('Ghana lasted a shorter time than all the other empires.', False, n=4,
          e='No. Ghana lasted longer than all the other empires of the Western Sudan.')),

      N('relation',
        'The old empire and today’s Ghana are not the same place. The British colony of the '
        'Gold Coast took the name Ghana at its independence, in honour of the old empire.',
        'b31h-ghana-nom', P('Two Ghanas', ('old empire', 'Western Sudan'),
                            ('today’s Ghana', 'once Gold Coast')),
        ('simple', 'Today’s Ghana borrowed the famous name of the old empire.'),
        ('histoire', 'When the Gold Coast became free, its people chose the name of the rich old '
                     'empire, to be proud of Africa’s past.'),
        Q('What was today’s Ghana called under the British?', 'the Gold Coast',
          'the Salt Coast', 'Kumbi Saleh'),
        V('The old Ghana Empire and today’s Ghana are the same place.', False,
          e='No. The old empire was further north; today’s Ghana only took its name.'),
        T('Today’s Ghana took its name from the old {{1}}.', 'empire'),
        Q('Why did the Gold Coast choose the name Ghana?', 'to honour the old empire',
          'because of salt', 'because of the British', n=3),
        V('The British colony of the Gold Coast took the name Ghana.', True, n=4)),

      N('liste',
        'The Ghana Empire grew because it traded gold and salt in the silent trade, had good '
        'governance, levied taxes on imported goods and had a strong standing army.',
        'b31h-ghana-essor', F('Why Ghana grew', 'gold and salt', 'silent trade',
                             'taxes on goods', 'a strong army'),
        ('simple', 'Gold and salt made Ghana rich; its army kept it safe.'),
        ('histoire', 'In the silent trade, traders left their goods and went away; the others '
                     'put gold next to them. Nobody spoke.'),
        Q('What did Ghana trade in?', 'gold and salt', 'cocoa and coffee', 'cars and phones'),
        V('Ghana had a strong standing army.', True),
        T('The trade in gold and salt was called the {{1}} trade.', 'silent'),
        Q('On what did the kings of Ghana levy taxes?', 'on imported goods', 'on rain',
          'on children', n=3),
        V('Bad governance helped Ghana to grow.', False, n=4,
          e='No. Ghana had good governance.')),

      N('liste',
        'Ghana fell because of quarrels about who would succeed the kings, quarrels between '
        'Muslims and non-Muslims, many ethnic groups and languages, and the attacks of the '
        'Almoravids.',
        'b31h-ghana-chute', F('The fall of Ghana', 'who will be king?', 'Muslims vs non-Muslims',
                             'many languages', 'the Almoravids'),
        ('simple', 'Ghana became weak inside; then the Almoravids attacked it.'),
        ('pas_a_pas', 'First the quarrels made Ghana weak. Then, when it was weak, the '
                      'Almoravids attacked.'),
        Q('Who attacked Ghana when it became weak?', 'the Almoravids', 'the Soninke kings',
          'the British'),
        V('Quarrels between Muslims and non-Muslims weakened Ghana.', True),
        T('The Almoravids attacked Ghana when it became {{1}}.', 'weak'),
        Q('Why was the death of a king a problem?', 'they did not agree on who would succeed him',
          'there was no more gold', 'the army left', n=3),
        V('Having many languages helped to keep Ghana together.', False, n=4,
          e='No. Many ethnic groups of many languages led to its break-up.')),
      ),

    # ------------------------------------------------------- 30 October
    L(ECM, 'The Judiciary', 'Citizenship', '2026-10-30',
      'The judiciary is the arm of government that judges in the courts of law, using the laws '
      'voted by the legislative arm. Judges, magistrates, lawyers, barristers and court clerks '
      'work there. It makes sure the laws are respected, punishes law breakers, settles disputes '
      'between citizens, proclaims election results (the Constitutional Council in Cameroon) and '
      'brings peace and harmony.',
      'b31h-justice-couv', ['court of law', 'judge', 'peace'],

      N('definition',
        'The judiciary is the arm of government that judges in the courts of law, using the '
        'laws enacted (voted) by the legislative arm.',
        'b31h-justice-def', P('Two arms', ('legislative', 'votes the laws'),
                              ('judiciary', 'judges by them')),
        ('simple', 'The legislative arm writes the rules; the judiciary decides who broke them.'),
        ('analogie', 'In a football match, the rules are written before; the referee uses them '
                     'to decide.'),
        Q('Which arm votes the laws?', 'the legislative arm', 'the judiciary', 'the court clerks'),
        V('The judiciary works in the courts of law.', True),
        T('The judiciary works in the {{1}} of law.', 'court'),
        Q('What does the judiciary use to judge?', 'the laws', 'the weather', 'the market prices',
          n=3),
        V('The judiciary is one arm of government.', True, n=4)),

      N('liste',
        'The people of the judiciary are judges, magistrates, lawyers, barristers and court '
        'clerks. They work in the court of law.',
        'b31h-justice-gens', F('In the court', 'judges, magistrates', 'lawyers, barristers',
                               'court clerks'),
        ('simple', 'The judge decides, the lawyer defends, the clerk writes everything down.'),
        ('visuel', 'A judge in a black gown, a lawyer standing, a clerk writing.'),
        Q('Who works in the judiciary?', 'a magistrate', 'a farmer', 'a fisherman'),
        V('Lawyers and court clerks work in the court of law.', True),
        T('A {{1}} decides the case in the court.', 'judge'),
        Q('Where do judges and lawyers work?', 'in the court of law', 'in the market',
          'in the farm', n=3),
        V('A barrister is a fishing tool.', False, n=4,
          e='No. A barrister is a lawyer who works in the court.')),

      N('liste',
        'The judiciary makes sure the laws are respected, punishes law breakers, settles disputes '
        'between citizens, proclaims election results and brings peace and harmony.',
        'b31h-justice-roles', F('Functions', 'laws are respected', 'punishes law breakers',
                                'settles disputes', 'election results', 'peace and harmony'),
        ('simple', 'When two neighbours quarrel over land, the court settles the dispute.'),
        ('pas_a_pas', 'In Cameroon, the results of the presidential election are proclaimed by '
                      'the Constitutional Council.'),
        Q('What does the judiciary do to law breakers?', 'it punishes them', 'it pays them',
          'it hides them'),
        V('The judiciary settles disputes amongst citizens.', True),
        T('The judiciary punishes law {{1}}.', 'breakers'),
        Q('Two neighbours quarrel over a piece of land. Who settles it?', 'the court',
          'the market women', 'the football team', n=3),
        V('The judiciary creates an atmosphere of peace in the country.', True, n=4)),
      ),

    L(ECM, 'Sexual abuse: protect yourself', 'Citizenship', '2026-10-30',
      'Sexual abuse is the act of forcing someone to have sexual intercourse without his or her '
      'will or consent. It can spread diseases like HIV/AIDS, cause unwanted pregnancy, trauma, '
      'death and school dropout. Your body belongs to you: do not allow anyone to touch your '
      'private parts. Say no, go away and tell a trusted adult. A child is never guilty.',
      'b31h-abus-couv', ['my body', 'say no', 'tell an adult'],

      N('definition',
        'Sexual abuse is the act of forcing someone to have sexual intercourse without his or her '
        'will or consent. It is also called rape. It is never allowed.',
        'b31h-abus-def', F('Sexual abuse', 'forcing someone', 'without consent',
                           'it is never allowed'),
        ('simple', 'Consent means saying yes freely. Nobody has the right to force another '
                   'person.'),
        ('visuel', 'A big red stop sign: nobody may force you.'),
        Q('What is sexual abuse?', 'forcing someone without consent', 'a sickness of the eyes',
          'a school game'),
        V('Sexual abuse is wrong and forbidden.', True),
        T('Sexual abuse happens without the person’s {{1}}.', 'consent'),
        Q('Is it ever allowed to force someone?', 'No, never', 'Yes, sometimes',
          'Yes, if he is older', n=3),
        V('A child who is abused has done something wrong.', False, n=4,
          e='No. The child is never guilty. The person who abuses is the one who is wrong.')),

      N('liste',
        'Sexual abuse can spread diseases like HIV/AIDS, cause unwanted pregnancy, trauma and '
        'death, and make children drop out of school.',
        'b31h-abus-suites', F('Effects', 'HIV/AIDS and STDs', 'unwanted pregnancy', 'trauma',
                              'school dropout'),
        ('simple', 'Abuse hurts the body and the heart, and it can stop a child from going to '
                   'school.'),
        ('pas_a_pas', 'STD means sexually transmissible disease. HIV/AIDS is one of them.'),
        Q('Which one is an effect of sexual abuse?', 'trauma', 'good results at school',
          'a happy life'),
        V('Sexual abuse can lead to school dropout.', True),
        T('Sexual abuse can cause {{1}}, a deep pain in the heart.', 'trauma'),
        Q('What does STD mean?', 'sexually transmissible disease', 'school test day',
          'strong tall doctor', n=3),
        V('Sexual abuse has no effects.', False, n=4,
          e='No. It can cause diseases, pregnancy, trauma, death and school dropout.')),

      N('relation',
        'Your body belongs to you. Do not allow anyone to touch your private parts. If someone '
        'does, say no, go away and tell a trusted adult.',
        'b31h-abus-proteger', F('Protect yourself', 'say no', 'go away',
                                'tell a trusted adult'),
        ('simple', 'You are never in trouble for telling. Tell your parents or your teacher.'),
        ('pas_a_pas', 'One: say no, loudly. Two: go away. Three: tell your mother, your father '
                      'or your teacher. Keep telling until someone helps you.'),
        Q('Someone touches you in a way you do not like. What do you do?',
          'say no, go away and tell an adult', 'keep it a secret', 'say nothing and stay'),
        V('Your body belongs to you.', True),
        T('Say no, go away and {{1}} a trusted adult.', 'tell'),
        Q('Who is a trusted adult?', 'your parents or your teacher', 'a stranger in the street',
          'nobody', n=3),
        V('If someone asks you to keep a bad touch secret, you must obey.', False, n=4,
          e='No. Bad secrets must be told. Tell a trusted adult.')),

      N('liste',
        'Other advice from the notebook: avoid moving at night, avoid alcohol and drugs, obey '
        'your parents and teachers.',
        'b31h-abus-conseils', F('Stay safe', 'avoid moving at night', 'no alcohol, no drugs',
                                'obey parents, teachers'),
        ('simple', 'At night, stay at home or walk with a grown-up from your family.'),
        ('histoire', 'A man offered Ana a drink on her way home. She said no and ran to her '
                     'mother.'),
        Q('Which advice helps to stay safe?', 'avoid moving at night', 'walk alone at night',
          'drink alcohol'),
        V('Avoiding alcohol and drugs helps to stay safe.', True),
        T('Obey your parents and {{1}}.', 'teachers'),
        Q('A stranger offers you a drink on the road. What do you do?', 'say no and go home',
          'drink it quickly', 'follow him', n=3),
        V('If something bad happens, it is the child’s fault.', False, n=4,
          e='No. It is never the child’s fault. Tell a trusted adult.')),
      ),

    # ------------------------------------------------------- 2 November
    L(HG, 'Human activities and their three sectors', 'Geography', '2026-11-02',
      'Human activities are activities carried out by human beings to earn a living: hunting, '
      'fishing, farming, banking, lumbering, mining. They are classified under three sectors. '
      'The primary sector extracts raw materials from nature. The secondary sector transforms '
      'raw materials into semi-finished and finished goods in factories. The tertiary sector '
      'deals with services and the distribution of goods.',
      'b31h-activ-couv', ['farming', 'factory', 'services'],

      N('definition',
        'Human activities are activities carried out by human beings to earn a living, like '
        'hunting, fishing, farming, banking, lumbering and mining.',
        'b31h-activ-def', F('Human activities', 'to earn a living', 'farming, fishing',
                            'banking, mining', 'lumbering, hunting'),
        ('simple', 'What your parents do every day to get money for the family is a human '
                   'activity.'),
        ('visuel', 'A farmer, a fisherman, a banker and a miner side by side.'),
        Q('Why do people carry out human activities?', 'to earn a living', 'to sleep',
          'to play only'),
        V('Banking is a human activity.', True),
        T('Cutting trees for wood is called {{1}}.', 'lumbering'),
        Q('Which one is NOT a human activity for a living?', 'sleeping', 'mining', 'farming',
          n=3),
        V('Human activities are carried out to earn a living.', True, n=4)),

      N('relation',
        'Human activities are classified under three sectors: the primary, the secondary and the '
        'tertiary sector.',
        'b31h-activ-secteurs', F('Three sectors', 'primary: take from nature',
                                 'secondary: transform', 'tertiary: services'),
        ('simple', 'First we take, then we transform, then we sell and serve.'),
        ('pas_a_pas', 'Cocoa: the farmer grows it (primary), the factory makes chocolate '
                      '(secondary), the shop sells it (tertiary).'),
        Q('How many sectors of human activities are there?', 'three', 'two', 'five'),
        V('The tertiary sector is one of the three sectors.', True),
        C('Put the cocoa in order, from the farm to you.', 'farmer grows cocoa',
          'factory makes chocolate', 'shop sells chocolate', n=2),
        Q('Which sector comes first?', 'the primary sector', 'the tertiary sector',
          'the secondary sector', n=3),
        V('There are four sectors of human activities.', False, n=4,
          e='No. There are three: primary, secondary and tertiary.')),

      N('definition',
        'The primary sector deals with the extraction of raw materials from the gifts of nature, '
        'for example fishing, farming, hunting and mining.',
        'b31h-activ-primaire', F('Primary sector', 'raw materials', 'from nature',
                                 'fishing, farming', 'hunting, mining'),
        ('simple', 'The primary sector takes what nature gives: fish, crops, animals, stones.'),
        ('visuel', 'A fisherman pulling his net out of the river.'),
        Q('Which activity is in the primary sector?', 'mining', 'banking', 'teaching'),
        V('Farming belongs to the primary sector.', True),
        T('The primary sector extracts {{1}} materials from nature.', 'raw'),
        Q('Where do raw materials come from?', 'from nature', 'from the bank', 'from the school',
          n=3),
        V('Hunting belongs to the tertiary sector.', False, n=4,
          e='No. Hunting takes from nature: it is in the primary sector.')),

      N('relation',
        'The secondary sector transforms raw materials into semi-finished and finished goods, in '
        'factories: fish into sardines, cocoa into chocolate, cotton into clothes.',
        'b31h-activ-secondaire', P('Raw → finished', ('cocoa', 'chocolate'), ('cotton', 'clothes'),
                                   ('sugar cane', 'sugar'), ('wheat', 'flour')),
        ('simple', 'The factory changes what nature gives into things we can use.'),
        ('visuel', 'Cocoa beans going into a factory and chocolate bars coming out.'),
        Q('What is made from cotton?', 'clothes', 'flour', 'chocolate'),
        V('The secondary sector usually takes place in factories.', True),
        A('Match each raw material with its finished good.', ('cocoa', 'chocolate'),
          ('wheat', 'flour'), ('fish', 'sardine'), n=2),
        Q('Which one is made from wheat?', 'flour', 'sugar', 'clothes', n=3),
        V('Chocolate is made from cotton.', False, n=4,
          e='No. Chocolate is made from cocoa; clothes are made from cotton.')),

      N('definition',
        'The tertiary sector deals with services and the distribution of finished goods, for '
        'example teaching, banking, trading, driving and medicine.',
        'b31h-activ-tertiaire', F('Tertiary sector', 'services', 'distribution of goods',
                                  'teaching, banking', 'trading, driving'),
        ('simple', 'The teacher, the driver and the doctor do not make things: they serve '
                   'people.'),
        ('visuel', 'A teacher in class, a taxi driver, a nurse giving care.'),
        Q('Which job is in the tertiary sector?', 'teaching', 'fishing', 'mining'),
        V('Driving is in the tertiary sector.', True),
        T('The tertiary sector deals with {{1}}.', 'services'),
        Q('A doctor treats a sick child. Which sector is it?', 'the tertiary sector',
          'the primary sector', 'the secondary sector', n=3),
        V('Trading belongs to the primary sector.', False, n=4,
          e='No. Trading distributes goods: it is in the tertiary sector.')),
      ),

    # ------------------------------------------------------- 25 November
    L(HG, 'Slavery and the slave trade', 'History', '2026-11-25',
      'Slavery is the practice where the human rights of freedom of speech, movement, choice '
      'and ownership of property are forcefully denied. A slave is a person whose rights have '
      'been denied. The slave trade is the buying and selling of human beings. Slaves were '
      'needed for plantations in America and as maids for the Arabs, and it was profitable.'
      ' They were gotten through wars, kidnapping and deceit.',
      'b31h-escl-couv', ['freedom', 'chains', 'rights'],

      N('definition',
        'Slavery is the practice where the rights of freedom of speech, movement, choice and '
        'ownership of property are forcefully denied. A slave is a person whose rights are '
        'denied.',
        'b31h-escl-def', F('Slavery', 'no freedom of speech', 'no freedom of movement',
                           'no choice, no property'),
        ('simple', 'A slave cannot speak freely, go where he wants or own anything.'),
        ('visuel', 'A man in chains, forced to work without pay.'),
        Q('Who is a slave?', 'a person whose rights are denied', 'a rich trader who sells gold',
          'a free farmer'),
        V('A slave could not move freely.', True),
        T('Slavery forcefully denies the rights of {{1}}.', 'freedom'),
        Q('Which right was denied to slaves?', 'the right to own property',
          'the right to work hard', 'the right to be beaten', n=3),
        V('A slave could choose where to live.', False, n=4,
          e='No. Slaves had no freedom of choice or movement.')),

      N('definition',
        'The slave trade is the buying and selling of human beings.',
        'b31h-escl-traite', F('The slave trade', 'buying human beings', 'selling human beings'),
        ('simple', 'People were sold like goods in a market. It was very wrong.'),
        ('analogie', 'People were sold like bags of salt, but a person is never a thing.'),
        Q('What is the slave trade?', 'buying and selling human beings', 'selling gold and salt',
          'buying land'),
        V('In the slave trade, human beings were bought and sold.', True),
        T('The slave trade is the buying and {{1}} of human beings.', 'selling'),
        Q('Is a human being a thing to be sold?', 'No, never', 'Yes, if he is poor',
          'Yes, in a market', n=3),
        V('The slave trade was the buying and selling of animals.', False, n=4,
          e='No. It was the buying and selling of human beings.')),

      N('liste',
        'Slavery was practised because plantations in America needed workers, the Arabs needed '
        'maids, some kingdoms wanted more people, and it was a profitable business.',
        'b31h-escl-pourquoi', F('Why slavery?', 'plantation workers', 'maids for the Arabs',
                                'more people for kingdoms', 'a profitable business'),
        ('simple', 'People wanted workers without paying them, and some traders got rich.'),
        ('visuel', 'Big cotton and sugar plantations in America, with slaves working.'),
        Q('Why did America need slaves?', 'to work in the plantations', 'to go to school',
          'to rule the country'),
        V('The slave trade was a profitable business for some.', True),
        T('Americans needed people to work in their {{1}}.', 'plantations'),
        Q('Why did some kingdoms want slaves?', 'to increase their population', 'to plant trees',
          'to stop wars', n=3),
        V('The Arabs needed maids, people to work for them.', True, n=4)),

      N('liste',
        'Slaves were gotten through inter-tribal wars, through kidnapping, and children were '
        'deceived with gifts and taken away.',
        'b31h-escl-comment', F('How slaves were gotten', 'inter-tribal wars', 'kidnapping',
                               'children deceived', 'with gifts'),
        ('simple', 'Some were caught in wars, some were stolen, some children were tricked.'),
        ('histoire', 'A trader showed a child a shiny gift, and took him far away from his '
                     'family.'),
        Q('How were children taken?', 'they were deceived with gifts', 'they were paid a salary',
          'they went to school'),
        V('Some slaves were caught in inter-tribal wars.', True),
        T('Taking a person away by force is called {{1}}.', 'kidnapping'),
        Q('A stranger offers you a gift to follow him. What do you do?', 'refuse and tell an adult',
          'follow him quickly', 'hide it in your bag', n=3),
        V('All slaves went freely to work in America.', False, n=4,
          e='No. They were taken by wars, kidnapping and deceit.')),
      ),

    # ------------------------------------------------------- 25 November (not dated)
    L(HG, 'Fishing in Cameroon', 'Geography', '2026-11-25',
      'Fishing is the extraction of fish from water bodies like the sea and rivers. Sardine, '
      'shark, cod and tilapia are caught; shrimps and crayfish too. Maritime fishing takes place '
      'in the Atlantic Ocean: subsistence fishing with nets and hooks, and industrial fishing by '
      'companies with modern vessels. Inland fishing takes place in rivers, lakes and ponds. '
      'Fishing gives jobs, money, food and protein.',
      'b31h-peche-couv', ['net and hook', 'Atlantic Ocean', 'tilapia'],

      N('definition',
        'Fishing is the extraction of fish from water bodies, like the sea and the rivers. '
        'Sardine, shark, cod and tilapia are caught; shrimps and crayfish too.',
        'b31h-peche-def', F('Fishing', 'fish from water bodies', 'sea, river, lake',
                            'sardine, shark, tilapia', 'also shrimps, crayfish'),
        ('simple', 'The fisherman takes fish out of the water, with a net or a hook.'),
        ('pas_a_pas', 'Careful: the whale lives in the sea but it is not a fish. Shrimps and '
                      'crayfish are not fish either.'),
        Q('Where does fishing take place?', 'in water bodies', 'in the forest', 'in the desert'),
        V('Tilapia is a fish.', True),
        T('Fishing is the extraction of {{1}} from water bodies.', 'fish'),
        Q('Which one is a fish?', 'the sardine', 'the whale', 'the crayfish', n=3),
        V('The whale is a fish.', False, n=4,
          e='No. The whale lives in the sea, but it is a mammal.')),

      N('relation',
        'There are two types of fishing: maritime fishing, in the Atlantic Ocean, and hinterland '
        '(inland) fishing, in rivers, lakes and ponds, like the river Mungo.',
        'b31h-peche-types', P('Two types', ('maritime', 'Atlantic Ocean'),
                              ('inland', 'rivers, lakes')),
        ('simple', 'Maritime: in the sea. Inland: in rivers, lakes and ponds.'),
        ('visuel', 'A big ship on the ocean; a small canoe on a river.'),
        Q('Where is maritime fishing carried out in Cameroon?', 'in the Atlantic Ocean',
          'in the river Mungo', 'in a pond'),
        V('Inland fishing is carried out in rivers, lakes and ponds.', True),
        T('Fishing in rivers and lakes is called {{1}} fishing.', 'inland'),
        Q('Fishing on the river Mungo is…', 'inland fishing', 'maritime fishing',
          'industrial fishing at sea', n=3),
        V('Maritime fishing takes place in ponds.', False, n=4,
          e='No. Maritime fishing takes place in the Atlantic Ocean.')),

      N('relation',
        'Maritime fishing has two types: subsistence fishing, by natives with nets and hooks, '
        'mainly to feed; and industrial fishing, by companies with modern vessels, to sell.',
        'b31h-peche-maritime', P('Maritime fishing', ('subsistence', 'nets, hooks, to feed'),
                                 ('industrial', 'big ships, to sell')),
        ('simple', 'Subsistence: to feed the family. Industrial: to sell in large quantity.'),
        ('visuel', 'A fisherman in a canoe with a net, and a large fishing ship behind him.'),
        Q('Who carries out industrial fishing?', 'fishing companies', 'children at home',
          'teachers'),
        V('Subsistence fishing uses traditional methods like nets and hooks.', True),
        T('Subsistence fishing is mainly to {{1}} the family.', 'feed'),
        Q('Industrial fishing is done for…', 'commercial purposes', 'feeding one family only',
          'playing', n=3),
        V('Industrial fishing uses only small hooks.', False, n=4,
          e='No. It uses modern vessels and methods.')),

      N('liste',
        'Fishing provides employment, brings money, serves as food and is a source of protein.',
        'b31h-peche-importance', F('Importance', 'employment', 'money', 'food',
                                   'source of protein'),
        ('simple', 'Fish feeds the family, and selling it brings money.'),
        ('pas_a_pas', 'Four reasons: a job, money, food, protein.'),
        Q('Fish is a good source of…', 'protein', 'sand', 'petrol'),
        V('Fishing provides employment.', True),
        T('Fish is a source of {{1}}.', 'protein'),
        Q('How does fishing bring money?', 'the fish is sold', 'the fish is thrown away',
          'the river pays', n=3),
        V('Fishing is useless for Cameroon.', False, n=4,
          e='No. It gives jobs, money, food and protein.')),
      ),

    # ------------------------------------------------------- 30 November
    L(HG, 'The slave trade in Africa: routes and abolition', 'History', '2026-11-30',
      'Africa was the centre of the slave trade. The first Englishman to trade in slaves was John '
      'Hawkins. There were two main routes: the trans-Saharan route, across the desert by '
      'caravans, also called the Arab slave trade, and the trans-Atlantic route, by ship. The '
      'trade caused loss of lives, separated families, encouraged wars and reduced the '
      'population. It was abolished because it was inhuman.',
      'b31h-traite-couv', ['two routes', 'caravans', 'abolition'],

      N('liste',
        'Europeans and Americans came to Africa for slaves because they did not want to use '
        'their own brothers and needed strong people; some Africans sold their brothers for '
        'goods.',
        'b31h-traite-pourquoi', F('Why Africa?', 'not their own brothers', 'strong people',
                                  'Africans wanted goods'),
        ('simple', 'Some Africans gave people in exchange for European goods.'),
        ('histoire', 'The first Englishman to trade in slaves was John Hawkins.'),
        Q('Why did some Africans sell their brothers?', 'to get European goods',
          'to send them to school', 'to make them rich'),
        V('Africa was the centre of the slave trade.', True),
        T('Europeans needed people who were naturally {{1}}.', 'strong'),
        Q('Who was the first Englishman to trade in slaves?', 'John Hawkins', 'Kaya Maghan',
          'Douala Manga Bell', n=3),
        V('Europeans used their own brothers as slaves.', False, n=4,
          e='No. They did not want to use their own brothers; they came to Africa.')),

      N('relation',
        'The trans-Saharan route went across the Sahara desert to North Africa, by caravans: it '
        'was the Arab slave trade. The trans-Atlantic route crossed the Atlantic Ocean by ship.',
        'b31h-traite-routes', P('Two routes', ('trans-Saharan', 'desert, caravans'),
                                ('trans-Atlantic', 'ocean, ships')),
        ('simple', 'One route crossed the sand, the other crossed the sea.'),
        ('visuel', 'A line of camels in the desert; a big ship on the ocean.'),
        Q('How were slaves carried on the trans-Saharan route?', 'in caravans', 'by ship',
          'by train'),
        V('The trans-Saharan route was also called the Arab slave trade.', True),
        T('Slaves crossed the Sahara in {{1}}.', 'caravans'),
        Q('Which ocean did the trans-Atlantic route cross?', 'the Atlantic Ocean',
          'the Indian Ocean', 'Lake Chad', n=3),
        V('The trans-Atlantic route crossed the Sahara desert.', False, n=4,
          e='No. It crossed the Atlantic Ocean; the trans-Saharan route crossed the desert.')),

      N('liste',
        'Many slaves died crossing the hot Sahara desert. Slaves were sold in markets in North '
        'Africa: Tunisia, Libya, Algeria and Morocco.',
        'b31h-traite-marches', F('Slave markets', 'Tunisia', 'Libya', 'Algeria', 'Morocco'),
        ('simple', 'The desert is very hot and dry: many slaves died on the way.'),
        ('pas_a_pas', 'Four countries of North Africa: Tunisia, Libya, Algeria, Morocco.'),
        Q('Which country had a slave market in North Africa?', 'Morocco', 'Cameroon', 'Ghana'),
        V('Many slaves died crossing the Sahara desert.', True),
        T('The Sahara is very {{1}}: many slaves died there.', 'hot'),
        Q('Why did many slaves die in the Sahara?', 'its heat and harsh weather', 'the heavy rain',
          'the cold snow', n=3),
        V('Tunisia, Libya, Algeria and Morocco are in North Africa.', True, n=4)),

      N('liste',
        'The slave trade led to the loss of lives, the separation of families, inter-tribal wars '
        'and the reduction of the African population.',
        'b31h-traite-suites', F('Consequences', 'loss of lives', 'families separated',
                                'inter-tribal wars', 'fewer Africans'),
        ('simple', 'Children lost their parents, villages lost their young people.'),
        ('histoire', 'A mother never saw her son again: he was taken across the sea.'),
        Q('Which one is a consequence of the slave trade?', 'separation of families',
          'more schools', 'more peace'),
        V('The slave trade encouraged inter-tribal wars.', True),
        T('The slave trade reduced the African {{1}}.', 'population'),
        Q('Why did the African population go down?', 'many people were taken or killed',
          'people moved to the moon', 'nobody was born', n=3),
        V('The slave trade made African families stronger.', False, n=4,
          e='No. It separated families and caused many deaths.')),

      N('definition',
        'The abolition of the slave trade was putting an end to the buying and selling of human '
        'beings. It was abolished because it was inhuman and many people lost their lives.',
        'b31h-traite-abolition', F('Abolition', 'an end to the trade', 'it was inhuman',
                                   'many lives lost'),
        ('simple', 'To abolish means to stop something by law, for ever.'),
        ('analogie', 'Like breaking the chains: people became free again.'),
        Q('What does abolition mean here?', 'putting an end to the slave trade',
          'starting the slave trade', 'selling more slaves'),
        V('The slave trade was abolished because it was inhuman.', True),
        T('To {{1}} the slave trade means to put an end to it.', 'abolish'),
        Q('Which one is a reason for the abolition?', 'many people lost their lives',
          'it was a good thing', 'slaves were happy', n=3),
        V('After the abolition, people could still be bought and sold.', False, n=4,
          e='No. The abolition put an end to the buying and selling of human beings.')),
      ),

    # ------------------------------------------------------- 30 November (not dated)
    L(HG, 'Hunting', 'Geography', '2026-11-30',
      'Hunting is the catching or killing of wild animals for food or for sale. A hunter uses a '
      'gun, a spear, a bow and arrow, a hunting dog or traps. Hunting gives food, jobs, income '
      'and protein. But some animals get extinct and some hunters lose their lives. The illegal '
      'hunting of protected species, like the gorilla, is called poaching: it can lead to '
      'prison.',
      'b31h-chasse-couv', ['spear', 'trap', 'poacher'],

      N('definition',
        'Hunting is the catching or killing of wild animals for food or for sale. A hunter is a '
        'person who does it. Wild animals: monkey, hyena, elephant, lion, leopard.',
        'b31h-chasse-def', F('Hunting', 'wild animals', 'for food or for sale',
                             'monkey, hyena', 'elephant, leopard'),
        ('simple', 'The hunter goes into the bush to catch wild animals.'),
        ('pas_a_pas', 'Careful: the tiger is a wild animal, but it lives in Asia, not in '
                      'Cameroon.'),
        Q('What is hunting?', 'catching or killing wild animals', 'catching fish in a river',
          'feeding goats'),
        V('A hunter catches or kills wild animals.', True),
        T('A person who hunts is called a {{1}}.', 'hunter'),
        Q('Which one is a wild animal?', 'the hyena', 'the goat', 'the hen', n=3),
        V('Tigers live in the forests of Cameroon.', False, n=4,
          e='No. Tigers live in Asia; Cameroon has leopards and lions.')),

      N('liste',
        'The tools of a hunter are the gun, the spear, the bow and arrow, the hunting dog and '
        'traps.',
        'b31h-chasse-outils', F('Tools of a hunter', 'gun, spear', 'bow and arrow',
                                'hunting dog', 'traps'),
        ('simple', 'The dog finds the animal; the trap catches it.'),
        ('visuel', 'A hunter with a spear, a bow and his dog.'),
        Q('Which one is a tool of a hunter?', 'a trap', 'a hoe', 'a fishing net'),
        V('A hunting dog helps the hunter.', True),
        T('A bow is used with an {{1}}.', 'arrow'),
        Q('Which tool is NOT a hunting tool?', 'a pen', 'a spear', 'a gun', n=3),
        V('A spear is a tool of a hunter.', True, n=4)),

      N('relation',
        'Hunting provides food, employment, income and protein. But some animals get extinct '
        '(disappear) and some hunters lose their lives.',
        'b31h-chasse-bilan', P('Hunting', ('good', 'food, income'), ('bad', 'animals disappear')),
        ('simple', 'Hunting feeds families, but too much hunting empties the forest.'),
        ('pas_a_pas', 'Extinct means gone for ever: no animal of that kind is left.'),
        Q('What does extinct mean?', 'disappeared for ever', 'very fat and strong', 'sleeping in a tree'),
        V('Hunting is a source of protein.', True),
        T('Too much hunting makes some animals {{1}}.', 'extinct'),
        Q('Which one is a disadvantage of hunting?', 'hunters can lose their lives',
          'it gives food', 'it brings income', n=3),
        V('Hunting has no dangers for the hunter.', False, n=4,
          e='No. Some hunters lose their lives while hunting.')),

      N('definition',
        'The illegal hunting of protected (endangered) species, like the gorilla, the lion and '
        'the elephant, is called poaching. The person who does it is a poacher.',
        'b31h-chasse-braco', P('Illegal hunting', ('poaching', 'the act'),
                               ('poacher', 'the person')),
        ('simple', 'Some animals are protected by the law: hunting them is forbidden.'),
        ('histoire', 'A poacher killed an elephant for its tusks. The forest guards caught him '
                     'and he went to prison.'),
        Q('What is poaching?', 'the illegal hunting of protected animals',
          'fishing with a hook', 'hunting a rat at home'),
        V('Poaching can lead to imprisonment.', True),
        T('A person who hunts protected animals is a {{1}}.', 'poacher'),
        Q('Which animal is protected?', 'the gorilla', 'the rat', 'the hen', n=3),
        V('Hunting protected species is allowed.', False, n=4,
          e='No. It is illegal: it is called poaching.')),
      ),
]
