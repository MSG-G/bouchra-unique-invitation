# Bouchra Unique Interior — Invitation à Djoloff Expo

## Développement local

```sh
bun install --frozen-lockfile
bun run dev
```

`bun run test` lance les tests et `bun run build` génère la version de production.

La confirmation de présence utilise les variables serveur `BOUCHRA_APPS_SCRIPT_URL` et `BOUCHRA_APPS_SCRIPT_KEY`. Définissez-les dans `.env` en local et dans l’environnement serveur en production. `BOUCHRA_GOOGLE_FORM_URL` peut fournir un lien de secours.

## Déploiement Netlify

Importer le dépôt GitHub dans Netlify. Le fichier `netlify.toml` définit la commande de build et le dossier de publication. Nitro génère la fonction serveur nécessaire à la confirmation de présence.

Dans les variables d’environnement du projet Netlify, ajouter `BOUCHRA_APPS_SCRIPT_URL` et `BOUCHRA_APPS_SCRIPT_KEY` avec une portée Functions. Conserver la clé en tant que secret. Le lien public Google Forms reste disponible si la fonction de confirmation directe est désactivée.
