"""Getting Started with Tamu Academy — seven public orientation videos.

Every instruction was checked against the site on 29 December 2026: the live
public pages (home, courses, a course page, sign-up, sign-in, the Module 1
preview, certificate verification) and, for signed-in pages, the current code
run locally with a synthetic learner ("Amani Example"; no real learner data).
Screens are captured per language by capture-screens.mjs into GV_SCREENS.
"""
import os

import illus as I
import scenes as S

S.SCREENS_DIR = os.environ.get('GV_SCREENS', '/tmp/guide-screens')
COMMON = {'collection': 'getting-started', 'localizedVisuals': True, 'crf': 30}
EYEBROW = {'en': 'GETTING STARTED', 'sw': 'KUANZA', 'es': 'PRIMEROS PASOS', 'fr': 'BIEN DÉMARRER'}
END_SUB = {'en': 'Tamu Academy · tamuacademy.org', 'sw': 'Tamu Academy · tamuacademy.org', 'es': 'Tamu Academy · tamuacademy.org', 'fr': 'Tamu Academy · tamuacademy.org'}


def title(main):
    return S.title_card(EYEBROW, main)


WELCOME = dict(COMMON, id='gs-welcome', title={
    'en': 'Welcome to Tamu Academy', 'sw': 'Karibu Tamu Academy', 'es': 'Bienvenida a Tamu Academy', 'fr': 'Bienvenue à Tamu Academy',
}, beats=[
    {'scene': title({'en': 'Welcome to Tamu Academy', 'sw': 'Karibu Tamu Academy', 'es': 'Bienvenida a Tamu Academy', 'fr': 'Bienvenue à Tamu Academy'}), 'min': 4.5, 'say': {
        'en': 'Karibu. Welcome to Tamu Academy, a learning community from Waiyaki House LLC, grounded in the philosophy of Ubuntu.',
        'sw': 'Karibu Tamu Academy, jumuiya ya kujifunza kutoka Waiyaki House LLC, iliyojengwa juu ya falsafa ya Ubuntu.',
        'es': 'Karibu. Bienvenida a Tamu Academy, una comunidad de aprendizaje de Waiyaki House LLC, basada en la filosofía Ubuntu.',
        'fr': "Karibu. Bienvenue à Tamu Academy, une communauté d'apprentissage de Waiyaki House LLC, ancrée dans la philosophie Ubuntu.",
    }},
    {'scene': S.screen('home', highlight='search', at=0.6), 'say': {
        'en': 'Tamu Academy offers free, self-paced courses grounded in research, practical knowledge, and African and diaspora perspectives.',
        'sw': 'Tamu Academy inatoa kozi za bure za kujifunza kwa mwendo wako, zilizojengwa juu ya utafiti, maarifa ya vitendo, na mitazamo ya Kiafrika na ya diaspora.',
        'es': 'Tamu Academy ofrece cursos gratuitos y a tu propio ritmo, basados en la investigación, el conocimiento práctico y las perspectivas africanas y de la diáspora.',
        'fr': "Tamu Academy propose des cours gratuits, à suivre à votre rythme, fondés sur la recherche, les savoirs pratiques et les perspectives africaines et de la diaspora.",
    }},
    {'scene': S.cast_scene(I.community, [('amani', 520, 'wave', {}), ('baraka', 800, 'stand', {'delay': 0.2}), ('neema', 1080, 'stand', {'delay': 0.4, 'mood': 'calm'}), ('kofi', 1360, 'stand', {'delay': 0.6, 'facing': -1}), ('zawadi', 1620, 'wave', {'delay': 0.8, 'facing': -1})]), 'say': {
        'en': 'Courses cover learning areas such as mind and wellbeing, economics and development, public policy and governance, and the heritage and leadership of Waiyaki wa Hinga, with more in development. Every course is built with subject-matter experts, educators, researchers and knowledge holders.',
        'sw': 'Kozi zinashughulikia maeneo ya kujifunza kama akili na ustawi, uchumi na maendeleo, sera za umma na utawala, na urithi na uongozi wa Waiyaki wa Hinga, huku mengine yakiendelea kuandaliwa. Kila kozi inaandaliwa na wataalamu wa fani, waelimishaji, watafiti na wenye maarifa ya jamii.',
        'es': 'Los cursos abarcan áreas como mente y bienestar, economía y desarrollo, políticas públicas y gobernanza, y el legado y liderazgo de Waiyaki wa Hinga, con más en desarrollo. Cada curso se crea con especialistas, educadores, investigadores y personas portadoras de conocimiento.',
        'fr': "Les cours couvrent des domaines comme l'esprit et le bien-être, l'économie et le développement, les politiques publiques et la gouvernance, et l'héritage et le leadership de Waiyaki wa Hinga, avec d'autres en préparation. Chaque cours est conçu avec des spécialistes, des enseignants, des chercheurs et des détenteurs de savoirs.",
    }},
    {'scene': S.screen('guide', highlight='hero', at=0.6), 'say': {
        'en': 'Signed-in learners also have Safari ya Utu, a private companion workbook for personal growth. Adults can join Tamu Connections to meet other learners.',
        'sw': 'Wanafunzi walioingia pia wana Safari ya Utu, kitabu cha mazoezi cha faragha kwa ajili ya kukua binafsi. Watu wazima wanaweza kujiunga na Tamu Connections ili kukutana na wanafunzi wengine.',
        'es': 'Quienes inician sesión también tienen Safari ya Utu, un cuaderno privado de acompañamiento para el crecimiento personal. Las personas adultas pueden unirse a Tamu Connections para conocer a otros estudiantes.',
        'fr': "Les apprenants connectés disposent aussi de Safari ya Utu, un cahier d'accompagnement privé pour la croissance personnelle. Les adultes peuvent rejoindre Tamu Connections pour rencontrer d'autres apprenants.",
    }},
    {'scene': S.screen('home', highlight='register', cursor='register', at=0.5), 'say': {
        'en': 'These short videos show you how to find a course, create your account, start learning, and earn your certificate.',
        'sw': 'Video hizi fupi zinakuonyesha jinsi ya kupata kozi, kufungua akaunti yako, kuanza kujifunza, na kupata cheti chako.',
        'es': 'Estos videos breves te muestran cómo encontrar un curso, crear tu cuenta, empezar a aprender y obtener tu certificado.',
        'fr': 'Ces courtes vidéos vous montrent comment trouver un cours, créer votre compte, commencer à apprendre et obtenir votre certificat.',
    }},
    {'scene': S.end_card('Karibu', END_SUB), 'min': 3.5, 'say': {'en': 'Karibu sana.', 'sw': 'Karibu sana.', 'es': 'Karibu sana.', 'fr': 'Karibu sana.'}},
])

