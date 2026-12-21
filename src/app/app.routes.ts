import { Routes } from '@angular/router';
import { EventDetails } from './pages/event-details/event-details';
import { EventList } from './pages/event-list/event-list';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  // URL vide -> redirection vers la liste
  { path: '', redirectTo: 'events', pathMatch: 'full' },
  { path: 'events', component: EventList, title: 'Événements – EventHub' },
  { path: 'events/:id', component: EventDetails, title: 'Détail – EventHub' },
  // Page About chargée en lazy loading (chunk séparé, téléchargé à la 1re visite)
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
    title: 'À propos – EventHub',
  },
  // Toute autre URL -> page introuvable
  { path: '**', component: NotFound, title: 'Page introuvable – EventHub' },
];
