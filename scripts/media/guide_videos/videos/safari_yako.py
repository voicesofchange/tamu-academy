"""Safari Yako — Understanding your personal development. Source: GUIDE_SECTIONS
'safari-yako' (intro, proverb, framework Chanzo / Njia / Mizigo / Mwendo,
exercises 1.1–1.3, takeaways, closing reflection)."""
import illus as I
import scenes as S

VIDEO = {
    'id': 'safari-yako',
    'title': {'en': 'Safari Yako: your journey', 'sw': 'Safari Yako: safari yako', 'es': 'Safari Yako: tu viaje', 'fr': 'Safari Yako : votre parcours'},
    'beats': [
        {
            'scene': S.title_card('SAFARI YA UTU · 01', 'Safari Yako', 'Mwenda pole hajikwai.'),
            'min': 5.0,
            'say': {
                'en': 'Safari Yako means your journey. Its proverb is Mwenda pole hajikwai: the one who walks slowly does not stumble.',
                'sw': 'Safari Yako ni safari yako mwenyewe. Methali yake ni Mwenda pole hajikwai.',
                'es': 'Safari Yako significa tu viaje. Su proverbio es Mwenda pole hajikwai: quien camina despacio no tropieza.',
                'fr': 'Safari Yako signifie votre parcours. Son proverbe est Mwenda pole hajikwai : celui qui marche doucement ne trébuche pas.',
            },
        },
        {
            'scene': S.journey_path(walkers=[('neema', 300, 700, {'scale': 0.78, 'y': 1000, 'time': 6.0})]),
            'say': {
                'en': 'Every person is walking a journey, and most of us rarely stop to describe it. Naming the journey, where it began, what happened along the way, what we carry, makes it easier to see what we want next.',
                'sw': 'Kila mtu yuko katika safari, na wengi wetu hatusimami mara nyingi kuieleza. Kuipa safari jina, ilipoanzia, yaliyotokea njiani, tunachobeba, kunatusaidia kuona tunachotaka baadaye.',
                'es': 'Cada persona recorre un camino, y la mayoría pocas veces se detiene a describirlo. Ponerle nombre al viaje, dónde empezó, qué pasó en el camino, qué llevamos, hace más fácil ver lo que queremos después.',
                'fr': "Chaque personne fait un voyage, et la plupart d'entre nous s'arrêtent rarement pour le décrire. Nommer ce voyage, d'où il est parti, ce qui s'est passé en chemin, ce que nous portons, aide à voir ce que nous voulons ensuite.",
            },
        },
        {
            'scene': S.cast_scene(I.home, [('neema', 620, 'sit', {'mood': 'calm'}), ('amani', 1180, 'listen', {'facing': -1, 'mood': 'calm', 'delay': 0.4})], props=[S.at_table(880, 745)], cx=880),
            'say': {
                'en': 'This section is not a résumé. It is a map drawn from the inside, in your own words.',
                'sw': 'Sehemu hii si wasifu wa kazi. Ni ramani inayochorwa kutoka ndani, kwa maneno yako mwenyewe.',
                'es': 'Esta sección no es un currículum. Es un mapa dibujado desde dentro, con tus propias palabras.',
                'fr': "Cette section n'est pas un CV. C'est une carte dessinée de l'intérieur, avec vos propres mots.",
            },
        },
        {
            'scene': S.framework_tiles([('Chanzo', 'roots'), ('Njia', 'path'), ('Mizigo', 'load'), ('Mwendo', 'compass')]),
            'say': {
                'en': 'Four words shape the map. Chanzo, the source: the people, places and traditions that formed you before you chose anything. Njia, the path: the turns, the teachers, the surprises and the losses. Mizigo, the load: the strengths that steady you, and the weights you have learned to work around. And Mwendo, direction: what you want to grow into, and what you are willing to leave behind.',
                'sw': 'Maneno manne yanaunda ramani. Chanzo: watu, mahali na desturi zilizokuunda kabla hujachagua chochote. Njia: mabadiliko ya mwelekeo, walimu, mambo ya kushtua na hasara. Mizigo: nguvu zinazokuimarisha, na mizigo uliyojifunza kuishi nayo. Na Mwendo: unachotaka kukua kuwa, na kile uko tayari kukiacha nyuma.',
                'es': 'Cuatro palabras dan forma al mapa. Chanzo, el origen: las personas, los lugares y las tradiciones que te formaron antes de que eligieras nada. Njia, el camino: los giros, los maestros, las sorpresas y las pérdidas. Mizigo, la carga: las fortalezas que te sostienen y los pesos con los que has aprendido a vivir. Y Mwendo, la dirección: en qué quieres crecer y qué estás dispuesto a dejar atrás.',
                'fr': "Quatre mots donnent forme à la carte. Chanzo, la source : les personnes, les lieux et les traditions qui vous ont formé avant que vous ne choisissiez quoi que ce soit. Njia, le chemin : les tournants, les enseignants, les surprises et les pertes. Mizigo, la charge : les forces qui vous soutiennent, et les poids avec lesquels vous avez appris à vivre. Et Mwendo, la direction : ce que vous voulez devenir, et ce que vous êtes prêt à laisser derrière vous.",
            },
        },
        {
            'scene': S.cast_scene(I.home, [('amani', 560, 'write', {'mood': 'calm'})], props=[S.at_table(820, 745), S.writing_notebook(840, 712, 0.9, speed=0.2)], cx=760),
            'say': {
                'en': 'The exercises ask you to tell your journey in stages, and then to name what shaped you: a person, a place, a practice or tradition, and a turning point, with how each one shaped you.',
                'sw': 'Mazoezi yanakuomba kusimulia safari yako kwa hatua, kisha kutaja kilichokuunda: mtu, mahali, desturi au mapokeo, na wakati wa mabadiliko, pamoja na jinsi kila kimoja kilivyokuunda.',
                'es': 'Los ejercicios te piden contar tu viaje por etapas y, después, nombrar lo que te formó: una persona, un lugar, una práctica o tradición y un momento decisivo, con la forma en que cada uno te marcó.',
                'fr': "Les exercices vous demandent de raconter votre parcours par étapes, puis de nommer ce qui vous a façonné : une personne, un lieu, une pratique ou une tradition, et un tournant, avec la manière dont chacun vous a marqué.",
            },
        },
        {
            'scene': S.cast_scene(I.community, [('baraka', 900, 'hold', {'mood': 'thoughtful', 'prop': 'book'})], props=[S.floating_hearts(1180, 560, 2)]),
            'say': {
                'en': 'Last, you look at what you carry, and at which parts of your story you are proud of and which you avoid. The same experience can be both a load and a strength.',
                'sw': 'Mwisho, unatazama unachobeba, na sehemu za hadithi yako unazojivunia na zile unazoziepuka. Tukio lile lile linaweza kuwa mzigo na pia nguvu.',
                'es': 'Por último, miras lo que llevas, y qué partes de tu historia te enorgullecen y cuáles evitas. La misma experiencia puede ser a la vez una carga y una fortaleza.',
                'fr': "Enfin, vous regardez ce que vous portez, et quelles parties de votre histoire vous rendent fier et lesquelles vous évitez. Une même expérience peut être à la fois une charge et une force.",
            },
        },
        {
            'scene': S.journey_path(walkers=[('amani', 200, 560, {'scale': 0.7, 'y': 1000}), ('baraka', -60, 360, {'scale': 0.74, 'y': 1010})]),
            'say': {
                'en': 'Your journey is not a straight line, and it does not need to be. Naming what shaped you puts you in a better position to choose what shapes you next.',
                'sw': 'Safari yako si mstari ulionyooka, na haihitaji kuwa hivyo. Kutaja kilichokuunda kunakuweka katika nafasi nzuri zaidi ya kuchagua kitakachokuunda baadaye.',
                'es': 'Tu viaje no es una línea recta, y no necesita serlo. Nombrar lo que te formó te pone en mejor posición para elegir lo que te formará después.',
                'fr': "Votre parcours n'est pas une ligne droite, et il n'a pas besoin de l'être. Nommer ce qui vous a façonné vous place dans une meilleure position pour choisir ce qui vous façonnera ensuite.",
            },
        },
        {
            'scene': S.cast_scene(I.home, [('amani', 560, 'write', {'mood': 'calm'})], props=[S.at_table(820, 745), S.writing_notebook(840, 712, 0.9)], cx=760),
            'say': {
                'en': 'There is no right way to write it. Your answers are private to you. Nothing in this guide is graded, and no other learner can see what you write. The guide suggests starting here, with Safari Yako and the first Kioo reflection.',
                'sw': 'Hakuna njia moja sahihi ya kuiandika. Majibu yako ni yako binafsi. Hakuna kitu katika mwongozo huu kinachopewa alama, na hakuna mwanafunzi mwingine anayeweza kuona unachoandika. Mwongozo unapendekeza kuanzia hapa, na Safari Yako na tafakari ya kwanza ya Kioo.',
                'es': 'No hay una forma correcta de escribirlo. Tus respuestas son privadas. Nada en esta guía se califica, y ningún otro estudiante puede ver lo que escribes. La guía sugiere empezar aquí, con Safari Yako y la primera reflexión de Kioo.',
                'fr': "Il n'y a pas de bonne façon de l'écrire. Vos réponses restent privées. Rien dans ce guide n'est noté, et aucun autre apprenant ne peut voir ce que vous écrivez. Le guide suggère de commencer ici, avec Safari Yako et la première réflexion Kioo.",
            },
        },
        {
            'scene': S.thinking(I.community, 'neema', 860),
            'say': {
                'en': 'To close: if your life so far were a journey with a title, what would the title be, and why?',
                'sw': 'Kufunga: kama maisha yako hadi sasa yangekuwa safari yenye kichwa, kichwa hicho kingekuwa nini, na kwa nini?',
                'es': 'Para cerrar: si tu vida hasta ahora fuera un viaje con título, ¿cuál sería ese título, y por qué?',
                'fr': "Pour conclure : si votre vie jusqu'ici était un voyage avec un titre, quel serait ce titre, et pourquoi ?",
            },
        },
        {
            'scene': S.end_card('Safari Yako'),
            'min': 6.5,
            'say': {
                'en': 'Walk it slowly. Mwenda pole hajikwai.',
                'sw': 'Itembee polepole. Mwenda pole hajikwai.',
                'es': 'Recórrelo despacio. Mwenda pole hajikwai.',
                'fr': 'Parcourez-le doucement. Mwenda pole hajikwai.',
            },
        },
    ],
}
