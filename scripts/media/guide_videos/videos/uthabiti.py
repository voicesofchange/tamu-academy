"""Uthabiti — Navigating setbacks and building resilience. Source: GUIDE_SECTIONS
'uthabiti' (intro incl. Waiyaki wa Hinga, proverb, Mizizi framework Kumbuka /
Tegemea / Rudisha, exercises 3.1–3.3, takeaways, closing reflection)."""
import illus as I
import scenes as S

VIDEO = {
    'id': 'uthabiti',
    'title': {'en': 'Uthabiti: resilience', 'sw': 'Uthabiti: ustahimilivu', 'es': 'Uthabiti: resiliencia', 'fr': 'Uthabiti : la résilience'},
    'beats': [
        {
            'scene': S.title_card('SAFARI YA UTU · 03', 'Uthabiti', 'Penye nia pana njia.'),
            'min': 5.0,
            'say': {
                'en': 'Uthabiti means resilience. Its proverb is Penye nia pana njia: where there is a will, there is a way.',
                'sw': 'Uthabiti ni uwezo wa kusimama imara. Methali yake ni Penye nia pana njia.',
                'es': 'Uthabiti significa resiliencia. Su proverbio es Penye nia pana njia: donde hay voluntad, hay camino.',
                'fr': "Uthabiti signifie résilience. Son proverbe est Penye nia pana njia : là où il y a une volonté, il y a un chemin.",
            },
        },
        {
            'scene': S.cast_scene(I.market, [('baraka', 900, 'think', {'mood': 'concerned'})], props=[S.coin_stack(1240, 860, 0.5, 2)]),
            'say': {
                'en': 'Setbacks come to everyone: a plan that fails, a business that struggles, a hard season at home. This section begins from a simple idea. Resilience is not only something you hold alone.',
                'sw': 'Vikwazo humfikia kila mtu: mpango unaoshindwa, biashara inayoyumba, kipindi kigumu nyumbani. Sehemu hii inaanza na wazo rahisi. Uthabiti si kitu unachokibeba peke yako tu.',
                'es': 'Los reveses llegan a todos: un plan que falla, un negocio que pasa apuros, una temporada difícil en casa. Esta sección parte de una idea sencilla. La resiliencia no es solo algo que sostienes en soledad.',
                'fr': "Les revers touchent tout le monde : un projet qui échoue, une activité qui peine, une période difficile à la maison. Cette section part d'une idée simple. La résilience n'est pas seulement quelque chose que l'on porte seul.",
            },
        },
        {
            'scene': S.cast_scene(I.community, [('neema', 760, 'talk', {'mood': 'calm'}), ('baraka', 1160, 'listen', {'facing': -1, 'mood': 'calm', 'delay': 0.4})]),
            'say': {
                'en': 'It is something you inherit from the people who came through hard times before you, and something you share with those around you. Waiyaki wa Hinga stood for his people’s land and paid a heavy price. Generations later, his stand still gives others strength. Your family has stories like this too.',
                'sw': 'Ni kitu unachorithi kutoka kwa watu waliopitia nyakati ngumu kabla yako, na kitu unachoshiriki na walio karibu nawe. Waiyaki wa Hinga alisimama kwa ajili ya ardhi ya watu wake na akalipa gharama kubwa. Vizazi baadaye, msimamo wake bado unawapa wengine nguvu. Familia yako ina hadithi kama hizi pia.',
                'es': 'Es algo que heredas de quienes atravesaron tiempos difíciles antes que tú, y algo que compartes con quienes te rodean. Waiyaki wa Hinga defendió la tierra de su pueblo y pagó un alto precio. Generaciones después, su postura todavía da fuerza a otros. Tu familia también tiene historias así.',
                'fr': "C'est quelque chose que l'on hérite de ceux qui ont traversé des temps difficiles avant nous, et que l'on partage avec ceux qui nous entourent. Waiyaki wa Hinga a défendu la terre de son peuple et l'a payé cher. Des générations plus tard, son engagement donne encore de la force à d'autres. Votre famille a aussi des histoires comme celle-ci.",
            },
        },
        {
            'scene': S.framework_tiles([('Kumbuka', 'roots'), ('Tegemea', 'hands'), ('Rudisha', 'gift')], character='neema', pose='talk'),
            'say': {
                'en': 'When something feels too hard, three Mizizi, or roots, questions turn you back to your roots. Kumbuka, remember: when did my family or community come through something like this, and what did they do? Tegemea, lean on: who can I lean on now, and have I asked them? And Rudisha, give back: what can I offer someone else facing the same thing?',
                'sw': 'Jambo linapoonekana gumu mno, maswali matatu ya Mizizi yanakurudisha kwenye mizizi yako. Kumbuka: ni lini familia au jamii yangu ilipitia jambo kama hili, na walifanya nini? Tegemea: ninaweza kumtegemea nani sasa, na je, nimemwomba? Na Rudisha: ninaweza kumpa nini mtu mwingine anayekabili jambo lile lile?',
                'es': 'Cuando algo parece demasiado difícil, tres preguntas Mizizi, o raíces, te devuelven a tus raíces. Kumbuka, recuerda: ¿cuándo pasó mi familia o mi comunidad por algo así, y qué hicieron? Tegemea, apóyate: ¿en quién puedo apoyarme ahora, y se lo he pedido? Y Rudisha, devuelve: ¿qué puedo ofrecer a otra persona que enfrenta lo mismo?',
                'fr': "Quand quelque chose semble trop difficile, trois questions Mizizi, les racines, vous ramènent à vos racines. Kumbuka, se souvenir : quand ma famille ou ma communauté a-t-elle traversé quelque chose de semblable, et qu'a-t-elle fait ? Tegemea, s'appuyer : sur qui puis-je m'appuyer maintenant, et le lui ai-je demandé ? Et Rudisha, rendre : que puis-je offrir à quelqu'un qui fait face à la même chose ?",
            },
        },
        {
            'scene': S.cast_scene(I.home, [('neema', 620, 'sit', {'mood': 'calm'}), ('baraka', 1140, 'write', {'facing': -1, 'mood': 'calm', 'delay': 0.4})], props=[S.at_table(880, 745), S.writing_notebook(900, 712, 0.85, speed=0.2)], cx=880),
            'say': {
                'en': 'The first exercise is to interview an elder: what happened, how they got through it, and what proverb, saying or lesson they carry from it. Then you walk one challenge of your own through the three roots questions.',
                'sw': 'Zoezi la kwanza ni kumhoji mzee: kilichotokea, jinsi alivyokipitia, na methali, msemo au funzo analolibeba kutokana nacho. Kisha unapitisha changamoto yako moja katika maswali matatu ya mizizi.',
                'es': 'El primer ejercicio es entrevistar a una persona mayor: qué pasó, cómo lo superó y qué proverbio, dicho o lección conserva de aquello. Después pasas un desafío propio por las tres preguntas de las raíces.',
                'fr': "Le premier exercice consiste à interroger une personne âgée : ce qui s'est passé, comment elle s'en est sortie, et quel proverbe, dicton ou leçon elle en garde. Ensuite, vous faites passer l'un de vos propres défis par les trois questions des racines.",
            },
        },
        {
            'scene': S.cast_scene(I.campus, [('baraka', 760, 'talk', {'facing': 1}), ('kofi', 1140, 'phone', {'facing': -1, 'delay': 0.4})], props=[S.phone_check(1540, 520, 0.8, at=1.6)]),
            'say': {
                'en': 'Last, you choose one small learning habit to build with a partner: what will remind you, who you will check in with each week, and how you will celebrate keeping it. You track it for four weeks.',
                'sw': 'Mwisho, unachagua tabia moja ndogo ya kujifunza utakayojenga pamoja na mwenzako: kitakachokukumbusha, utakayewasiliana naye kila wiki, na jinsi utakavyosherehekea kuidumisha. Unaifuatilia kwa wiki nne.',
                'es': 'Por último, eliges un pequeño hábito de aprendizaje para construir con un compañero: qué te lo recordará, con quién lo revisarás cada semana y cómo celebrarás mantenerlo. Lo sigues durante cuatro semanas.',
                'fr': "Enfin, vous choisissez une petite habitude d'apprentissage à construire avec un partenaire : ce qui vous la rappellera, avec qui vous ferez le point chaque semaine, et comment vous fêterez le fait de la tenir. Vous la suivez pendant quatre semaines.",
            },
        },
        {
            'scene': S.cast_scene(I.community, [('baraka', 640, 'walk', {'walk_to': 820, 'walk_time': 3.5}), ('neema', 1000, 'stand', {'facing': -1, 'mood': 'calm'}), ('kofi', 1280, 'wave', {'facing': -1, 'delay': 0.6})]),
            'say': {
                'en': 'Resilience is shared: you do not have to carry everything alone. Your history is a resource, not only a weight. And small habits, kept with others, change the most.',
                'sw': 'Uthabiti ni wa pamoja: huhitaji kubeba kila kitu peke yako. Historia yako ni rasilimali, si mzigo tu. Na tabia ndogo, zinazodumishwa pamoja na wengine, ndizo hubadilisha mengi zaidi.',
                'es': 'La resiliencia se comparte: no tienes que cargarlo todo en soledad. Tu historia es un recurso, no solo un peso. Y los pequeños hábitos, mantenidos junto a otros, son los que más cambian.',
                'fr': "La résilience se partage : vous n'avez pas à tout porter seul. Votre histoire est une ressource, pas seulement un poids. Et les petites habitudes, tenues avec d'autres, sont celles qui changent le plus de choses.",
            },
        },
        {
            'scene': S.thinking(I.market, 'baraka', 900),
            'say': {
                'en': 'To close: what will you carry forward from this section?',
                'sw': 'Kufunga: utabeba nini kutoka katika sehemu hii kuendelea mbele?',
                'es': 'Para cerrar: ¿qué te llevarás de esta sección para seguir adelante?',
                'fr': 'Pour conclure : que retiendrez-vous de cette section pour la suite ?',
            },
        },
        {
            'scene': S.end_card('Uthabiti'),
            'min': 3.5,
            'say': {'en': 'Penye nia pana njia.', 'sw': 'Penye nia pana njia.', 'es': 'Penye nia pana njia.', 'fr': 'Penye nia pana njia.'},
        },
    ],
}
