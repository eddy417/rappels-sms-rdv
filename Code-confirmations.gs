// Rappels SMS RDV - Ariane Academy
// N'importe quel CRM (ou Make, Zapier, un copier-coller) remplit l'onglet RDV.
// Mode d'emploi : https://github.com/eddy417/rappels-sms-rdv
// Le téléphone lit la liste des SMS à envoyer et les envoie avec son propre numéro.

// Le texte du SMS se règle dans l'onglet Réglages, case B2. {prenom} et {heure} sont remplacés.
const MESSAGE_PAR_DEFAUT = 'Bonjour {prenom}, petit rappel : notre rendez-vous est aujourd\'hui à {heure}. A tout à l\'heure ! Votre prénom - Votre société';

// Menu « Rappels SMS » dans le Google Sheet
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Rappels SMS')
    .addItem('1. Installer', 'installer')
    .addItem('2. Publier le lien (mode d\'emploi)', 'aideDeploiement')
    .addItem('3. Mon lien pour l\'iPhone', 'monLien')
    .addToUi();
}

function aideDeploiement() {
  SpreadsheetApp.getUi().alert('Publier le lien',
    'Extensions > Apps Script, puis en haut à droite Déployer > Nouveau déploiement.\n' +
    'Type : Application Web. Exécuter en tant que : moi. Qui a accès : Tout le monde.\n' +
    'Cliquez sur Déployer et autorisez. Revenez ici : menu Rappels SMS > 3. Mon lien pour l\'iPhone.',
    SpreadsheetApp.getUi().ButtonSet.OK);
}

function monLien() {
  const url = ScriptApp.getService().getUrl();
  const cle = PropertiesService.getScriptProperties().getProperty('CLE');
  const ui = SpreadsheetApp.getUi();
  if (!cle) return ui.alert('Lancez d\'abord : Rappels SMS > 1. Installer.');
  if (!url) return ui.alert('Publiez d\'abord le lien : Rappels SMS > 2. Publier le lien.');
  ui.alert('Votre lien pour l\'iPhone (gardez-le privé)', url + '?cle=' + cle, ui.ButtonSet.OK);
}

// 1. A lancer une fois : prépare l'onglet RDV et la clé secrète du lien
function installer() {
  const classeur = SpreadsheetApp.getActive();
  let feuille = classeur.getSheetByName('RDV');
  if (!feuille) { feuille = classeur.getSheets()[0]; feuille.setName('RDV'); }
  feuille.getRange(1, 1, 1, 6).clearContent();
  feuille.getRange(1, 1, 1, 5).setValues([['Prénom', 'Téléphone', 'Date et heure RDV', 'Sujet', 'Statut SMS']]).setFontWeight('bold');
  feuille.setFrozenRows(1);
  feuille.getRange('C:C').setNumberFormat('dd/MM/yyyy HH:mm');
  let reglages = classeur.getSheetByName('Réglages');
  if (!reglages) {
    reglages = classeur.insertSheet('Réglages');
    reglages.getRange('A1:B2').setValues([['Réglage', 'Valeur'], ['Texte du SMS ({prenom} et {heure} sont remplacés)', MESSAGE_PAR_DEFAUT]]);
    reglages.getRange('A1:B1').setFontWeight('bold');
    reglages.setColumnWidth(1, 320); reglages.setColumnWidth(2, 600);
  }
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('CLE')) props.setProperty('CLE', Utilities.getUuid().replace(/-/g, ''));
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  try { SpreadsheetApp.getUi().alert('Installé ! Étape suivante : Rappels SMS > 2. Publier le lien.'); } catch (e) {}
}

