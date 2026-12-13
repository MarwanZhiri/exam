/** Livre dans le code métier */
export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
}

/** Forme stockée dans data/books.json */
export interface BookDBO {
  id: number;
  title: string;
  author: string;
  publication_year: number;
}

/** Livre renvoyé par l'API */
export interface BookDTO {
  id: number;
  title: string;
  author: string;
  year: number;
}
