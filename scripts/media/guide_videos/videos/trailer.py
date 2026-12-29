"""Safari ya Utu — public trailer (about 45 seconds). Explains what the guide is
for, without showing any exercise or learner answer. Statements come from
GUIDE_SUBTITLE, GUIDE_PHASES, GUIDE_PRIVACY_NOTE and the Karibu framework."""
import illus as I
import scenes as S

VIDEO = {
    'id': 'trailer',
    'title': {'en': 'Safari ya Utu: the journey of humanness', 'sw': 'Safari ya Utu: safari ya ubinadamu', 'es': 'Safari ya Utu: el viaje de nuestra humanidad', 'fr': 'Safari ya Utu : le voyage de notre humanité'},
    'beats': [
        {
            'scene': S.title_card('TAMU ACADEMY', 'Safari ya Utu', 'Mtu ni watu'),
            'min': 4.0,
            'say': {
                'en': 'Safari ya Utu. The journey of humanness.',
                'sw': 'Safari ya Utu. Safari ya ubinadamu.',
                'es': 'Safari ya Utu. El viaje de nuestra humanidad.',
                'fr': 'Safari ya Utu. Le voyage de notre humanité.',
            },
        },
        {
            'scene': S.journey_path(walkers=[('amani', 240, 700, {'scale': 0.72, 'y': 990}), ('kofi', 1900, 1300, {'scale': 0.7, 'y': 980})]),
            'say': {
                'en': 'A private companion workbook for every Tamu Academy learner, for the journey of becoming more fully yourself.',
                'sw': 'Kitabu cha mazoezi cha faragha kwa kila mwanafunzi wa Tamu Academy, kwa ajili ya safari ya kuwa wewe kwa ukamilifu zaidi.',
                'es': 'Un cuaderno privado de acompañamiento para cada estudiante de Tamu Academy, en el viaje de llegar a ser más plenamente tú.',
                'fr': "Un cahier d'accompagnement privé pour chaque apprenant de Tamu Academy, sur le chemin qui mène à être plus pleinement soi-même.",
            },
        },
        {
            'scene': S.vignettes([
                (I.community, [('neema', 840, 'talk', {}), ('baraka', 1080, 'listen', {'facing': -1, 'mood': 'calm'})], []),
                (I.market, [('baraka', 900, 'think', {'mood': 'thoughtful'})], [S.coin_stack(1240, 860)]),
                (I.campus, [('amani', 900, 'phone', {'mood': 'thoughtful'})], []),
            ]),
            'say': {
                'en': 'Ten sections in three phases: your own journey, resilience, problem solving, communication, well-being, money and community, and digital skills.',
                'sw': 'Sehemu kumi katika awamu tatu: safari yako mwenyewe, uthabiti, kutatua matatizo, mawasiliano, ustawi, fedha na jamii, na stadi za kidijitali.',
                'es': 'Diez secciones en tres fases: tu propio viaje, resiliencia, resolución de problemas, comunicación, bienestar, dinero y comunidad, y habilidades digitales.',
                'fr': "Dix sections en trois phases : votre propre parcours, la résilience, la résolution de problèmes, la communication, le bien-être, l'argent et la communauté, et les compétences numériques.",
            },
        },
        {
            'scene': S.cast_scene(I.home, [('zawadi', 980, 'stand', {'mood': 'calm'})], props=[S.glowing_mirror(1420, 560)], cx=1200),
            'say': {
                'en': 'Look in the mirror, and come back later to see how far you have walked.',
                'sw': 'Jitazame kwenye kioo, kisha urudi baadaye kuona umetembea umbali gani.',
                'es': 'Mírate al espejo, y vuelve más adelante para ver cuánto has caminado.',
                'fr': 'Regardez-vous dans le miroir, et revenez plus tard pour voir le chemin parcouru.',
            },
        },
        {
            'scene': S.cast_scene(I.home, [('amani', 560, 'write', {'mood': 'calm'})], props=[S.at_table(820, 745), S.writing_notebook(840, 712, 0.9)], cx=760),
            'say': {
                'en': 'Nothing is graded, and your answers are private to you.',
                'sw': 'Hakuna kinachopewa alama, na majibu yako ni yako binafsi.',
                'es': 'Nada se califica, y tus respuestas son privadas.',
                'fr': "Rien n'est noté, et vos réponses restent privées.",
            },
        },
        {
            'scene': S.end_card('Karibu', 'Safari ya Utu · tamuacademy.org'),
            'min': 4.5,
            'say': {
                'en': 'Free with your Tamu Academy account, at tamuacademy.org. Karibu.',
                'sw': 'Ni bure ukiwa na akaunti ya Tamu Academy, kwenye tamuacademy.org. Karibu.',
                'es': 'Gratis con tu cuenta de Tamu Academy, en tamuacademy.org. Karibu.',
                'fr': 'Gratuit avec votre compte Tamu Academy, sur tamuacademy.org. Karibu.',
            },
        },
    ],
}
