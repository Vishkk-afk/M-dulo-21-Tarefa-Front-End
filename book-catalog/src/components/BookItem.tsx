import React from 'react';
import type { Book } from '../types/book';

interface BookItemProps {
  book: Book;
  onDelete: (id: string) => void;
  onToggleStatus?: (id: string, newStatus: 'Lido' | 'Não lido') => void; // opcional
}

const BookItem: React.FC<BookItemProps> = ({ book, onDelete, onToggleStatus }) => {
  const handleStatusToggle = () => {
    if (onToggleStatus) {
      const newStatus = book.status === 'Lido' ? 'Não lido' : 'Lido';
      onToggleStatus(book._id, newStatus);
    }
  };

  return (
    <li style={{ marginBottom: '12px', borderBottom: '1px solid #ccc', paddingBottom: '8px' }}>
      <strong>{book.title}</strong> por {book.author}
      <span style={{ marginLeft: '10px', fontStyle: 'italic' }}>
        ({book.status})
      </span>
      <div style={{ marginTop: '6px' }}>
        <button onClick={() => onDelete(book._id)}>Remover</button>
        {onToggleStatus && (
          <button onClick={handleStatusToggle} style={{ marginLeft: '8px' }}>
            Marcar como {book.status === 'Lido' ? 'Não lido' : 'Lido'}
          </button>
        )}
      </div>
    </li>
  );
};

export default BookItem;