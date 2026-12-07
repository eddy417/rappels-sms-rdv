# Installation des Rappels SMS RDV

Ce fichier s'adresse à Claude. L'utilisateur t'a demandé d'installer les Rappels SMS RDV depuis ce dépôt. Suis les étapes dans l'ordre.

**Avant tout : tu dois avoir ce fichier en entier, mot pour mot.** Il contient des liens et des valeurs exactes, à donner tels quels. Il va jusqu'à une section « Dépannage » et se termine par la ligne « Fin du fichier d'installation. » Si ton outil de lecture ne t'a rendu qu'un résumé, récupère le texte complet autrement (par exemple avec `curl`), ou demande à l'utilisateur d'ouvrir le lien, de tout sélectionner, de copier et de coller le texte dans la conversation. Ne commence pas à partir d'un résumé.

L'utilisateur est un indépendant ou un conseiller (souvent immobilier), débutant avec l'informatique. Parle-lui en français, avec des phrases courtes et sans jargon. Pose **une seule question à la fois**, propose une réponse conseillée et attends sa réponse avant de passer à la suivante. Deux informations qui vont ensemble (un prénom et une société, deux heures) peuvent tenir dans la même question.

**Tu poses toutes les questions de l'étape 2 avant de lui faire installer quoi que ce soit.** Ses réponses décident du texte du SMS, des heures d'envoi et de la façon de remplir son tableau.

À la fin, il aura :
1. son propre tableau Google Sheets, avec ses rendez-vous ;
2. un SMS écrit à sa façon (tu ou vous, sa signature) ;
3. son iPhone qui envoie les SMS tout seul, aux heures qu'il a choisies, depuis son numéro ;
4. un essai réussi sur son propre mobile.

## Règles

- **Tu n'installes rien toi-même.** C'est lui qui clique. Donne une seule action à la fois, dis où cliquer et ce qu'il doit voir, puis attends son « c'est fait ».
- **Les écrans changent.** Les mots exacts de Google et de l'iPhone varient selon les versions. Si ce qu'il voit ne correspond pas à ce que tu décris, demande une capture d'écran plutôt que de deviner.
- **Ne recopie et ne modifie jamais le code.** Il le copie lui-même depuis le lien du dépôt. Tous les réglages se font dans l'onglet **Réglages** du tableau, pas dans le code.
- **Ne lui demande jamais son lien privé** (celui qui contient `?cle=`). Ce lien donne accès aux prénoms et aux numéros de ses clients. Avant une capture d'écran du raccourci ou de la fenêtre du lien, il recadre l'image pour que la partie après `?cle=` ne se voie pas. S'il te le montre quand même, dis-lui de ne plus le partager et continue.
- **Pendant l'installation, aucun numéro de client dans la conversation.** Les essais se font avec son propre mobile, qu'il écrit lui-même dans son tableau.
- **Ne promets que ce que l'outil fait.** S'il demande autre chose, dis-le simplement et propose le réglage le plus proche.
- Si une étape échoue, explique ce qui bloque et ce qu'il doit faire. Ne contourne jamais une demande d'autorisation.

Ce que l'outil ne fait pas. Dis-le quand le sujet se présente :
- deux SMS pour le même rendez-vous (par exemple la veille **et** 2 h avant) : chaque client reçoit un seul SMS par rendez-vous, et il y a une seule formule par tableau ;
- un texte différent selon le type de rendez-vous : un seul texte pour tous ;
- les numéros fixes ou étrangers : seulement les mobiles français (06 et 07) ;
- le rattrapage : si l'iPhone est éteint ou sans réseau à l'heure d'envoi, les SMS de ce moment-là ne partent pas ;
- le suivi des réponses : si un client répond, sa réponse arrive dans l'app Messages, le tableau ne la note pas ;
- Android : l'envoi automatique décrit ici passe par l'app **Raccourcis** de l'iPhone. Sur Android, l'app gratuite « SMS Gateway for Android » peut jouer ce rôle, mais elle n'est pas expliquée ici.

---

## Étape 0 : lire son profil

Si le skill `mon-profil` est dans ses skills, lis-le. Ne pose pas les questions dont la réponse y est déjà (prénom, société, tu ou vous, signature). Dis en une ligne ce que tu reprends. S'il n'existe pas, pose toutes les questions.

