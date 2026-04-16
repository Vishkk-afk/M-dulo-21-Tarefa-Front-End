import axios from 'axios';
import type { Book, BookFormData } from '../types/book';

const API_URL = "https://crudcrud.com/api/d7ab8bddae2045dd86d2a2f81d177d59"; // Substitua pelo seu endpoint do crudcrud

const BOOKS_ENDPOINT = `${API_URL}/books`;

export const api = {
  // GET: listar todos os livros
  getBooks: async (): Promise<Book[]> => {
    const response = await axios.get<Book[]>(BOOKS_ENDPOINT);
    return response.data;
  },

  // POST: adicionar novo livro
  addBook: async (book: BookFormData): Promise<Book> => {
    const response = await axios.post<Book>(BOOKS_ENDPOINT, book);
    return response.data;
  },

  // DELETE: remover livro por ID
  deleteBook: async (id: string): Promise<void> => {
    await axios.delete(`${BOOKS_ENDPOINT}/${id}`);
  },

  // PUT: atualizar status do livro (opcional)
  updateBookStatus: async (id: string, status: 'Lido' | 'Não lido'): Promise<void> => {
    await axios.put(`${BOOKS_ENDPOINT}/${id}`, { status });
  }
};