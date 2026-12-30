/* EN | FR interface language. English stays the source text in the code; French is looked up
   here and applied to the page as it renders. Lesson content is never touched.
   To fix or add a French string, edit the FR table (key = the exact English text). */
(function(){
'use strict';
const FR={
"Continue where you left off":"Reprendre là où vous étiez",
"Modules":"Modules",
"Search":"Recherche",
"Word or lesson":"Mot ou leçon",
"Search terms and lessons":"Chercher des termes et des leçons",
"Type a word in Arabic, French or English.":"Tapez un mot en arabe, en français ou en anglais.",
"Nothing found. Try a shorter word.":"Aucun résultat. Essayez un mot plus court.",
"More":"Plus",
"The words come one at a time, then they’re gone. Say the passage in the other language and compare with the translation.":"Les mots arrivent un par un, puis disparaissent. Redites le passage dans l’autre langue, puis comparez avec la traduction.",
"Skip to my answer":"Passer à ma réponse",
"Page not found.":"Page introuvable.",
"Help":"Aide",
"Use Chrome or Safari":"Utilisez Chrome ou Safari",
"If you opened this from Messenger or Facebook, tap ⋮ or ••• and choose Open in browser. Otherwise audio, downloads and saving can fail.":"Si vous avez ouvert le site depuis Messenger ou Facebook, touchez ⋮ ou •••, puis Ouvrir dans le navigateur. Sinon, l’audio, les téléchargements et la sauvegarde peuvent échouer.",
"Offline":"Hors ligne",
"Open the site once with internet and the lessons stay on your phone. Audio and voices may still need a connection. If something looks old, close the site and open it again.":"Ouvrez le site une fois avec internet et les leçons restent sur votre téléphone. L’audio et les voix peuvent encore demander une connexion. Si quelque chose semble ancien, fermez le site et rouvrez-le.",
"Your work":"Votre travail",
"What you type and mark as done is saved on this phone only. Clearing your browser data deletes it.":"Ce que vous écrivez et marquez comme terminé est enregistré sur ce téléphone seulement. Effacer les données du navigateur le supprime.",
"Home screen":"Écran d’accueil",
"Android: tap ⋮, then Add to Home screen. iPhone: tap Share, then Add to Home Screen.":"Android : touchez ⋮, puis Ajouter à l’écran d’accueil. iPhone : touchez Partager, puis Sur l’écran d’accueil.",
"Hidden translations":"Traductions cachées",
"Try your own answer first, then tap to check. You remember more that way than by rereading. Reveal all shows everything.":"Essayez d’abord de répondre, puis touchez pour vérifier. On retient mieux ainsi qu’en relisant. Tout révéler affiche tout.",
"Layouts":"Dispositions",
"Side by side is for comparing, Paired is easier on a small screen, and Separate lets you translate before you see ours.":"Côte à côte sert à comparer, Par paires est plus lisible sur un petit écran, et Séparé permet de traduire avant de voir notre version.",
"Found a mistake?":"Une erreur ?",
"Tell me":"Dites-le-moi",
"The Booth is here to back up your classes, not replace them. If something doesn’t match your course, go with the course, and let me know on the Feedback page so I can fix it.":"The Booth accompagne vos cours, il ne les remplace pas. Si quelque chose ne correspond pas à votre cours, suivez le cours, et signalez-le-moi sur la page Retours pour que je le corrige.",
"Use this alongside your course notes. Spot a mistake? Tell me and I’ll fix it.":"À utiliser avec vos notes de cours. Une erreur ? Dites-le-moi et je la corrigerai.",
"See how many words you can hold after seeing them once.":"Voyez combien de mots vous retenez après les avoir vus une seule fois.",
"Most adults get about 6 to 9 of the 15. A bad night or stress can lower it.":"La plupart des adultes en retiennent environ 6 à 9 sur 15. Une mauvaise nuit ou le stress peuvent faire baisser ce nombre.",
"Each dot is a word, in order. Missing the middle ones is normal.":"Chaque point est un mot, dans l’ordre. Oublier ceux du milieu est normal.",
"Class texts and their translations, with notes.":"Les textes du cours et leurs traductions, avec des notes.",
"Recordings to listen to and shadow.":"Des enregistrements à écouter et à répéter en shadowing.",
"Writing lessons and exam questions.":"Leçons de rédaction et questions d’examen.",
'Can you help complete this lesson?':'Pouvez-vous aider à compléter cette leçon ?',
'Parts of this text were missed in class and rebuilt. If you have the full text or notes on what is missing, please share them.':'Certaines parties de ce texte ont été manquées en cours et reconstituées. Si vous avez le texte complet ou des notes sur les passages manquants, partagez-les.',
'The text or your notes':'Le texte ou vos notes',
'Your name (optional)':'Votre nom (facultatif)',
'Not now':'Plus tard',
'Your notes were sent.':'Vos notes ont été envoyées.',
'Close':'Fermer',
'Could not send. Check your connection and try again.':'Envoi impossible. Vérifiez votre connexion et réessayez.',
'Have the missing parts? Help complete this lesson':'Vous avez les passages manquants ? Aidez à compléter la leçon',
'[ ] = rebuilt parts':'[ ] = parties reconstituées',
'Previous tabs':'Onglets précédents',
'More tabs':'Plus d’onglets',
'All keywords':'Tous les mots-clés',
'Exam-night summary':'Fiche de veille d’examen',
'Not a lesson':'Pas une leçon',
'The whole module in short definitions':'Tout le module en définitions courtes',
'The whole module in short definitions. Details and examples are in the lessons.':'Tout le module en définitions courtes. Les détails et exemples sont dans les leçons.',
'Hide definitions':'Masquer les définitions',
'Show definitions':'Afficher les définitions',
'Shuffle':'Mélanger',
'Text order':'Ordre du texte',
'Test yourself on keywords':'Testez-vous sur les mots-clés',
'Under Keywords, the translations are hidden too. Say the answer in your head, then tap to check. The Show buttons reveal a whole group.':'Sous « Mots-clés », les traductions sont aussi masquées. Répondez dans votre tête, puis touchez pour vérifier. Les boutons Afficher révèlent tout un groupe.',
'Go to keywords':'Voir les mots-clés',
'👆 Tap to show':'👆 Touchez pour afficher',
'How it works':'Comment ça marche',
'Blurred text? Tap it.':'Texte flou ? Touchez-le.',
'The translation is hidden so you can try it yourself first. Tap once to show it, tap again to hide it.':'La traduction est masquée pour que vous essayiez d’abord. Touchez pour l’afficher, touchez encore pour la masquer.',
'Three ways to read':'Trois façons de lire',
'Tap a picture to try it. You can change it any time with the Layout buttons.':'Touchez une image pour l’essayer. Vous pouvez changer à tout moment avec les boutons de disposition.',
'Original':'Original',
'Words that traveled':'Des mots qui ont voyagé',
'Inside the booth':'Dans la cabine',
'Read':'Lire',
'Arabic words hiding in French and English, and the route each one took.':'Des mots arabes cachés en français et en anglais, et la route prise par chacun.',
'Arabic · French · English':'Arabe · français · anglais',
'Open it in your main browser':'Ouvrez-le dans votre navigateur principal',
'We strongly recommend opening The Booth in your phone’s main browser (Chrome or Safari), not inside Messenger or Facebook.':'Nous recommandons fortement d’ouvrir The Booth dans le navigateur principal de votre téléphone (Chrome ou Safari), et non dans Messenger ou Facebook.',
'Links opened from Messenger or Facebook show up in a small built-in browser, where audio, downloads and saving often break, and offline mode may not work. To switch, tap ⋮ or •••, then Open in browser.':'Les liens ouverts depuis Messenger ou Facebook s’affichent dans un petit navigateur intégré, où l’audio, les téléchargements et la sauvegarde échouent souvent, et où le mode hors ligne peut ne pas fonctionner. Pour changer, touchez ⋮ ou •••, puis Ouvrir dans le navigateur.',
'Add it to your home screen (optional)':'Ajoutez-le à votre écran d’accueil (facultatif)',
'If you like, you can put The Booth on your home screen so it opens in one tap, without the browser bar. Do this from your main browser, not from Messenger.':'Si vous le souhaitez, vous pouvez ajouter The Booth à votre écran d’accueil pour l’ouvrir en un geste, sans la barre du navigateur. Faites-le depuis votre navigateur principal, pas depuis Messenger.',
'Why are keywords and translations hidden?':'Pourquoi les mots-clés et les traductions sont-ils cachés ?',
'Reading a translation feels like learning, but it is easy to recognise something and still not be able to produce it. Trying to recall the answer first, even if you get it wrong, helps you remember far better than re-reading. Researchers call this the testing effect (Roediger and Karpicke, 2006).':'Lire une traduction donne l’impression d’apprendre, mais on peut reconnaître quelque chose sans être capable de le produire. Essayer de retrouver la réponse d’abord, même en se trompant, aide bien plus à retenir que relire. Les chercheurs appellent cela l’effet de test (Roediger et Karpicke, 2006).',
'So the translation and the keywords start blurred or hidden. Try to translate or remember first, then tap to check. If you would rather just read, the Reveal all button shows everything at once.':'C’est pourquoi la traduction et les mots-clés sont d’abord floutés ou cachés. Essayez de traduire ou de vous rappeler d’abord, puis touchez pour vérifier. Si vous préférez simplement lire, le bouton Tout révéler affiche tout d’un coup.',
'Which layout should I use?':'Quelle disposition choisir ?',
'In translation lessons, the Layout buttons above the text change how the source and the translation are arranged. The site remembers your choice.':'Dans les leçons de traduction, les boutons Disposition au-dessus du texte changent la façon dont le texte source et la traduction sont organisés. Le site se souvient de votre choix.',
'Side by side: the source and its translation sit next to each other, paragraph by paragraph. Good for comparing how each language expresses the same idea.':'Côte à côte : le texte source et sa traduction sont l’un à côté de l’autre, paragraphe par paragraphe. Pratique pour comparer comment chaque langue exprime la même idée.',
'Paired: each source paragraph is followed by its translation underneath. Easier to read on a narrow phone screen, where two columns get tight.':'Par paires : chaque paragraphe source est suivi de sa traduction juste en dessous. Plus facile à lire sur un écran de téléphone étroit, où deux colonnes sont à l’étroit.',
'Separate: the source text comes alone, with a box where you write your own translation first (it is saved on your phone). The translation is further down. Best for real practice.':'Séparé : le texte source est seul, avec une zone où vous écrivez d’abord votre propre traduction (elle est enregistrée sur votre téléphone). La traduction se trouve plus bas. Idéal pour s’entraîner vraiment.',
'Help':'Aide',
'Short answers to the things people ask most.':'Des réponses courtes aux questions les plus fréquentes.',
'Found a mistake or have an idea?':'Une erreur ou une idée ?',
'Open the Feedback page':'Ouvrir la page de retours',
'Android (Chrome): tap ⋮, then Add to Home screen.':'Android (Chrome) : touchez ⋮, puis Ajouter à l’écran d’accueil.',
'iPhone (Safari): tap the Share button, then Add to Home Screen.':'iPhone (Safari) : touchez le bouton Partager, puis Sur l’écran d’accueil.',
'Does it work without internet?':'Fonctionne-t-il sans internet ?',
'Mostly, yes. The first time you open the site with internet, your phone saves the lessons and texts by itself. There is nothing to download or install. After that, they open even with no connection.':'En grande partie, oui. La première fois que vous ouvrez le site avec internet, votre téléphone enregistre tout seul les leçons et les textes. Il n’y a rien à télécharger ni à installer. Ensuite, ils s’ouvrent même sans connexion.',
'Audio files and read-aloud voices may still need internet.':'Les fichiers audio et les voix de lecture peuvent encore nécessiter internet.',
'Updates arrive by themselves too: when you open the site with internet, it refreshes in the background. If something looks outdated, close the site completely and open it again.':'Les mises à jour arrivent aussi toutes seules : quand vous ouvrez le site avec internet, il se met à jour en arrière-plan. Si quelque chose semble ancien, fermez complètement le site et rouvrez-le.',
'Your progress stays on your phone':'Votre progression reste sur votre téléphone',
'Lessons you mark as done, your timings and the text you type are saved on this device only. They do not follow you to another phone or browser, and they disappear if you clear your browser data or use a private tab.':'Les leçons que vous marquez comme terminées, vos temps et le texte que vous saisissez sont enregistrés uniquement sur cet appareil. Ils ne vous suivent pas sur un autre téléphone ou navigateur, et ils disparaissent si vous effacez les données du navigateur ou utilisez un onglet privé.',
'Listening in a lesson':'Écouter dans une leçon',
'Press play to listen. You can change the speed and the voice. If you hear no voice at all, try Chrome or Safari.':'Appuyez sur lecture pour écouter. Vous pouvez changer la vitesse et la voix. Si vous n’entendez aucune voix, essayez Chrome ou Safari.',
'Two different languages':'Deux langues différentes',
'EN | FR at the top changes the menus and buttons. Some lessons also let you pick a study language (English or Arabic) for the texts you read.':'EN | FR en haut change les menus et les boutons. Certaines leçons permettent aussi de choisir une langue d’étude (anglais ou arabe) pour les textes que vous lisez.',
/* header, home, categories */
'Translation':'Traduction','Interpretation':'Interprétation','Writing':'Rédaction','Complementary':'Complémentaires','About':'À propos','Feedback':'Avis',
'L3 translation and interpretation':'Traduction et interprétation L3',
'Course texts and exercises for L3 students at Amar Telidji University of Laghouat, organised by module.':'Textes de cours et exercices pour les étudiants de L3 de l’université Amar Telidji de Laghouat, classés par module.',
'Source texts, your own versions, and notes on every choice.':'Textes sources, vos propres versions et notes sur chaque choix.',
'Listen, shadow, and build your memory span.':'Écoutez, faites du shadowing et développez votre empan mémoriel.',
'Techniques, models, and exercises for writing well.':'Techniques, modèles et exercices pour bien rédiger.',
'Methodology and general subjects, with notes and self-tests.':'Méthodologie et matières générales, avec notes et auto-tests.',
'Extras':'Bonus','Game':'Jeu','Learn by Playing':'Apprendre en jouant',
'The Booth · Amar Telidji University of Laghouat':'The Booth · Université Amar Telidji de Laghouat',
'This page got lost in translation.':'Cette page s’est perdue en traduction.',
'‹ Home':'‹ Accueil','‹ Back':'‹ Retour','‹ Games':'‹ Jeux',
'I’m M. Djedir, a third-year student of translation and interpreting at Amar Telidji University of Laghouat, with a passion for web and game development. I created The Booth as a practical, welcoming study space where students can learn, revise and prepare for their exams. I hope you enjoy using it as much as I enjoyed building it.':'Je suis M. Djedir, étudiant en troisième année de traduction et d’interprétation à l’université Amar Telidji de Laghouat, passionné de développement web et de jeux. J’ai créé The Booth comme un espace d’étude pratique et accueillant où les étudiants peuvent apprendre, réviser et préparer leurs examens. J’espère que vous aurez autant de plaisir à l’utiliser que j’en ai eu à le construire.',
/* modules and lessons */
'Lessons':'Leçons','Lesson':'Leçon','No lessons yet. The first one will appear here after the first class.':'Pas encore de leçon. La première apparaîtra ici après le premier cours.',
'No modules yet.':'Pas encore de module.','Done ✓':'Fait ✓','Mark as done':'Marquer comme fait','Next lesson':'Leçon suivante',
'Draft, to be checked against the class version':'Brouillon, à vérifier avec la version du cours',
'Source text':'Texte source','Text':'Texte','Text and translation':'Texte et traduction','Reveal all':'Tout révéler','Hide all':'Tout masquer',
'Show French':'Afficher le français','Before you start':'Avant de commencer','Read the full note':'Lire la note complète','Got it':'Compris','These materials are a study aid made by a fellow student. They may contain mistakes or gaps, so please use them alongside your course notes and your teachers’ guidance, never instead of them.':'Ces ressources sont une aide à l’étude conçue par un camarade. Elles peuvent contenir des erreurs ou des lacunes : utilisez-les en complément de vos notes de cours et des conseils de vos enseignants, jamais à leur place.','A note on accuracy':'À propos de l’exactitude','A friendly note: The Booth is a student-made companion to your courses. I do my best to keep it accurate, but the texts, translations and notes may be incomplete or contain mistakes, and they may differ from what your teachers present in class. Please treat it as a complementary resource and always rely on your lessons, your teachers and the official course materials first. I can’t take responsibility for how the site is used or for any course or exam results. If you spot an error, I would love to hear about it on the Feedback page.':'Un petit mot : The Booth est un compagnon de vos cours, conçu par un étudiant. Je fais de mon mieux pour qu’il soit exact, mais les textes, les traductions et les notes peuvent être incomplets ou contenir des erreurs, et peuvent différer de ce que vos enseignants présentent en cours. Considérez-le comme une ressource complémentaire et appuyez-vous toujours d’abord sur vos cours, vos enseignants et les supports officiels. Je ne peux pas être tenu responsable de l’usage du site ni des résultats aux cours ou aux examens. Si vous repérez une erreur, je serai ravi de la connaître sur la page Retours.','Download this lesson as PDF':'Télécharger cette leçon en PDF','Part':'Partie','Parts':'Parties','Next part':'Partie suivante','Show Arabic':'Afficher l’arabe','Hide Arabic':'Masquer l’arabe','Show all Arabic':'Tout afficher en arabe','The Arabic is hidden so you can test yourself. Tap a term, or use Show Arabic for a whole paragraph.':'L’arabe est masqué pour que vous puissiez vous tester. Touchez un terme, ou utilisez « Afficher l’arabe » pour tout un paragraphe.','Hide French':'Masquer le français','Show all French':'Tout afficher en français',
'Keywords':'Mots-clés','Key points':'Points clés','Names and institutions':'Noms et institutions','Notes':'Notes','No notes yet.':'Pas encore de notes.',
'Questions':'Questions','Test yourself':'Testez-vous','Answer out loud first, then open a question to check.':'Répondez d’abord à voix haute, puis ouvrez une question pour vérifier.',
'The French is hidden so you can test yourself. Tap a term, or use Show French for a whole paragraph.':'Le français est masqué pour que vous puissiez vous tester. Touchez un terme, ou utilisez « Afficher le français » pour tout un paragraphe.',
'Layout':'Disposition','Side by side':'Côte à côte','Paired':'Par paires','Separate':'Séparé','Chunk size':'Taille des passages','Short':'Court','Medium':'Moyen','Long':'Long',
'Speed':'Vitesse','Voice':'Voix','Voice-only shadowing':'Shadowing vocal','Exit voice-only mode':'Quitter le mode vocal',
'Play':'Lecture','Pause':'Pause','Prev':'Préc.','Next':'Suivant','Next chunk':'Passage suivant','Previous chunk':'Passage précédent',
'Original recording':'Enregistrement original','Text without audio':'Texte sans audio','The recording ends before these lines.':'L’enregistrement s’arrête avant ces lignes.',
'Tap any line to start from there.':'Touchez une ligne pour commencer à partir de là.','Loading voices…':'Chargement des voix…',
'This browser has no speech voice. Try Chrome or Safari.':'Ce navigateur n’a pas de voix de synthèse. Essayez Chrome ou Safari.',
'Show current paragraph':'Afficher le paragraphe courant','Hide current paragraph':'Masquer le paragraphe courant',
'Definition:':'Définition :','Why useful:':'Utilité :','Study guide':'Guide d’étude','Study language':'Langue d’étude','Study language:':'Langue d’étude :',
'Undo':'Annuler','Cancel':'Annuler','Fix timing':'Corriger le minutage','Finish and save':'Terminer et enregistrer','Save changes':'Enregistrer les modifications','Start at line':'Commencer à la ligne',
'Press Play. Tap Mark the moment the highlighted line starts. You can save at any point: lines you did not mark keep their old timing.':'Appuyez sur Lecture. Touchez « Marquer » au moment où la ligne en surbrillance commence. Vous pouvez enregistrer à tout moment : les lignes non marquées gardent leur ancien minutage.',
/* feedback */
'What is it about?':'De quoi s’agit-il ?','Suggestion':'Suggestion','Bug':'Bogue','Other':'Autre','Your message':'Votre message',
'Found a bug, spotted a mistake, or have an idea? Tell me here and it comes straight to me. Messages are anonymous unless you choose to add your name.':'Un bogue, une erreur ou une idée ? Dites-le ici et le message m’arrive directement. Les messages sont anonymes, sauf si vous choisissez d’ajouter votre nom.',
'English, français or العربية. Any is fine.':'English, français ou العربية. Toutes les langues conviennent.',
'Add my name and contact':'Ajouter mon nom et mes coordonnées','Your name':'Votre nom','Email or WhatsApp':'E-mail ou WhatsApp','(only if you want a reply)':'(seulement si vous voulez une réponse)',
'Email, WhatsApp, social handle':'E-mail, WhatsApp, pseudo de réseau social',
'The page you were on is sent with your message. For bugs, your browser type is sent too.':'La page où vous étiez est envoyée avec votre message. Pour un bogue, le type de navigateur l’est aussi.',
'Send':'Envoyer','Sending…':'Envoi…','Send another':'En envoyer un autre','Back home':'Retour à l’accueil','Thank you':'Merci',
'Your message is on its way to me. I read every one.':'Votre message est en route vers moi. Je les lis tous.','Please write a little more.':'Merci d’écrire un peu plus.',
/* term quiz */
'Term Quiz':'Quiz de termes','Memory drill':'Exercice de mémoire',
'Pick the right equivalent for each term. Three lives.':'Choisissez le bon équivalent pour chaque terme. Trois vies.',
'Pick the right equivalent for each term. Three misses and the session ends. Terms you miss come back more often, and there is no clock.':'Choisissez le bon équivalent pour chaque terme. Trois erreurs et la séance s’arrête. Les termes ratés reviennent plus souvent, et il n’y a pas de chronomètre.',
'Add a few more lessons to unlock the game.':'Ajoutez quelques leçons pour débloquer le jeu.','Start':'Commencer','Play again':'Rejouer','To review':'À revoir','No misses. Suspicious.':'Aucune erreur. Suspect.','See results':'Voir les résultats',
'A notes pad, a reference translation, and your own retention profile':'Un bloc-notes, une traduction de référence et votre profil de rétention',
'Words stream in and fade like speech. Keep the ideas, rebuild them in the other language.':'Les mots défilent et s’effacent comme à l’oral. Retenez les idées, reconstruisez-les dans l’autre langue.',
/* word span */
'Switch to dark mode':'Passer en mode sombre','Switch to light mode':'Passer en mode clair',
'Three ways to train. Two use your own lessons; Word Span is a pure memory test.':'Trois façons de s’entraîner. Deux utilisent vos propres cours ; Empan de mots est un pur test de mémoire.',
'A term quiz and memory drills, built around your lessons.':'Un quiz de termes et des exercices de mémoire, construits autour de vos cours.',
'Memory span':'Empan mémoire',
'Word Span':'Empan de mots',
'Fifteen words, two seconds each. Recall as many as you can, typed or on paper.':'Quinze mots, deux secondes chacun. Rappelez-vous-en autant que possible, au clavier ou sur papier.',
'Fresh words every round':'Des mots nouveaux à chaque manche',
'15 words appear one at a time, 2 seconds each. Then recall as many as you can. No time limit for recalling.':'15 mots apparaissent un par un, 2 secondes chacun. Rappelez-vous ensuite autant de mots que possible. Aucune limite de temps pour le rappel.',
'This is a free-recall test of immediate verbal memory, like the word-list tests used in research and clinics (Rey, 1958). It shows how many words you can hold after seeing them once.':'Ceci est un test de rappel libre de la mémoire verbale immédiate, comme les tests de listes de mots utilisés en recherche et en clinique (Rey, 1958). Il montre combien de mots vous pouvez retenir après les avoir vus une seule fois.',
'Most healthy adults remember roughly 6 to 9 of the 15 words. Sleep, stress and attention all move the number, so treat it as a snapshot, not a verdict.':'La plupart des adultes en bonne santé retiennent environ 6 à 9 mots sur 15. Le sommeil, le stress et l’attention font varier le résultat : voyez-y un instantané, pas un verdict.',
'How will you recall?':'Comment allez-vous vous rappeler ?',
'Type them':'Les taper',
'Paper or head':'Papier ou tête',
'You type what you remember. Spelling can be rough: capitals, accents and small typos are all accepted.':'Vous tapez ce dont vous vous souvenez. L’orthographe peut être approximative : majuscules, accents et petites fautes sont acceptés.',
'No typing. Recall on paper, out loud or in your head, then tick what you got right. Be honest, nobody is watching.':'Sans clavier. Rappelez-vous sur papier, à voix haute ou dans votre tête, puis cochez ce que vous aviez juste. Soyez honnête, personne ne regarde.',

'Get ready':'Préparez-vous',
'Could not load the word list.':'Impossible de charger la liste de mots.',
'Check your connection and try again.':'Vérifiez votre connexion et réessayez.',
'What do you remember?':'De quels mots vous souvenez-vous ?',
'Type a word and press Enter. You can add several at once, separated by spaces.':'Tapez un mot et appuyez sur Entrée. Vous pouvez en ajouter plusieurs à la fois, séparés par des espaces.',
'Type a word':'Tapez un mot',
'Add':'Ajouter',
'Already added':'Déjà ajouté',
'Check my answers':'Vérifier mes réponses',
'Take your time.':'Prenez votre temps.',
'Write the words on paper, say them out loud, or just hold them in your head. When you are done, reveal the list and tick the ones you got.':'Écrivez les mots sur papier, dites-les à voix haute ou gardez-les simplement en tête. Quand vous avez fini, affichez la liste et cochez ceux dont vous vous êtes souvenu.',
'Show the words':'Afficher les mots',
'Tap the words you remembered.':'Touchez les mots dont vous vous êtes souvenu.',
'Your result':'Votre résultat',
'New best!':'Nouveau record !',
'In order of appearance':'Dans l’ordre d’apparition',
'Each dot is a word, in the order it appeared. Misses in the middle are normal: the first and last words are easiest to recall (the serial-position effect, Murdock, 1962).':'Chaque case est un mot, dans l’ordre d’apparition. Les oublis au milieu sont normaux : les premiers et les derniers mots sont les plus faciles à retenir (effet de position sérielle, Murdock, 1962).',
'Remembered':'Retenus',
'Missed':'Oubliés',
'Not on the list':'Absents de la liste',
'Change mode':'Changer de mode',
'Try this next time: link the words into one short, silly story. The sillier the image, the better it sticks.':'À essayer la prochaine fois : reliez les mots dans une courte histoire absurde. Plus l’image est absurde, mieux elle reste.',
'Try this next time: say each word out loud once, then picture it in a place you know well, like your room.':'À essayer la prochaine fois : dites chaque mot à voix haute une fois, puis imaginez-le dans un lieu que vous connaissez bien, comme votre chambre.',
'Try this next time: group the words as they come (home, nature, people). A few groups are easier to hold than 15 loose words.':'À essayer la prochaine fois : regroupez les mots au fur et à mesure (maison, nature, personnes). Quelques groupes se retiennent mieux que 15 mots isolés.',
/* vanishing sentence */
'Read a short passage before it disappears. Then say it in the other language and compare with the translation.':'Lisez un court passage avant qu’il disparaisse. Redites-le dans l’autre langue, puis comparez avec la traduction.','Read a short passage before it disappears, then say it in the other language.':'Lisez un court passage avant qu’il disparaisse, puis redites-le dans l’autre langue.','With a notes pad and a reference translation':'Avec un bloc-notes et une traduction de référence','‹ Settings':'‹ Réglages','How much at once':'Longueur du passage','1 sentence':'1 phrase','2 sentences':'2 phrases','3 sentences':'3 phrases','Hide it now':'Masquer maintenant','Check my answer':'Vérifier ma réponse','Nothing written.':'Rien d’écrit.','What did you keep?':'Qu’avez-vous retenu ?','Tap each idea to mark it: partly or kept.':'Touchez chaque idée pour la marquer : en partie ou retenue.','Partly':'En partie','Kept':'Retenue','Next passage':'Passage suivant','Done':'Terminé','By type of idea':'Par type d’idée','Start again':'Recommencer','Change lesson':'Changer de leçon','Numbers are low-redundancy: context cannot rebuild them. Write each one down the instant you read it, in digits.':'Les nombres sont peu redondants : le contexte ne permet pas de les reconstituer. Notez chacun dès que vous le lisez, en chiffres.','Not kept':'Non retenue','Vanishing':'La phrase','Sentence':'qui s’efface','Vanishing Sentence':'La phrase qui s’efface',
'Words stream in and fade like speech. Keep the ideas, not the words. Say it again in the other language, then compare with the translation.':'Les mots défilent et s’effacent comme à l’oral. Retenez les idées, pas les mots. Redites-le dans l’autre langue, puis comparez avec la traduction.',
'Module':'Module','One sentence':'Une phrase','Two sentences':'Deux phrases','Three sentences':'Trois phrases','French to Arabic':'Français vers arabe','Arabic to French':'Arabe vers français','English to Arabic':'Anglais vers arabe','Arabic to English':'Arabe vers anglais','Candidates’ debate, part 1: Regional security':'Débat des candidats, 1re partie : la sécurité régionale','Reproduce in':'Reproduire en','Other language':'Autre langue','Interpret it':'L’interpréter','Same language':'Même langue','Pure memory':'Mémoire pure',
'Source':'Source','Tools':'Outils','All':'Toutes','French':'Français','English':'Anglais','Arabic':'Arabe','Notes pad':'Bloc-notes','Begin':'Commencer','Back':'Retour',
'Nothing to play':'Rien à jouer','There is no text in that source yet. Pick another one.':'Il n’y a pas encore de texte dans cette source. Choisissez-en une autre.','No lesson text to play with yet.':'Pas encore de texte de cours.',
'Keep the ideas, not the words.':'Retenez les idées, pas les mots.','Press Start when you are ready.':'Appuyez sur Commencer quand vous êtes prêt.','I’m done':'J’ai terminé','Show the translation':'Voir la traduction','Hide the translation':'Masquer la traduction','Reference translation':'Traduction de référence','No reference translation for this passage yet.':'Pas encore de traduction de référence pour ce passage.','Score it':'Noter',
'Tap each idea you carried. Once for partly, twice for fully.':'Touchez chaque idée que vous avez retenue. Une fois pour en partie, deux fois pour entièrement.','Your version':'Votre version',
'Jot down key words':'Notez des mots clés','Flawless.':'Sans faute.','Session complete':'Séance terminée','New best':'Nouveau record',
'Ideas carried':'Idées retenues','Best span':'Meilleur empan','Level':'Niveau','Retention by idea type':'Rétention par type d’idée','Settings':'Réglages','Back to games':'Retour aux jeux',
'Number':'Nombre','Name':'Nom','Link':'Lien','List':'Liste',
'Numbers are low-redundancy: context cannot rebuild them. Write each one down the instant you hear it, in digits.':'Les nombres sont peu redondants : le contexte ne permet pas de les reconstituer. Notez chacun dès que vous l’entendez, en chiffres.',
'Names cannot be deduced from meaning. Note an initial the moment you read one.':'Les noms ne se déduisent pas du sens. Notez une initiale dès que vous en lisez un.',
'Logical links carry the argument. Jot down a word or two for each one instead of a full sentence.':'Les liens logiques portent l’argument. Notez un mot ou deux pour chacun plutôt qu’une phrase entière.',
'Lists overload memory. Note them as a short column and group the items by meaning rather than memorising their order.':'Les énumérations surchargent la mémoire. Notez-les en une courte colonne et regroupez les éléments par sens plutôt que de mémoriser leur ordre.'};
const NAV={Play:'Jouer',Help:'Aide'};
const WD={Mon:'lun.',Tue:'mar.',Wed:'mer.',Thu:'jeu.',Fri:'ven.',Sat:'sam.',Sun:'dim.'},MO={Jan:'janv.',Feb:'févr.',Mar:'mars',Apr:'avr.',May:'mai',Jun:'juin',Jul:'juil.',Aug:'août',Sep:'sept.',Oct:'oct.',Nov:'nov.',Dec:'déc.'};
Object.assign(FR,WD,MO);
const LN={Arabic:'arabe',French:'français',English:'anglais'},cap=s=>s[0].toUpperCase()+s.slice(1),s_=n=>n>1?'s':'';
const TG={number:'nombres',name:'noms',link:'liens',list:'listes'},NX={'Longer passages':'Passages plus longs ensuite.','Shorter passages':'Passages plus courts ensuite.','Same length':'Même longueur ensuite.'};
/* strings that carry numbers or names */
const RX=[
[/^(\d+) terms?$/,(m,n)=>`${n} terme${+n>1?'s':''}`],
[/^(\d+) lessons?$/,(m,n)=>`${n} leçon${+n>1?'s':''}`],
[/^(\d+) of (\d+) done$/,(m,a,b)=>`${a} sur ${b} terminée${+a>1?'s':''}`],
[/^Word (\d+) of (\d+)$/,(m,a,b)=>`Mot ${a} sur ${b}`],
[/^Added: (\d+)$/,(m,n)=>`Ajoutés : ${n}`],
[/^Remove (.+)$/,(m,w)=>`Retirer ${w}`],
[/^Ticked (\d+) of (\d+)$/,(m,a,b)=>`Cochés : ${a} sur ${b}`],
[/^You remembered (\d+) of (\d+)\.$/,(m,a,b)=>`Vous vous souvenez de ${a} mots sur ${b}.`],
[/^Best: (\d+) of (\d+)$/,(m,a,b)=>`Record : ${a} sur ${b}`],
[/^Passage (\d+) of (\d+)$/,(m,a,b)=>`Passage ${a} sur ${b}`],
[/^Show again \((\d) left\)$/,(m,n)=>`Revoir (${n} restant${n>1?'s':''})`],
[/^You kept (\d+)% of the ideas\.$/,(m,n)=>`Vous avez retenu ${n}% des idées.`],
[/^Replay \((\d) left\)$/,(m,n)=>`Rejouer (${n} restant${n>1?'s':''})`],
[/^(\d+) lessons?$/,(m,n)=>`${n} leçon${s_(n)}`],
[/^(\d+) modules?, (\d+) lessons?$/,(m,a,b)=>`${a} module${s_(a)}, ${b} leçon${s_(b)}`],
[/^(\d+) modules?$/,(m,n)=>`${n} module${s_(n)}`],
[/^(\d+) terms? to play with$/,(m,n)=>`${n} terme${s_(n)} à travailler`],
[/^(\d+) terms?\. Best score: (\d+)$/,(m,n,b)=>`${n} terme${s_(n)}. Meilleur score : ${b}`],
[/^(\d+) terms from your lessons\. Best score: (\d+)\.$/,(m,n,b)=>`${n} termes tirés de vos cours. Meilleur score : ${b}.`],
[/^Score (\d+), lives (\S+), streak (\d+)$/,(m,a,b,c)=>`Score ${a}, vies ${b}, série ${c}`],
[/^Score (\d+)(, a new best)?\. Rank: (.+)\.$/,(m,a,b,c)=>`Score ${a}${b?', nouveau record':''}. Rang : ${c}.`],
[/^Lesson (\d+)$/,(m,n)=>`Leçon ${n}`],[/^Part (\d+) of (\d+)$/,(m,a,b)=>`Partie ${a} sur ${b}`],[/^(\d+) parts?(?: · (\d+)\/(\d+) done)?$/,(m,n,k,t)=>`${n} partie${s_(n)}`+(k?` · ${k}/${t} faites`:'')],
[/^Level (\d+)$/,(m,n)=>`Niveau ${n}`],
[/^Repeat chunk: (on|off)$/,(m,x)=>`Répéter le passage : ${x==='on'?'oui':'non'}`],
[/^(Arabic|French|English) into (Arabic|French|English)$/,(m,a,b)=>`${cap(LN[a])} vers ${LN[b]}`],
[/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (\d+) (\w{3})( \d{4})?$/,(m,w,d,mo,y)=>`${WD[w]} ${d} ${MO[mo]||mo}${y||''}`],
[/^Now say it in (Arabic|French|English)\. Write what you would say\.$/,(m,l)=>`Dites-le maintenant en ${LN[l]}. Écrivez ce que vous diriez.`],
[/^Your version in (Arabic|French|English)$/,(m,l)=>`Votre version en ${LN[l]}`],
[/^Best span: (\d+) words\.(?: Weakest so far: (\w+?)s\.)? Six rounds a session, no lives, no clock\.$/,(m,b,w)=>`Meilleur empan : ${b} mots.${w&&TG[w]?` Point faible : ${TG[w]}.`:''} Six manches par séance, sans vies ni chronomètre.`],
[/^(\d+) words, \+(\d+) points\.$/,(m,a,b)=>`${a} mots, +${b} points.`]];

const store={g(){try{return localStorage.getItem('lang')}catch(e){return null}},s(v){try{localStorage.setItem('lang',v)}catch(e){}}};
let lang=store.g()==='fr'?'fr':'en';
const R=new WeakMap(),SKIP='script,style,textarea,[data-notr],body [lang=ar],body [lang=fr]',AT=['placeholder','aria-label','title'];
function tr(s,nav){const k=s.replace(/\s+/g,' ').trim();if(!k)return null;let v=(nav&&NAV[k])||FR[k];
  if(v==null)for(const[r,f]of RX){const m=k.match(r);if(m){v=f(...m);break}}
  if(v==null)return null;v=v.replace(/ ([:;?!»])/g,'\u00a0$1').replace(/« /g,'«\u00a0');return s.replace(s.trim(),()=>v)}
if(typeof document==='undefined'){window.I18N={tr};return}

function text(n){const p=n.parentElement;if(!p||p.closest(SKIP))return;const r=R.get(n);
  if(lang!=='fr'){if(r){if(n.data===r.t)n.data=r.o;R.delete(n)}return}
  if(r&&n.data===r.t)return;const v=tr(n.data,!!p.closest('nav'));
  if(v!=null){R.set(n,{o:n.data,t:v});n.data=v}else if(r)R.delete(n)}
function attrs(e){if(e.closest&&e.closest(SKIP))return;AT.forEach(a=>{const o=e.getAttribute&&e.getAttribute(a);if(o==null)return;const k=R.get(e)||{};const r=k[a];
  if(lang!=='fr'){if(r&&o===r.t){e.setAttribute(a,r.o)}if(r)delete k[a];return}
  if(r&&o===r.t)return;const v=tr(o);if(v!=null){k[a]={o,t:v};R.set(e,k);e.setAttribute(a,v)}else if(r)delete k[a]})}
function walk(root){if(root.nodeType===3)return text(root);if(root.nodeType!==1)return;attrs(root);
  const w=document.createTreeWalker(root,5);let n;while(n=w.nextNode())n.nodeType===3?text(n):attrs(n)}
let tO=null,tF=null;
function title(){if(lang==='fr'){if(document.title===tF)return;const v=document.title.split(' | ').map(x=>{const t=tr(x);return t==null?x:t}).join(' | ');tO=document.title;tF=v;document.title=v}
  else if(tF&&document.title===tF){document.title=tO;tF=tO=null}}
const ob=new MutationObserver(rs=>{ob.disconnect();rs.forEach(r=>{if(r.type==='childList')r.addedNodes.forEach(walk);else if(r.type==='characterData')text(r.target);else attrs(r.target)});title();go()});
const go=()=>ob.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT});
new MutationObserver(()=>title()).observe(document.querySelector('title'),{childList:true});