FIND = dict(COMMON, id='gs-find', title={
    'en': 'Find your next course', 'sw': 'Pata kozi yako inayofuata', 'es': 'Encuentra tu próximo curso', 'fr': 'Trouvez votre prochain cours',
}, beats=[
    {'scene': title({'en': 'Find your next course', 'sw': 'Pata kozi yako inayofuata', 'es': 'Encuentra tu próximo curso', 'fr': 'Trouvez votre prochain cours'}), 'min': 4.0, 'say': {
        'en': 'There are two easy ways to find a course.',
        'sw': 'Kuna njia mbili rahisi za kupata kozi.',
        'es': 'Hay dos formas sencillas de encontrar un curso.',
        'fr': 'Il existe deux façons simples de trouver un cours.',
    }},
    {'scene': S.screen('home-areas', focus='areas', highlight='areas', at=0.5, zoom=1.5), 'say': {
        'en': 'On the home page, search for a topic, or choose a learning area to show its courses.',
        'sw': 'Kwenye ukurasa wa mwanzo, tafuta mada, au chagua eneo la kujifunza ili kuona kozi zake.',
        'es': 'En la página de inicio, busca un tema o elige un área de aprendizaje para ver sus cursos.',
        'fr': "Sur la page d'accueil, recherchez un sujet, ou choisissez un domaine d'apprentissage pour afficher ses cours.",
    }},
    {'scene': S.screen('courses', focus='stats', highlight='stats', at=0.6, zoom=1.4), 'say': {
        'en': 'The Courses page lists every course by learning area, and shows which are open now and which are still in development.',
        'sw': 'Ukurasa wa Kozi unaorodhesha kila kozi kwa eneo la kujifunza, na unaonyesha zipi ziko wazi sasa na zipi bado zinaandaliwa.',
        'es': 'La página de Cursos muestra cada curso por área de aprendizaje, e indica cuáles están abiertos ahora y cuáles siguen en desarrollo.',
        'fr': "La page Cours présente chaque cours par domaine d'apprentissage, et indique ceux qui sont ouverts et ceux qui sont encore en préparation.",
    }},
    {'scene': S.screen('courses-areas', focus='card', highlight='card', cursor='card', at=0.5, zoom=1.6), 'say': {
        'en': 'Each course card shows its learning area, a short description, the number of modules, the estimated time, and whether a certificate is included. Select a card to open the course.',
        'sw': 'Kila kadi ya kozi inaonyesha eneo lake la kujifunza, maelezo mafupi, idadi ya moduli, muda unaokadiriwa, na kama cheti kimejumuishwa. Chagua kadi ili kufungua kozi.',
        'es': 'Cada tarjeta muestra el área de aprendizaje, una breve descripción, el número de módulos, el tiempo estimado y si incluye certificado. Selecciona una tarjeta para abrir el curso.',
        'fr': "Chaque carte de cours indique son domaine, une courte description, le nombre de modules, la durée estimée et si un certificat est inclus. Sélectionnez une carte pour ouvrir le cours.",
    }},
    {'scene': S.screen('course', focus='glance', highlight='glance', at=0.5, zoom=1.5), 'say': {
        'en': 'The course page tells you what you will learn, how the modules are organised, the estimated time, the languages, and what you need to do to earn the certificate.',
        'sw': 'Ukurasa wa kozi unakueleza utakachojifunza, jinsi moduli zilivyopangwa, muda unaokadiriwa, lugha, na unachohitaji kufanya ili kupata cheti.',
        'es': 'La página del curso te explica qué aprenderás, cómo se organizan los módulos, el tiempo estimado, los idiomas y qué necesitas hacer para obtener el certificado.',
        'fr': "La page du cours vous indique ce que vous apprendrez, comment les modules sont organisés, la durée estimée, les langues, et ce qu'il faut faire pour obtenir le certificat.",
    }},
    {'scene': S.end_card({'en': 'Find your course', 'sw': 'Pata kozi yako', 'es': 'Encuentra tu curso', 'fr': 'Trouvez votre cours'}, END_SUB), 'min': 3.0, 'say': {'en': 'Take a look around.', 'sw': 'Karibu uangalie.', 'es': 'Echa un vistazo.', 'fr': 'Faites le tour.'}},
])

