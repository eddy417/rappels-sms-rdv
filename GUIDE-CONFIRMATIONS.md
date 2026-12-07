# Confirmer vos rendez-vous par SMS avec votre iPhone

Vous écrivez vos rendez-vous dans un tableau Google Sheets. Votre iPhone lit ce tableau et envoie les confirmations depuis votre numéro. Vous allez commencer avec deux faux rendez-vous pour voir exactement ce qui se passe.

| Heure d’envoi (Paris) | Rendez-vous concernés |
| --- | --- |
| 9 h | Aujourd’hui, à partir de midi |
| 18 h | Demain, avant midi |

Un rendez-vous à midi pile fait partie de l’après-midi. Prévoyez un compte Google, un ordinateur pour le tableau et un iPhone avec l’app **Raccourcis**.

Vous préférez être guidé ? Claude peut vous poser les questions utiles (vos heures, votre texte, tu ou vous) puis vous accompagner clic par clic : le message à lui envoyer est dans le [README](README.md).

## 1. Préparer votre tableau sur l’ordinateur

1. [Ouvrez le modèle Google Sheets](https://docs.google.com/spreadsheets/d/16xi-uEF4VUDbIraqhseXOjuvAIHGOmvmDXq-mL91P_w/copy). Vérifiez que vous utilisez votre compte Google, puis cliquez sur **Créer une copie**.
2. Dans votre copie, allez dans **Extensions → Apps Script**. Un nouvel onglet s’ouvre.
3. Ouvrez le [code des confirmations](Code-confirmations.gs) et cliquez sur le bouton **Copier** du fichier. Revenez dans Apps Script. Cliquez dans le code de **Code.gs**, sélectionnez tout avec **⌘ A** sur Mac ou **Ctrl A** sur Windows, puis collez le code copié. Cliquez sur l’icône **Enregistrer**. Le modèle livré utilise le rappel à 2 h au départ. Ce remplacement installe les confirmations à 9 h et 18 h.
4. Revenez au tableau et actualisez la page. Cliquez sur **Rappels SMS → 1. Installer**. Si Google demande une autorisation, vérifiez que vous êtes dans votre copie et utilisez le même compte Google. Relancez **1. Installer** si les onglets n’apparaissent pas après avoir autorisé.

**Vous y êtes quand** les onglets **RDV** et **Réglages** apparaissent en bas du tableau.

## 2. Récupérer le lien pour l’iPhone

1. Dans Apps Script, cliquez sur **Déployer → Nouveau déploiement**, puis sur la roue dentée et sur **Application Web**.
2. Choisissez **Exécuter en tant que : Moi** et **Qui a accès : Tout le monde**. Cliquez sur **Déployer** et suivez la demande d’autorisation si elle apparaît. Le tableau reste privé. L’iPhone utilise un lien avec une clé privée pour lire les confirmations.
3. Dans le tableau, cliquez sur **Rappels SMS → 3. Mon lien pour l’iPhone**. Copiez le lien complet. Collez-le uniquement dans votre raccourci.

Si votre copie est déjà publiée, mettez le même déploiement à jour dans **Déployer → Gérer les déploiements → Modifier → Nouvelle version → Déployer**. Vous gardez ainsi le même lien.

## 3. Créer le raccourci de test

Sur l’iPhone, ouvrez **Raccourcis**, touchez **+** et nommez le raccourci **Confirmations SMS – Test**. Sur Mac, les étapes sont les mêmes dans l’app **Raccourcis**.

1. Cherchez et ajoutez **Obtenir le contenu de l’URL**. Touchez le champ bleu **URL**, puis collez votre lien privé.
2. Ajoutez **Afficher le résultat** ou **Afficher le contenu**, selon le nom proposé sur votre appareil. Choisissez la sortie **Contenu de l’URL** si elle n’apparaît pas déjà dans cette deuxième action.

**Vous y êtes quand** le raccourci a deux actions : la première lit le lien et la deuxième affiche ce qu’il renvoie. Il peut maintenant faire un test sans envoyer de SMS.

## 4. Faire les deux essais sans SMS

Dans l’onglet **RDV**, remplissez deux lignes. Utilisez votre propre numéro de mobile français dans les deux et laissez **Statut SMS** vide. Dans **Date et heure RDV**, saisissez la date du calendrier et l’heure, par exemple au format `JJ/MM/AAAA HH:MM`.

| Prénom | Date et heure RDV | Sujet |
| --- | --- | --- |
| Test après-midi | Aujourd’hui à 14 h, ou une heure après midi encore à venir | Essai 9 h |
| Test matin | Demain à 10 h | Essai 18 h |

Si la journée est déjà terminée, faites le test de l’après-midi le lendemain.

1. **Essai de 9 h.** À la toute fin de votre lien privé dans Raccourcis, ajoutez `&apercu=apres-midi`. Appuyez sur **▶**. Dans le résultat, cherchez la phrase de confirmation avec « aujourd’hui » et l’heure de votre ligne **Test après-midi**.
2. **Essai de 18 h.** Dans cette même URL, remplacez uniquement `&apercu=apres-midi` par `&apercu=matin`. Appuyez sur **▶**. Cherchez la phrase avec « demain à 10h00 ».

**Le test est réussi quand** vous voyez le bon texte pour chaque essai et que **Statut SMS** est toujours vide. Si vous voyez `"sms": []`, vérifiez le lien complet, l’heure, la date, le numéro et la colonne **Statut SMS**.

## 5. Passer aux SMS réels

1. Dans Raccourcis, dupliquez le raccourci de test et nommez la copie **Confirmations SMS**. Dans l’URL de cette copie, remplacez la fin `&apercu=matin` ou `&apercu=apres-midi` par `&envoi=1`.
2. Dans cette copie, retirez l’action **Afficher**. Ajoutez **Obtenir la valeur du dictionnaire** avec la clé `sms` et le contenu de l’URL en entrée. Le dictionnaire est la réponse du tableau. La clé `sms` sert à prendre la liste des messages.
3. Ajoutez **Répéter avec chaque élément** sur cette liste. À l’intérieur de la répétition, ajoutez deux actions **Obtenir la valeur du dictionnaire**. Pour chacune, choisissez **Élément répété** comme entrée. Utilisez la clé `texte` dans l’une et `tel` dans l’autre.
4. Toujours dans la répétition, ajoutez **Envoyer un message**. Choisissez le résultat de `texte` comme message et celui de `tel` comme destinataire. Désactivez **Afficher lors de l’exécution** si ce réglage est proposé.
5. Sur l’iPhone, ouvrez **Raccourcis → Automatisation → + → Heure de la journée**. Choisissez **9 h**, **Tous les jours** et **Exécuter immédiatement**, puis sélectionnez **Confirmations SMS**. Refaites la même chose à **18 h**. Vérifiez que l’iPhone est réglé sur l’heure de Paris.

Commencez avec les deux lignes de test et votre propre mobile. Le premier SMS reçu valide l’envoi. Le statut **Transmis au raccourci** indique que le tableau a confié le message à l’iPhone. La réception se vérifie dans Messages. Retirez les lignes de test quand vous avez fini.

## 6. Utiliser vos vrais rendez-vous

Pour commencer, ajoutez-les à la main dans **RDV**. Avant l’heure d’envoi, vérifiez le numéro et corrigez les rendez-vous déplacés. Pour empêcher un envoi après une annulation, écrivez **Annulé** dans **Statut SMS**. Vous pourrez ensuite connecter votre agenda ou votre CRM pour remplir le tableau automatiquement.

## Changer le texte ou les heures d’envoi

Tout se règle dans l’onglet **Réglages**, sans toucher au code.

- **Le texte du SMS** est dans la case **B2**. Gardez `{prenom}`, `{jour}` et `{heure}` : ils sont remplacés par le prénom, par « aujourd’hui » ou « demain », et par l’heure.
- **Les heures d’envoi** sont dans la case **B3** : `9 h, 18 h` au départ. Pour d’autres heures, écrivez par exemple `8 h, 19 h`. La première heure prévient les rendez-vous du jour à partir de midi, la seconde ceux du lendemain avant midi.
- **Un seul envoi la veille** : écrivez une seule heure, par exemple `18 h`. Tous les rendez-vous du lendemain sont alors prévenus à 18 h. Pour l’essai sans SMS, la fin du lien devient `&apercu=lendemain`.

Mettez les automatisations de l’iPhone aux mêmes heures. Les minutes sont libres : avec `18 h` dans le tableau, l’iPhone peut se lancer à 18 h 30.

Si la case B3 est absente, votre copie utilise une ancienne version du code. Refaites les points 3 et 4 de l’étape 1, puis mettez le déploiement à jour comme indiqué à la fin de l’étape 2.


## Si Google dit « Impossible d’ouvrir le fichier »

1. Sur l’ordinateur, ouvrez **Extensions → Apps Script → Déployer → Gérer les déploiements**. Sélectionnez le déploiement actif, puis copiez l’**URL de l’application Web**. Elle doit se terminer par `/exec`.
2. Dans **Rappels SMS → 3. Mon lien pour l’iPhone**, repérez la fin du lien à partir de `?cle=`. Gardez cette fin, avec la clé qui la suit.
3. Dans Raccourcis, collez l’URL copiée dans Apps Script et ajoutez à sa suite la partie `?cle=…` de votre lien privé. Relancez l’un des aperçus de l’étape 4.
