"""Karibu — Beginning with Ubuntu. Source: GUIDE_SECTIONS 'karibu' (intro, proverb,
framework Ni yako / Polepole / Rudia / Rafiki wa safari, exercises A and B,
takeaways, closing reflection)."""
import illus as I
import scenes as S

VIDEO = {
    'id': 'karibu',
    'title': {'en': 'Karibu: beginning where you are', 'sw': 'Karibu: kuanzia ulipo', 'es': 'Karibu: empezar donde estás', 'fr': 'Karibu : commencer là où vous êtes'},
    'beats': [
        {
            'scene': S.title_card('SAFARI YA UTU', 'Karibu', 'Haraka haraka haina baraka.'),
            'min': 5.0,
            'say': {
                'en': 'Karibu means welcome. This first section sets the ground for the whole journey, and it begins with a proverb: Haraka haraka haina baraka. Hurry, hurry has no blessing.',
                'sw': 'Karibu ni neno la kukaribisha. Sehemu hii ya kwanza inaweka msingi wa safari nzima, na inaanza na methali: Haraka haraka haina baraka.',
                'es': 'Karibu significa bienvenida. Esta primera sección prepara el terreno para todo el viaje, y comienza con un proverbio: Haraka haraka haina baraka. La prisa no trae bendición.',
                'fr': "Karibu signifie bienvenue. Cette première section pose les bases de tout le voyage, et elle commence par un proverbe : Haraka haraka haina baraka. La hâte n'apporte pas de bénédiction.",
            },
        },
        {
            'scene': S.cast_scene(I.home, [('amani', 980, 'stand', {'mood': 'calm', 'enter': 'right', 'facing': -1})], props=[S.glowing_mirror(560, 560, 300, 440)], cx=800),
            'say': {
                'en': 'This guide is a companion for the journey of becoming more fully yourself. Every section invites you to look honestly at where you are, what you carry, and what you are learning.',
                'sw': 'Mwongozo huu ni mwenzi wa safari ya kuwa wewe kwa ukamilifu zaidi. Kila sehemu inakualika kutazama kwa uaminifu mahali ulipo, unachobeba, na unachojifunza.',
                'es': 'Esta guía te acompaña en el viaje de llegar a ser más plenamente tú. Cada sección te invita a mirar con honestidad dónde estás, qué llevas contigo y qué estás aprendiendo.',
                'fr': "Ce guide vous accompagne sur le chemin qui mène à être plus pleinement vous-même. Chaque section vous invite à regarder honnêtement où vous en êtes, ce que vous portez et ce que vous apprenez.",
            },
        },
        {
            'scene': S.framework_tiles([('Ni yako', 'heart'), ('Polepole', 'path'), ('Rudia', 'repeat'), ('Rafiki', 'people')], character='neema', pose='talk'),
            'say': {
                'en': 'Four ideas guide the way. Ni yako: it is yours. Nothing is graded, and no other learner sees your answers. Polepole: slowly. One honest page is worth more than ten hurried ones. Rudia: return. The same question answered months later shows your own movement. And rafiki wa safari: a journey partner, if you choose one, who listens and does not grade.',
                'sw': 'Mawazo manne yanaongoza njia. Ni yako: hakuna kinachopewa alama, na hakuna mwanafunzi mwingine anayeona majibu yako. Polepole: ukurasa mmoja wa kweli una thamani kuliko kurasa kumi za haraka. Rudia: swali lile lile likijibiwa tena miezi baadaye linakuonyesha jinsi ulivyosonga. Na rafiki wa safari: ukipenda kuwa naye, ni mtu anayesikiliza bila kutoa alama.',
                'es': 'Cuatro ideas guían el camino. Ni yako: es tuyo. Nada se califica y ningún otro estudiante ve tus respuestas. Polepole: despacio. Una página honesta vale más que diez escritas con prisa. Rudia: volver. La misma pregunta respondida meses después te muestra tu propio avance. Y rafiki wa safari: un compañero de viaje, si decides tenerlo, que escucha y no califica.',
                'fr': "Quatre idées guident le chemin. Ni yako : c'est à vous. Rien n'est noté, et aucun autre apprenant ne voit vos réponses. Polepole : doucement. Une page sincère vaut mieux que dix pages écrites à la hâte. Rudia : revenir. La même question, reprise des mois plus tard, montre votre propre évolution. Et rafiki wa safari : un compagnon de route, si vous en choisissez un, qui écoute sans noter.",
            },
        },
        {
            'scene': S.cast_scene(I.home, [('amani', 560, 'write', {'mood': 'calm'})], props=[S.at_table(820, 745), S.writing_notebook(840, 712, 0.9)], cx=760),
            'say': {
                'en': 'The first exercise is simple: begin where you are. Write your name the way you would write it for yourself, and say what brings you to this guide. A sentence or a page, whatever is true today.',
                'sw': 'Zoezi la kwanza ni rahisi: anza ulipo. Andika jina lako jinsi ambavyo ungeliandika kwa ajili yako mwenyewe, na ueleze kinachokuleta kwenye mwongozo huu. Sentensi moja au ukurasa mzima, chochote kilicho kweli leo.',
                'es': 'El primer ejercicio es sencillo: empieza donde estás. Escribe tu nombre como lo escribirías para ti, y di qué te trae a esta guía. Una frase o una página, lo que sea verdad hoy.',
                'fr': "Le premier exercice est simple : commencez là où vous êtes. Écrivez votre nom comme vous l'écririez pour vous-même, et dites ce qui vous amène à ce guide. Une phrase ou une page, ce qui est vrai aujourd'hui.",
            },
        },
        {
            'scene': S.vignettes([
                (I.night, [('amani', 820, 'write', {'mood': 'calm'})], [S.at_table(1080, 745), S.writing_notebook(1100, 712, 0.9, speed=0.15)]),
                (I.home, [('amani', 900, 'hold', {'mood': 'smile'})], [S.writing_notebook(900, 640, 1.2, speed=0.5)]),
                (I.community, [('amani', 840, 'listen', {'facing': 1, 'mood': 'calm'}), ('zawadi', 1080, 'talk', {'facing': -1})], []),
            ]),
            'say': {
                'en': 'Then plan your rhythm for the journey: when you will write, where you will keep your notes, and who will walk with you. Next to each one, note what might get in the way.',
                'sw': 'Kisha panga mdundo wako wa safari: lini utaandika, wapi utaweka maandishi yako, na nani atatembea nawe. Kando ya kila moja, andika kinachoweza kukuzuia.',
                'es': 'Después, planifica tu ritmo para el viaje: cuándo escribirás, dónde guardarás tus notas y quién caminará contigo. Junto a cada punto, anota lo que podría interponerse.',
                'fr': "Ensuite, organisez votre rythme pour le voyage : quand vous écrirez, où vous garderez vos notes, et qui marchera avec vous. À côté de chaque point, notez ce qui pourrait vous en empêcher.",
            },
        },
        {
            'scene': S.cast_scene(I.community, [('neema', 640, 'wave', {}), ('amani', 960, 'stand', {'delay': 0.3}), ('kofi', 1280, 'listen', {'facing': -1, 'delay': 0.5})]),
            'say': {
                'en': 'Karibu is the first of three phases. With Safari Yako and the first Kioo reflection, it sets the ground. Some sections will feel easy and others will take time, and you are free to move through them in whatever order suits your life.',
                'sw': 'Karibu ni awamu ya kwanza kati ya tatu. Pamoja na Safari Yako na tafakari ya kwanza ya Kioo, inaweka msingi. Baadhi ya sehemu zitakuwa rahisi na nyingine zitachukua muda, na uko huru kuzipitia kwa mpangilio wowote unaofaa maisha yako.',
                'es': 'Karibu es la primera de tres fases. Junto con Safari Yako y la primera reflexión de Kioo, prepara el terreno. Algunas secciones te resultarán fáciles y otras llevarán tiempo, y eres libre de recorrerlas en el orden que mejor se adapte a tu vida.',
                'fr': "Karibu est la première des trois phases. Avec Safari Yako et la première réflexion Kioo, elle pose les bases. Certaines sections vous sembleront faciles et d'autres prendront du temps, et vous êtes libre de les parcourir dans l'ordre qui convient à votre vie.",
            },
        },
        {
            'scene': S.cast_scene(I.community, [('amani', 700, 'walk', {'walk_to': 860, 'walk_time': 3.5, 'facing': 1}), ('zawadi', 1100, 'walk', {'walk_to': 1040, 'walk_time': 3.5, 'facing': -1, 'delay': 0.3})]),
            'say': {
                'en': 'Remember three things. This guide is yours: nothing is graded, and other learners never see your answers. You can use the sections in any order, and leave and come back. And a journey partner is optional, but can make the walking lighter.',
                'sw': 'Kumbuka mambo matatu. Mwongozo huu ni wako: hakuna kinachopewa alama, na wanafunzi wengine hawaoni majibu yako kamwe. Unaweza kutumia sehemu kwa mpangilio wowote, na kuondoka kisha kurudi. Na rafiki wa safari ni hiari, lakini anaweza kuifanya safari kuwa nyepesi zaidi.',
                'es': 'Recuerda tres cosas. Esta guía es tuya: nada se califica y otros estudiantes nunca ven tus respuestas. Puedes usar las secciones en cualquier orden, irte y volver. Y un compañero de viaje es opcional, pero puede hacer el camino más ligero.',
                'fr': "Retenez trois choses. Ce guide est à vous : rien n'est noté, et les autres apprenants ne voient jamais vos réponses. Vous pouvez utiliser les sections dans n'importe quel ordre, partir et revenir. Et un compagnon de route est facultatif, mais il peut rendre la marche plus légère.",
            },
        },
        {
            'scene': S.thinking(I.home, 'amani', 760),
            'say': {
                'en': 'To close the section, one question to sit with: what do you hope to understand better about yourself by the end of this journey?',
                'sw': 'Kufunga sehemu hii, swali moja la kutafakari: unatumaini kujielewa vizuri zaidi katika nini kufikia mwisho wa safari hii?',
                'es': 'Para cerrar la sección, una pregunta para reflexionar con calma: ¿qué esperas comprender mejor de ti al final de este viaje?',
                'fr': "Pour clore la section, une question à méditer : qu'espérez-vous mieux comprendre de vous-même à la fin de ce voyage ?",
            },
        },
        {
            'scene': S.end_card('Karibu'),
            'min': 4.0,
            'say': {
                'en': 'Take your time with it. Karibu sana.',
                'sw': 'Chukua muda wako. Karibu sana.',
                'es': 'Tómate tu tiempo. Karibu sana.',
                'fr': 'Prenez votre temps. Karibu sana.',
            },
        },
    ],
}