ACCOUNT = dict(COMMON, id='gs-account', title={
    'en': 'Create your account', 'sw': 'Fungua akaunti yako', 'es': 'Crea tu cuenta', 'fr': 'Créez votre compte',
}, beats=[
    {'scene': title({'en': 'Create your account', 'sw': 'Fungua akaunti yako', 'es': 'Crea tu cuenta', 'fr': 'Créez votre compte'}), 'min': 4.0, 'say': {
        'en': 'You can explore courses and preview Module 1 of any open course without an account. To save your progress and earn certificates, create a free account.',
        'sw': 'Unaweza kuchunguza kozi na kuona Moduli ya 1 ya kozi yoyote iliyo wazi bila akaunti. Ili kuhifadhi maendeleo yako na kupata vyeti, fungua akaunti ya bure.',
        'es': 'Puedes explorar los cursos y ver el Módulo 1 de cualquier curso abierto sin cuenta. Para guardar tu progreso y obtener certificados, crea una cuenta gratuita.',
        'fr': "Vous pouvez explorer les cours et découvrir le module 1 de tout cours ouvert sans compte. Pour enregistrer votre progression et obtenir des certificats, créez un compte gratuit.",
    }},
    {'scene': S.screen('register', highlight='google', cursor='google', at=0.5), 'say': {
        'en': 'Select Create account. You can continue with Google, or sign up with your email address and a password.',
        'sw': 'Chagua Fungua akaunti. Unaweza kuendelea na Google, au kujisajili kwa anwani yako ya barua pepe na nenosiri.',
        'es': 'Selecciona Crear cuenta. Puedes continuar con Google o registrarte con tu correo electrónico y una contraseña.',
        'fr': 'Sélectionnez Créer un compte. Vous pouvez continuer avec Google, ou vous inscrire avec votre adresse e-mail et un mot de passe.',
    }},
    {'scene': S.screen('register', focus='group', highlight='group', at=0.4, zoom=1.6), 'say': {
        'en': 'Choose the learner group that describes you. You can change it later in your profile.',
        'sw': 'Chagua kundi la wanafunzi linalokuelezea. Unaweza kulibadilisha baadaye kwenye wasifu wako.',
        'es': 'Elige el grupo de estudiantes que te describe. Puedes cambiarlo después en tu perfil.',
        'fr': "Choisissez le groupe d'apprenants qui vous correspond. Vous pourrez le modifier plus tard dans votre profil.",
    }},
    {'scene': S.screen('register', focus='email', highlight='email', at=0.4, zoom=1.6), 'say': {
        'en': 'If you sign up with email, you receive a code to confirm your address before your account is ready.',
        'sw': 'Ukijisajili kwa barua pepe, unapokea msimbo wa kuthibitisha anwani yako kabla akaunti yako haijawa tayari.',
        'es': 'Si te registras con correo electrónico, recibes un código para confirmar tu dirección antes de que tu cuenta esté lista.',
        'fr': 'Si vous vous inscrivez par e-mail, vous recevez un code pour confirmer votre adresse avant que votre compte soit prêt.',
    }},
    {'scene': S.screen('login', highlight='forgot', cursor='forgot', at=0.5), 'say': {
        'en': 'Next time, sign in from the top of any page. If you forget your password, use Forgot password to reset it.',
        'sw': 'Wakati ujao, ingia kutoka juu ya ukurasa wowote. Ukisahau nenosiri lako, tumia kiungo cha kusahau nenosiri ili kuliweka upya.',
        'es': 'La próxima vez, inicia sesión desde la parte superior de cualquier página. Si olvidas tu contraseña, usa el enlace de contraseña olvidada para restablecerla.',
        'fr': "La prochaine fois, connectez-vous depuis le haut de n'importe quelle page. Si vous oubliez votre mot de passe, utilisez le lien Mot de passe oublié pour le réinitialiser.",
    }},
    {'scene': S.end_card({'en': 'Welcome aboard', 'sw': 'Karibu', 'es': 'Te damos la bienvenida', 'fr': 'Bienvenue'}, END_SUB), 'min': 3.0, 'say': {'en': 'Your account is free.', 'sw': 'Akaunti yako ni ya bure.', 'es': 'Tu cuenta es gratuita.', 'fr': 'Votre compte est gratuit.'}},
])

