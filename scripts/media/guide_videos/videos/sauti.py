"""Sauti — Communicating through relationship. Source: GUIDE_SECTIONS 'sauti'
(intro, proverb, framework Sikiliza / Elewa / Sema / Hakikisha, exercises
5.1–5.4 incl. two communication worlds, takeaways, closing reflection)."""
import illus as I
import scenes as S

VIDEO = {
    'id': 'sauti',
    'title': {'en': 'Sauti: communicating through relationship', 'sw': 'Sauti: mawasiliano kupitia mahusiano', 'es': 'Sauti: comunicarse a través de las relaciones', 'fr': 'Sauti : communiquer par la relation'},
    'beats': [
        {
            'scene': S.title_card('SAFARI YA UTU · 05', 'Sauti', 'Mkono mmoja haulei mwana.'),
            'min': 5.0,
            'say': {
                'en': 'Sauti means voice. The proverb is Mkono mmoja haulei mwana: one hand cannot raise a child.',
                'sw': 'Sauti ni sauti yako. Methali ni Mkono mmoja haulei mwana.',
                'es': 'Sauti significa voz. El proverbio es Mkono mmoja haulei mwana: una sola mano no puede criar a un niño.',
                'fr': "Sauti signifie voix. Le proverbe est Mkono mmoja haulei mwana : une seule main ne peut pas élever un enfant.",
            },
        },
        {
            'scene': S.cast_scene(I.office, [('kofi', 760, 'talk', {'facing': 1}), ('zawadi', 1160, 'listen', {'facing': -1, 'delay': 0.4, 'mood': 'calm'})], props=[S.speech_bubble(900, 320, at=0.9, tail=-1)]),
            'say': {
                'en': 'What you say matters, but it lands inside a relationship. Whether the other person feels heard often decides whether they can hear you. So this section works on both halves of a conversation: listening first, then speaking clearly.',
                'sw': 'Unachosema ni muhimu, lakini kinatua ndani ya uhusiano. Iwapo mtu mwingine anahisi amesikilizwa mara nyingi huamua kama anaweza kukusikia. Kwa hiyo sehemu hii inafanyia kazi pande zote mbili za mazungumzo: kusikiliza kwanza, kisha kusema kwa uwazi.',
                'es': 'Lo que dices importa, pero llega dentro de una relación. Que la otra persona se sienta escuchada suele decidir si puede escucharte. Por eso esta sección trabaja las dos mitades de una conversación: primero escuchar, después hablar con claridad.',
                'fr': "Ce que vous dites compte, mais cela arrive à l'intérieur d'une relation. Que l'autre personne se sente écoutée décide souvent si elle peut vous entendre. Cette section travaille donc les deux moitiés d'une conversation : écouter d'abord, puis parler clairement.",
            },
        },
        {
            'scene': S.framework_tiles([('Sikiliza', 'ear'), ('Elewa', 'repeat'), ('Sema', 'speak'), ('Hakikisha', 'check')], character='kofi', pose='talk'),
            'say': {
                'en': 'Sikiliza, listen: give the other person room before you respond. Listening is not agreeing; it is understanding. Elewa, understand: say back what you heard and let them correct you. Sema, speak: say what you mean in one clear sentence, kindly. And Hakikisha, confirm: agree what each of you will do next, or say honestly that you will not.',
                'sw': 'Sikiliza: mpe mwingine nafasi kabla hujajibu. Kusikiliza si kukubali; ni kuelewa. Elewa: rudia ulichosikia kwa maneno yako na umruhusu akusahihishe. Sema: sema unachomaanisha kwa sentensi moja iliyo wazi, kwa upole. Na Hakikisha: kubalianeni kila mmoja atafanya nini baadaye, au sema kwa uaminifu kwamba hutafanya.',
                'es': 'Sikiliza, escucha: da espacio a la otra persona antes de responder. Escuchar no es estar de acuerdo; es comprender. Elewa, comprende: repite lo que oíste con tus palabras y deja que te corrija. Sema, habla: di lo que quieres decir en una frase clara, con amabilidad. Y Hakikisha, confirma: acuerden qué hará cada uno después, o di con honestidad que no lo harás.',
                'fr': "Sikiliza, écouter : laissez de la place à l'autre avant de répondre. Écouter n'est pas être d'accord ; c'est comprendre. Elewa, comprendre : redites ce que vous avez entendu avec vos mots et laissez l'autre vous corriger. Sema, parler : dites ce que vous voulez dire en une phrase claire, avec bienveillance. Et Hakikisha, confirmer : convenez de ce que chacun fera ensuite, ou dites honnêtement que vous ne le ferez pas.",
            },
        },
        {
            'scene': S.cast_scene(I.office, [('kofi', 700, 'write', {'mood': 'thoughtful'})], props=[S.at_table(960, 745), S.writing_notebook(980, 712, 0.9, speed=0.22)], cx=880),
            'say': {
                'en': 'The exercises begin with how you listen. Then you prepare a conversation you need to have: who it is with, what you need them to understand, what you think they need you to understand, and the first sentence you will say.',
                'sw': 'Mazoezi yanaanza na jinsi unavyosikiliza. Kisha unaandaa mazungumzo unayohitaji kuwa nayo: ni na nani, unahitaji aelewe nini, unadhani anahitaji uelewe nini, na sentensi ya kwanza utakayosema.',
                'es': 'Los ejercicios empiezan por cómo escuchas. Después preparas una conversación que necesitas tener: con quién es, qué necesitas que entienda, qué crees que necesita que tú entiendas y la primera frase que dirás.',
                'fr': "Les exercices commencent par votre façon d'écouter. Puis vous préparez une conversation que vous devez avoir : avec qui, ce que vous avez besoin que l'autre comprenne, ce que vous pensez qu'il a besoin que vous compreniez, et la première phrase que vous direz.",
            },
        },
        {
            'scene': S.two_places(I.community, I.office, [('kofi', 960, 'talk', {'facing': 1}), ('neema', 1240, 'listen', {'facing': -1, 'mood': 'calm'})], [('kofi', 760, 'talk', {'facing': 1}), ('amani', 1060, 'listen', {'facing': -1, 'mood': 'calm'})]),
            'say': {
                'en': 'Another exercise compares two worlds: how you communicate in the community you come from, and where you live or work now. Greeting, disagreeing with someone older, asking for what you need, talking about difficulty, and giving and receiving criticism can all work differently.',
                'sw': 'Zoezi lingine linalinganisha ulimwengu miwili: jinsi unavyowasiliana katika jamii unayotoka, na mahali unapoishi au kufanya kazi sasa. Kusalimia, kutokubaliana na mtu mzima zaidi, kuomba unachohitaji, kuzungumzia ugumu, na kutoa na kupokea ukosoaji vyote vinaweza kwenda tofauti.',
                'es': 'Otro ejercicio compara dos mundos: cómo te comunicas en la comunidad de la que vienes y donde vives o trabajas ahora. Saludar, discrepar con alguien mayor, pedir lo que necesitas, hablar de dificultades, y dar y recibir críticas pueden funcionar de forma distinta.',
                'fr': "Un autre exercice compare deux mondes : votre façon de communiquer dans la communauté d'où vous venez, et là où vous vivez ou travaillez aujourd'hui. Saluer, exprimer un désaccord avec une personne plus âgée, demander ce dont vous avez besoin, parler des difficultés, donner et recevoir des critiques peuvent fonctionner différemment.",
            },
        },
        {
            'scene': S.cast_scene(I.community, [('kofi', 760, 'talk', {'facing': 1}), ('baraka', 1160, 'talk', {'facing': -1, 'delay': 0.4})]),
            'say': {
                'en': 'Being understood is a two-part job: listen and confirm, as well as speak. Clear and kind are not opposites; unclear kindness usually ends in resentment. And across cultures, say the norm out loud instead of assuming it is shared.',
                'sw': 'Kueleweka ni kazi yenye sehemu mbili: kusikiliza na kuhakikisha, pamoja na kusema. Uwazi na upole si vinyume; upole usio wazi mara nyingi huishia katika uchungu. Na kati ya tamaduni, sema desturi waziwazi badala ya kudhani inashirikiwa.',
                'es': 'Ser comprendido es una tarea en dos partes: escuchar y confirmar, además de hablar. Claro y amable no son opuestos; la amabilidad poco clara suele acabar en resentimiento. Y entre culturas, di la norma en voz alta en lugar de suponer que es compartida.',
                'fr': "Être compris est un travail en deux parties : écouter et confirmer, autant que parler. Clair et bienveillant ne s'opposent pas ; une bienveillance floue finit souvent en ressentiment. Et entre cultures, dites la norme à voix haute au lieu de supposer qu'elle est partagée.",
            },
        },
        {
            'scene': S.cast_scene(I.home, [('kofi', 560, 'write', {'mood': 'calm'})], props=[S.at_table(820, 745), S.writing_notebook(840, 712, 0.9)], cx=760),
            'say': {
                'en': 'Sauti is one of the six Njia sections. Like each of them, you can use it on its own, whenever a conversation is on your mind. Your answers are private to you. Nothing in this guide is graded, and no other learner can see what you write.',
                'sw': 'Sauti ni mojawapo ya sehemu sita za Njia. Kama kila moja yao, unaweza kuitumia peke yake, wakati wowote mazungumzo fulani yako akilini mwako. Majibu yako ni yako binafsi. Hakuna kitu katika mwongozo huu kinachopewa alama, na hakuna mwanafunzi mwingine anayeweza kuona unachoandika.',
                'es': 'Sauti es una de las seis secciones de Njia. Como cada una de ellas, puedes usarla por sí sola, cuando tengas una conversación en mente. Tus respuestas son privadas. Nada en esta guía se califica, y ningún otro estudiante puede ver lo que escribes.',
                'fr': "Sauti est l'une des six sections de Njia. Comme chacune d'elles, vous pouvez l'utiliser seule, dès qu'une conversation vous occupe l'esprit. Vos réponses restent privées. Rien dans ce guide n'est noté, et aucun autre apprenant ne peut voir ce que vous écrivez.",
            },
        },
        {
            'scene': S.thinking(I.office, 'kofi', 860),
            'say': {
                'en': 'To close: which conversation have you postponed because you have not yet decided what you actually want to say?',
                'sw': 'Kufunga: ni mazungumzo gani umeyaahirisha kwa sababu bado hujaamua hasa unataka kusema nini?',
                'es': 'Para cerrar: ¿qué conversación has aplazado porque aún no has decidido qué quieres decir realmente?',
                'fr': "Pour conclure : quelle conversation avez-vous repoussée parce que vous n'avez pas encore décidé ce que vous voulez vraiment dire ?",
            },
        },
        {
            'scene': S.end_card('Sauti'),
            'min': 3.5,
            'say': {'en': 'Mkono mmoja haulei mwana.', 'sw': 'Mkono mmoja haulei mwana.', 'es': 'Mkono mmoja haulei mwana.', 'fr': 'Mkono mmoja haulei mwana.'},
        },
    ],
}
