import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import './BookForm.css';

const STATUS_OPTIONS = [
  { value: 'milik', label: 'Dimiliki' },
  { value: 'baca', label: 'Sedang Dibaca' },
  { value: 'beli', label: 'Ingin Dibeli' },
];

/**
 * Komponen form reusable untuk menambah atau mengedit buku.
 * Dilengkapi validasi input wajib dan feedback visual.
 */
export function BookForm({ onSubmit, editingBook, onCancelEdit }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [status, setStatus] = useState('milik');
  const [errors, setErrors] = useState({});

  // Sinkronkan field form saat mode edit aktif atau dibatalkan
  useEffect(() => {
    if (editingBook) {
      setTitle(editingBook.title);
      setAuthor(editingBook.author);
      setStatus(editingBook.status);
      setErrors({});
    } else {
      setTitle('');
      setAuthor('');
      setStatus('milik');
      setErrors({});
    }
  }, [editingBook]);

  const validate = () => {
    const newErrors = {};
    if (!title.trim()) {
      newErrors.title = 'Judul buku wajib diisi.';
    }
    if (!author.trim()) {
      newErrors.author = 'Nama penulis wajib diisi.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({ title, author, status });

    if (!editingBook) {
      setTitle('');
      setAuthor('');
      setStatus('milik');
    }
    setErrors({});
  };

  return (
    <form className="book-form" onSubmit={handleSubmit} noValidate>
      <div className="book-form__header">
        <h2>{editingBook ? 'Edit Buku' : 'Tambah Buku Baru'}</h2>
        {editingBook && (
          <button
            type="button"
            className="btn btn--ghost"
            onClick={onCancelEdit}
          >
            Batal
          </button>
        )}
      </div>

      <div className="book-form__grid">
        <div className="form-group">
          <label htmlFor="book-title">Judul Buku</label>
          <input
            id="book-title"
            type="text"
            placeholder="Contoh: Clean Code"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
            }}
            className={errors.title ? 'input--error' : ''}
            aria-invalid={Boolean(errors.title)}
          />
          {errors.title && (
            <span className="error-message" role="alert">
              {errors.title}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="book-author">Penulis</label>
          <input
            id="book-author"
            type="text"
            placeholder="Contoh: Robert C. Martin"
            value={author}
            onChange={(e) => {
              setAuthor(e.target.value);
              if (errors.author) setErrors((prev) => ({ ...prev, author: '' }));
            }}
            className={errors.author ? 'input--error' : ''}
            aria-invalid={Boolean(errors.author)}
          />
          {errors.author && (
            <span className="error-message" role="alert">
              {errors.author}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="book-status">Status</label>
          <select
            id="book-status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="book-form__actions">
        <button type="submit" className="btn btn--primary">
          {editingBook ? 'Simpan Perubahan' : 'Tambah Buku'}
        </button>
      </div>
    </form>
  );
}

BookForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  editingBook: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    status: PropTypes.oneOf(['milik', 'baca', 'beli']).isRequired,
  }),
  onCancelEdit: PropTypes.func,
};

BookForm.defaultProps = {
  editingBook: null,
  onCancelEdit: () => {},
};
