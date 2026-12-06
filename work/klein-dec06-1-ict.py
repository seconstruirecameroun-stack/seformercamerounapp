# -*- coding: utf-8 -*-
# KLEIN, ICT exercise book (17 November to 1 December 2026) — three lessons.
# Loaded by lecons-klein-cahier-dec06.py.
#
# ALREADY IN THE APP, NOT WRITTEN AGAIN: « The computer and its uses »
# (October, English) and « Le clavier » / « La souris » (October, French).
# The lessons below say what those do not: the three kinds of peripherals,
# the four kinds of computers, and the job of each mouse button and key.
#
# CORRECTED FROM THE NOTEBOOK:
# - Output devices: the sentence is cut in the notebook (« They permit us to
#   computer… »). The lesson says « give out information from the computer ».
# - Super computer: the notebook says it is « used by thousands and millions
#   of people at the same time ». What makes a super computer is its power:
#   it is the biggest and fastest. The lesson says so, and keeps « many people
#   at the same time » for the mainframe, as the notebook does.
# - Caps lock: the notebook says it « changes capital to small letters ». It
#   switches both ways; the lesson says « small letters to capital letters,
#   and back again ».

IC = 'ICT'
CH = 'The computer'

LECONS = [
    L(IC, 'Computer peripherals', CH, '2026-11-17',
      'Computer peripherals are devices connected to the central unit of the computer system. '
      'There are three types: input peripherals (keyboard, mouse, scanner), output peripherals '
      '(screen, speaker, printer) and storage peripherals (hard disk, diskette, USB key, '
      'CD-ROM).',
      'k06-periph-couv', ['input', 'output', 'storage'],

      N('definition',
        'Computer peripherals are devices that are connected to the central unit of the '
        'computer system.',
        'k06-periph-def', F('Computer peripherals', 'devices connected', 'to the central unit',
                            'of the computer system'),
        ('simple', 'The central unit is the brain of the computer. Everything we plug into it '
                   'is a peripheral.'),
        ('visuel', 'Around the central unit: a keyboard, a mouse, a screen and a printer, all '
                   'joined to it.'),
        Q('What are computer peripherals?', 'devices connected to the central unit',
          'the rooms of a school', 'the keys of a phone'),
        V('A mouse plugged into the computer is a peripheral.', True),
        T('Peripherals are connected to the {{1}} unit of the computer.', 'central'),
        Q('Which one is a computer peripheral?', 'a printer', 'a chair', 'a table', n=3),
        V('A peripheral is not connected to the computer.', False, n=4,
          e='No. A peripheral is a device connected to the central unit.')),

      N('liste',
        'There are three types of computer peripherals: input, output and storage '
        'peripherals.',
        'k06-periph-types', F('Three types', 'input peripherals', 'output peripherals',
                              'storage peripherals'),
        ('simple', 'Input: what goes into the computer. Output: what comes out of it. Storage: '
                   'what keeps the information.'),
        ('pas_a_pas', 'Say the three words in order: input, output, storage.'),
        Q('How many types of peripherals are there?', 'three', 'two', 'five'),
        V('Storage peripherals are one type of peripheral.', True),
        T('The three types are input, {{1}} and storage peripherals.', 'output'),
        Q('Which list gives the three types?', 'input, output, storage', 'big, small, medium',
          'red, blue, green', n=3),
        V('There are four types of peripherals.', False, n=4,
          e='No. There are three: input, output and storage.')),

      N('relation',
        'Input devices are used to enter information into the computer, for example the '
        'keyboard, the mouse and the scanner.',
        'k06-periph-entree', P('Input devices', ('keyboard', 'we type'), ('mouse', 'we click'),
                               ('scanner', 'we copy a page')),
        ('simple', 'Input means in: with these devices, we put information into the computer.'),
        ('analogie', 'Like a mouth takes food in, the keyboard takes our words into the '
                     'computer.'),
        Q('What are input devices used for?', 'to enter information', 'to print pictures',
          'to play sound'),
        V('The keyboard is an input device.', True),
        T('The keyboard, the mouse and the scanner are {{1}} devices.', 'input'),
        Q('Which one is an input device?', 'the mouse', 'the speaker', 'the printer', n=3),
        Q('Which device puts a paper page into the computer?', 'the scanner', 'the speaker',
          'the screen', n=4)),

      N('relation',
        'Output devices give out information from the computer, for example the screen, the '
        'speaker and the printer.',
        'k06-periph-sortie', P('Output devices', ('screen', 'we see'), ('speaker', 'we hear'),
                               ('printer', 'we get paper')),
        ('simple', 'Output means out: these devices bring the work of the computer out to us.'),
        ('visuel', 'A picture on the screen, music from the speaker, a page from the printer.'),
        Q('What do output devices do?', 'they give out information',
          'they store information', 'they enter information'),
        V('The printer is an output device.', True),
        T('The screen, the speaker and the printer are {{1}} devices.', 'output'),
        A('Match each output device with what it gives.', ('screen', 'pictures to see'),
          ('speaker', 'sound to hear'), ('printer', 'a printed page')),
        V('The speaker is an input device.', False, n=4,
          e='No. The speaker gives out sound: it is an output device.')),

      N('relation',
        'Storage peripherals are used to store information, for example the hard disk, the '
        'diskette, the USB key and the CD-ROM.',
        'k06-periph-stock', F('Storage peripherals', 'hard disk', 'diskette', 'USB key',
                              'CD-ROM'),
        ('simple', 'To store means to keep: these devices keep our work so that we find it '
                   'again later.'),
        ('analogie', 'A storage peripheral is like a cupboard where the computer keeps its '
                     'information.'),
        Q('What are storage peripherals used for?', 'to store information',
          'to clean the screen', 'to make sound'),
        V('A USB key is a storage peripheral.', True),
        T('Storage peripherals are used to {{1}} information.', 'store'),
        Q('Which one is a storage peripheral?', 'the hard disk', 'the mouse', 'the speaker',
          n=3),
        Q('You want to carry your work to school. What do you use?', 'a USB key',
          'a speaker', 'a mouse', n=4)),
      ),

    L(IC, 'Classification of computers', CH, '2026-11-24',
      'A computer is an electronic device used to collect, process, store and transfer '
      'information. There are four main types of computers: the micro computer (the '
      'smallest), the mini computer (medium size), the mainframe computer (used by many '
      'people at the same time) and the super computer (the biggest and fastest).',
      'k06-ordi-couv', ['micro', 'mini', 'mainframe', 'super'],

      N('definition',
        'A computer is an electronic device used to collect, process, store and transfer '
        'information.',
        'k06-ordi-def', F('A computer', 'an electronic device', 'it collects, processes',
                          'stores and transfers', 'information'),
        ('simple', 'A computer takes information, works on it, keeps it and sends it to '
                   'others.'),
        ('pas_a_pas', 'Four verbs, one after the other: collect, process, store, transfer.'),
        Q('What is a computer?', 'an electronic device', 'a kind of book', 'a farming tool'),
        V('A computer can store information.', True),
        T('A computer is an {{1}} device.', 'electronic'),
        Q('Which one does a computer NOT do?', 'cook food', 'store information',
          'process information', n=3),
        V('A computer can transfer information to another computer.', True, n=4)),

      N('liste',
        'There are four main types of computers: the micro computer, the mini computer, the '
        'mainframe computer and the super computer.',
        'k06-ordi-types', F('Four types', 'micro computer', 'mini computer',
                            'mainframe computer', 'super computer'),
        ('simple', 'From the smallest to the biggest: micro, mini, mainframe, super.'),
        ('pas_a_pas', 'Count on four fingers: micro, mini, mainframe, super.'),
        Q('How many main types of computers are there?', 'four', 'two', 'six'),
        V('The mini computer is a type of computer.', True),
        T('The four types are micro, mini, mainframe and {{1}} computers.', 'super'),
        C('Put them from the smallest to the biggest.', 'micro computer', 'mini computer',
          'mainframe computer', 'super computer'),
        V('There are three main types of computers.', False, n=4,
          e='No. There are four: micro, mini, mainframe and super.')),

      N('relation',
        'The micro computer is the smallest computer, with a microprocessor. The mini '
        'computer is a computer of medium size.',
        'k06-ordi-petits', P('Size', ('micro computer', 'the smallest'),
                             ('mini computer', 'medium size')),
        ('simple', 'The computer at home or at school is a micro computer: it is small enough '
                   'for a table.'),
        ('visuel', 'A laptop on a table: that is a micro computer.'),
        Q('Which computer is the smallest?', 'the micro computer', 'the mainframe computer',
          'the super computer'),
        V('The mini computer is of medium size.', True),
        T('The micro computer works with a {{1}}.', 'microprocessor'),
        A('Match each computer with its size.', ('micro computer', 'the smallest'),
          ('mini computer', 'medium size')),
        Q('The laptop at home is which type of computer?', 'a micro computer',
          'a super computer', 'a mainframe computer', n=4)),

      N('relation',
        'The mainframe computer is used by hundreds or thousands of people at the same time. '
        'The super computer is the biggest and fastest computer.',
        'k06-ordi-grands', P('Big computers', ('mainframe', 'many people at once'),
                             ('super computer', 'the fastest')),
        ('simple', 'A bank uses a mainframe: thousands of people use it at the same time.'),
        ('analogie', 'A mainframe is like a big market where many people buy at the same '
                     'time.'),
        Q('Which computer is used by thousands of people at once?', 'the mainframe computer',
          'the micro computer', 'the mini computer'),
        V('The super computer is the fastest computer.', True),
        T('The {{1}} computer is the biggest and fastest.', 'super'),
        A('Match each computer with what it is.', ('micro computer', 'the smallest'),
          ('mainframe computer', 'used by many people'), ('super computer', 'the fastest')),
        V('The micro computer is the fastest computer.', False, n=4,
          e='No. The super computer is the fastest. The micro computer is the smallest.')),
      ),

    L(IC, 'Uses of a mouse and a keyboard', CH, '2026-12-01',
      'A mouse has a left button, a right button and a scroll wheel. It is used to select, '
      'click, drag and drop, and open and close applications. The keyboard is used to type '
      'documents: the space bar creates a space, backspace deletes, caps lock gives capital '
      'letters.',
      'k06-souris-couv', ['mouse', 'keyboard'],

      N('liste',
        'A mouse has a left button, a right button and a scroll wheel.',
        'k06-souris-parties', F('The mouse', 'left button', 'right button', 'scroll wheel'),
        ('visuel', 'Look at a mouse from above: two buttons in front, a small wheel between '
                   'them.'),
        ('simple', 'The buttons click; the wheel rolls the page up and down.'),
        Q('What is between the two buttons of a mouse?', 'the scroll wheel', 'the space bar',
          'the screen'),
        V('A mouse has a left button and a right button.', True),
        T('The {{1}} wheel moves the page up and down.', 'scroll'),
        Q('How many buttons has the mouse in the notebook?', 'two', 'five', 'ten', n=3),
        V('The scroll wheel is on the keyboard.', False, n=4,
          e='No. The scroll wheel is on the mouse.')),

      N('liste',
        'A mouse is used to select, to click, to drag and drop, and to open and close '
        'applications.',
        'k06-souris-usages', F('A mouse is used to', 'select', 'click', 'drag and drop',
                               'open and close apps'),
        ('pas_a_pas', 'Drag and drop: press the button, move the mouse, then let go.'),
        ('simple', 'With the mouse, you point at things on the screen and tell the computer '
                   'what to do.'),
        Q('What is a mouse used for?', 'to select and click', 'to type documents',
          'to print pages'),
        V('A mouse can open and close applications.', True),
        T('With a mouse we can drag and {{1}}.', 'drop'),
        C('Drag and drop: put the steps in order.', 'press the button', 'move the mouse',
          'let go of the button'),
        Q('You want to open a game on the computer. What do you do?',
          'click on it with the mouse', 'press the space bar', 'turn off the screen', n=4)),

      N('relation',
        'The keyboard is used to type documents. The space bar creates a space and the '
        'backspace key deletes.',
        'k06-clavier-touches', P('Keyboard keys', ('space bar', 'makes a space'),
                                 ('backspace', 'deletes')),
        ('simple', 'Each key has a job: letters write, the long key makes a space, backspace '
                   'rubs out.'),
        ('analogie', 'Backspace is like the eraser at the end of your pencil.'),
        Q('What is the keyboard used for?', 'to type documents', 'to play sound',
          'to store information'),
        V('The space bar creates a space between words.', True),
        T('The {{1}} key deletes a letter.', 'backspace'),
        A('Match each key with its job.', ('space bar', 'makes a space'),
          ('backspace', 'deletes'), ('caps lock', 'capital letters')),
        V('The backspace key creates a space.', False, n=4,
          e='No. The space bar creates a space. Backspace deletes.')),

      N('relation',
        'The caps lock key changes small letters to capital letters, and back again.',
        'k06-clavier-majuscules', P('Caps lock', ('caps lock off', 'abc'),
                                    ('caps lock on', 'ABC')),
        ('simple', 'Press caps lock once: what you type is in capitals. Press it again: small '
                   'letters.'),
        ('visuel', 'A small light on the keyboard shows when caps lock is on.'),
        Q('Which key changes small letters to capitals?', 'caps lock', 'space bar',
          'backspace'),
        V('Caps lock helps us to write in capital letters.', True),
        T('To write in capital letters, we press {{1}} lock.', 'caps'),
        Q('You want to write CAMEROON in capitals. Which key do you press?', 'caps lock',
          'backspace', 'scroll wheel', n=3),
        V('Caps lock deletes letters.', False, n=4,
          e='No. Backspace deletes. Caps lock gives capital letters.')),
      ),
]
