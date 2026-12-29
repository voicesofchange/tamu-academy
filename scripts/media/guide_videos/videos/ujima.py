"""Ujima — Money, responsibility and community. Source: GUIDE_SECTIONS 'ujima'
(intro, proverb, framework Jua / Panga / Shirikiana / Jenga, exercises
7.1–7.4, takeaways, closing reflection). Reflection only, not financial advice."""
import illus as I
import scenes as S

VIDEO = {
    'id': 'ujima',
    'title': {'en': 'Ujima: money and community', 'sw': 'Ujima: fedha na jamii', 'es': 'Ujima: dinero y comunidad', 'fr': "Ujima : l'argent et la communauté"},
    'beats': [
        {
            'scene': S.title_card('SAFARI YA UTU · 07', 'Ujima', 'Umoja ni nguvu.'),
            'min': 5.0,
            'say': {
                'en': 'Ujima means collective work and responsibility: what happens to one person is also the business of the community. The proverb is Umoja ni nguvu: unity is strength.',
                'sw': 'Ujima ni kazi na uwajibikaji wa pamoja: kinachompata mtu mmoja ni jambo la jamii nzima pia. Methali ni Umoja ni nguvu.',
                'es': 'Ujima significa trabajo y responsabilidad colectivos: lo que le pasa a una persona también es asunto de la comunidad. El proverbio es Umoja ni nguvu: la unidad es fuerza.',
                'fr': "Ujima signifie travail et responsabilité collectifs : ce qui arrive à une personne regarde aussi la communauté. Le proverbe est Umoja ni nguvu : l'unité fait la force.",
            },
        },
        {
            'scene': S.cast_scene(I.market, [('baraka', 760, 'phone', {'mood': 'thoughtful'}), ('neema', 1180, 'talk', {'facing': -1, 'delay': 0.4})], props=[S.coin_stack(1480, 860, 0.4, 5)]),
            'say': {
                'en': 'In much of the world, money is never only personal. It moves to family, neighbours and community funds, and communities run their own savings systems. This section is about planning honestly, so that generosity stays a choice you can keep rather than a pressure that empties you.',
                'sw': 'Katika sehemu kubwa ya dunia, pesa si ya mtu binafsi peke yake. Inakwenda kwa familia, majirani na mifuko ya jamii, na jamii zinaendesha mifumo yao ya kuweka akiba. Sehemu hii inahusu kupanga kwa uaminifu, ili ukarimu ubaki kuwa chaguo unaloweza kudumisha badala ya shinikizo linalokumaliza.',
                'es': 'En gran parte del mundo, el dinero nunca es solo personal. Va a la familia, a los vecinos y a fondos comunitarios, y las comunidades gestionan sus propios sistemas de ahorro. Esta sección trata de planificar con honestidad, para que la generosidad siga siendo una elección que puedes mantener y no una presión que te vacía.',
                'fr': "Dans une grande partie du monde, l'argent n'est jamais seulement personnel. Il va à la famille, aux voisins et aux fonds communautaires, et les communautés gèrent leurs propres systèmes d'épargne. Cette section parle de planifier honnêtement, pour que la générosité reste un choix que vous pouvez tenir plutôt qu'une pression qui vous épuise.",
            },
        },
        {
            'scene': S.framework_tiles([('Jua', 'eye'), ('Panga', 'pen'), ('Shirikiana', 'hands'), ('Jenga', 'house')], character='baraka', pose='point'),
            'say': {
                'en': 'Jua, know: know what comes in and what goes out, because guessing is where most money worry lives. Panga, plan: decide in advance what each part of your income is for, before the requests arrive. Shirikiana, agree together: say clearly what you can give, what you cannot, and what it is for. And Jenga, build: a small buffer, and where you can, a shared fund with people you trust.',
                'sw': 'Jua: jua kinachoingia na kinachotoka, kwa sababu kubahatisha ndiko chanzo cha wasiwasi mwingi kuhusu pesa. Panga: amua mapema kila sehemu ya kipato chako ni ya nini, kabla maombi hayajafika. Shirikiana: sema waziwazi unachoweza kutoa, usichoweza, na ni kwa ajili ya nini. Na Jenga: akiba ndogo, na pale unapoweza, mfuko wa pamoja na watu unaowaamini.',
                'es': 'Jua, conoce: conoce lo que entra y lo que sale, porque adivinar es donde vive la mayor parte de la preocupación por el dinero. Panga, planifica: decide de antemano para qué es cada parte de tus ingresos, antes de que lleguen las peticiones. Shirikiana, acuerden juntos: di con claridad qué puedes dar, qué no y para qué es. Y Jenga, construye: un pequeño colchón y, cuando puedas, un fondo compartido con personas de confianza.',
                'fr': "Jua, savoir : sachez ce qui entre et ce qui sort, car c'est dans l'approximation que vit la plupart des soucis d'argent. Panga, planifier : décidez à l'avance à quoi sert chaque part de vos revenus, avant que les demandes n'arrivent. Shirikiana, s'accorder : dites clairement ce que vous pouvez donner, ce que vous ne pouvez pas, et à quoi cela sert. Et Jenga, construire : une petite réserve, et quand c'est possible, un fonds partagé avec des personnes de confiance.",
            },
        },
        {
            'scene': S.cast_scene(I.home, [('baraka', 560, 'write', {'mood': 'thoughtful'})], props=[S.at_table(820, 745), S.writing_notebook(840, 712, 0.9, speed=0.22), S.coin_stack(1000, 735, 0.6, 4)], cx=760),
            'say': {
                'en': 'The exercises begin with where your money goes: what you receive, fixed costs, what you choose to spend, what you give or send to others, and what you manage to keep. Use your own currency, and round the numbers if you prefer. Only you can see it.',
                'sw': 'Mazoezi yanaanza na pesa zako zinakokwenda: unachopokea, gharama zisizobadilika, unachochagua kutumia, unachotoa au kutuma kwa wengine, na unachofanikiwa kubakiza. Tumia sarafu yako mwenyewe, na kadiria namba ukipenda. Ni wewe tu unayeweza kuona.',
                'es': 'Los ejercicios empiezan por adónde va tu dinero: lo que recibes, los gastos fijos, lo que eliges gastar, lo que das o envías a otros y lo que consigues guardar. Usa tu propia moneda y redondea las cifras si lo prefieres. Solo tú puedes verlo.',
                'fr': "Les exercices commencent par l'endroit où va votre argent : ce que vous recevez, les dépenses fixes, ce que vous choisissez de dépenser, ce que vous donnez ou envoyez à d'autres, et ce que vous parvenez à garder. Utilisez votre propre monnaie, et arrondissez les chiffres si vous préférez. Vous seul pouvez le voir.",
            },
        },
        {
            'scene': S.cast_scene(I.community, [('baraka', 560, 'talk', {'facing': 1}), ('zawadi', 840, 'listen', {'facing': 1, 'delay': 0.2}), ('neema', 1120, 'listen', {'facing': -1, 'delay': 0.4, 'mood': 'calm'}), ('kofi', 1400, 'talk', {'facing': -1, 'delay': 0.6})], props=[S.coin_stack(980, 900, 0.8, 6)]),
            'say': {
                'en': 'Then you turn assumptions into agreements, by deciding how you will explain what you can and cannot give. You describe a community money system you know, how it works and what makes it trustworthy. And you choose one change this month to keep a little back, with what you will do when a request comes that you cannot afford.',
                'sw': 'Kisha unageuza dhana kuwa makubaliano, kwa kuamua jinsi utakavyoeleza unachoweza na usichoweza kutoa. Unaeleza mfumo wa pesa wa jamii unaoujua, jinsi unavyofanya kazi na kinachoufanya uaminike. Na unachagua badiliko moja mwezi huu la kubakiza kidogo, pamoja na utakachofanya ombi likija ambalo huwezi kumudu.',
                'es': 'Después conviertes suposiciones en acuerdos, decidiendo cómo explicarás lo que puedes y no puedes dar. Describes un sistema comunitario de dinero que conoces, cómo funciona y qué lo hace confiable. Y eliges un cambio este mes para guardar un poco, junto con lo que harás cuando llegue una petición que no puedes asumir.',
                'fr': "Ensuite, vous transformez les suppositions en accords, en décidant comment vous expliquerez ce que vous pouvez et ne pouvez pas donner. Vous décrivez un système d'argent communautaire que vous connaissez, son fonctionnement et ce qui le rend digne de confiance. Et vous choisissez un changement ce mois-ci pour mettre un peu de côté, avec ce que vous ferez quand arrivera une demande que vous ne pouvez pas assumer.",
            },
        },
        {
            'scene': S.cast_scene(I.market, [('baraka', 900, 'wave', {'mood': 'smile'})], props=[S.coin_stack(1240, 860, 0.3, 6)]),
            'say': {
                'en': 'Knowing your real numbers removes most of the worry that comes from guessing. Generosity works best when you decide it in advance rather than under pressure. And community saving systems are a strength; trust is what makes them work.',
                'sw': 'Kujua namba zako halisi kunaondoa wasiwasi mwingi unaotokana na kubahatisha. Ukarimu hufanya kazi vizuri zaidi unapouamua mapema badala ya chini ya shinikizo. Na mifumo ya jamii ya kuweka akiba ni nguvu; uaminifu ndio unaoifanya ifanye kazi.',
                'es': 'Conocer tus cifras reales elimina la mayor parte de la preocupación que nace de adivinar. La generosidad funciona mejor cuando la decides de antemano y no bajo presión. Y los sistemas comunitarios de ahorro son una fortaleza; la confianza es lo que los hace funcionar.',
                'fr': "Connaître vos vrais chiffres enlève la plupart des soucis qui viennent de l'approximation. La générosité fonctionne mieux quand on la décide à l'avance plutôt que sous la pression. Et les systèmes d'épargne communautaires sont une force ; c'est la confiance qui les fait fonctionner.",
            },
        },
        {
            'scene': S.thinking(I.home, 'baraka', 860),
            'say': {
                'en': 'To close: if you could give generously without harming yourself, what would you want your giving to make possible?',
                'sw': 'Kufunga: kama ungeweza kutoa kwa ukarimu bila kujidhuru, ungependa utoaji wako uwezeshe nini?',
                'es': 'Para cerrar: si pudieras dar con generosidad sin perjudicarte, ¿qué te gustaría que tu ayuda hiciera posible?',
                'fr': "Pour conclure : si vous pouviez donner généreusement sans vous nuire, que voudriez-vous que vos dons rendent possible ?",
            },
        },
        {
            'scene': S.end_card('Ujima'),
            'min': 3.5,
            'say': {'en': 'Umoja ni nguvu.', 'sw': 'Umoja ni nguvu.', 'es': 'Umoja ni nguvu.', 'fr': 'Umoja ni nguvu.'},
        },
    ],
}