START = dict(COMMON, id='gs-start', title={
    'en': 'Start learning', 'sw': 'Anza kujifunza', 'es': 'Empieza a aprender', 'fr': 'Commencez à apprendre',
}, beats=[
    {'scene': title({'en': 'Start learning', 'sw': 'Anza kujifunza', 'es': 'Empieza a aprender', 'fr': 'Commencez à apprendre'}), 'min': 3.5, 'say': {
        'en': 'When you have found a course, starting is one step.',
        'sw': 'Ukishapata kozi, kuanza ni hatua moja tu.',
        'es': 'Cuando encuentres un curso, empezar es un solo paso.',
        'fr': "Une fois votre cours trouvé, commencer ne demande qu'une étape.",
    }},
    {'scene': S.screen('course', highlight='start', cursor='start', at=0.5), 'say': {
        'en': 'On the course page, select Start learning.',
        'sw': 'Kwenye ukurasa wa kozi, chagua Anza kujifunza.',
        'es': 'En la página del curso, selecciona Empezar a aprender.',
        'fr': 'Sur la page du cours, sélectionnez Commencer.',
    }},
    {'scene': S.screen('module-preview', highlight='banner', at=0.5), 'say': {
        'en': 'If you are not signed in, Module 1 opens as a free preview. You can read the lesson and watch the material. To save your progress, take the knowledge check and work towards a certificate, create a free account.',
        'sw': 'Ikiwa hujaingia, Moduli ya 1 inafunguka kama onyesho la bure. Unaweza kusoma somo na kutazama maudhui. Ili kuhifadhi maendeleo yako, kufanya zoezi la kupima maarifa na kuelekea kupata cheti, fungua akaunti ya bure.',
        'es': 'Si no has iniciado sesión, el Módulo 1 se abre como vista previa gratuita. Puedes leer la lección y ver el material. Para guardar tu progreso, hacer la comprobación de conocimientos y avanzar hacia un certificado, crea una cuenta gratuita.',
        'fr': "Si vous n'êtes pas connecté, le module 1 s'ouvre en aperçu gratuit. Vous pouvez lire la leçon et regarder les contenus. Pour enregistrer votre progression, passer le contrôle des connaissances et viser un certificat, créez un compte gratuit.",
    }},
    {'scene': S.screen('my-courses', highlight='journey', at=0.5), 'say': {
        'en': 'Once you are signed in, starting a course enrols you, and the course appears in My Courses.',
        'sw': 'Ukishaingia, kuanza kozi kunakusajili, na kozi inaonekana katika Kozi Zangu.',
        'es': 'Cuando has iniciado sesión, empezar un curso te inscribe, y el curso aparece en Mis cursos.',
        'fr': "Une fois connecté, commencer un cours vous y inscrit, et le cours apparaît dans Mes cours.",
    }},
    {'scene': S.end_card({'en': 'Start learning', 'sw': 'Anza kujifunza', 'es': 'Empieza a aprender', 'fr': 'Commencez'}, END_SUB), 'min': 3.0, 'say': {'en': 'Karibu.', 'sw': 'Karibu.', 'es': 'Karibu.', 'fr': 'Karibu.'}},
])

