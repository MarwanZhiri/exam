import { BooksMapper } from "../mappers/books.mapper";
import { Book, BookDBO } from "../models/book.model";
import { AbstractService } from "./abstract.service";

export class BooksService extends AbstractService {
  protected static dbPath: string = "data/books.json";

  /** Tous les livres */
  static getAll(): Book[] {
    return BooksService.readDB<BookDBO, Book>(BooksMapper.fromDBO);
  }
}
