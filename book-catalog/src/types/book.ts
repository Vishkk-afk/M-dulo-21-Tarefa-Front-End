export interface Book {
  _id: string;        // ID gerado pelo crudcrud (UUID)
  title: string;
  author: string;
  status: 'Lido' | 'Não lido';
}

export type BookFormData = Omit<Book, '_id'>;
