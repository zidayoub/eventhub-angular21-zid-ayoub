import { Injectable, computed, signal } from '@angular/core';

/**
 * Garde le Signal des favoris en mémoire pendant toute la session,
 * pour qu'ils ne soient pas perdus quand on navigue vers une page de détail
 * puis qu'on revient à la liste.
 */
@Injectable({ providedIn: 'root' })
export class FavoritesStore {
  /** Identifiants des événements mis en favoris. */
  readonly ids = signal<number[]>([]);

  /** Nombre de favoris, calculé à partir du Signal ci-dessus. */
  readonly count = computed(() => this.ids().length);

  isFavorite(id: number): boolean {
    return this.ids().includes(id);
  }

  toggle(id: number): void {
    this.ids.update((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));
  }
}
