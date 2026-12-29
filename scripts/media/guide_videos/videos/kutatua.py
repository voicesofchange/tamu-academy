"""Kutatua — Approaching problems thoughtfully. Source: GUIDE_SECTIONS 'kutatua'
(intro, proverb, framework Eleza / Chunguza / Chagua / Pima, exercises
4.1–4.3 incl. kwa nini mara tano, takeaways, closing reflection)."""
import illus as I
import scenes as S

VIDEO = {
    'id': 'kutatua',
    'title': {'en': 'Kutatua: solving problems', 'sw': 'Kutatua: kutatua matatizo', 'es': 'Kutatua: resolver problemas', 'fr': 'Kutatua : résoudre les problèmes'},
    'beats': [
        {
            'scene': S.title_card('SAFARI YA UTU · 04', 'Kutatua', 'Penye nia, pana njia.'),
            'min': 5.0,
            'say': {
                'en': 'Kutatua means solving. Problems are part of every life and every community, and this section is about solving them deliberately instead of by reflex.',
                'sw': 'Kutatua ni kupata suluhisho. Matatizo ni sehemu ya kila maisha na kila jamii, na sehemu hii inahusu kuyatatua kwa makusudi badala ya kwa mazoea.',
                'es': 'Kutatua significa resolver. Los problemas forman parte de toda vida y de toda comunidad, y esta sección trata de resolverlos de forma deliberada en lugar de por reflejo.',
                'fr': "Kutatua signifie résoudre. Les problèmes font partie de chaque vie et de chaque communauté, et cette section parle de les résoudre délibérément plutôt que par réflexe.",
            },
        },
        {
            'scene': S.cast_scene(I.market, [('baraka', 760, 'think', {'mood': 'concerned'}), ('zawadi', 1240, 'phone', {'facing': -1, 'delay': 0.5, 'mood': 'calm'})]),
            'say': {
                'en': 'Take Baraka. Customers keep waiting longer for their phone repairs, and some do not come back. It would be easy to work longer hours, or to blame the customers. Instead, he works through four steps.',
                'sw': 'Mchukue Baraka. Wateja wanaendelea kusubiri muda mrefu zaidi kwa ajili ya matengenezo ya simu zao, na baadhi hawarudi tena. Ingekuwa rahisi kufanya kazi saa nyingi zaidi, au kuwalaumu wateja. Badala yake, anapitia hatua nne.',
                'es': 'Pensemos en Baraka. Sus clientes esperan cada vez más por la reparación de sus teléfonos, y algunos no vuelven. Sería fácil trabajar más horas o culpar a los clientes. En cambio, sigue cuatro pasos.',
                'fr': "Prenons Baraka. Ses clients attendent de plus en plus longtemps la réparation de leur téléphone, et certains ne reviennent pas. Il serait facile de travailler plus d'heures, ou d'en vouloir aux clients. Il suit plutôt quatre étapes.",
            },
        },
        {
            'scene': S.framework_tiles([('Eleza', 'pen'), ('Chunguza', 'search'), ('Chagua', 'scale'), ('Pima', 'step')], character='baraka', pose='point'),
            'say': {
                'en': 'Eleza, describe: say what is happening in plain words, without judging it yet. Chunguza, investigate: ask why, several times, until you reach something you can act on. Chagua, choose: set out a few honest options, with what each costs and what each gains. And Pima, test: take the smallest useful step, then look honestly at what changed.',
                'sw': 'Eleza: sema kinachotokea kwa maneno rahisi, bila kukihukumu bado. Chunguza: uliza kwa nini, mara kadhaa, mpaka ufikie kitu unachoweza kukishughulikia. Chagua: weka machaguo machache ya kweli, pamoja na gharama na faida ya kila moja. Na Pima: chukua hatua ndogo kabisa yenye manufaa, kisha tazama kwa uaminifu kilichobadilika.',
                'es': 'Eleza, describe: di lo que está pasando con palabras sencillas, sin juzgarlo todavía. Chunguza, investiga: pregunta por qué, varias veces, hasta llegar a algo sobre lo que puedas actuar. Chagua, elige: plantea unas pocas opciones honestas, con lo que cuesta y lo que aporta cada una. Y Pima, prueba: da el paso útil más pequeño y luego mira con honestidad qué cambió.',
                'fr': "Eleza, décrire : dites ce qui se passe avec des mots simples, sans le juger encore. Chunguza, enquêter : demandez pourquoi, plusieurs fois, jusqu'à atteindre quelque chose sur quoi vous pouvez agir. Chagua, choisir : posez quelques options honnêtes, avec ce que chacune coûte et ce qu'elle apporte. Et Pima, tester : faites le plus petit pas utile, puis regardez honnêtement ce qui a changé.",
            },
        },
        {
            'scene': S.cast_scene(I.market, [('baraka', 700, 'write', {'mood': 'thoughtful'})], props=[S.at_table(960, 745), S.writing_notebook(980, 712, 0.9, speed=0.22)], cx=880),
            'say': {
                'en': 'The exercises follow the same steps. You describe your problem in one sentence, with what you can actually see or measure, and who else is affected. Then you trace the cause: kwa nini, mara tano, why, five times, until you reach the cause you can act on.',
                'sw': 'Mazoezi yanafuata hatua hizo hizo. Unaeleza tatizo lako kwa sentensi moja, pamoja na unachoweza kuona au kupima kweli, na nani mwingine anaathirika. Kisha unafuatilia chanzo: kwa nini, mara tano, mpaka ufikie chanzo unachoweza kukishughulikia.',
                'es': 'Los ejercicios siguen los mismos pasos. Describes tu problema en una frase, con lo que de verdad puedes ver o medir y quién más se ve afectado. Después rastreas la causa: kwa nini, mara tano, por qué, cinco veces, hasta llegar a la causa sobre la que puedes actuar.',
                'fr': "Les exercices suivent les mêmes étapes. Vous décrivez votre problème en une phrase, avec ce que vous pouvez réellement voir ou mesurer, et qui d'autre est concerné. Puis vous remontez à la cause : kwa nini, mara tano, pourquoi, cinq fois, jusqu'à atteindre la cause sur laquelle vous pouvez agir.",
            },
        },
        {
            'scene': S.cast_scene(I.market, [('baraka', 820, 'talk', {'facing': 1}), ('amani', 1220, 'listen', {'facing': -1, 'delay': 0.4, 'mood': 'calm'})], props=[S.speech_bubble(960, 330, at=0.9, tail=-1)]),
            'say': {
                'en': 'Last, you lay out up to three options, each with its cost, its gain and its main risk, and choose your smallest first step for this week, along with how you will know it helped.',
                'sw': 'Mwisho, unaweka machaguo hadi matatu, kila moja likiwa na gharama yake, faida yake na hatari yake kuu, na unachagua hatua yako ya kwanza ndogo kabisa kwa wiki hii, pamoja na jinsi utakavyojua kama imesaidia.',
                'es': 'Por último, planteas hasta tres opciones, cada una con su costo, su beneficio y su riesgo principal, y eliges tu primer paso más pequeño para esta semana, junto con cómo sabrás que ayudó.',
                'fr': "Enfin, vous posez jusqu'à trois options, chacune avec son coût, son gain et son principal risque, et vous choisissez votre plus petit premier pas pour cette semaine, avec la façon dont vous saurez qu'il a aidé.",
            },
        },
        {
            'scene': S.cast_scene(I.home, [('baraka', 560, 'write', {'mood': 'thoughtful'})], props=[S.at_table(820, 745), S.writing_notebook(840, 712, 0.9)], cx=760),
            'say': {
                'en': 'One exercise is called kwa nini, mara tano: why, five times. You ask why, and let each answer become the next question, until you reach something you can change. Work through the steps on a problem that is with you now. The aim is not a perfect answer but a clear next move.',
                'sw': 'Zoezi moja linaitwa kwa nini, mara tano. Unauliza kwa nini, na kila jibu linakuwa swali linalofuata, hadi ufikie jambo unaloweza kubadilisha. Pitia hatua hizi kwa tatizo ulilonalo sasa. Lengo si jibu kamili, bali hatua inayofuata iliyo wazi.',
                'es': 'Un ejercicio se llama kwa nini, mara tano: por qué, cinco veces. Preguntas por qué y dejas que cada respuesta se convierta en la siguiente pregunta, hasta llegar a algo que puedes cambiar. Trabaja los pasos con un problema que tengas ahora. El objetivo no es una respuesta perfecta, sino un siguiente paso claro.',
                'fr': "Un exercice s'appelle kwa nini, mara tano : pourquoi, cinq fois. Vous demandez pourquoi, et chaque réponse devient la question suivante, jusqu'à atteindre quelque chose que vous pouvez changer. Appliquez les étapes à un problème que vous vivez maintenant. Le but n'est pas une réponse parfaite, mais une prochaine étape claire.",
            },
        },
        {
            'scene': S.cast_scene(I.market, [('baraka', 900, 'wave', {'mood': 'smile'})], props=[S.phone_check(1300, 520, 0.85, at=1.0)]),
            'say': {
                'en': 'Describe before you solve. Ask why more than once, because the first answer is usually a symptom, not a cause. And take one small step and review it, rather than waiting for a perfect plan.',
                'sw': 'Eleza kabla ya kutatua. Uliza kwa nini zaidi ya mara moja, kwa sababu jibu la kwanza mara nyingi ni dalili, si chanzo. Na chukua hatua moja ndogo kisha uitathmini, badala ya kusubiri mpango kamili.',
                'es': 'Describe antes de resolver. Pregunta por qué más de una vez, porque la primera respuesta suele ser un síntoma, no una causa. Y da un pequeño paso y revísalo, en lugar de esperar un plan perfecto.',
                'fr': "Décrivez avant de résoudre. Demandez pourquoi plus d'une fois, car la première réponse est souvent un symptôme, pas une cause. Et faites un petit pas puis évaluez-le, plutôt que d'attendre un plan parfait.",
            },
        },
        {
            'scene': S.thinking(I.market, 'baraka', 900),
            'say': {
                'en': 'To close: which problem have you been treating as permanent that might only need one clear step?',
                'sw': 'Kufunga: ni tatizo gani umekuwa ukilichukulia kama la kudumu ambalo huenda linahitaji hatua moja tu iliyo wazi?',
                'es': 'Para cerrar: ¿qué problema has estado tratando como permanente y quizá solo necesita un paso claro?',
                'fr': "Pour conclure : quel problème avez-vous traité comme permanent alors qu'il ne demande peut-être qu'un seul pas clair ?",
            },
        },
        {
            'scene': S.end_card('Kutatua'),
            'min': 3.5,
            'say': {'en': 'Penye nia, pana njia.', 'sw': 'Penye nia, pana njia.', 'es': 'Penye nia, pana njia.', 'fr': 'Penye nia, pana njia.'},
        },
    ],
}