INSIDE = dict(COMMON, id='gs-inside', title={
    'en': 'Inside a Tamu Academy course', 'sw': 'Ndani ya kozi ya Tamu Academy', 'es': 'Dentro de un curso de Tamu Academy', 'fr': "À l'intérieur d'un cours Tamu Academy",
}, beats=[
    {'scene': title({'en': 'Inside a course', 'sw': 'Ndani ya kozi', 'es': 'Dentro de un curso', 'fr': "À l'intérieur d'un cours"}), 'min': 3.5, 'say': {
        'en': 'Here is what you will find inside a module.',
        'sw': 'Hiki ndicho utakachokuta ndani ya moduli.',
        'es': 'Esto es lo que encontrarás dentro de un módulo.',
        'fr': "Voici ce que vous trouverez à l'intérieur d'un module.",
    }},
    {'scene': S.screen('module', focus='outline', highlight='outline', at=0.5, zoom=1.5), 'say': {
        'en': 'Each module has an outline down the side, so you can see every part of it and where you are.',
        'sw': 'Kila moduli ina muhtasari pembeni, ili uweze kuona kila sehemu yake na mahali ulipo.',
        'es': 'Cada módulo tiene un índice a un lado, para que veas todas sus partes y dónde estás.',
        'fr': "Chaque module a un plan sur le côté, pour voir toutes ses parties et où vous en êtes.",
    }},
    {'scene': S.screen('module-lower', focus='transcript', highlight='transcript', at=0.5, zoom=1.4), 'say': {
        'en': 'Modules combine a short narrated video with captions and a transcript, written lessons and key concepts, and activities such as case studies, interactive tools and reflections. The parts vary from course to course.',
        'sw': 'Moduli zinaunganisha video fupi yenye masimulizi, manukuu na nakala ya maandishi, masomo yaliyoandikwa na dhana kuu, na shughuli kama mifano halisi, zana shirikishi na tafakari. Sehemu hutofautiana kati ya kozi moja na nyingine.',
        'es': 'Los módulos combinan un video breve narrado con subtítulos y transcripción, lecciones escritas y conceptos clave, y actividades como estudios de caso, herramientas interactivas y reflexiones. Las partes varían de un curso a otro.',
        'fr': "Les modules associent une courte vidéo commentée, avec sous-titres et transcription, des leçons écrites et des notions clés, et des activités comme des études de cas, des outils interactifs et des réflexions. Les parties varient d'un cours à l'autre.",
    }},
    {'scene': S.screen('module', highlight='outline', at=0.4), 'say': {
        'en': 'Most modules end with a knowledge check and a reflection, then the module’s completion requirements and its sources.',
        'sw': 'Moduli nyingi zinaishia na zoezi la kupima maarifa na tafakari, kisha mahitaji ya kukamilisha moduli na vyanzo vyake.',
        'es': 'La mayoría de los módulos terminan con una comprobación de conocimientos y una reflexión, seguidas de los requisitos para completar el módulo y sus fuentes.',
        'fr': "La plupart des modules se terminent par un contrôle des connaissances et une réflexion, puis par les conditions pour valider le module et ses sources.",
    }},
    {'scene': S.screen('module', highlight='continue', cursor='continue', at=0.4), 'say': {
        'en': 'When you finish a part, move on with the button at the bottom of the screen.',
        'sw': 'Ukimaliza sehemu moja, endelea kwa kitufe kilicho chini ya skrini.',
        'es': 'Cuando termines una parte, sigue con el botón de la parte inferior de la pantalla.',
        'fr': "Quand vous terminez une partie, continuez avec le bouton en bas de l'écran.",
    }},
    {'scene': S.end_card({'en': 'Enjoy the course', 'sw': 'Furahia kozi', 'es': 'Disfruta del curso', 'fr': 'Bon cours'}, END_SUB), 'min': 3.0, 'say': {'en': 'Learn at your own pace.', 'sw': 'Jifunze kwa mwendo wako.', 'es': 'Aprende a tu ritmo.', 'fr': 'Apprenez à votre rythme.'}},
])

