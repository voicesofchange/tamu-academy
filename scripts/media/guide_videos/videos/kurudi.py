"""Kurudi — Reflecting on personal growth. Source: GUIDE_SECTIONS 'kurudi'
(intro, framework Rudia / Linganisha / Nyakati / Endelea, takeaways, closing
reflection). The comparison picture is illustrative: no real learner data."""
import illus as I
import scenes as S

FIRST = [2, 3, 2, 1, 3, 2, 2, 3, 1, 2]
LATEST = [3, 3, 3, 2, 3, 3, 2, 4, 2, 2]


def comparison(ctx, t, d, gt):
    """Ten statements, first reflection beside the latest; rises in gold."""
    I.rgb(ctx, I.ESPRESSO)
    ctx.paint()
    S.pattern_band(ctx, 0, 40, 0.12, gt)
    I.mirror(ctx, 330, 560, 300, 440, glow=0.5 + 0.5 * __import__('math').sin(gt * 1.4))
    x0, base = 640, 860
    for k in range(10):
        a = S.appear(t, 0.4 + 0.18 * k, 0.6)
        b = S.appear(t, 1.6 + 0.18 * k, 0.8)
        x = x0 + k * 112
        h1 = FIRST[k] * 110 * a
        I.rgb(ctx, I.SAND, 0.85)
        I.rrect(ctx, x, base - h1, 40, h1, 6)
        ctx.fill()
        h2 = LATEST[k] * 110 * b
        up = LATEST[k] > FIRST[k]
        I.rgb(ctx, I.GOLD if up else I.CREAM, 0.95)
        I.rrect(ctx, x + 46, base - h2, 40, h2, 6)
        ctx.fill()
        if up and b >= 1:
            I.rgb(ctx, I.GOLD)
            ctx.move_to(x + 66, base - h2 - 46)
            ctx.line_to(x + 52, base - h2 - 24)
            ctx.line_to(x + 80, base - h2 - 24)
            ctx.close_path()
            ctx.fill()
    I.rgb(ctx, I.CREAM, 0.4)
    ctx.rectangle(x0 - 20, base, 112 * 10 + 10, 4)
    ctx.fill()


