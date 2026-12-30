"""Kioo — Recognizing strengths and areas for growth. Source: GUIDE_SECTIONS 'kioo'
(intro, proverb, framework Ukweli / Kwanza na Kurudi / Hakuna alama / Rudia,
the ten KIOO_STATEMENTS, takeaways, closing reflection)."""
import illus as I
import scenes as S

VIDEO = {
    'id': 'kioo',
    'title': {'en': 'Kioo: the mirror', 'sw': 'Kioo: tafakari ya stadi', 'es': 'Kioo: el espejo', 'fr': 'Kioo : le miroir'},
    'beats': [
        {
            'scene': S.title_card('SAFARI YA UTU · 02', 'Kioo', 'Kuuliza si ujinga.'),
            'min': 5.0,
            'say': {
                'en': 'Kioo means mirror. The proverb for this section is Kuuliza si ujinga: asking is not ignorance.',
                'sw': 'Kioo ni chombo cha kujitazama. Methali ya sehemu hii ni Kuuliza si ujinga.',
                'es': 'Kioo significa espejo. El proverbio de esta sección es Kuuliza si ujinga: preguntar no es ignorancia.',
                'fr': "Kioo signifie miroir. Le proverbe de cette section est Kuuliza si ujinga : demander n'est pas de l'ignorance.",
            },
        },
        {
            'scene': S.cast_scene(I.home, [('zawadi', 980, 'stand', {'mood': 'calm', 'facing': 1})], props=[S.glowing_mirror(1420, 560)], cx=1200),
            'say': {
                'en': 'This reflection is a way of looking at the skills you already have, honestly and without scoring yourself. There are no correct answers, only an honest picture of today.',
                'sw': 'Tafakari hii ni njia ya kutazama stadi ulizo nazo tayari, kwa uaminifu na bila kujipa alama. Hakuna majibu sahihi, ni picha ya kweli ya leo tu.',
                'es': 'Esta reflexión es una forma de mirar las habilidades que ya tienes, con honestidad y sin ponerte nota. No hay respuestas correctas, solo una imagen honesta de hoy.',
                'fr': "Cette réflexion est une façon de regarder les compétences que vous avez déjà, honnêtement et sans vous noter. Il n'y a pas de bonnes réponses, seulement une image sincère d'aujourd'hui.",
            },
        },
        {
            'scene': S.cast_scene(I.home, [('zawadi', 560, 'write', {'mood': 'calm'})], props=[S.at_table(820, 745), S.writing_notebook(840, 712, 0.9, speed=0.3)], cx=760),
            'say': {
                'en': 'You answer ten short statements about everyday skills, such as asking for help when you need it, listening carefully before you answer, planning how you use money, and using digital tools and AI carefully and honestly. For each one, you say how often it is true of you.',
                'sw': 'Unajibu kauli kumi fupi kuhusu stadi za kila siku, kama kuomba msaada unapouhitaji, kusikiliza kwa makini kabla ya kujibu, kupanga jinsi unavyotumia pesa, na kutumia zana za kidijitali na akili bandia kwa uangalifu na uaminifu. Kwa kila moja, unasema ni mara ngapi ni kweli kwako.',
                'es': 'Respondes a diez frases breves sobre habilidades cotidianas, como pedir ayuda cuando la necesitas, escuchar con atención antes de responder, planificar cómo usas el dinero y usar las herramientas digitales y la inteligencia artificial con cuidado y honestidad. Para cada una, dices con qué frecuencia es cierta para ti.',
                'fr': "Vous répondez à dix courtes affirmations sur des compétences du quotidien, comme demander de l'aide quand vous en avez besoin, écouter attentivement avant de répondre, prévoir l'usage de votre argent, et utiliser les outils numériques et l'intelligence artificielle avec soin et honnêteté. Pour chacune, vous indiquez à quelle fréquence elle est vraie pour vous.",
            },
        },
        {
            'scene': S.vignettes([(I.campus, [('amani', 900, 'think', {'mood': 'thoughtful'})], []), (I.market, [('baraka', 900, 'talk', {})], []), (I.community, [('neema', 900, 'listen', {'mood': 'calm'})], [])]),
            'say': {
                'en': 'The others ask whether you can name your strengths without exaggerating them, keep going when something is difficult, break a large problem into smaller steps, say what you mean clearly and kindly, notice how your words affect other people, and make space for people who are different from you.',
                'sw': 'Nyingine zinauliza kama unaweza kutaja nguvu zako bila kuzitia chumvi, kuendelea jambo linapokuwa gumu, kugawa tatizo kubwa katika hatua ndogo, kusema unachomaanisha kwa uwazi na upole, kutambua jinsi maneno yako yanavyowagusa wengine, na kuwapa nafasi watu walio tofauti nawe.',
                'es': 'Las demás preguntan si puedes nombrar tus fortalezas sin exagerarlas, seguir adelante cuando algo es difícil, dividir un problema grande en pasos pequeños, decir lo que piensas con claridad y amabilidad, notar cómo tus palabras afectan a los demás y hacer espacio a las personas diferentes a ti.',
                'fr': "Les autres demandent si vous savez nommer vos forces sans les exagérer, persévérer quand c'est difficile, découper un grand problème en petites étapes, dire ce que vous pensez clairement et avec bienveillance, remarquer l'effet de vos mots sur les autres, et faire de la place aux personnes différentes de vous.",
            },
        },
        {
            'scene': S.framework_tiles([('Ukweli', 'eye'), ('Kwanza', 'star'), ('Hakuna alama', 'check'), ('Rudia', 'repeat')], character='zawadi', pose='point'),
            'say': {
                'en': 'Ukweli, honesty: answer quickly and honestly, because the mirror is only useful if it shows what is actually there. Your first reflection is your starting point, and every later one is a return, kept with its date. Hakuna alama: there is no score, no pass and no fail. And Rudia: come back at the end of a course or every few months.',
                'sw': 'Ukweli: jibu haraka na kwa uaminifu, kwa sababu kioo kinafaa tu kikionyesha kilichopo kweli. Tafakari yako ya kwanza ndiyo mwanzo wako, na kila inayofuata ni kurudi, inayohifadhiwa pamoja na tarehe yake. Hakuna alama: hakuna kufaulu wala kushindwa. Na Rudia: rudi mwishoni mwa kozi au kila baada ya miezi michache.',
                'es': 'Ukweli, honestidad: responde rápido y con honestidad, porque el espejo solo sirve si muestra lo que de verdad hay. Tu primera reflexión es tu punto de partida, y cada una posterior es un regreso, guardado con su fecha. Hakuna alama: sin nota, sin aprobado ni suspenso. Y Rudia: vuelve al final de un curso o cada pocos meses.',
                'fr': "Ukweli, l'honnêteté : répondez vite et honnêtement, car le miroir n'est utile que s'il montre ce qui est vraiment là. Votre première réflexion est votre point de départ, et chacune des suivantes est un retour, conservé avec sa date. Hakuna alama : pas de note, ni réussite ni échec. Et Rudia : revenez à la fin d'un cours ou tous les quelques mois.",
            },
        },
        {
            'scene': S.cast_scene(I.community, [('zawadi', 760, 'walk', {'walk_to': 980, 'walk_time': 4.0})]),
            'say': {
                'en': 'The first reflection is a starting point, not a verdict on who you are. The only comparison is with yourself over time, and returning later shows movement that is easy to miss from day to day.',
                'sw': 'Tafakari ya kwanza ni mwanzo, si hukumu juu ya wewe ni nani. Ulinganisho pekee ni wewe mwenyewe kwa muda, na kurudi baadaye kunaonyesha mabadiliko ambayo ni rahisi kuyakosa siku hadi siku.',
                'es': 'La primera reflexión es un punto de partida, no un veredicto sobre quién eres. La única comparación es contigo a lo largo del tiempo, y volver más adelante muestra un avance que es fácil pasar por alto día a día.',
                'fr': "La première réflexion est un point de départ, pas un verdict sur qui vous êtes. La seule comparaison est avec vous-même au fil du temps, et revenir plus tard révèle une évolution facile à manquer au jour le jour.",
            },
        },
        {
            'scene': S.cast_scene(I.home, [('zawadi', 560, 'write', {'mood': 'calm'})], props=[S.at_table(820, 745), S.writing_notebook(840, 712, 0.9)], cx=760),
            'say': {
                'en': 'Your answers are private to you. Nothing in this guide is graded, and no other learner can see what you write. The guide suggests beginning with Safari Yako, your journey, and this first reflection. Later, Kurudi puts your first reflection beside your latest.',
                'sw': 'Majibu yako ni yako binafsi. Hakuna kitu katika mwongozo huu kinachopewa alama, na hakuna mwanafunzi mwingine anayeweza kuona unachoandika. Mwongozo unapendekeza kuanza na Safari Yako, safari yako, na tafakari hii ya kwanza. Baadaye, Kurudi inaweka tafakari yako ya kwanza kando ya ya hivi karibuni.',
                'es': 'Tus respuestas son privadas. Nada en esta guía se califica, y ningún otro estudiante puede ver lo que escribes. La guía sugiere empezar con Safari Yako, tu viaje, y esta primera reflexión. Más adelante, Kurudi pone tu primera reflexión junto a la más reciente.',
                'fr': "Vos réponses restent privées. Rien dans ce guide n'est noté, et aucun autre apprenant ne peut voir ce que vous écrivez. Le guide suggère de commencer par Safari Yako, votre parcours, et cette première réflexion. Plus tard, Kurudi place votre première réflexion à côté de la plus récente.",
            },
        },
        {
            'scene': S.thinking(I.home, 'zawadi', 760, prop=S.glowing_mirror(1420, 560)),
            'say': {
                'en': 'To close: what did you notice about yourself as you answered these statements?',
                'sw': 'Kufunga: uligundua nini kukuhusu ulipokuwa ukijibu kauli hizi?',
                'es': 'Para cerrar: ¿qué notaste de ti mientras respondías estas frases?',
                'fr': "Pour conclure : qu'avez-vous remarqué sur vous-même en répondant à ces affirmations ?",
            },
        },
        {
            'scene': S.end_card('Kioo'),
            'min': 3.5,
            'say': {
                'en': 'Kuuliza si ujinga.',
                'sw': 'Kuuliza si ujinga.',
                'es': 'Kuuliza si ujinga.',
                'fr': 'Kuuliza si ujinga.',
            },
        },
    ],
}