PACE = dict(COMMON, id='gs-pace', title={
    'en': 'Learn at your own pace', 'sw': 'Jifunze kwa mwendo wako', 'es': 'Aprende a tu ritmo', 'fr': 'Apprenez à votre rythme',
}, beats=[
    {'scene': title({'en': 'Learn at your own pace', 'sw': 'Jifunze kwa mwendo wako', 'es': 'Aprende a tu ritmo', 'fr': 'Apprenez à votre rythme'}), 'min': 3.5, 'say': {
        'en': 'Tamu Academy courses are self-paced.',
        'sw': 'Kozi za Tamu Academy ni za kujifunza kwa mwendo wako mwenyewe.',
        'es': 'Los cursos de Tamu Academy son a tu propio ritmo.',
        'fr': 'Les cours de Tamu Academy se suivent à votre rythme.',
    }},
    {'scene': S.screen('module', focus='progress', highlight='progress', at=0.5, zoom=1.6), 'say': {
        'en': 'Your progress saves automatically as you work, and the bar at the top shows how much of the course you have completed.',
        'sw': 'Maendeleo yako yanahifadhiwa yenyewe unapoendelea, na upau ulio juu unaonyesha kiasi cha kozi ulichokamilisha.',
        'es': 'Tu progreso se guarda automáticamente mientras trabajas, y la barra superior muestra cuánto del curso has completado.',
        'fr': 'Votre progression est enregistrée automatiquement, et la barre en haut montre quelle part du cours vous avez terminée.',
    }},
    {'scene': S.screen('my-courses', highlight='journey', at=0.5), 'say': {
        'en': 'My Courses shows every course you are enrolled in, with your progress, and takes you back to where you left off.',
        'sw': 'Kozi Zangu inaonyesha kila kozi uliyojisajili, pamoja na maendeleo yako, na inakurudisha ulipoishia.',
        'es': 'Mis cursos muestra cada curso en el que estás inscrito, con tu progreso, y te devuelve a donde lo dejaste.',
        'fr': "Mes cours affiche chaque cours auquel vous êtes inscrit, avec votre progression, et vous ramène là où vous vous étiez arrêté.",
    }},
    {'scene': S.screen('home', focus='nav', highlight='nav', at=0.5, zoom=1.3), 'say': {
        'en': 'Learn on a phone, a tablet or a computer, in English, Kiswahili, Español or Français, from the language menu at the top. Translated course content is machine-assisted and reviewed over time.',
        'sw': 'Jifunze kwa simu, kishikwambi au kompyuta, kwa Kiingereza, Kiswahili, Kihispania au Kifaransa, kupitia menyu ya lugha iliyo juu. Maudhui ya kozi yaliyotafsiriwa yanasaidiwa na mashine na yanakaguliwa kadiri muda unavyoenda.',
        'es': 'Aprende en un teléfono, una tableta o un ordenador, en inglés, kiswahili, español o francés, desde el menú de idioma de la parte superior. El contenido traducido de los cursos se apoya en traducción automática y se revisa con el tiempo.',
        'fr': "Apprenez sur un téléphone, une tablette ou un ordinateur, en anglais, en kiswahili, en espagnol ou en français, grâce au menu des langues en haut. Le contenu traduit des cours est assisté par machine et relu au fil du temps.",
    }},
    {'scene': S.end_card({'en': 'Polepole', 'sw': 'Polepole', 'es': 'Polepole', 'fr': 'Polepole'}, END_SUB), 'min': 3.0, 'say': {'en': 'Come back whenever you are ready.', 'sw': 'Rudi wakati wowote utakapokuwa tayari.', 'es': 'Vuelve cuando quieras.', 'fr': 'Revenez quand vous voulez.'}},
])