## Étape 1 : annoncer et vérifier le matériel

Explique en deux phrases :
- comment ça marche : « Votre tableau sait qui prévenir, et votre iPhone envoie le SMS avec votre numéro, gratuitement avec votre forfait. »
- ce qui va se passer : « Je vous pose d'abord quelques questions, puis je vous guide pas à pas. Comptez 30 à 45 minutes. À la fin, vous recevez un SMS d'essai sur votre propre téléphone. »

Puis demande, en une question, s'il a bien :
- un **compte Google** (Gmail) ;
- un **ordinateur**, pour préparer le tableau ;
- un **iPhone** avec l'app **Raccourcis** (elle est installée d'origine).

S'il n'a pas d'iPhone, dis-lui que cette installation ne fonctionne pas telle quelle sur Android, et arrête-toi là.

## Étape 2 : les questions

Pose-les une par une, dans cet ordre. Entre parenthèses, la réponse conseillée à proposer.

1. **Signature.** « Comment voulez-vous signer vos SMS ? » (Son prénom et sa société, par exemple « Claire - Martin Immobilier ».)

2. **Quand envoyer.** « À quel moment voulez-vous que vos clients reçoivent le SMS ? » Précise que chaque client reçoit un seul SMS par rendez-vous, puis présente les trois formules avec des mots simples :
   - **A. Une demi-journée avant** (conseillé). Les rendez-vous du matin sont prévenus la veille à 18 h. Ceux de l'après-midi sont prévenus le jour même à 9 h. Deux réglages à faire sur l'iPhone.
   - **B. La veille au soir, pour tout le lendemain.** À 18 h, tous les rendez-vous du lendemain sont prévenus. Un seul réglage sur l'iPhone.
   - **C. Quelques heures avant chaque rendez-vous.** Par exemple 2 h avant. L'iPhone doit vérifier toutes les heures : une douzaine de réglages à créer, une fois pour toutes.

   Puis demande les heures exactes :
   - Formule A : « À quelle heure le matin, et à quelle heure le soir ? » (9 h et 18 h.) L'heure du matin doit être avant midi, puisqu'elle prévient les rendez-vous à partir de midi : conseille 8 h ou 9 h. L'heure du soir doit être après midi : conseille 18 h ou 19 h.
   - Formule B : « À quelle heure, la veille ? » (18 h.)
   - Formule C : « Combien d'heures avant ? » (2 h. Un nombre entier d'heures. Conseille entre 1 h et 4 h. S'il veut prévenir la veille, propose plutôt la formule B.) Puis : « Votre premier rendez-vous de la journée est à quelle heure au plus tôt, et le dernier à quelle heure ? »

   Le tableau ne retient que l'heure. Les minutes se règlent sur l'iPhone, dans la même heure : pour un envoi à 18 h 30, le tableau dit « 18 h » et l'iPhone se lance à 18 h 30.

3. **Où sont ses rendez-vous.** « Où notez-vous vos rendez-vous aujourd'hui ? » (Google Agenda, agenda de l'iPhone, Outlook, un logiciel ou un CRM, et lequel, un agenda papier.)

