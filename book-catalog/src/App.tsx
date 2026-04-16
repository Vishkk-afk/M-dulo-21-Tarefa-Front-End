import React, { useEffect, useState } from 'react';
import type { Book, BookFormData } from './types/book';
import { api } from './services/api';
import BookList from './components/BookList';
import BookForm from './components/BookForm';

const App: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Carregar livros ao montar
  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      setLoading(true);
      const data = await api.getBooks();
      setBooks(data);
      setError(null);
    } catch (err) {
      setError('Erro ao carregar livros. Verifique a API.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddBook = async (newBook: BookFormData) => {
    try {
      const added = await api.addBook(newBook);
      setBooks((prev) => [...prev, added]);
      setError(null);
    } catch (err) {
      setError('Erro ao adicionar livro.');
      console.error(err);
    }
  };

  const handleDeleteBook = async (id: string) => {
    try {
      await api.deleteBook(id);
      setBooks((prev) => prev.filter((book) => book._id !== id));
      setError(null);
    } catch (err) {
      setError('Erro ao remover livro.');
      console.error(err);
    }
  };

  const handleToggleStatus = async (id: string, newStatus: 'Lido' | 'Não lido') => {
    try {
      await api.updateBookStatus(id, newStatus);
      setBooks((prev) =>
        prev.map((book) =>
          book._id === id ? { ...book, status: newStatus } : book
        )
      );
      setError(null);
    } catch (err) {
      setError('Erro ao atualizar status.');
      console.error(err);
    }
  };

  if (loading) return <p>Carregando catálogo...</p>;

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1>Catálogo de Livros</h1>
      
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <BookForm onAdd={handleAddBook} />
      
      <h2>Meus Livros</h2>
      <BookList
        books={books}
        onDelete={handleDeleteBook}
        onToggleStatus={handleToggleStatus}  // remova esta prop se não quiser a funcionalidade opcional
      />
    </div>
  );
};

export default App;