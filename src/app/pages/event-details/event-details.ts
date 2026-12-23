import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FavoritesStore } from '../../favorites-store';
import { EVENTS } from '../event-list/event-list';

@Component({
  selector: 'app-event-details',
  imports: [RouterLink, DatePipe, CurrencyPipe, UpperCasePipe],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
})
export class EventDetails {
  private readonly favorites = inject(FavoritesStore);

  /** Paramètre :id de la route, fourni grâce à withComponentInputBinding(). */
  readonly id = input.required<string>();

  /** Événement correspondant à l'id, ou undefined s'il n'existe pas. */
  readonly event = computed(() => EVENTS.find((e) => e.id === Number(this.id())));

  readonly isFavorite = computed(() => {
    const event = this.event();
    return !!event && this.favorites.ids().includes(event.id);
  });

  toggleFavorite(): void {
    const event = this.event();
    if (event) {
      this.favorites.toggle(event.id);
    }
  }
}
