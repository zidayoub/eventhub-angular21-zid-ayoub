import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EventItem } from '../../models/event-item';

@Component({
  selector: 'app-event-card',
  imports: [RouterLink, DatePipe, CurrencyPipe, UpperCasePipe],
  templateUrl: './event-card.html',
  styleUrl: './event-card.css',
})
export class EventCard {
  /** Événement reçu du parent EventList. */
  readonly event = input.required<EventItem>();

  /** Indique si l'événement est dans les favoris. */
  readonly favorite = input(false);

  /** Signale au parent un clic sur le bouton favori (envoie l'id). */
  readonly favoriteToggled = output<number>();

  onToggleFavorite(): void {
    this.favoriteToggled.emit(this.event().id);
  }
}
