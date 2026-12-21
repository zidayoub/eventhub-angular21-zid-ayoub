/** Représente un événement proposé par l'association. */
export interface EventItem {
  id: number;
  title: string;
  category: string;
  /** Date au format ISO (AAAA-MM-JJ). */
  date: string;
  place: string;
  /** Prix en dinars ; 0 = gratuit. */
  price: number;
  imageUrl: string;
  description: string;
}
