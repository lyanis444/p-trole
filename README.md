# Science Expo 2027 — Marées Noires & Bactéries Dépolluantes

Application web interactive conçue pour présenter les plus grandes catastrophes pétrolières maritimes sur une carte du monde et expliquer comment une bactérie dépolluante sélective peut éliminer le pétrole **sans toucher aux végétaux ni aux animaux marins**.

## Fonctionnalités

- **Carte du monde interactive** (Leaflet) avec 3 fonds de carte sans clé API : *Océans* (relief sous-marin), *Sombre* et *Satellite*.
- **30 grandes catastrophes maritimes** réparties dans tous les océans (Europe, Amériques, Afrique, Asie, Océan Indien, Océanie et Mer Noire), de 1967 (*Torrey Canyon*) à fin 2024 (*Volgoneft-212 & 239*), incluant les plus gros pétroliers de l'histoire (*Atlantic Empress*, *ABT Summer*, *Castillo de Bellver*, *Amoco Cadiz*, *MT Haven*, *Sanchi*, *Odyssey*, *Exxon Valdez*, *Prestige*, *Erika*, *Sea Empress*, *MV Wakashio*, *MV Jessica* aux Galápagos, *MV Rena* en Nouvelle-Zélande…).
- **Galerie photo au clic sur chaque point** + mode **plein écran (lightbox)** avec légendes et crédits.
- **Filtres & recherche rapide** : par nom, océan, pétroliers uniquement, catastrophes majeures (> 50 000 t) et zoom par région.
- **Simulateur interactif de bioremédiation** (*« La Solution Bactérienne »*) : animation visuelle montrant les bactéries qui digèrent uniquement la nappe de pétrole en eau ($H_2O$) et $CO_2$ tout en laissant les poissons et plantes aquatiques 100 % intacts.
- **100 % statique** : aucune installation, aucun serveur nécessaire — fonctionne directement sur **GitHub Pages**.

---

## Tester sur votre ordinateur

Double-cliquez simplement sur le fichier `index.html` : l'application s'ouvre directement dans votre navigateur (Chrome, Edge, Firefox ou Safari).

---

## Héberger gratuitement sur GitHub Pages (en 5 minutes)

1. Créez un compte (ou connectez-vous) sur [github.com](https://github.com).
2. Cliquez sur **New** (Nouveau dépôt) et donnez-lui un nom, par exemple : `science-expo-2027`.
   - Laissez le dépôt en **Public**.
   - Cliquez sur **Create repository**.
3. Sur la page du dépôt, cliquez sur **uploading an existing file** (*Ajouter des fichiers*).
4. Glissez-déposez tous les fichiers de ce dossier :
   - `index.html`
   - `styles.css`
   - `app.js`
   - `data.js`
   - `README.md`
   - le dossier `images/` (si vous ajoutez vos propres photos)
5. Cliquez sur **Commit changes**.
6. Allez dans l'onglet **Settings** (Paramètres) → menu de gauche **Pages**.
7. Sous **Build and deployment → Branch**, sélectionnez `main` et `/ (root)`, puis cliquez sur **Save**.
8. Patientez 1 à 2 minutes : votre site sera en ligne à l'adresse :
   `https://<votre-nom-github>.github.io/science-expo-2027/`

> **Astuce pour le stand Science Expo 2027 :** vous pouvez générer un QR Code pointant vers cette adresse GitHub Pages pour que les visiteurs et le jury puissent aussi explorer la carte sur leur téléphone !

---

## Personnaliser l'application (textes, nom de la bactérie, photos)

Tout se modifie très facilement dans le fichier **`data.js`** (ouvrable avec le Bloc-notes ou VS Code) :

- **Ajouter vos propres photos** (par exemple des photos de votre expérience ou de nouvelles photos de pétroliers) :
  1. Copiez vos images dans le dossier `images/` (ex. `images/experience-bacterie.jpg`).
  2. Dans `data.js`, ajoutez ou remplacez une entrée `url`:
     ```js
     {
       url: "images/experience-bacterie.jpg",
       caption: "Notre expérience de bioremédiation en laboratoire",
       credit: "Projet Science Expo 2027"
     }
     ```
- **Modifier les explications sur la bactérie** : modifiez l'objet `BACTERIA_PROJECT` en haut de `data.js` ou les 3 cartes scientifiques dans `index.html`.