COMPLETE = dict(COMMON, id='gs-complete', title={
    'en': 'Complete your course', 'sw': 'Kamilisha kozi yako', 'es': 'Completa tu curso', 'fr': 'Terminez votre cours',
}, beats=[
    {'scene': title({'en': 'Complete your course', 'sw': 'Kamilisha kozi yako', 'es': 'Completa tu curso', 'fr': 'Terminez votre cours'}), 'min': 3.5, 'say': {
        'en': 'Here is how completion and certificates work.',
        'sw': 'Hivi ndivyo ukamilishaji na vyeti vinavyofanya kazi.',
        'es': 'Así funcionan la finalización y los certificados.',
        'fr': "Voici comment fonctionnent l'achèvement et les certificats.",
    }},
    {'scene': S.screen('course', focus='glance', highlight='glance', at=0.5, zoom=1.5), 'say': {
        'en': 'Each course page explains what completion requires. In every course you complete all of its modules, and some courses also include a final assessment or a written project.',
        'sw': 'Kila ukurasa wa kozi unaeleza mahitaji ya kukamilisha. Katika kila kozi unakamilisha moduli zake zote, na baadhi ya kozi pia zina tathmini ya mwisho au mradi wa maandishi.',
        'es': 'Cada página de curso explica qué se necesita para completarlo. En todos los cursos completas todos sus módulos, y algunos incluyen además una evaluación final o un proyecto escrito.',
        'fr': "Chaque page de cours explique ce qu'il faut pour le terminer. Dans tous les cours, vous terminez tous les modules, et certains cours comprennent aussi une évaluation finale ou un projet écrit.",
    }},
    {'scene': S.screen('certificate', highlight='download', cursor='download', at=0.5), 'say': {
        'en': 'When you meet the requirements, you receive a free certificate of completion with your name as you chose it in your profile. You can print it or download it as a PDF.',
        'sw': 'Ukitimiza mahitaji, unapokea cheti cha bure cha kukamilisha kozi chenye jina lako kama ulivyolichagua kwenye wasifu wako. Unaweza kukichapisha au kukipakua kama PDF.',
        'es': 'Cuando cumples los requisitos, recibes un certificado de finalización gratuito con tu nombre tal como lo elegiste en tu perfil. Puedes imprimirlo o descargarlo en PDF.',
        'fr': "Quand vous remplissez les conditions, vous recevez un certificat d'achèvement gratuit à votre nom, tel que vous l'avez choisi dans votre profil. Vous pouvez l'imprimer ou le télécharger en PDF.",
    }},
    {'scene': S.screen('verify', highlight='code', cursor='submit', at=0.5), 'say': {
        'en': 'Every certificate has a verification code and a QR code. Anyone can check that it is genuine at tamuacademy.org slash verify.',
        'sw': 'Kila cheti kina msimbo wa uthibitisho na msimbo wa QR. Mtu yeyote anaweza kuhakiki kwamba ni halali kwenye tamuacademy.org mkwaju verify.',
        'es': 'Cada certificado tiene un código de verificación y un código QR. Cualquier persona puede comprobar que es auténtico en tamuacademy.org barra verify.',
        'fr': "Chaque certificat comporte un code de vérification et un code QR. Tout le monde peut vérifier qu'il est authentique sur tamuacademy.org barre oblique verify.",
    }},
    {'scene': S.end_card({'en': 'Hongera', 'sw': 'Hongera', 'es': 'Hongera', 'fr': 'Hongera'}, END_SUB), 'min': 3.0, 'say': {
        'en': 'Hongera, congratulations, on every step.',
        'sw': 'Hongera kwa kila hatua.',
        'es': 'Hongera, enhorabuena, por cada paso.',
        'fr': 'Hongera, félicitations, pour chaque étape.',
    }},
])
