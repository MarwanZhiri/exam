import type { Book } from "../models/book";

const API_URL = "/api";

export const getBooks = async () : Promise<Book[]> => {
    const response = await fetch(`${API_URL}/books`);
    if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);

    const data = await response.json();
    return data as Book[];
}