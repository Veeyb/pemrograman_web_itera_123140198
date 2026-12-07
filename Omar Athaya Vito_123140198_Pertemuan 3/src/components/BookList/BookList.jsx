import PropTypes from 'prop-types';
import './BookList.css';

const STATUS_LABELS = {
  milik: 'Dimiliki',
  baca: 'Sedang Dibaca',
  beli: 'Ingin Dibeli',
};

/**
 * Komponen daftar buku yang menampilkan kartu buku beserta aksi edit & hapus.
 */
export function BookList({ books, onEdit, onDelete }) {
  if (books.length === 0) {
    return (
      <div className="book-list__empty">
        <p>Belum ada buku yang sesuai dengan filter atau pencarian.</p>
      </div>
    );
  }

  return (
    <div className="book-list">
      {books.map((book) => (
        <article key={book.id} className="book-card">
          <div className="book-card__top">
            <span className={`status-badge status-badge--${book.status}`}>
              {STATUS_LABELS[book.status] || book.status}
            </span>
          </div>

          <h3 className="book-card__title">{book.title}</h3>
          <p className="book-card__author">oleh {book.author}</p>

          <div className="book-card__actions">
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => onEdit(book)}
            >
              Edit
            </button>
            <button
              type="button"
              className="btn btn--danger"
              onClick={() => onDelete(book.id)}
            >
              Hapus
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

BookList.propTypes = {
  books: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      author: PropTypes.string.isRequired,
      status: PropTypes.oneOf(['milik', 'baca', 'beli']).isRequired,
    })
  ).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
