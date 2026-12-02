# Rappels SMS RDV

**Vous débutez et souhaitez envoyer les confirmations à 9 h et 18 h ?** [Suivez le guide pas à pas](GUIDE-CONFIRMATIONS.md).

Envoie automatiquement un SMS de rappel **environ 2 h avant chaque rendez-vous**, **depuis votre propre numéro de téléphone**, quel que soit votre CRM.

- Le CRM sert seulement à fournir les numéros : il remplit un Google Sheet.
- Le Google Sheet sait qui prévenir et prépare le texte.
- Votre iPhone envoie le SMS avec votre numéro, gratuitement (votre forfait).

Créé par [Ariane Academy](https://www.ariane-academy.com).

## Installer en 1 clic

👉 **[Créer ma copie du Google Sheet](https://docs.google.com/spreadsheets/d/16xi-uEF4VUDbIraqhseXOjuvAIHGOmvmDXq-mL91P_w/copy)**

Cliquez sur « Créer une copie ». Le script est copié avec le fichier.

## Mise en route (15 min)

### 1. Installer
Dans votre copie, menu **Rappels SMS > 1. Installer**. Google demande une autorisation : choisissez votre compte, puis « Paramètres avancés » > « Accéder à Rappels SMS RDV » > « Autoriser » (c'est votre propre script, l'avertissement est normal).

Cela crée l'onglet **RDV** et l'onglet **Réglages**, où vous écrivez le texte de votre SMS (case B2). `{prenom}` et `{heure}` sont remplacés automatiquement.

### 2. Publier le lien
**Extensions > Apps Script**, puis en haut à droite **Déployer > Nouveau déploiement** :
- Type : **Application Web**
- Exécuter en tant que : **moi**
- Qui a accès : **Tout le monde** (votre iPhone lit le lien sans compte Google ; vos données restent protégées par une clé secrète)

Cliquez sur **Déployer** et autorisez. Revenez dans le Sheet : menu **Rappels SMS > 3. Mon lien pour l'iPhone**. Copiez ce lien et gardez-le privé.

### 3. Le raccourci iPhone
App **Raccourcis** > **+** > nommez-le « Rappels RDV » et ajoutez :
1. **Obtenir le contenu de l'URL** : collez votre lien.
2. **Obtenir la valeur du dictionnaire** : clé `sms`.
3. **Répéter avec chaque élément**, et à l'intérieur :
   - **Obtenir la valeur du dictionnaire** : clé `texte`, dans « Élément répété »
   - **Obtenir la valeur du dictionnaire** : clé `tel`, dans « Élément répété »
   - **Envoyer un message** : message = `texte`, destinataire = `tel`. Désactivez « Afficher lors de l'exécution ».

### 4. Le lancer toutes les heures
Raccourcis > **Automatisation** > **+** > **Heure de la journée** : 8:00, tous les jours, **Exécuter immédiatement**, action « Exécuter le raccourci » > Rappels RDV. Refaites-la pour 9:00, 10:00… jusqu'à 19:00.

### 5. Tester
Ajoutez une ligne dans l'onglet RDV avec votre propre mobile et un rendez-vous dans 1 h 30, puis lancez le raccourci à la main : vous recevez le SMS et la ligne passe en « Envoyé ».

## Remplir le Google Sheet depuis votre CRM

Une ligne par rendez-vous dans l'onglet **RDV** :

| Prénom | Téléphone | Date et heure RDV | Sujet | Statut SMS |
|---|---|---|---|---|
| Marie | 06 12 34 56 78 | 27/11/2026 14:30 | Formation LinkedIn | *(vide, rempli par le script)* |

- **Make ou Zapier** (marche avec presque tous les CRM : HubSpot, Pipedrive, Axonaut, Notion, Calendly…) : scénario « nouveau rendez-vous dans le CRM » > « Google Sheets : ajouter une ligne ».
- Ou un export du CRM collé dans l'onglet, ou une saisie à la main.
- Dates acceptées : une vraie date, `27/11/2026 14:30` ou `2026-11-27T14:30`.

## Bon à savoir

- Le SMS part entre 1 h et 2 h avant le rendez-vous (vérification toutes les heures). Le téléphone doit être allumé, avec du réseau.
- Seuls les mobiles français (06 / 07) sont pris en compte. Les autres numéros sont marqués « Pas de mobile ».
- Un SMS n'est jamais envoyé deux fois : la ligne passe en « Envoyé ». Pour annuler un rappel, supprimez la ligne ou écrivez n'importe quoi dans « Statut SMS ».
- Un SMS de rappel pour un rendez-vous pris ne demande pas d'accord marketing, tant qu'il ne contient pas de publicité.
- Android : l'app gratuite « SMS Gateway for Android » peut remplacer le raccourci iPhone.

## Le code

Le script est dans [`Code.gs`](Code.gs) (Google Apps Script). Il est déjà inclus dans le Google Sheet à copier.


### Vérifier le déploiement sans envoyer de SMS

Dans Apps Script, ouvrez **Déployer > Gérer les déploiements**. Vérifiez que la version est active et que l’accès est réglé sur **Tout le monde**. Ouvrez l’URL de l’application Web qui se termine par `/exec`, sans ajouter la clé secrète. Le résultat attendu est `{"sms":[]}`. Ce test vérifie que l’application répond sans exposer de rappel. Pour tester le raccourci sans SMS, utilisez une ligne fictive et remplacez temporairement **Envoyer un message** par **Afficher le résultat**. Le script peut marquer cette ligne « Envoyé » dès qu’il remet le rappel au raccourci. Gardez le lien complet avec sa clé privé.