// 2. Liste des SMS à envoyer maintenant, lue par le téléphone
// Aperçu par défaut. Ajouter &envoi=1 uniquement au raccourci qui envoie les SMS.
function doGet(e) {
  const p = e && e.parameter;
  const cle = PropertiesService.getScriptProperties().getProperty('CLE');
  if (!cle || !p || p.cle !== cle) return json({ sms: [] });
  const fuseau = 'Europe/Paris';
  const maintenant = new Date();
  const heureLocale = Utilities.formatDate(maintenant, fuseau, 'HH');
  const envoi = p.envoi === '1';
  const creneau = heureLocale === '18' ? 'matin' : heureLocale === '09' ? 'apres-midi' : '';
  const selection = envoi ? creneau : (p.apercu || creneau);
  if (!['matin', 'apres-midi'].includes(selection)) return json({ sms: [], apercu: !envoi });
  const jour = Utilities.formatDate(maintenant, fuseau, 'yyyy-MM-dd');
  const lendemain = new Date(Date.parse(jour + 'T00:00:00Z') + 86400000).toISOString().slice(0, 10);
  const jourCible = selection === 'matin' ? lendemain : jour;
  const verrou = LockService.getScriptLock();
  if (envoi) verrou.waitLock(10000);
  try {
    const classeur = SpreadsheetApp.getActive();
    const feuille = classeur.getSheetByName('RDV');
    const lignes = feuille.getDataRange().getValues();
    const reglages = classeur.getSheetByName('Réglages');
    const texteConfigure = reglages && String(reglages.getRange('B2').getValue()).trim();
    const message = texteConfigure && texteConfigure.includes('{jour}') ? texteConfigure :
      'Bonjour {prenom}, je vous confirme notre rendez-vous {jour} à {heure}. À bientôt !';
    const sms = [];
    const vus = new Set();
    for (let i = 1; i < lignes.length; i++) {
      const [prenom, tel, date, , statut] = lignes[i];
      const quand = lireDate(date);
      if (!quand) continue;
      const numero = formaterTel(tel);
      const id = numero + '|' + quand.getTime();
      if (numero && statut) vus.add(id);
    }
    for (let i = 1; i < lignes.length; i++) {
      const [prenom, tel, date, , statut] = lignes[i];
      const quand = lireDate(date);
      if (statut || !quand || quand <= maintenant) continue;
      if (Utilities.formatDate(quand, fuseau, 'yyyy-MM-dd') !== jourCible) continue;
      const avantMidi = Number(Utilities.formatDate(quand, fuseau, 'HH')) < 12;
      if (avantMidi !== (selection === 'matin')) continue;
      const numero = formaterTel(tel);
      if (!numero) continue;
      const id = numero + '|' + quand.getTime();
      if (vus.has(id)) continue;
      vus.add(id);
      const heure = Utilities.formatDate(quand, fuseau, "HH'h'mm");
      const texte = message.replaceAll('{prenom}', String(prenom || '')).replaceAll('{jour}', selection === 'matin' ? 'demain' : 'aujourd’hui').replaceAll('{heure}', heure);
      sms.push(envoi ? { tel: numero, texte } : { texte });
      if (envoi) feuille.getRange(i + 1, 5).setValue('Transmis au raccourci ' + Utilities.formatDate(maintenant, fuseau, 'dd/MM HH:mm'));
    }
    if (envoi) SpreadsheetApp.flush();
    return json({ sms, apercu: !envoi, creneau: selection });
  } finally {
    if (envoi) verrou.releaseLock();
  }
}

// Accepte une vraie date, "27/11/2026 14:30" ou "2026-11-27T14:30"
function lireDate(v) {
  if (v instanceof Date) return v;
  const s = String(v || '').trim();
  const fr = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\D+(\d{1,2})[:h](\d{2})/);
  if (fr) return new Date(+fr[3], fr[2] - 1, +fr[1], +fr[4], +fr[5]);
  const d = new Date(s);
  return isNaN(d) ? null : d;
}

// 06 12 34 56 78 -> +33612345678. Seulement les mobiles français (06 / 07).
function formaterTel(t) {
  let n = String(t || '').replace(/[^\d+]/g, '').replace(/^\+/, '').replace(/^0033/, '33');
  if (/^[67]\d{8}$/.test(n)) n = '33' + n;
  if (/^0[67]\d{8}$/.test(n)) n = '33' + n.slice(1);
  return /^33[67]\d{8}$/.test(n) ? '+' + n : '';
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
