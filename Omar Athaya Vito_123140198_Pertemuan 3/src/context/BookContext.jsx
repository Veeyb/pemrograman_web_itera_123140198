import { createContext, useContext, useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import { useLocalStorage } from '../hooks/useLocalStorage';

const BookContext = createContext(null);

const INITIAL_BOOKS = [
  {
    id: '1',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    status: 'milik',
  },
  {
    id: '2',
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt & David Thomas',
    status: 'baca',
  },
  {
    id: '3',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    status: 'beli',
  },
];

/**
 * Provider untuk manajemen state buku secara global menggunakan Context API.
 */
export function BookProvider({ children }) {
  const [books, setBooks] = useLocalStorage('personal_books_v1', INITIAL_BOOKS);
  const [editingBook, setEditingBook] = useState(null);
  const [filterStatus, setFilterStatus] = useState('semua');
  const [searchQuery, setSearchQuery] = useState('');

  const addBook = ({ title, author, status }) => {
    const newBook = {
      id: Date.now().toString(),
      title: title.trim(),
      author: author.trim(),
      status,
    };
    setBooks((prev) => [newBook, ...prev]);
  };

  const updateBook = (id, updatedFields) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === id
          ? {
              ...book,
              title: updatedFields.title.trim(),
              author: updatedFields.author.trim(),
              status: updatedFields.status,
            }
          : book
      )
    );
    setEditingBook(null);
  };

  const deleteBook = (id) => {
    setBooks((prev) => prev.filter((book) => book.id !== id));
    if (editingBook && editingBook.id === id) {
      setEditingBook(null);
    }
  };

  // Filter buku berdasarkan status dan kata kunci pencarian (judul/penulis)
  const filteredBooks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return books.filter((book) => {
      const matchesStatus = filterStatus === 'semua' || book.status === filterStatus;
      const matchesQuery =
        query === '' ||
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });
  }, [books, filterStatus, searchQuery]);

  const value = {
    books,
    filteredBooks,
    editingBook,
    setEditingBook,
    filterStatus,
    setFilterStatus,
    searchQuery,
    setSearchQuery,
    addBook,
    updateBook,
    deleteBook,
  };

  return <BookContext.Provider value={value}>{children}</BookContext.Provider>;
}

BookProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useBooks() {
  const context = useContext(BookContext);
  if (!context) {
    throw new Error('useBooks harus digunakan di dalam BookProvider');
  }
  return context;
}
