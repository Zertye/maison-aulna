# Site Maison Aulna

Site vitrine bilingue (français à la racine, polonais sous `/pl/`), construit avec [Astro](https://astro.build). Il se génère en fichiers statiques : aucun serveur à maintenir.

## Lancer le site

```bash
npm install        # une seule fois
npm run dev        # aperçu en direct sur http://localhost:4321
npm run build      # génère le site final dans dist/
npm run preview    # sert dist/ pour vérifier avant mise en ligne
```

## Mise en ligne

Le site est hébergé sur [Railway](https://railway.com), relié au dépôt GitHub `Zertye/maison-aulna`.

- **Publier une modification** : `git add -A`, `git commit -m "…"`, `git push`. Railway reconstruit et remplace le site tout seul, en deux minutes environ.
- **Comment ça marche** : le `Dockerfile` génère le site, puis un petit serveur (Caddy, réglé dans `Caddyfile`) sert les fichiers.
- **Changer d'adresse** : dans Railway, onglet *Settings → Networking* du service, ajouter le nom de domaine, puis mettre la variable `SITE_URL` à la nouvelle adresse (ex. `https://www.maisonaulna.com`). Elle alimente les URL canoniques, le plan du site et le flux RSS.

## Où modifier quoi

| Je veux… | Fichier |
|---|---|
| Changer l'adresse e-mail ou brancher un service de formulaire | `src/data/site.ts` |
| Changer le nom de domaine | `astro.config.mjs` (`SITE`) |
| Compléter les fondateurs (rôle, parcours, photo, lien) | `src/data/founders.ts` |
| Modifier le texte d'une page | `src/i18n/pages.ts` |
| Modifier le menu, le pied de page, les libellés | `src/i18n/ui.ts` |
| Modifier une collection | `src/data/collections.ts` |
| Ajouter ou remplacer une photo | `src/assets/photos/` puis `src/data/photos.ts` |
| Changer couleurs et typographie | `src/styles/global.css` |
| Renseigner les mentions légales | `src/i18n/pages.ts` (`legal`) |

## Écrire un article

Un article = un fichier Markdown dans `src/content/articles/fr/` (et sa traduction dans `pl/`). Le nom du fichier devient l'adresse de la page.

```markdown
---
title: "Titre de l'article"
description: "Une phrase de 140 à 160 caractères, reprise dans Google."
date: 2026-12-15
category: produits            # produits | vins-accords | terroir | professionnels
cover: terrine                # nom d'une photo déclarée dans src/data/photos.ts
translationKey: mon-sujet     # identique dans le fichier français et le fichier polonais
order: 13                     # position dans la liste (le plus petit en premier)
keyPoints:
  - "Un point à retenir."
faq:
  - question: "Une question fréquente ?"
    answer: "Sa réponse, en une à trois phrases."
collections: [aperitif]       # aperitif | la-table | douceurs | fromages | cave
---

Paragraphe d'ouverture.

## Premier intertitre
```

Le sommaire, le temps de lecture, les articles liés, le flux RSS, le plan du site et les données structurées se mettent à jour tout seuls.

## Avant la mise en ligne

- Confirmer le nom de domaine et l'adresse e-mail.
- Compléter les mentions légales (la page reste exclue des moteurs de recherche tant qu'elle contient des crochets).
- Faire relire le polonais par un professionnel.
- Remplacer les photos d'illustration par de vraies prises de vue.

L'ancienne version en une page est conservée dans `archive/site-statique-v1/`.
