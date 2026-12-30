"""Utu — Relationships, dignity and well-being. Source: GUIDE_SECTIONS 'utu'
(intro, proverb, framework Uhusiano / Heshima / Msaada / Mapumziko, exercises
6.1–6.4, takeaways, closing reflection) and CARE_NOTE. Educational only: no
diagnosis, no treatment, no request for sensitive disclosure."""
import illus as I
import scenes as S

VIDEO = {
    'id': 'utu',
    'title': {'en': 'Utu: relationships and well-being', 'sw': 'Utu: mahusiano na ustawi', 'es': 'Utu: relaciones y bienestar', 'fr': 'Utu : relations et bien-être'},
    'beats': [
        {
            'scene': S.title_card('SAFARI YA UTU · 06', 'Utu', 'Mtu ni watu.'),
            'min': 5.0,
            'say': {
                'en': 'Utu is the idea of humanness: the dignity we owe each other simply because we are people. The proverb is Mtu ni watu: a person is people.',
                'sw': 'Utu ni wazo la ubinadamu: heshima tunayodaiana kwa sababu tu sisi ni watu. Methali ni Mtu ni watu.',
                'es': 'Utu es la idea de lo humano: la dignidad que nos debemos simplemente por ser personas. El proverbio es Mtu ni watu: una persona es personas.',
                'fr': "Utu, c'est l'idée d'humanité : la dignité que nous nous devons simplement parce que nous sommes des personnes. Le proverbe est Mtu ni watu : une personne existe par les autres.",
            },
        },
        {
            'scene': S.cast_scene(I.campus, [('zawadi', 900, 'walk', {'walk_to': 1000, 'walk_time': 3.0, 'mood': 'calm'})]),
            'say': {
                'en': 'In the Ubuntu tradition carried across east and southern Africa, a person is understood through other people. Well-being is therefore not only private. How a family, workplace or community talks about difficulty, and whether it makes room for it, shapes whether people can ask for help.',
                'sw': 'Katika mapokeo ya Ubuntu yanayobebwa kote mashariki na kusini mwa Afrika, mtu anaeleweka kupitia watu wengine. Kwa hiyo ustawi si jambo la faragha tu. Jinsi familia, mahali pa kazi au jamii inavyozungumzia ugumu, na kama inaupa nafasi, huamua kama watu wanaweza kuomba msaada.',
                'es': 'En la tradición Ubuntu, presente en el este y el sur de África, una persona se entiende a través de los demás. Por eso el bienestar no es solo algo privado. Cómo habla una familia, un lugar de trabajo o una comunidad de las dificultades, y si les deja espacio, influye en que la gente pueda pedir ayuda.',
                'fr': "Dans la tradition Ubuntu, portée dans l'est et le sud de l'Afrique, une personne se comprend à travers les autres. Le bien-être n'est donc pas seulement privé. La manière dont une famille, un lieu de travail ou une communauté parle des difficultés, et la place qu'elle leur laisse, décide si les gens peuvent demander de l'aide.",
            },
        },
        {
            'scene': S.framework_tiles([('Uhusiano', 'people'), ('Heshima', 'heart'), ('Msaada', 'hands'), ('Mapumziko', 'moon')], character='zawadi', pose='talk'),
            'say': {
                'en': 'Uhusiano, relationship: who is around me, and do they know how I actually am? Heshima, dignity: do I treat my own difficulty with the same respect I would give someone else’s? Msaada, mutual support: where do I give support, and am I willing to receive it? And Mapumziko, rest: rest is not laziness. What restores me, and when will I actually take it?',
                'sw': 'Uhusiano: nani yuko karibu nami, na je, wanajua hali yangu halisi? Heshima: je, ninaushughulikia ugumu wangu kwa heshima ile ile ambayo ningempa mtu mwingine? Msaada: ninatoa msaada wapi, na je, niko tayari kuupokea? Na Mapumziko: kupumzika si uvivu. Ni nini kinachonirejeshea nguvu, na nitapumzika lini kweli?',
                'es': 'Uhusiano, relación: ¿quién está a mi alrededor, y saben cómo estoy de verdad? Heshima, dignidad: ¿trato mis propias dificultades con el mismo respeto que daría a las de otra persona? Msaada, apoyo mutuo: ¿dónde doy apoyo, y estoy dispuesto a recibirlo? Y Mapumziko, descanso: descansar no es pereza. ¿Qué me restaura, y cuándo lo haré de verdad?',
                'fr': "Uhusiano, la relation : qui est autour de moi, et savent-ils comment je vais vraiment ? Heshima, la dignité : est-ce que je traite mes propres difficultés avec le même respect que celles d'un autre ? Msaada, le soutien mutuel : où est-ce que je soutiens les autres, et suis-je prêt à recevoir du soutien ? Et Mapumziko, le repos : se reposer n'est pas de la paresse. Qu'est-ce qui me ressource, et quand vais-je vraiment le faire ?",
            },
        },
        {
            'scene': S.cast_scene(I.community, [('zawadi', 640, 'talk', {'facing': 1}), ('neema', 960, 'listen', {'facing': -1, 'mood': 'calm', 'delay': 0.3}), ('amani', 1260, 'wave', {'facing': -1, 'delay': 0.7})], props=[S.floating_hearts(800, 520, 2)]),
            'say': {
                'en': 'The exercises start with your circle of care: someone you can tell the truth to, someone you check on, and someone you have lost touch with, and how you will reach out this week. Then you write, only for yourself, how you are, honestly.',
                'sw': 'Mazoezi yanaanza na mzunguko wako wa kujali: mtu unayeweza kumwambia ukweli, mtu unayemjulia hali, na mtu uliyepoteza mawasiliano naye, pamoja na jinsi utakavyowafikia wiki hii. Kisha unaandika, kwa ajili yako tu, hali yako halisi.',
                'es': 'Los ejercicios empiezan por tu círculo de cuidado: alguien a quien puedes decir la verdad, alguien por quien preguntas y alguien con quien perdiste el contacto, y cómo te acercarás a cada uno esta semana. Después escribes, solo para ti, cómo estás de verdad.',
                'fr': "Les exercices commencent par votre cercle de soutien : quelqu'un à qui vous pouvez dire la vérité, quelqu'un dont vous prenez des nouvelles, et quelqu'un que vous avez perdu de vue, et comment vous les contacterez cette semaine. Puis vous écrivez, pour vous seul, comment vous allez vraiment.",
            },
        },
        {
            'scene': S.cast_scene(I.night, [('zawadi', 700, 'sit', {'mood': 'calm'})], props=[S.at_table(960, 745), S.writing_notebook(980, 712, 0.85, speed=0.12)], cx=880),
            'say': {
                'en': 'You also look at how the community you come from usually shows or speaks about difficulty, what makes it easier or harder to speak about, and what care given with dignity would look like for you. Last comes rest: what actually restores you, what you will take off your plate, and how you will protect that time.',
                'sw': 'Pia unatazama jinsi jamii unayotoka inavyoonyesha au kuzungumzia ugumu kwa kawaida, kinachorahisisha au kufanya kuwa vigumu kuuzungumzia, na jinsi kujaliwa kwa heshima kungekuwa kwako. Mwisho ni mapumziko: kinachokurejeshea nguvu kweli, utakachokiondoa kwenye majukumu yako, na jinsi utakavyolinda muda huo.',
                'es': 'También miras cómo la comunidad de la que vienes suele mostrar o hablar de las dificultades, qué facilita o dificulta hablar de ellas y cómo sería para ti un cuidado ofrecido con dignidad. Al final llega el descanso: qué te restaura de verdad, qué quitarás de tu lista y cómo protegerás ese tiempo.',
                'fr': "Vous regardez aussi comment la communauté d'où vous venez montre ou évoque habituellement les difficultés, ce qui rend plus facile ou plus difficile d'en parler, et à quoi ressemblerait pour vous un soin donné avec dignité. Vient enfin le repos : ce qui vous ressource vraiment, ce que vous retirerez de votre liste, et comment vous protégerez ce temps.",
            },
        },
        {
            'scene': S.cast_scene(I.community, [('neema', 760, 'talk', {'facing': 1, 'mood': 'calm'}), ('zawadi', 1160, 'listen', {'facing': -1, 'mood': 'calm', 'delay': 0.4})]),
            'say': {
                'en': 'Well-being is relational: we are steadied by others, and we steady others in turn. Culture shapes how difficulty is shown and how care is offered, and naming it lets you choose. Rest and asking for help are part of the work, not a reward for finishing it.',
                'sw': 'Ustawi ni wa kimahusiano: tunaimarishwa na wengine, nasi tunawaimarisha wengine pia. Utamaduni huunda jinsi ugumu unavyoonyeshwa na jinsi kujali kunavyotolewa, na kuutaja kunakuwezesha kuchagua. Kupumzika na kuomba msaada ni sehemu ya kazi, si zawadi baada ya kuimaliza.',
                'es': 'El bienestar es relacional: otros nos sostienen y nosotros sostenemos a otros. La cultura moldea cómo se muestran las dificultades y cómo se ofrece el cuidado, y nombrarlo te permite elegir. Descansar y pedir ayuda forman parte del trabajo, no son un premio por terminarlo.',
                'fr': "Le bien-être est relationnel : les autres nous soutiennent, et nous les soutenons à notre tour. La culture façonne la manière de montrer les difficultés et d'offrir du soin, et la nommer permet de choisir. Se reposer et demander de l'aide font partie du travail, ce n'est pas une récompense pour l'avoir terminé.",
            },
        },
        {
            'scene': S.cast_scene(I.community, [('baraka', 760, 'listen', {'facing': 1, 'mood': 'calm'}), ('kofi', 1160, 'talk', {'facing': -1, 'mood': 'calm', 'delay': 0.3})], props=[S.floating_hearts(960, 520)]),
            'say': {
                'en': 'This section is for reflection, not treatment. If you are struggling, you do not have to carry it alone. Talk to someone you trust, and reach out to a mental health service near you. If you are in immediate danger, contact your local emergency services.',
                'sw': 'Sehemu hii ni ya kutafakari, si ya matibabu. Ikiwa unapitia wakati mgumu, huhitaji kubeba mzigo huo peke yako. Zungumza na mtu unayemwamini, na wasiliana na huduma ya afya ya akili iliyo karibu nawe. Ikiwa uko hatarini sasa hivi, wasiliana na huduma za dharura za eneo lako.',
                'es': 'Esta sección es para reflexionar, no un tratamiento. Si estás pasando por un momento difícil, no tienes que cargarlo en soledad. Habla con alguien de confianza y busca un servicio de salud mental cerca de ti. Si estás en peligro inmediato, contacta con los servicios de emergencia de tu zona.',
                'fr': "Cette section sert à la réflexion, pas au traitement. Si vous traversez une période difficile, vous n'avez pas à la porter seul. Parlez à une personne de confiance et contactez un service de santé mentale près de chez vous. Si vous êtes en danger immédiat, contactez les services d'urgence de votre région.",
            },
        },
        {
            'scene': S.thinking(I.community, 'zawadi', 860),
            'say': {
                'en': 'To close: who has held you steady in a hard season, and what would you want to say to them?',
                'sw': 'Kufunga: ni nani aliyekushikilia imara katika kipindi kigumu, na ungependa kumwambia nini?',
                'es': 'Para cerrar: ¿quién te sostuvo en una etapa difícil, y qué te gustaría decirle?',
                'fr': "Pour conclure : qui vous a soutenu pendant une période difficile, et que voudriez-vous lui dire ?",
            },
        },
        {
            'scene': S.end_card('Utu'),
            'min': 3.5,
            'say': {'en': 'Mtu ni watu.', 'sw': 'Mtu ni watu.', 'es': 'Mtu ni watu.', 'fr': 'Mtu ni watu.'},
        },
    ],
}
