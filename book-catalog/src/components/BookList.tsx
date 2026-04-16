import React from 'react';
import type { Book } from '../types/book';
import BookItem from './BookItem';

interface BookListProps {
  books: Book[];
  onDelete: (id: string) => void;
  onToggleStatus?: (id: string, newStatus: 'Lido' | 'Não lido') => void;
}

const BookList: React.FC<BookListProps> = ({ books, onDelete, onToggleStatus }) => {
  if (books.length === 0) {
    return <p>Nenhum livro cadastrado.</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {books.map((book) => (
        <BookItem
          key={book._id}
          book={book}
          onDelete={onDelete}
          onToggleStatus={onToggleStatus}
        />
      ))}
    </ul>
  );
};

export default BookList;