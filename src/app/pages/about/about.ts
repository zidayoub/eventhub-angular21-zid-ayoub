import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Page de présentation, chargée en lazy loading via loadComponent(). */
@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  readonly features = [
    'Consulter la liste des activités de l’association',
    'Filtrer par catégorie et rechercher par titre ou lieu',
    'Ajouter ou retirer des événements de ses favoris',
    'Afficher le détail complet de chaque événement',
  ];
}
