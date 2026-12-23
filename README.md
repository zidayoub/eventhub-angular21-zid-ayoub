# EventHub — Mini-projet Angular 21

Application Angular standalone pour une association étudiante. Elle permet de **consulter des événements** (ateliers, conférences, rencontres, compétitions), d'**afficher leurs détails**, de **filtrer la liste** et de **gérer une sélection de favoris**.

Le projet fonctionne entièrement côté client : les données sont définies dans le code TypeScript (aucune API, base de données ni authentification).

## Versions utilisées

| Outil | Version |
|---|---|
| Angular CLI | 21.2.34 |
| Angular (core, router, common) | 21.2.x |
| TypeScript | 5.9 |
| Node.js | 22 (LTS) |
| npm | 10 |

Le projet utilise l'architecture **standalone** (sans NgModule) et la détection de changements **zoneless** générée par défaut par Angular 21.

## Installation et lancement

```bash
# 1. Cloner le dépôt
git clone https://github.com/zidayoub/eventhub-angular21-zid-ayoub.git
cd eventhub-angular21-zid-ayoub

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
ng serve        # ou : npm start
```

Ouvrir ensuite <http://localhost:4200/> : l'application redirige automatiquement vers `/events`.

Build de production : `ng build` (résultat dans `dist/eventhub-ayoub-zid/`).

## Structure des composants

```
src/app/
├── app.ts / app.html            Composant racine : <app-header> + <router-outlet>
├── app.config.ts                provideRouter(routes, withComponentInputBinding()), locale fr
├── app.routes.ts                Définition des routes (dont lazy loading de /about)
├── favorites-store.ts           Signal des favoris partagé (conservé entre les pages)
├── models/event-item.ts         Interface EventItem
├── components/
│   ├── header/                  Header
│   └── event-card/              EventCard
└── pages/
    ├── event-list/              EventList (+ jeu de données EVENTS)
    ├── event-details/           EventDetails
    ├── about/                   About (chargé en lazy loading)
    └── not-found/               NotFound
```

| Composant | Rôle |
|---|---|
| **Header** | Affiche le titre de l'application et le menu de navigation. Les liens utilisent `routerLink` et `routerLinkActive` pour mettre en évidence la page active, et un badge indique le nombre de favoris. |
| **EventList** | Page principale : contient les événements dans un Signal, le Signal de la catégorie sélectionnée et le nombre de favoris (`computed`). Elle affiche les cartes avec `@for … track event.id` et `@empty`, et reçoit les clics « favori » des cartes. |
| **EventCard** | Carte d'un événement, reçu du parent avec `input()`. Elle affiche titre, image, date, prix et catégorie avec des pipes, et signale le clic sur le bouton favori au parent avec `output()`. |
| **EventDetails** | Page de détail `/events/:id` : récupère l'identifiant de la route via `input()` (grâce à `withComponentInputBinding()`) et affiche l'événement correspondant, ou un message si l'identifiant n'existe pas. |
| **NotFound** | Page 404 affichée pour toute URL inconnue (route `**`), avec un lien de retour vers la liste. |
| **About** | Page de présentation de l'association, chargée en lazy loading avec `loadComponent()`. |

## Fonctionnalités réalisées

### Partie A — Initialisation et composants
- Projet Angular 21 standalone créé avec `ng new`, lancé avec `ng serve`.
- Composants `Header`, `EventList`, `EventCard`, `EventDetails`, `NotFound` (et `About`) générés avec `ng generate component`.
- Styles CSS simples et lisibles (variables CSS globales dans `src/styles.css`).

### Partie B — Données, Signals et affichage
- **8 événements** définis dans `EventList` (`EVENTS`), **4 catégories** (Atelier, Conférence, Rencontre, Compétition), **3 événements gratuits**.
- Signals : `events = signal(EVENTS)`, `selectedCategory = signal('Tous')`, `search`, `onlyFavorites`, favoris `signal<number[]>`, `favoritesCount = computed(...)`, `filteredEvents = computed(...)`.
- Affichage avec `@for (event of filteredEvents(); track event.id)` et `@empty` → « Aucun événement disponible ».
- `EventCard` : `event = input.required<EventItem>()`, `favorite = input(false)` ; interpolation, `[src]`, pipes `uppercase`, `date` (format français) et `currency` (TND).
- Bouton « Ajouter / Retirer des favoris » : `favoriteToggled = output<number>()` → le parent met à jour le Signal avec `update()`. État visuel avec `@if/@else` et `[class.active]`.
- Filtre de catégorie (Tous / Atelier / Conférence / Rencontre / Compétition) mémorisé dans un Signal, plus une recherche par titre/lieu et une case « Favoris uniquement ».
- Data binding : interpolation, property binding (`[src]`, `[value]`, `[checked]`, `[class.active]`), event binding (`(click)`, `(input)`, `(change)`).

### Partie C — Routage et navigation
- Routes : `''` → redirection vers `/events`, `/events`, `/events/:id`, `/about` (lazy), `**` (NotFound).
- `<router-outlet>` dans le composant racine ; `routerLink` + `routerLinkActive="active"` dans le menu.
- Lien « Voir les détails » sur chaque carte avec `[routerLink]="['/events', event().id]"`.
- `EventDetails` reçoit `id` via `input()` (`withComponentInputBinding()`) ; message « Événement introuvable » si l'id n'existe pas.
- `About` chargé avec `loadComponent: () => import('./pages/about/about').then(m => m.About)`. Au build, Angular produit un *lazy chunk* séparé nommé `about` ; dans l'onglet **Network**, ce fichier `chunk-XXXX.js` n'est téléchargé qu'au premier clic sur « À propos ».

### Partie D — Qualité
- Mise en page responsive (grille `auto-fill`, menu qui passe à la ligne, page de détail sur une colonne sous 720 px) : utilisable sur ordinateur et téléphone.
- Les favoris sont gardés dans un service (`FavoritesStore`) : ils ne sont pas perdus lorsqu'on ouvre un détail puis qu'on revient à la liste.

## Tests manuels

| Cas testé | Résultat attendu | OK |
|---|---|---|
| Affichage initial | `/` redirige vers `/events`, 8 cartes affichées | ✅ |
| Filtre | « Conférence » n'affiche que les 2 conférences | ✅ |
| Liste vide | Recherche « zzzz » ou bouton « Vider la liste » → « Aucun événement disponible » | ✅ |
| Ajout / retrait des favoris | Le compteur et le badge du menu se mettent à jour, la carte change d'apparence | ✅ |
| Navigation vers un détail | « Voir les détails » ouvre `/events/3` avec les bonnes informations | ✅ |
| Identifiant inexistant | `/events/999` affiche « Événement introuvable » | ✅ |
| Lien actif | Le lien du menu de la page courante est mis en évidence | ✅ |
| URL inconnue | `/nimporte-quoi` affiche la page 404 | ✅ |
| Chargement de `/about` | Un chunk JS supplémentaire est chargé à la 1re visite (onglet Network) | ✅ |

## Captures d'écran

| Liste des événements | Filtre + favoris |
|---|---|
| ![Liste](docs/screenshots/01-liste.png) | ![Filtre et favoris](docs/screenshots/02-filtre-favoris.png) |

| Détail d'un événement | Version mobile |
|---|---|
| ![Détail](docs/screenshots/03-detail.png) | ![Mobile](docs/screenshots/04-mobile.png) |

## Auteur

Ayoub Zid — mini-projet Angular 21.
