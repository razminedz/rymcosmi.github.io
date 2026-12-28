# Rzm Beauty Makeup

Boutique de cosmétiques en ligne (https://rzmshopping.com) et son panel de gestion (`/admin/`).
React et Vite, hébergé sur GitHub Pages, avec Firebase pour les données.

## Au quotidien

Les produits, prix, stocks, commandes, paniers abandonnés, catégories, marques et tarifs de livraison
se gèrent dans le panel. Pas besoin de toucher au code.

Le reste se change dans `src/data.js` : téléphone, WhatsApp, réseaux sociaux, horaires et questions fréquentes.
Le téléphone est aussi écrit dans `tools/postbuild.mjs`, pour la fiche Google.

Les textes du site sont en français dans le code. Leur traduction arabe est dans `src/ar.js`, où la clé
est le texte français exact : si vous changez l'un, changez l'autre.

## Développement

```
npm install
npm run dev
npm run build
```

Chaque envoi sur `main` publie le site (GitHub Actions). `npm run assets` refait le logo détouré
et les photos des trois premiers produits à partir de `tools/src/`.

Après la compilation, `tools/postbuild.mjs` écrit une page par produit pour Google, le sitemap et `robots.txt`.

## Firebase

Projet `rzmshopping`. Les règles de sécurité sont dans `firestore.rules` : après une modification,
il faut les coller dans la console Firebase (Firestore, onglet Règles), elles ne partent pas avec le site.

## Yalidine

Le panel crée les colis par l'API Yalidine. Les clés sont gardées dans un script Google
(« Relais Yalidine - Rzm Beauty »), jamais dans ce dépôt. Si le relais ne répond pas, le panel peut
aussi produire le fichier d'import de Yalidine.

`src/admin/yalidine.json` relie les communes du site aux noms utilisés par Yalidine.

## Catalogue de départ

Les produits importés de dionbyhiba (avec l'accord de la propriétaire) sont dans `src/catalog.json`,
leurs descriptions dans `public/catalog/<slug>.json` et leurs photos dans `public/img/p/`. Le site s'en sert
si Firebase ne répond pas. Pour refaire l'import :

1. Télécharger `https://dionbyhiba.com/products.json?limit=250&page=N` (N = 1, 2, 3…) dans un dossier, en `p1.json`, `p2.json`…
2. `node tools/import/1-collections.cjs <dossier> gel-nettoyant toner serum …` range les produits par collection.
3. `node tools/import/2-catalogue.cjs <dossier> .` écrit le catalogue et la liste des photos.
4. `node tools/import/3-photos.cjs <dossier>/images.json public/img/p node_modules/sharp` convertit les photos en webp.
