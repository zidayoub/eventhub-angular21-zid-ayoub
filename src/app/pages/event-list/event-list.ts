import { Component, computed, inject, signal } from '@angular/core';
import { EventCard } from '../../components/event-card/event-card';
import { FavoritesStore } from '../../favorites-store';
import { EventItem } from '../../models/event-item';

/** Jeu de données de l'application (défini côté client, sans API). */
export const EVENTS: EventItem[] = [
  {
    id: 1,
    title: 'Atelier TypeScript',
    category: 'Atelier',
    date: '2027-01-15',
    place: 'Campus – Salle B12',
    price: 0,
    imageUrl: 'images/typescript.svg',
    description:
      "Découverte de TypeScript : types, interfaces et génériques. Venez avec votre ordinateur, on code ensemble pendant deux heures.",
  },
  {
    id: 2,
    title: 'Atelier Angular Signals',
    category: 'Atelier',
    date: '2027-01-22',
    place: 'Laboratoire informatique',
    price: 10,
    imageUrl: 'images/angular-signals.svg',
    description:
      'Prise en main des Signals d’Angular 21 : signal(), computed(), input() et output() à travers une mini-application.',
  },
  {
    id: 3,
    title: 'Conférence IA et éthique',
    category: 'Conférence',
    date: '2027-02-05',
    place: 'Amphithéâtre A',
    price: 0,
    imageUrl: 'images/ia-ethique.svg',
    description:
      "Une chercheuse invitée présente les enjeux éthiques de l'intelligence artificielle, suivie d'une séance de questions-réponses.",
  },
  {
    id: 4,
    title: 'Conférence Cybersécurité',
    category: 'Conférence',
    date: '2027-02-19',
    place: 'Amphithéâtre B',
    price: 15,
    imageUrl: 'images/cybersecurite.svg',
    description:
      'Les bonnes pratiques pour protéger ses comptes et ses applications web, illustrées par des cas réels.',
  },
  {
    id: 5,
    title: 'Rencontre avec les anciens',
    category: 'Rencontre',
    date: '2027-03-03',
    place: 'Cafétéria du campus',
    price: 5,
    imageUrl: 'images/alumni.svg',
    description:
      "D'anciens étudiants partagent leur parcours professionnel autour d'un café. Idéal pour préparer son stage.",
  },
  {
    id: 6,
    title: 'Hackathon 24 h',
    category: 'Compétition',
    date: '2027-03-13',
    place: 'Hall principal',
    price: 20,
    imageUrl: 'images/hackathon.svg',
    description:
      'Par équipes de 3 à 5, imaginez et développez une application en 24 heures. Prix pour les trois meilleures équipes.',
  },
  {
    id: 7,
    title: 'Tournoi de football',
    category: 'Compétition',
    date: '2027-03-27',
    place: 'Stade universitaire',
    price: 8,
    imageUrl: 'images/football.svg',
    description: 'Tournoi inter-filières à 7 contre 7. Inscription par équipe, arbitrage assuré par le club de sport.',
  },
  {
    id: 8,
    title: 'Soirée jeux de société',
    category: 'Rencontre',
    date: '2027-04-02',
    place: 'Foyer des étudiants',
    price: 0,
    imageUrl: 'images/jeux-societe.svg',
    description: 'Une soirée détente pour découvrir de nouveaux jeux et rencontrer d’autres étudiants.',
  },
];

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  private readonly store = inject(FavoritesStore);

  /** Liste des événements. */
  readonly events = signal<EventItem[]>(EVENTS);

  /** Identifiants des favoris (Signal partagé via FavoritesStore). */
  readonly favorites = this.store.ids;

  /** Nombre de favoris calculé à partir du Signal des favoris. */
  readonly favoritesCount = computed(() => this.favorites().length);

  /** Catégorie sélectionnée dans le filtre. */
  readonly selectedCategory = signal('Tous');

  /** Texte recherché dans le titre ou le lieu. */
  readonly search = signal('');

  /** Afficher uniquement les favoris. */
  readonly onlyFavorites = signal(false);

  /** Catégories proposées dans le filtre, déduites des données. */
  readonly categories = computed(() => ['Tous', ...new Set(this.events().map((e) => e.category))]);

  /** Événements affichés après application des filtres. */
  readonly filteredEvents = computed(() => {
    const category = this.selectedCategory();
    const term = this.search().trim().toLowerCase();
    const favs = this.favorites();
    return this.events().filter(
      (e) =>
        (category === 'Tous' || e.category === category) &&
        (!term || e.title.toLowerCase().includes(term) || e.place.toLowerCase().includes(term)) &&
        (!this.onlyFavorites() || favs.includes(e.id)),
    );
  });

  selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  onSearch(value: string): void {
    this.search.set(value);
  }

  /** Reçoit l'output() de EventCard et met à jour les favoris avec update(). */
  toggleFavorite(id: number): void {
    this.favorites.update((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));
  }

  isFavorite(id: number): boolean {
    return this.favorites().includes(id);
  }

  resetFilters(): void {
    this.selectedCategory.set('Tous');
    this.search.set('');
    this.onlyFavorites.set(false);
  }

  /** Vide la liste pour tester le message @empty. */
  clearList(): void {
    this.events.set([]);
  }

  /** Recharge le jeu de données. */
  restoreList(): void {
    this.events.set(EVENTS);
  }
}