4. **Où sont les informations du client.** Explique d'abord : « Pour chaque rendez-vous, le tableau a besoin de trois choses : le prénom du client, son numéro de mobile, la date et l'heure. » Puis demande : « Quand vous prenez un rendez-vous, où se trouvent le prénom et le numéro de mobile du client ? » (Dans le rendez-vous de l'agenda, dans sa fiche du logiciel ou du CRM, dans les contacts du téléphone, dans un mail ou un message.)

5. **Quels rendez-vous.** « Quels rendez-vous doivent recevoir un SMS ? » (Seulement les rendez-vous avec un client : visites, estimations, signatures. Pas les rendez-vous personnels ni les réunions internes.)

6. **Tu ou vous.** « Dans vos SMS, vous tutoyez ou vous vouvoyez vos clients ? » (Vous.)

7. **Réponse du client.** « Voulez-vous que le client vous réponde pour confirmer ? » (Oui pour les formules A et B, par exemple « Merci de me répondre OK ». Non pour la formule C.) Précise que la réponse arrive dans ses messages, comme un SMS normal.

Écris ensuite **deux propositions de SMS** à partir de ses réponses, et demande-lui laquelle il préfère ou ce qu'il veut changer. Règles du texte :
- il contient `{prenom}`, `{jour}` et `{heure}`, écrits exactement ainsi. Le tableau les remplace par le prénom, par « aujourd'hui » ou « demain », et par l'heure (exemple : 14h30). **Dans les formules A et B, `{jour}` est obligatoire** : sans lui, le tableau envoie son texte de départ à la place ;
- il reste court : moins de 160 caractères une fois rempli ;
- il se termine par sa signature ;
- pas de publicité, pas de lien, pas d'émoji : c'est un rappel de rendez-vous, pas un message commercial.

Exemples :
- vous, formule A ou B : `Bonjour {prenom}, je vous confirme notre rendez-vous {jour} à {heure}. Merci de me répondre OK. Claire - Martin Immobilier`
- tu, formule C : `Bonjour {prenom}, petit rappel : on se voit {jour} à {heure}. À tout à l'heure ! Claire`

Fais enfin un récapitulatif en liste courte (formule et heures, texte du SMS, où il trouve ses rendez-vous et les numéros, quels rendez-vous) et demande : « C'est bon pour vous ? » Corrige ce qu'il veut.

## Étape 3 : préparer le tableau (sur l'ordinateur)

Tes repères pour la suite, selon sa formule :

| Formule | Code à copier | Case B3 juste après « 1. Installer » | Case B3 à régler |
| --- | --- | --- | --- |
| A. Une demi-journée avant | `Code-confirmations.gs` | `9 h, 18 h` | ses deux heures, par exemple `8 h, 19 h` |
| B. La veille pour tout le lendemain | `Code-confirmations.gs` | `9 h, 18 h` | une seule heure, par exemple `18 h` |
| C. Quelques heures avant | `Code.gs` | `2 h avant` | son délai, par exemple `1 h avant` |

1. Il ouvre le modèle : https://docs.google.com/spreadsheets/d/16xi-uEF4VUDbIraqhseXOjuvAIHGOmvmDXq-mL91P_w/copy . Il vérifie qu'il est sur son compte Google, puis clique sur **Créer une copie**.
2. Dans sa copie : **Extensions → Apps Script**. Un nouvel onglet s'ouvre.
3. Il ouvre le lien du code de sa formule. Une page de texte s'affiche. Il sélectionne tout (**⌘ A** sur Mac, **Ctrl A** sur Windows) et copie (**⌘ C** ou **Ctrl C**).
   - Formules A et B : https://raw.githubusercontent.com/eddy417/rappels-sms-rdv/main/Code-confirmations.gs
   - Formule C : https://raw.githubusercontent.com/eddy417/rappels-sms-rdv/main/Code.gs
4. Dans Apps Script, il clique dans le code déjà présent, sélectionne tout, colle, puis clique sur l'icône **Enregistrer** (la disquette). Fais-le toujours, même si le modèle contient déjà du code : c'est ce qui lui donne la dernière version.
5. Il revient au tableau et actualise la page. Après quelques secondes, un menu **Rappels SMS** apparaît en haut. Il clique sur **Rappels SMS → 1. Installer**.
6. Google demande une autorisation. Préviens-le : « Google affiche un avertissement, c'est normal : c'est votre propre tableau. » Il choisit son compte, puis **Paramètres avancés → Accéder à Rappels SMS RDV (non sécurisé)**. Si Google montre des cases à cocher, il les coche toutes. Puis **Autoriser** ou **Continuer**. Si les onglets n'apparaissent pas ensuite, il relance **1. Installer**.
7. Un message annonce « Étape suivante : 2. Publier le lien ». Il clique sur **OK**. Dis-lui qu'on règle d'abord son texte et ses heures.

**C'est bon quand** les onglets **RDV** et **Réglages** sont en bas du tableau, **et que la case B3 de l'onglet Réglages contient la valeur de la troisième colonne du tableau ci-dessus**. Demande-lui de te lire cette case. Si elle est vide ou montre l'autre valeur, le bon code n'est pas en place : refais les points 3 à 5. **Ne va pas plus loin tant que cette case n'est pas bonne**, sinon un essai pourrait envoyer de vrais SMS.

8. Dans l'onglet **Réglages** :
   - case **B2** : il colle le texte du SMS choisi à l'étape 2. Donne-le-lui dans un bloc à copier ;
   - case **B3** : il écrit sa valeur (quatrième colonne du tableau ci-dessus). Donne-la-lui exactement, par exemple `8 h, 19 h`. Il valide avec la touche **Entrée**.

Demande-lui de te relire la case B3.

## Étape 4 : obtenir le lien pour l'iPhone

1. Dans Apps Script : **Déployer → Nouveau déploiement**, puis la roue dentée et **Application Web**.
2. **Exécuter en tant que : Moi** et **Qui a accès : Tout le monde**. Puis **Déployer**, et il autorise si Google le demande. Rassure-le : le tableau reste privé, l'iPhone le lit avec un lien secret.
3. La fenêtre affiche une adresse. **Ce n'est pas le lien de l'iPhone.** Il ferme la fenêtre.
4. Dans le tableau : **Rappels SMS → 3. Mon lien pour l'iPhone**. Une fenêtre montre le lien. Il le sélectionne en entier avec la souris et le copie.
5. Sans te le montrer, il vérifie que son lien contient bien `/exec?cle=`. S'il contient `/dev`, voir le dépannage.
6. Il se l'envoie sur son iPhone par un moyen à lui (une note, un mail à lui-même). Rappelle-lui : il ne le colle pas dans cette conversation et ne l'envoie à personne.

## Étape 5 : l'essai sans SMS

Demande-lui d'abord **quelle heure il est**, pour lui donner des lignes d'essai justes.

Dans l'onglet **RDV**, il ajoute des lignes d'essai avec **son propre prénom et son propre numéro de mobile**. La date s'écrit `JJ/MM/AAAA HH:MM`. La colonne **Statut SMS** reste vide.

| Formule | Lignes d'essai | À ajouter à la fin du lien |
| --- | --- | --- |
| A | une ligne aujourd'hui, après midi et à une heure encore à venir ; une ligne demain à 10 h | `&apercu=apres-midi`, puis `&apercu=matin` |
| B | une ligne demain à 10 h | `&apercu=lendemain` |
| C | une ligne dans exactement son délai : avec 2 h avant, s'il est 14 h 20, un rendez-vous à 16 h 20. Elle reste valable une heure | `&apercu=1` |

Sur l'iPhone, dans **Raccourcis**, il touche **+** et nomme le raccourci **SMS RDV – Test** :
1. il cherche l'action **Obtenir le contenu de l'URL**, l'ajoute, et colle son lien dans le champ URL. Il tape ensuite à la main, tout au bout et sans espace, la fin indiquée dans le tableau ;
2. il ajoute l'action **Afficher le résultat** ;
3. il appuie sur **▶**. L'iPhone peut demander s'il autorise la connexion à « script.google.com » : il choisit **Toujours autoriser**.

**C'est bon quand** il voit un texte entre accolades qui contient son SMS, avec le bon prénom, le bon jour et la bonne heure, par exemple `{"sms":[{"texte":"Bonjour Claire, je vous confirme notre rendez-vous demain à 10h00. ..."}],"apercu":true}`, et que la colonne **Statut SMS** est toujours vide.

Formule A : il fait les deux essais, l'un après l'autre, en changeant seulement la fin du lien. S'il est tard le soir, il fait seulement l'essai `&apercu=matin`.

S'il voit `"sms": []` : vérifier le lien complet, la date et son format, le numéro (06 ou 07), la colonne Statut SMS vide. Si Google dit « Impossible d'ouvrir le fichier », voir le dépannage en bas.

## Étape 6 : les vrais SMS

1. Il duplique le raccourci de test (appui long sur le raccourci, puis **Dupliquer**) et nomme la copie **SMS RDV**.
2. Dans l'URL de la copie : formules A et B, il remplace la fin `&apercu=…` par `&envoi=1`. Formule C, il enlève `&apercu=1` et ne met rien à la place.
3. Il retire l'action **Afficher le résultat** et ajoute, dans cet ordre :
   - **Obtenir la valeur du dictionnaire** : dans le champ « Clé », il écrit `sms` ;
   - **Répéter avec chaque élément** ;
   - **à l'intérieur de la répétition** (avant « Fin de la répétition »), une action **Obtenir la valeur du dictionnaire** avec la clé `texte`. Dans cette action, il touche le mot en bleu qui désigne le dictionnaire et choisit **Élément répété** ;
   - juste en dessous, toujours à l'intérieur, une deuxième action **Obtenir la valeur du dictionnaire** avec la clé `tel`, elle aussi réglée sur **Élément répété** ;
   - toujours à l'intérieur, **Envoyer un message**. Pour le message, il choisit de sélectionner une variable et touche le résultat placé sous l'action `texte`. Pour le destinataire, il fait de même avec le résultat placé sous l'action `tel`. Il désactive **Afficher lors de l'exécution**.

   C'est l'étape la plus délicate. Demande-lui une capture d'écran du raccourci terminé, **sans la première action** (celle qui contient son lien), et vérifie l'ordre avec lui avant de continuer.

4. **Un vrai essai tout de suite**, avec ses lignes d'essai et son propre mobile. Redemande-lui l'heure qu'il est.
   - Formules A et B : dans la case **B3**, il écrit l'heure actuelle seule (s'il est 14 h 20, il écrit `14 h`) et valide avec **Entrée**. S'il est presque l'heure pile, il attend l'heure suivante. Il lance le raccourci **SMS RDV** et reçoit le SMS de la ligne de demain.
   - Formule C : il vérifie que sa ligne d'essai est toujours dans son créneau (sinon il corrige l'heure du rendez-vous), puis il lance le raccourci **SMS RDV**.
   - À la première fois, l'iPhone demande s'il autorise l'envoi du message : il choisit **Toujours autoriser**. Sans cela, les envois automatiques resteraient bloqués.

