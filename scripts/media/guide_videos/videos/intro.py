"""Understanding Safari ya Utu — the guide's introductory film.

Every statement comes from the guide itself (src/lib/guide/sections.js):
GUIDE_TITLE and GUIDE_SUBTITLE, GUIDE_PROVERB, GUIDE_PHASES, HOW_TO_USE,
GUIDE_PRIVACY_NOTE, the Karibu framework (Ni yako, Polepole, Rudia,
Rafiki wa safari), autosave, the printable workbook and CARE_NOTE.
"""
import illus as I
import scenes as S

MARKERS = [('Karibu', 560, 690), ('Njia', 980, 640), ('Kurudi', 1400, 690)]

VIDEO = {
    'id': 'intro',
    'title': {
        'en': 'Understanding Safari ya Utu',
        'sw': 'Kuielewa Safari ya Utu',
        'es': 'Conoce Safari ya Utu',
        'fr': 'Découvrir Safari ya Utu',
    },
    'beats': [
        {
            'scene': S.title_card('TAMU ACADEMY', 'Safari ya Utu', 'Mtu ni watu'),
            'min': 5.0,
            'say': {
                'en': 'Karibu. Welcome to Safari ya Utu, the journey of humanness. It is a companion workbook for every Tamu Academy learner.',
                'sw': 'Karibu. Karibu katika Safari ya Utu, safari ya ubinadamu. Ni kitabu cha mazoezi kinachoandamana na kila mwanafunzi wa Tamu Academy.',
                'es': 'Karibu. Bienvenida a Safari ya Utu, el viaje de nuestra humanidad. Es un cuaderno de trabajo que acompaña a cada estudiante de Tamu Academy.',
                'fr': "Karibu. Bienvenue dans Safari ya Utu, le voyage de notre humanité. C'est un cahier d'accompagnement pour chaque apprenant de Tamu Academy.",
            },
        },
        {
            'scene': S.journey_path(walkers=[('amani', 260, 820, {'scale': 0.72, 'y': 990}), ('baraka', -80, 560, {'scale': 0.78, 'y': 1010}), ('zawadi', 1960, 1300, {'scale': 0.66, 'y': 960})]),
            'say': {
                'en': 'Every one of us is on a journey. We study, we work, we care for family, and sometimes we change direction. Most of us rarely stop to describe that journey, or to notice what we are learning along the way. This guide gives you a place to do that, at your own pace.',
                'sw': 'Kila mmoja wetu yuko safarini. Tunasoma, tunafanya kazi, tunatunza familia, na wakati mwingine tunabadilisha mwelekeo. Wengi wetu hatusimami mara nyingi kuieleza safari hiyo, wala kutambua tunachojifunza njiani. Mwongozo huu unakupa nafasi ya kufanya hivyo, kwa mwendo wako mwenyewe.',
                'es': 'Cada uno de nosotros está de viaje. Estudiamos, trabajamos, cuidamos de la familia y, a veces, cambiamos de rumbo. Pocas veces nos detenemos a describir ese viaje o a notar lo que aprendemos por el camino. Esta guía te ofrece un lugar para hacerlo, a tu propio ritmo.',
                'fr': 'Chacun de nous est en voyage. Nous étudions, nous travaillons, nous prenons soin de notre famille, et parfois nous changeons de direction. Nous prenons rarement le temps de décrire ce voyage, ou de remarquer ce que nous apprenons en chemin. Ce guide vous offre un espace pour le faire, à votre rythme.',
            },
        },
        {
            'scene': S.proverb_card('Mtu ni watu', 'neema'),
            'say': {
                'en': 'The guide begins with a saying: Mtu ni watu. A person is people. We become who we are through other people: our families, our teachers, our neighbours and the people we work beside. That idea runs through every section.',
                'sw': 'Mwongozo unaanza na msemo: Mtu ni watu. Tunakuwa tulivyo kupitia watu wengine: familia zetu, walimu wetu, majirani zetu na watu tunaofanya nao kazi. Wazo hilo linapita katika kila sehemu.',
                'es': 'La guía comienza con un dicho: Mtu ni watu. Una persona es personas. Llegamos a ser quienes somos a través de los demás: nuestras familias, nuestros maestros, nuestros vecinos y las personas con quienes trabajamos. Esa idea recorre cada sección.',
                'fr': "Le guide s'ouvre sur un proverbe : Mtu ni watu. Une personne existe par les autres. Nous devenons qui nous sommes grâce aux autres : nos familles, nos enseignants, nos voisins et les personnes avec qui nous travaillons. Cette idée traverse chaque section.",
            },
        },
        {
            'scene': S.cast_scene(I.home, [('amani', 560, 'write', {'mood': 'calm', 'y': 930})], props=[S.at_table(820, 745), S.writing_notebook(840, 712, 0.9)], cx=760),
            'say': {
                'en': 'Safari ya Utu is not a course. Nothing in it is graded. There is no exam and no score, and no other learner can see what you write. Your answers are private to you.',
                'sw': 'Safari ya Utu si kozi. Hakuna kinachopewa alama. Hakuna mtihani wala alama, na hakuna mwanafunzi mwingine anayeweza kuona unachoandika. Majibu yako ni yako binafsi.',
                'es': 'Safari ya Utu no es un curso. Nada se califica. No hay examen ni puntuación, y ningún otro estudiante puede ver lo que escribes. Tus respuestas son privadas.',
                'fr': "Safari ya Utu n'est pas un cours. Rien n'y est noté. Il n'y a ni examen ni score, et aucun autre apprenant ne peut voir ce que vous écrivez. Vos réponses restent privées.",
            },
        },
        {
            'scene': S.journey_path(MARKERS, active=0, walkers=[('amani', 240, 420, {'scale': 0.66, 'y': 1000, 'time': 4.0})]),
            'say': {
                'en': 'The guide has ten sections in three phases. Karibu, the beginning, sets the ground: a welcome, your own journey, and a first look in the mirror.',
                'sw': 'Mwongozo una sehemu kumi katika awamu tatu. Karibu, mwanzo, unaweka msingi: makaribisho, safari yako mwenyewe, na mtazamo wa kwanza kwenye kioo.',
                'es': 'La guía tiene diez secciones en tres fases. Karibu, el comienzo, prepara el terreno: una bienvenida, tu propio viaje y una primera mirada al espejo.',
                'fr': 'Le guide compte dix sections réparties en trois phases. Karibu, le commencement, pose les bases : un accueil, votre propre parcours et un premier regard dans le miroir.',
            },
        },
        {
            'scene': S.vignettes([(I.campus, [('amani', 900, 'think', {'mood': 'thoughtful'})], []), (I.market, [('baraka', 900, 'talk', {})], []), (I.community, [('neema', 900, 'listen', {'mood': 'calm'})], [])]),
            'say': {
                'en': 'In the first look in the mirror, Kioo, you answer ten short statements about everyday skills, from asking for help when you need it to using digital tools and AI carefully and honestly. There is no score. It is simply where you start.',
                'sw': 'Katika mtazamo wa kwanza kwenye kioo, Kioo, unajibu kauli kumi fupi kuhusu stadi za kila siku, kuanzia kuomba msaada unapouhitaji hadi kutumia zana za kidijitali na AI kwa uangalifu na uaminifu. Hakuna alama. Ni mahali tu unapoanzia.',
                'es': 'En la primera mirada al espejo, Kioo, respondes diez frases breves sobre habilidades cotidianas, desde pedir ayuda cuando la necesitas hasta usar las herramientas digitales y la IA con cuidado y honestidad. No hay puntuación. Es simplemente tu punto de partida.',
                'fr': "Lors du premier regard dans le miroir, Kioo, vous répondez à dix courtes affirmations sur des compétences du quotidien, de demander de l'aide quand vous en avez besoin à utiliser les outils numériques et l'IA avec soin et honnêteté. Il n'y a pas de score. C'est simplement votre point de départ.",
            },
        },
        {
            'scene': S.vignettes([
                (I.community, [('zawadi', 840, 'listen', {'facing': 1}), ('baraka', 1080, 'talk', {'facing': -1})], []),
                (I.market, [('baraka', 900, 'think', {'mood': 'thoughtful'})], [S.coin_stack(1240, 860)]),
                (I.office, [('kofi', 820, 'sit', {})], [S.at_table(1080, 745), S.laptop_at(1100, 745, 0.9)]),
            ]),
            'say': {
                'en': 'Njia, the path, is where you practise skills: resilience, problem solving, communicating through relationship, well-being, money and community, and digital and AI essentials.',
                'sw': 'Njia ni sehemu ya kufanya mazoezi ya stadi: uthabiti, kutatua matatizo, mawasiliano kupitia mahusiano, ustawi, fedha na jamii, na misingi ya kidijitali na akili bandia.',
                'es': 'Njia, el camino, es donde practicas habilidades: resiliencia, resolución de problemas, comunicación a través de las relaciones, bienestar, dinero y comunidad, y lo esencial de lo digital y la inteligencia artificial.',
                'fr': "Njia, le chemin, est l'endroit où vous pratiquez des compétences : la résilience, la résolution de problèmes, la communication par la relation, le bien-être, l'argent et la communauté, et l'essentiel du numérique et de l'intelligence artificielle.",
            },
        },
        {
            'scene': S.cast_scene(I.home, [('kofi', 560, 'write', {'mood': 'calm'})], props=[S.at_table(820, 745), S.writing_notebook(840, 712, 0.9)], cx=760),
            'say': {
                'en': 'Each section opens with a proverb and four guiding ideas. Then come a few exercises, some key points to remember, and a closing question to sit with.',
                'sw': 'Kila sehemu inaanza na methali na mawazo manne ya mwongozo. Kisha yanakuja mazoezi machache, mambo muhimu ya kukumbuka, na swali la kufunga la kutafakari.',
                'es': 'Cada sección empieza con un proverbio y cuatro ideas guía. Después vienen algunos ejercicios, unas ideas clave para recordar y una pregunta final para meditar.',
                'fr': "Chaque section s'ouvre sur un proverbe et quatre idées directrices. Viennent ensuite quelques exercices, des points clés à retenir et une question finale à méditer.",
            },
        },
        {
            'scene': S.cast_scene(I.home, [('amani', 980, 'stand', {'facing': 1, 'mood': 'calm', 'delay': 0.3})], props=[S.glowing_mirror(1420, 560)], cx=1200),
            'say': {
                'en': 'Kurudi, the return, brings you back to the mirror. When a course ends or a season of life closes, you answer the same reflection again and see your first answers beside your latest ones.',
                'sw': 'Kurudi, kurejea, kunakurudisha kwenye kioo. Kozi inapomalizika au kipindi cha maisha kinapofungwa, unajibu tafakari ile ile tena na kuona majibu yako ya kwanza kando ya ya hivi karibuni.',
                'es': 'Kurudi, el regreso, te devuelve al espejo. Cuando termina un curso o se cierra una etapa de la vida, respondes de nuevo la misma reflexión y ves tus primeras respuestas junto a las más recientes.',
                'fr': "Kurudi, le retour, vous ramène au miroir. Quand un cours se termine ou qu'une étape de la vie se referme, vous répondez de nouveau à la même réflexion et voyez vos premières réponses à côté des plus récentes.",
            },
        },
        {
            'scene': S.journey_path(MARKERS, active=None, walkers=[('kofi', 1700, 1180, {'scale': 0.7, 'y': 990, 'time': 4.5})]),
            'say': {
                'en': 'You can follow the sections in order, or step into whichever one meets you where you are. The guide suggests beginning with Safari Yako, your journey, and the first Kioo reflection.',
                'sw': 'Unaweza kufuata sehemu kwa mpangilio, au kuingia katika yoyote inayokukuta mahali ulipo. Mwongozo unapendekeza kuanza na Safari Yako na tafakari ya kwanza ya Kioo.',
                'es': 'Puedes seguir las secciones en orden o entrar en la que mejor te encuentre donde estás. La guía sugiere empezar con Safari Yako, tu viaje, y la primera reflexión de Kioo.',
                'fr': 'Vous pouvez suivre les sections dans l\'ordre, ou entrer dans celle qui vous rejoint là où vous en êtes. Le guide suggère de commencer par Safari Yako, votre parcours, et la première réflexion Kioo.',
            },
        },
        {
            'scene': S.cast_scene(I.night, [('neema', 700, 'write', {'mood': 'calm'})], props=[S.at_table(960, 745), S.writing_notebook(980, 712, 0.9, speed=0.12)], cx=900),
            'say': {
                'en': 'Go polepole, slowly. You do not have to finish anything today. One honest page is worth more than ten hurried ones, and you can return to any section months later.',
                'sw': 'Nenda polepole. Huhitaji kumaliza chochote leo. Ukurasa mmoja wa kweli una thamani kuliko kurasa kumi za haraka, na unaweza kurudi kwenye sehemu yoyote miezi kadhaa baadaye.',
                'es': 'Ve polepole, despacio. No tienes que terminar nada hoy. Una página honesta vale más que diez escritas con prisa, y puedes volver a cualquier sección meses después.',
                'fr': "Allez polepole, doucement. Vous n'avez rien à terminer aujourd'hui. Une page sincère vaut mieux que dix pages écrites à la hâte, et vous pouvez revenir à n'importe quelle section des mois plus tard.",
            },
        },
        {
            'scene': S.cast_scene(I.community, [('zawadi', 760, 'talk', {'facing': 1}), ('amani', 1160, 'listen', {'facing': -1, 'delay': 0.4, 'mood': 'calm'})], props=[S.speech_bubble(900, 330, at=1.0, tail=-1)]),
            'say': {
                'en': 'If you choose, walk with a rafiki wa safari, a journey partner: someone you trust who listens and does not grade. That part is always optional.',
                'sw': 'Ukipenda, tembea na rafiki wa safari: mtu unayemwamini anayesikiliza bila kutoa alama. Sehemu hiyo ni hiari kila wakati.',
                'es': 'Si lo deseas, camina con un rafiki wa safari, un compañero de viaje: alguien de confianza que escucha y no califica. Esa parte siempre es opcional.',
                'fr': 'Si vous le souhaitez, marchez avec un rafiki wa safari, un compagnon de route : une personne de confiance qui écoute sans noter. Cette partie reste toujours facultative.',
            },
        },
        {
            'scene': S.cast_scene(I.office, [('kofi', 700, 'sit', {'mood': 'smile'})], props=[S.at_table(960, 745), S.laptop_at(980, 745, 0.95), S.phone_check(1420, 520, 0.9, at=1.4)], cx=1000),
            'say': {
                'en': "Your answers save as you write. If you prefer paper, you can print the workbook from the guide's home page.",
                'sw': 'Majibu yako huhifadhiwa unapoandika. Ukipendelea karatasi, unaweza kuchapisha kitabu cha mazoezi kutoka ukurasa mkuu wa mwongozo.',
                'es': 'Tus respuestas se guardan mientras escribes. Si prefieres el papel, puedes imprimir el cuaderno desde la página principal de la guía.',
                'fr': "Vos réponses s'enregistrent au fur et à mesure. Si vous préférez le papier, vous pouvez imprimer le cahier depuis la page d'accueil du guide.",
            },
        },
        {
            'scene': S.cast_scene(I.community, [('neema', 760, 'talk', {'facing': 1, 'mood': 'calm'}), ('baraka', 1160, 'listen', {'facing': -1, 'mood': 'calm', 'delay': 0.4})], props=[S.floating_hearts(960, 520)]),
            'say': {
                'en': 'Some sections touch on hard things. If you are struggling, you do not have to carry it alone. Talk to someone you trust, and reach out to a mental health service near you.',
                'sw': 'Baadhi ya sehemu zinagusa mambo magumu. Ikiwa unapitia wakati mgumu, huhitaji kubeba mzigo huo peke yako. Zungumza na mtu unayemwamini, na wasiliana na huduma ya afya ya akili iliyo karibu nawe.',
                'es': 'Algunas secciones tocan temas difíciles. Si estás pasando por un momento duro, no tienes que cargarlo en soledad. Habla con alguien de confianza y busca un servicio de salud mental cerca de ti.',
                'fr': "Certaines sections abordent des sujets difficiles. Si vous traversez une période dure, vous n'avez pas à la porter seul. Parlez à une personne de confiance et contactez un service de santé mentale près de chez vous.",
            },
        },
        {
            'scene': S.end_card('Karibu sana'),
            'min': 6.0,
            'say': {
                'en': 'Safari ya Utu walks beside your courses, before, during or after them, or on its own. Karibu sana. Your journey starts wherever you are today.',
                'sw': 'Safari ya Utu inaandamana na kozi zako, kabla, wakati au baada yake, au peke yake. Karibu sana. Safari yako inaanzia popote ulipo leo.',
                'es': 'Safari ya Utu te acompaña junto a tus cursos, antes, durante o después de ellos, o por sí sola. Karibu sana. Tu viaje empieza donde estés hoy.',
                'fr': 'Safari ya Utu vous accompagne à côté de vos cours, avant, pendant ou après, ou toute seule. Karibu sana. Votre parcours commence là où vous êtes aujourd\'hui.',
            },
        },
    ],
}
