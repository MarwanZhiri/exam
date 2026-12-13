import { Book, BookDBO, BookDTO } from "../models/book.model";

export class BooksMapper {
  static fromDBO(dbo: BookDBO): Book {
    return {
      id: dbo.id,
      title: dbo.title,
      author: dbo.author,
      year: dbo.publication_year,
    };
  }

  static toDTO(book: Book): BookDTO {
    return {
      id: book.id,
      title: book.title,
      author: book.author,
      year: book.year,
    };
  }
}
