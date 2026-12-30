"""Kidijitali — Technology, digital literacy and responsible AI. Source:
GUIDE_SECTIONS 'kidijitali' (intro, proverb, framework Thibitisha / Linda /
Tambua / Faidika, exercises 8.1–8.3, takeaways, closing reflection)."""
import illus as I
import scenes as S

VIDEO = {
    'id': 'kidijitali',
    'title': {'en': 'Kidijitali: digital and AI essentials', 'sw': 'Kidijitali: misingi ya kidijitali na akili bandia', 'es': 'Kidijitali: lo esencial de lo digital y la IA', 'fr': "Kidijitali : l'essentiel du numérique et de l'IA"},
    'beats': [
        {
            'scene': S.title_card('SAFARI YA UTU · 08', 'Kidijitali', 'Akili ni mali.'),
            'min': 5.0,
            'say': {
                'en': 'Kidijitali means digital. The proverb is Akili ni mali: intelligence is wealth.',
                'sw': 'Kidijitali ni ulimwengu wa kidijitali. Methali ni Akili ni mali.',
                'es': 'Kidijitali significa digital. El proverbio es Akili ni mali: la inteligencia es riqueza.',
                'fr': "Kidijitali signifie numérique. Le proverbe est Akili ni mali : l'intelligence est une richesse.",
            },
        },
        {
            'scene': S.cast_scene(I.campus, [('amani', 820, 'phone', {'mood': 'thoughtful'})], props=[S.phone_check(1260, 520, 0.9, at=99)]),
            'say': {
                'en': 'Digital tools and artificial intelligence reach further every year. Used well, they widen who can learn, work and be heard. Used carelessly, they spread mistakes quickly and expose things that should stay private.',
                'sw': 'Zana za kidijitali na akili bandia zinafika mbali zaidi kila mwaka. Zikitumika vizuri, zinapanua nafasi ya watu kujifunza, kufanya kazi na kusikika. Zikitumika ovyo, zinasambaza makosa haraka na kufichua mambo yanayopaswa kubaki ya faragha.',
                'es': 'Las herramientas digitales y la inteligencia artificial llegan cada año más lejos. Bien usadas, amplían quién puede aprender, trabajar y ser escuchado. Usadas sin cuidado, difunden errores rápidamente y exponen lo que debería seguir siendo privado.',
                'fr': "Les outils numériques et l'intelligence artificielle vont chaque année plus loin. Bien utilisés, ils élargissent qui peut apprendre, travailler et être entendu. Utilisés sans soin, ils propagent vite les erreurs et exposent ce qui devrait rester privé.",
            },
        },
        {
            'scene': S.framework_tiles([('Thibitisha', 'search'), ('Linda', 'shield'), ('Tambua', 'tag'), ('Faidika', 'star')], character='amani', pose='point'),
            'say': {
                'en': 'Four habits hold up wherever you live and whatever tools come next. Thibitisha, verify: check a claim at its source before you repeat it; two independent sources, not one forwarded screenshot. Linda, protect: keep passwords, documents and other people’s stories out of public places, including chats with AI tools. Tambua, disclose: say plainly when a tool or AI helped produce something you share. And Faidika, benefit: use these tools to reach further, not to skip the thinking that is meant to be yours.',
                'sw': 'Tabia nne zinadumu popote unapoishi na zana zozote zitakazokuja. Thibitisha: hakiki dai kwenye chanzo chake kabla ya kulirudia; vyanzo viwili huru, si picha moja ya skrini iliyotumwa. Linda: weka nywila, nyaraka na hadithi za watu wengine mbali na maeneo ya umma, ikiwemo mazungumzo na zana za akili bandia. Tambua: sema waziwazi zana au akili bandia inaposaidia kutengeneza kitu unachoshiriki. Na Faidika: tumia zana hizi kufika mbali zaidi, si kuruka fikra zinazopaswa kuwa zako.',
                'es': 'Cuatro hábitos valen dondequiera que vivas y lleguen las herramientas que lleguen. Thibitisha, verifica: comprueba una afirmación en su fuente antes de repetirla; dos fuentes independientes, no una captura reenviada. Linda, protege: mantén contraseñas, documentos e historias ajenas fuera de los espacios públicos, incluidas las conversaciones con herramientas de IA. Tambua, declara: di claramente cuando una herramienta o la IA ayudó a producir algo que compartes. Y Faidika, aprovecha: usa estas herramientas para llegar más lejos, no para saltarte el pensamiento que te corresponde.',
                'fr': "Quatre habitudes tiennent où que vous viviez et quels que soient les outils à venir. Thibitisha, vérifier : contrôlez une affirmation à sa source avant de la répéter ; deux sources indépendantes, pas une capture d'écran transférée. Linda, protéger : gardez mots de passe, documents et histoires des autres hors des espaces publics, y compris les conversations avec des outils d'IA. Tambua, déclarer : dites clairement quand un outil ou l'IA a aidé à produire ce que vous partagez. Et Faidika, tirer profit : utilisez ces outils pour aller plus loin, pas pour sauter la réflexion qui vous revient.",
            },
        },
        {
            'scene': S.cast_scene(I.campus, [('amani', 700, 'phone', {'mood': 'thoughtful'}), ('kofi', 1100, 'listen', {'facing': -1, 'delay': 0.4, 'mood': 'calm'})], props=[S.phone_check(1460, 520, 0.85, at=2.0)]),
            'say': {
                'en': 'In the first exercise, you check a claim: where it came from and who is behind it, two independent sources you could check it against, and what you will say if you pass it on.',
                'sw': 'Katika zoezi la kwanza, unahakiki dai: lilikotoka na nani yuko nyuma yake, vyanzo viwili huru unavyoweza kulinganisha navyo, na utakachosema ukilisambaza.',
                'es': 'En el primer ejercicio compruebas una afirmación: de dónde vino y quién está detrás, dos fuentes independientes con las que podrías contrastarla y qué dirás si la compartes.',
                'fr': "Dans le premier exercice, vous vérifiez une affirmation : d'où elle vient et qui est derrière, deux sources indépendantes pour la confronter, et ce que vous direz si vous la transmettez.",
            },
        },
        {
            'scene': S.cast_scene(I.office, [('amani', 700, 'sit', {'mood': 'calm'})], props=[S.at_table(960, 745), S.laptop_at(980, 745, 0.95)], cx=880),
            'say': {
                'en': 'Then you look at your privacy habits, and at using AI honestly: a task where a tool genuinely helps you, a decision a tool should never make for you, how you will tell people that a tool did part of the work, and how you will check AI output before you rely on it.',
                'sw': 'Kisha unatazama tabia zako za faragha, na matumizi ya akili bandia kwa uaminifu: kazi ambayo zana inakusaidia kweli, uamuzi ambao zana haipaswi kamwe kukufanyia, jinsi utakavyowaambia watu kwamba zana ilifanya sehemu ya kazi, na jinsi utakavyohakiki matokeo ya akili bandia kabla ya kuyategemea.',
                'es': 'Después revisas tus hábitos de privacidad y el uso honesto de la IA: una tarea en la que una herramienta de verdad te ayuda, una decisión que una herramienta nunca debería tomar por ti, cómo dirás a los demás que una herramienta hizo parte del trabajo y cómo comprobarás lo que produce la IA antes de confiar en ello.',
                'fr': "Ensuite, vous examinez vos habitudes de confidentialité, et l'usage honnête de l'IA : une tâche où un outil vous aide vraiment, une décision qu'un outil ne devrait jamais prendre à votre place, comment vous direz qu'un outil a fait une partie du travail, et comment vous vérifierez ce que produit l'IA avant de vous y fier.",
            },
        },
        {
            'scene': S.cast_scene(I.campus, [('amani', 760, 'talk', {'facing': 1}), ('zawadi', 1160, 'listen', {'facing': -1, 'mood': 'calm', 'delay': 0.4})]),
            'say': {
                'en': 'Verify before you share: a claim is only as good as its source. Protect private information, including other people’s. And say when a tool helped, while keeping the thinking that has to be yours.',
                'sw': 'Hakiki kabla ya kushiriki: dai lina thamani sawa na chanzo chake. Linda taarifa za faragha, zikiwemo za watu wengine. Na sema zana iliposaidia, huku ukibaki na fikra zinazopaswa kuwa zako.',
                'es': 'Verifica antes de compartir: una afirmación vale lo que vale su fuente. Protege la información privada, también la de otras personas. Y di cuándo te ayudó una herramienta, sin renunciar al pensamiento que tiene que ser tuyo.',
                'fr': "Vérifiez avant de partager : une affirmation ne vaut que ce que vaut sa source. Protégez les informations privées, y compris celles des autres. Et dites quand un outil vous a aidé, en gardant la réflexion qui doit rester la vôtre.",
            },
        },
        {
            'scene': S.cast_scene(I.home, [('amani', 560, 'write', {'mood': 'calm'})], props=[S.at_table(820, 745), S.writing_notebook(840, 712, 0.9)], cx=760),
            'say': {
                'en': 'No technical knowledge is needed for these exercises. Your answers are private to you. Nothing in this guide is graded, and no other learner can see what you write.',
                'sw': 'Mazoezi haya hayahitaji ujuzi wowote wa kiufundi. Majibu yako ni yako binafsi. Hakuna kitu katika mwongozo huu kinachopewa alama, na hakuna mwanafunzi mwingine anayeweza kuona unachoandika.',
                'es': 'Estos ejercicios no requieren conocimientos técnicos. Tus respuestas son privadas. Nada en esta guía se califica, y ningún otro estudiante puede ver lo que escribes.',
                'fr': "Ces exercices ne demandent aucune connaissance technique. Vos réponses restent privées. Rien dans ce guide n'est noté, et aucun autre apprenant ne peut voir ce que vous écrivez.",
            },
        },
        {
            'scene': S.thinking(I.campus, 'amani', 860),
            'say': {
                'en': 'To close: which habit in this section would change the most in your daily life if you kept it?',
                'sw': 'Kufunga: ni tabia ipi katika sehemu hii ingebadilisha zaidi maisha yako ya kila siku ukiidumisha?',
                'es': 'Para cerrar: ¿qué hábito de esta sección cambiaría más tu vida diaria si lo mantuvieras?',
                'fr': "Pour conclure : quelle habitude de cette section changerait le plus votre quotidien si vous la gardiez ?",
            },
        },
        {
            'scene': S.end_card('Kidijitali'),
            'min': 3.5,
            'say': {'en': 'Akili ni mali.', 'sw': 'Akili ni mali.', 'es': 'Akili ni mali.', 'fr': 'Akili ni mali.'},
        },
    ],
}
