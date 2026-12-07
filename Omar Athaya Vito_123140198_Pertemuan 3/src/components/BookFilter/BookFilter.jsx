import PropTypes from 'prop-types';
import './BookFilter.css';

const FILTER_OPTIONS = [
  { value: 'semua', label: 'Semua' },
  { value: 'milik', label: 'Dimiliki' },
  { value: 'baca', label: 'Sedang Dibaca' },
  { value: 'beli', label: 'Ingin Dibeli' },
];

/**
 * Komponen filter dan pencarian buku berdasarkan status serta judul/penulis.
 */
export function BookFilter({
  filterStatus,
  onFilterChange,
  searchQuery,
  onSearchChange,
}) {
  return (
    <div className="book-filter">
      <div className="book-filter__tabs" role="group" aria-label="Filter status buku">
        {FILTER_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`filter-pill ${
              filterStatus === option.value ? 'filter-pill--active' : ''
            }`}
            onClick={() => onFilterChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="book-filter__search">
        <label htmlFor="book-search" className="sr-only">
          Cari buku berdasarkan judul atau penulis
        </label>
        <input
          id="book-search"
          type="search"
          placeholder="Cari judul atau penulis..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
    </div>
  );
}

BookFilter.propTypes = {
  filterStatus: PropTypes.oneOf(['semua', 'milik', 'baca', 'beli']).isRequired,
  onFilterChange: PropTypes.func.isRequired,
  searchQuery: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
};