/* the visible toggle */
const st=document.createElement('style');
st.textContent='.lang{display:inline-flex;order:3;flex:none;padding:3px;border-radius:999px;border:1px solid var(--line);background:var(--bg)}.lang button{min-width:44px;min-height:38px;border:0;border-radius:999px;background:none;color:var(--mut);font:700 .85rem var(--ui);letter-spacing:.04em;cursor:pointer}.lang button:hover{color:var(--ink)}.lang button[aria-pressed=true]{background:var(--ink);color:var(--bg)}.lang button:focus-visible{outline:2px solid currentColor;outline-offset:2px}@media(max-width:560px){.lang{order:1;margin-inline-start:auto}nav{order:2}}';
document.head.appendChild(st);
const box=document.createElement('div');box.className='lang';box.setAttribute('role','group');box.setAttribute('data-notr','');
box.innerHTML='<button type="button" data-l="en" lang="en" aria-label="English">EN</button><button type="button" data-l="fr" lang="fr" aria-label="Français">FR</button>';
document.querySelector('.top .in').appendChild(box);
function set(l){lang=l;store.s(l);document.documentElement.lang=l;box.setAttribute('aria-label',l==='fr'?'Langue':'Language');
  box.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.l===l)));ob.disconnect();walk(document.body);title();go()}
box.onclick=e=>{const b=e.target.closest('[data-l]');if(b&&b.dataset.l!==lang)set(b.dataset.l)};
set(lang);window.I18N={tr,set};
})();
