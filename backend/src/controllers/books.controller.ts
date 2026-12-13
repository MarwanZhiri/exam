import { Request, Response, Router } from "express";
import { BooksMapper } from "../mappers/books.mapper";
import { BookDTO } from "../models/book.model";
import { BooksService } from "../services/books.service";
import { LoggerService } from "../services/logger.service";

export const booksController = Router();

/**
 * GET /books
 * Renvoie la liste de tous les livres
 */
booksController.get("/", (_req: Request, res: Response) => {
  LoggerService.info("[GET] /books");

  const books: BookDTO[] = BooksService.getAll().map(BooksMapper.toDTO);
  return res.status(200).json(books);
});
