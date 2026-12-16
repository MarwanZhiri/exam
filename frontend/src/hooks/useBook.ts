import { useEffect, useState } from "react";
import * as bookService from "../services/book.service.ts"
import type { Book } from "../models/book.ts";

export const useBook= ()=>{

    const [books, setBooks] = useState<Book[]>([]);
    const [error, setError] = useState<string | null>(null);

    useEffect(()=>{
        bookService.getBooks().then((data) => setBooks(data)).catch((err: unknown) => setError(err instanceof Error ? err.message : "Erreur inconnue"))
    },[]);


    
    

    return {books, error};
}
