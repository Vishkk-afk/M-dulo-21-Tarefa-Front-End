import React, { useState } from 'react';
import type { BookFormData } from '../types/book';

interface BookFormProps {
  onAdd: (book: BookFormData) => void;
}

const BookForm: React.FC<BookFormProps> = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [status, setStatus] = useState<'Lido' | 'Não lido'>('Não lido');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;

    onAdd({ title: title.trim(), author: author.trim(), status });
    setTitle('');
    setAuthor('');
    setStatus('Não lido');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '24px' }}>
      <h3>Adicionar novo livro</h3>
      <div style={{ marginBottom: '8px' }}>
        <label>
          Título:
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ marginLeft: '8px' }}
          />
        </label>
      </div>
      <div style={{ marginBottom: '8px' }}>
        <label>
          Autor:
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
            style={{ marginLeft: '8px' }}
          />
        </label>
      </div>
      <div style={{ marginBottom: '8px' }}>
        <label>
          Status:
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as 'Lido' | 'Não lido')}
            style={{ marginLeft: '8px' }}
          >
            <option value="Não lido">Não lido</option>
            <option value="Lido">Lido</option>
          </select>
        </label>
      </div>
      <button type="submit">Adicionar Livro</button>
    </form>
  );
};

export default BookForm;