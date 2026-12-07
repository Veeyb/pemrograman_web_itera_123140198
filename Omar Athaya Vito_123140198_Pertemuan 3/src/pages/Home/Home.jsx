import { useBooks } from '../../context/BookContext';
import { BookForm } from '../../components/BookForm/BookForm';
import { BookFilter } from '../../components/BookFilter/BookFilter';
import { BookList } from '../../components/BookList/BookList';
import './Home.css';

/**
 * Halaman utama untuk mengelola daftar buku pribadi.
 */
export function Home() {
  const {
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
  } = useBooks();

  const handleFormSubmit = (formData) => {
    if (editingBook) {
      updateBook(editingBook.id, formData);
    } else {
      addBook(formData);
    }
  };

  return (
    <section className="home-page">
      <BookForm
        onSubmit={handleFormSubmit}
        editingBook={editingBook}
        onCancelEdit={() => setEditingBook(null)}
      />

      <BookFilter
        filterStatus={filterStatus}
        onFilterChange={setFilterStatus}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <BookList
        books={filteredBooks}
        onEdit={setEditingBook}
        onDelete={deleteBook}
      />
    </section>
  );
}