VIDEO = {
    'id': 'kurudi',
    'title': {'en': 'Kurudi: returning to the mirror', 'sw': 'Kurudi: kurejea kwenye kioo', 'es': 'Kurudi: volver al espejo', 'fr': 'Kurudi : revenir au miroir'},
    'beats': [
        {
            'scene': S.title_card('SAFARI YA UTU · KURUDI', 'Kurudi', 'Rudia · Linganisha'),
            'min': 5.0,
            'say': {
                'en': 'Kurudi means to return. This is where you come back to the mirror.',
                'sw': 'Kurudi ni kurejea. Hapa ndipo unarudi kwenye kioo.',
                'es': 'Kurudi significa volver. Aquí es donde regresas al espejo.',
                'fr': "Kurudi signifie revenir. C'est ici que vous revenez au miroir.",
            },
        },
        {
            'scene': S.cast_scene(I.home, [('zawadi', 980, 'stand', {'mood': 'calm', 'enter': 'right', 'facing': 1})], props=[S.glowing_mirror(1420, 560)], cx=1200),
            'say': {
                'en': 'When a course ends or a season of life closes, you take the same ten Kioo statements again, and you see your first reflection beside your latest one.',
                'sw': 'Kozi inapomalizika au kipindi cha maisha kinapofungwa, unajibu tena kauli zile kumi za Kioo, na unaona tafakari yako ya kwanza kando ya ya hivi karibuni.',
                'es': 'Cuando termina un curso o se cierra una etapa de la vida, respondes de nuevo las mismas diez frases de Kioo y ves tu primera reflexión junto a la más reciente.',
                'fr': "Quand un cours se termine ou qu'une étape de la vie se referme, vous reprenez les dix mêmes affirmations Kioo, et vous voyez votre première réflexion à côté de la plus récente.",
            },
        },
        {
            'scene': S.cast_scene(I.community, [('neema', 700, 'talk', {'mood': 'calm'}), ('zawadi', 1100, 'listen', {'facing': -1, 'delay': 0.3})]),
            'say': {
                'en': 'Kurudi is the third phase of the guide. After Karibu, the beginning, and Njia, where you practise the skills, it brings you back to where you started: the same mirror, held up again.',
                'sw': 'Kurudi ni awamu ya tatu ya mwongozo. Baada ya Karibu, mwanzo, na Njia, ambapo unafanya mazoezi ya stadi, inakurudisha ulipoanzia: kioo kile kile, kikiinuliwa tena.',
                'es': 'Kurudi es la tercera fase de la guía. Después de Karibu, el comienzo, y de Njia, donde practicas las habilidades, te lleva de vuelta al punto de partida: el mismo espejo, sostenido de nuevo.',
                'fr': 'Kurudi est la troisième phase du guide. Après Karibu, le commencement, et Njia, où vous pratiquez les compétences, elle vous ramène à votre point de départ : le même miroir, tendu à nouveau.',
            },
        },
        {
            'scene': S.framework_tiles([('Rudia', 'repeat'), ('Linganisha', 'compare'), ('Nyakati', 'star'), ('Endelea', 'path')], character='zawadi', pose='point'),
            'say': {
                'en': 'Rudia: take it again, as honestly as you can today. Linganisha: compare your first reflection and your latest one, side by side. Nyakati: every attempt is kept with its date; nothing is overwritten and nothing is graded. And Endelea: return as often as you like, at the end of a course or whenever a season of life closes.',
                'sw': 'Rudia: ijibu tena, kwa uaminifu kadiri unavyoweza leo. Linganisha: linganisha tafakari yako ya kwanza na ya hivi karibuni, kando kwa kando. Nyakati: kila jaribio linahifadhiwa pamoja na tarehe yake; hakuna kinachofutwa juu yake na hakuna kinachopewa alama. Na Endelea: rudi mara nyingi upendavyo, mwishoni mwa kozi au kila kipindi cha maisha kinapofungwa.',
                'es': 'Rudia: hazlo de nuevo, con toda la honestidad que puedas hoy. Linganisha: compara tu primera reflexión y la más reciente, una junto a otra. Nyakati: cada intento se guarda con su fecha; nada se sobrescribe y nada se califica. Y Endelea: vuelve tantas veces como quieras, al final de un curso o cuando se cierre una etapa de la vida.',
                'fr': "Rudia : reprenez-la, aussi honnêtement que possible aujourd'hui. Linganisha : comparez votre première réflexion et la plus récente, côte à côte. Nyakati : chaque tentative est conservée avec sa date ; rien n'est écrasé et rien n'est noté. Et Endelea : revenez aussi souvent que vous le voulez, à la fin d'un cours ou quand une étape de la vie se referme.",
            },
        },
        {
            'scene': comparison,
            'say': {
                'en': 'The comparison highlights the statements where you moved up. Movement is usually quiet, and the comparison makes it visible.',
                'sw': 'Ulinganisho unaangazia kauli ambazo umepanda juu. Mabadiliko kwa kawaida ni ya kimya, na ulinganisho unayafanya yaonekane.',
                'es': 'La comparación destaca las frases en las que subiste. El avance suele ser silencioso, y la comparación lo hace visible.',
                'fr': "La comparaison met en valeur les affirmations où vous avez progressé. L'évolution est souvent discrète, et la comparaison la rend visible.",
            },
        },
        {
            'scene': S.vignettes([(I.campus, [('amani', 900, 'think', {'mood': 'thoughtful'})], []), (I.market, [('baraka', 900, 'talk', {})], []), (I.community, [('neema', 900, 'listen', {'mood': 'calm'})], [])]),
            'say': {
                'en': 'The ten statements are the same each time: naming your strengths without exaggerating them, asking for help, keeping going when something is difficult, breaking a large problem into smaller steps, listening before you answer, saying what you mean clearly and kindly, noticing how your words affect other people, making space for people who are different from you, planning how you use money, and using digital tools and AI carefully and honestly.',
                'sw': 'Kauli kumi ni zile zile kila mara: kutaja nguvu zako bila kuzitia chumvi, kuomba msaada, kuendelea jambo linapokuwa gumu, kugawa tatizo kubwa katika hatua ndogo, kusikiliza kabla ya kujibu, kusema unachomaanisha kwa uwazi na upole, kutambua jinsi maneno yako yanavyowagusa wengine, kuwapa nafasi watu walio tofauti nawe, kupanga jinsi unavyotumia pesa, na kutumia zana za kidijitali na AI kwa uangalifu na uaminifu.',
                'es': 'Las diez frases son siempre las mismas: nombrar tus fortalezas sin exagerarlas, pedir ayuda, seguir adelante cuando algo es difícil, dividir un problema grande en pasos pequeños, escuchar antes de responder, decir lo que piensas con claridad y amabilidad, notar cómo tus palabras afectan a los demás, hacer espacio a las personas diferentes a ti, planificar cómo usas el dinero, y usar las herramientas digitales y la IA con cuidado y honestidad.',
                'fr': "Les dix affirmations sont toujours les mêmes : nommer vos forces sans les exagérer, demander de l'aide, persévérer quand c'est difficile, découper un grand problème en petites étapes, écouter avant de répondre, dire ce que vous pensez clairement et avec bienveillance, remarquer l'effet de vos mots sur les autres, faire de la place aux personnes différentes de vous, planifier l'usage de votre argent, et utiliser les outils numériques et l'IA avec soin et honnêteté.",
            },
        },
        {
            'scene': S.cast_scene(I.community, [('zawadi', 760, 'talk', {'facing': 1, 'mood': 'calm'}), ('amani', 1160, 'listen', {'facing': -1, 'delay': 0.4, 'mood': 'calm'})]),
            'say': {
                'en': 'An honest answer today is more useful than a flattering memory of last time. And you are allowed to go down as well as up. It is information, not failure.',
                'sw': 'Jibu la kweli leo lina manufaa zaidi kuliko kumbukumbu ya kujipendeza ya mara iliyopita. Na unaruhusiwa kushuka pia, si kupanda tu. Ni taarifa, si kushindwa.',
                'es': 'Una respuesta honesta hoy es más útil que un recuerdo halagador de la última vez. Y está permitido bajar además de subir. Es información, no un fracaso.',
                'fr': "Une réponse honnête aujourd'hui est plus utile qu'un souvenir flatteur de la dernière fois. Et vous avez le droit de descendre comme de monter. C'est une information, pas un échec.",
            },
        },
        {
            'scene': S.cast_scene(I.home, [('zawadi', 560, 'write', {'mood': 'calm'})], props=[S.at_table(820, 745), S.writing_notebook(840, 712, 0.9)], cx=760),
            'say': {
                'en': 'Your answers are private to you. Nothing in this guide is graded, and no other learner can see what you write. A good rhythm is to return at the end of each course, or every few months: movement is easier to see across time than from day to day.',
                'sw': 'Majibu yako ni yako binafsi. Hakuna kitu katika mwongozo huu kinachopewa alama, na hakuna mwanafunzi mwingine anayeweza kuona unachoandika. Mdundo mzuri ni kurudi mwishoni mwa kila kozi, au kila baada ya miezi michache: mabadiliko huonekana kwa urahisi zaidi kadiri muda unavyopita kuliko siku hadi siku.',
                'es': 'Tus respuestas son privadas. Nada en esta guía se califica, y ningún otro estudiante puede ver lo que escribes. Un buen ritmo es volver al final de cada curso, o cada pocos meses: el avance se ve mejor con el tiempo que de un día para otro.',
                'fr': "Vos réponses restent privées. Rien dans ce guide n'est noté, et aucun autre apprenant ne peut voir ce que vous écrivez. Un bon rythme consiste à revenir à la fin de chaque cours, ou tous les quelques mois : l'évolution se voit mieux avec le temps que d'un jour à l'autre.",
            },
        },
        {
            'scene': S.thinking(I.home, 'zawadi', 760, prop=S.glowing_mirror(1420, 560)),
            'say': {
                'en': 'To close: looking at your first reflection beside your latest, what do you want to say to the person who started?',
                'sw': 'Kufunga: ukitazama tafakari yako ya kwanza kando ya ya hivi karibuni, ungependa kumwambia nini mtu aliyeanza safari hii?',
                'es': 'Para cerrar: al mirar tu primera reflexión junto a la más reciente, ¿qué quieres decirle a la persona que empezó?',
                'fr': "Pour conclure : en regardant votre première réflexion à côté de la plus récente, que voulez-vous dire à la personne qui a commencé ?",
            },
        },
        {
            'scene': S.end_card('Kurudi'),
            'min': 3.5,
            'say': {'en': 'Return whenever you are ready.', 'sw': 'Rudi wakati wowote utakapokuwa tayari.', 'es': 'Vuelve cuando estés listo.', 'fr': 'Revenez quand vous serez prêt.'},
        },
    ],
}
