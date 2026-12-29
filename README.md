# Portfolio — Maël Boutsoque

Portfolio personnel (compétences, parcours en images, expériences et formation) construit avec **React 19**, **Vite 7**, **Tailwind CSS v4** et les composants **shadcn/ui** (style `base-nova`, Base UI). Le contenu du site est piloté par un classeur Excel : `content/portfolio.xlsx`.

Site en ligne : **https://mael-boutsoque.github.io/sitev6/**

## Démarrer

```bash
pnpm install
pnpm dev        # http://localhost:5173
```

| Commande       | Effet                                                                                   |
| -------------- | --------------------------------------------------------------------------------------- |
| `pnpm dev`     | Régénère le contenu depuis le classeur, puis lance Vite avec rechargement à chaud.       |
| `pnpm content` | Régénère seulement `src/data/content.generated.ts` depuis `content/portfolio.xlsx`.      |
| `pnpm build`   | Contenu + vérification TypeScript + bundle de production dans `dist/`.                   |
| `pnpm preview` | Sert le contenu de `dist/` localement.                                                   |
| `pnpm lint`    | Oxlint.                                                                                  |

## Modifier le contenu

Tout se fait dans `content/portfolio.xlsx`, sans toucher au code :

- **Compétences** : nom, catégorie, logos (`@logoforge` ou icônes Lucide).
- **Catégories** : nom et style de couleur des pastilles.
- **Expériences** : étapes du parcours (rôle, organisme, période, description, tags, logo).
- **Carrousel** : cartes de la section « Parcours en images ».
- **Textes** : titres et libellés du site (`hero.title`, `hero.roles`, `hero.subtitle`, boutons…).
- **Liens** : liens du pied de page (`section`, `legal`) et entrées de contact de la barre latérale (`cv`, `mail`, `linkedin`, `github`).
- **Aide** : mode d'emploi de chaque feuille et valeurs acceptées.

En développement, enregistrer le classeur suffit : `scripts/build-content.mjs` régénère `src/data/content.generated.ts` et la page se recharge. Ne pas éditer `src/data/content.generated.ts` à la main.

Fichiers à remplacer pour le CV et les images :

- CV : `public/CV_mael.pdf` (nom ou chemin modifiable dans `Textes` → `hero.cta.href` et `Liens` → ligne `cv`).
- Images des expériences et du carrousel : `public/experiences/` (ou URL complète dans le classeur).

## Déploiement (GitHub Pages)

Le workflow `.github/workflows/deploy.yml` construit et publie le site à chaque `push` sur `main` (ou manuellement depuis l'onglet **Actions** du dépôt) :

1. installation des dépendances avec pnpm (version lue dans `package.json` → `packageManager`) ;
2. calcul du chemin de base : `/<nom-du-dépôt>/` (ici `/sitev6/`) pour un site de projet, `/` pour un dépôt `<pseudo>.github.io` ;
3. `pnpm build` avec `BASE_PATH` défini pour Vite ;
4. publication de `dist/` sur GitHub Pages via `actions/deploy-pages`.

Côté GitHub, **Settings → Pages → Source** doit être réglé sur **GitHub Actions** (`actions/configure-pages` l'active au besoin).

Les URL d'actifs respectent le chemin de base : `vite.config.ts` lit `BASE_PATH` (défaut `/`), `index.html` utilise `%BASE_URL%`, et `publicUrl()` (`src/data/content.ts`) préfixe les fichiers de `public/`. En local, le site reste servi à la racine.

## Structure

```
content/portfolio.xlsx      source unique du contenu
scripts/build-content.mjs   lecture du classeur → src/data/content.generated.ts
public/                     CV, logos SVG, images des expériences
src/components/             sections (hero, compétences, carrousel, expériences, pied de page),
                            barre latérale, logo animé, fond de points, thème clair/sombre
src/components/ui/          composants shadcn/ui (base-nova)
src/data/                   contenu typé, palettes, logos des compétences
.github/workflows/deploy.yml  CI/CD : build + déploiement GitHub Pages
```
