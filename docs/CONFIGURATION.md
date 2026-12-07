# Informations à compléter — Bouchra

Le logo officiel et les neuf photos reçues sont intégrés. La photo du bâtiment et le numéro de stand restent facultatifs tant qu’ils ne sont pas fournis.

## Coordonnées et photos
Dans `src/config/bouchra.ts` : renseigner `whatsapp` (numéro international, chiffres uniquement), `instagram`, `facebook`, `stand`, `publicUrl`, `buildingPhoto` et éventuellement `formUrl`. Les coordonnées absentes ne sont pas affichées. Les deux photos Duo Abeilles sont intégrées.

## Google Forms
Dans les secrets du projet, renseigner :
- `BOUCHRA_GOOGLE_FORM_URL` : lien public du formulaire.
- `BOUCHRA_APPS_SCRIPT_URL` : URL de déploiement HTTPS `https://script.google.com/macros/s/.../exec`.
- `BOUCHRA_APPS_SCRIPT_KEY` : clé partagée privée, également enregistrée dans les propriétés du script Google.

La fenêtre de confirmation propose un bouton vers le formulaire public lorsque le script serveur est indisponible. Seul un envoi direct acquitté par Apps Script permet au site d’afficher son propre message de confirmation.

Le script reçoit `{name, dates, companions, key}` par POST. Les dates sont au format `2026-12-16` à `2026-12-19`. Il doit vérifier la clé et répondre `{ "success": true }` uniquement après l’enregistrement dans le formulaire. Une réponse HTTP réussie sans ce booléen n’est pas une confirmation.

## Activer l’enregistrement direct

Copier `integrations/google-rsvp.gs` dans Google Apps Script. Dans le formulaire Bouchra, utiliser des cases à cocher pour les dates afin d’accepter plusieurs jours, et proposer les valeurs de 0 à 10 pour les accompagnants. Les libellés de dates peuvent contenir le jour du mois suivi de « décembre ». Le choix « je viendrai seul(e) » est accepté pour zéro.

Renseigner les propriétés Apps Script `FORM_ID` (identifiant de l’URL d’édition du formulaire Bouchra), `NAME_ITEM_ID`, `DATES_ITEM_ID`, `COMPANIONS_ITEM_ID` et `SHARED_KEY`. Déployer en application web sous le compte organisateur, puis renseigner côté serveur `BOUCHRA_APPS_SCRIPT_URL` avec l’URL de déploiement et `BOUCHRA_APPS_SCRIPT_KEY` avec la même clé privée.

## Partage
Le titre et la description sont définis sur la page. L’hébergement fournit l’image d’aperçu : aucune adresse d’image publique absolue n’a été fournie. Une fois une URL HTTPS absolue pour le logo ou une photo disponible, ajouter la même URL aux champs `og:image` et `twitter:image` de la page.