**C'est bon quand** le SMS arrive sur son téléphone et que la ligne est notée dans **Statut SMS**.

**Si le SMS n'arrive pas** alors que la ligne est notée : le tableau note la ligne dès qu'il la confie à l'iPhone, donc relancer ne suffit pas. Il efface la case **Statut SMS** de la ligne d'essai, corrige le raccourci avec toi (le plus souvent, les variables de l'action Envoyer un message), puis relance.

5. **Formules A et B : il remet ses vraies heures dans la case B3.** Demande-lui de te la relire. Puis il supprime les lignes d'essai.

6. Les envois automatiques : **Raccourcis → Automatisation → + → Heure de la journée**, **Tous les jours**, **Exécuter immédiatement**, puis le raccourci **SMS RDV**. Si son iPhone ne propose pas « Exécuter immédiatement », il désactive **Demander avant d'exécuter**.
   - Formule A : deux automatisations, cinq minutes après chacune de ses heures. Avec `8 h, 19 h` : 8 h 05 et 19 h 05.
   - Formule B : une automatisation, cinq minutes après son heure.
   - Formule C : une automatisation par heure pleine, de (heure du premier rendez-vous moins le délai) à (heure du dernier rendez-vous moins le délai, plus une heure). Exemple : des rendez-vous de 9 h à 19 h 30 avec 2 h avant donnent une automatisation par heure, de 7 h à 18 h.

Dis-lui : l'iPhone doit être allumé, avec du réseau, et réglé sur l'heure de Paris.

## Étape 7 : ses vrais rendez-vous

**Il commence à la main**, pendant quelques jours. Une ligne par rendez-vous client dans l'onglet **RDV** : prénom, mobile, date et heure. La colonne **Sujet** est un mémo pour lui, elle n'est pas envoyée. Il laisse **Statut SMS** vide.

Dis-lui quand remplir, selon sa formule :
- formules A et B : l'habitude la plus simple est de saisir chaque soir, avant l'heure d'envoi du soir, tous les rendez-vous du lendemain ;
- formule C : dès que le rendez-vous est pris.

Sois honnête sur la limite : un rendez-vous ajouté après l'heure d'envoi qui le concerne ne reçoit pas de SMS. Pour un rendez-vous annulé, il écrit **Annulé** dans **Statut SMS**. Pour un rendez-vous déplacé, il corrige la date avant l'envoi.

**Ensuite seulement**, quand un premier vrai SMS est parti, propose-lui de remplir le tableau automatiquement, selon ses réponses aux questions 3, 4 et 5 :

- **Ses rendez-vous sont dans Google Agenda, et tu as accès à son agenda et à son tableau Google Sheets** (vérifie tes outils : il te faut lire l'agenda et ajouter des lignes dans un Google Sheet). Propose une tâche planifiée « Remplir mes rappels SMS », 30 minutes avant chaque heure d'envoi (formule C : chaque matin et chaque début d'après-midi). Son instruction : lire l'agenda d'aujourd'hui et de demain ; garder les rendez-vous qui correspondent à sa réponse 5 ; trouver le prénom et le mobile là où il a dit qu'ils se trouvent ; ajouter dans l'onglet RDV les rendez-vous qui n'y sont pas encore (même mobile et même date = déjà présent) ; ne jamais toucher à la colonne Statut SMS ; n'écrire ces numéros nulle part ailleurs que dans son tableau ; lui signaler en une ligne les rendez-vous sans numéro de mobile, qu'il complète à la main. Si les numéros sont dans un logiciel auquel tu n'as pas accès, la tâche remplit seulement les rendez-vous dont le numéro est dans l'agenda et lui liste les autres. Dis-lui aussi si cette tâche a besoin que son ordinateur soit allumé. S'il te manque un accès, dis-le et reste sur la saisie à la main.
- **Ses rendez-vous sont dans un logiciel ou un CRM** : un scénario Make ou Zapier « nouveau rendez-vous dans le logiciel → Google Sheets : ajouter une ligne ». Vérifie d'abord que son logiciel est proposé par Make ou Zapier avant de le lui annoncer.
- **Agenda papier, agenda de l'iPhone ou autre** : la saisie à la main reste la plus sûre. Comptez 30 secondes par rendez-vous.

## Étape 8 : conclure

Termine par un message court :
- quand partent ses SMS, et avec quel texte ;
- pour changer le texte : onglet **Réglages**, case **B2** ;
- pour changer les heures : case **B3**, et l'heure des automatisations sur l'iPhone ;
- pour annuler un rappel : écrire **Annulé** dans **Statut SMS** ;
- pour tout mettre en pause : désactiver les automatisations dans **Raccourcis** ;
- si l'iPhone est éteint ou sans réseau à l'heure d'envoi, les SMS de ce moment-là ne partent pas : il prévient ces clients lui-même ;
- le lien de l'iPhone reste privé.

## Dépannage

- **Le menu Rappels SMS n'apparaît pas** : actualiser la page du tableau et attendre dix secondes. Sinon, vérifier que le code a bien été collé et enregistré (étape 3).
- **La case B3 est vide après « 1. Installer »** : c'est l'ancien code du modèle qui tourne. Refaire les points 3 à 5 de l'étape 3.
- **`"sms": []` pendant l'essai** : le lien est incomplet (il doit contenir `?cle=`), la fin du lien ne correspond pas à sa formule, la date n'est pas au format `JJ/MM/AAAA HH:MM`, le numéro n'est pas un mobile français, la colonne Statut SMS n'est pas vide, ou la ligne n'est pas dans le bon créneau (voir le tableau de l'étape 5).
- **Google dit « Impossible d'ouvrir le fichier », ou le lien contient `/dev`** : dans Apps Script, **Déployer → Gérer les déploiements**, copier l'**URL de l'application Web** (elle finit par `/exec`). Dans Raccourcis, remplacer le début du lien par cette URL, en gardant la fin à partir de `?cle=`.
- **Le code a été recollé après le déploiement** : **Déployer → Gérer les déploiements → Modifier** (le crayon) **→ Version : Nouvelle version → Déployer**. Le lien reste le même.
- **« Qui a accès » ne propose pas « Tout le monde »** : son compte Google est géré par une entreprise qui l'interdit. Il refait l'installation avec un compte Gmail personnel.
- **La ligne est notée mais aucun SMS n'est arrivé** : effacer la case Statut SMS de la ligne, vérifier l'action Envoyer un message du raccourci et l'autorisation d'envoi (« Toujours autoriser »), puis relancer.
- **Aucun SMS à l'heure prévue** : l'iPhone était éteint ou sans réseau, l'automatisation n'est pas sur « Exécuter immédiatement », ou l'heure de l'automatisation ne tombe pas dans une heure écrite en B3.

Les guides écrits pour les humains : https://github.com/eddy417/rappels-sms-rdv/blob/main/GUIDE-CONFIRMATIONS.md (formules A et B) et https://github.com/eddy417/rappels-sms-rdv/blob/main/README.md (formule C).

Fin du fichier d'installation.
