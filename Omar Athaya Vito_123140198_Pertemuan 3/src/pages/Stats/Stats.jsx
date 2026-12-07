import { useBooks } from '../../context/BookContext';
import { useBookStats } from '../../hooks/useBookStats';
import './Stats.css';

/**
 * Halaman statistik koleksi buku pribadi.
 */
export function Stats() {
  const { books } = useBooks();
  const stats = useBookStats(books);

  const cards = [
    { label: 'Total Buku', value: stats.total, accent: 'total' },
    { label: 'Dimiliki', value: stats.milik, percent: stats.percentages.milik, accent: 'milik' },
    { label: 'Sedang Dibaca', value: stats.baca, percent: stats.percentages.baca, accent: 'baca' },
    { label: 'Ingin Dibeli', value: stats.beli, percent: stats.percentages.beli, accent: 'beli' },
  ];

  return (
    <section className="stats-page">
      <div className="stats-page__header">
        <h2>Statistik Koleksi Buku</h2>
        <p>Ringkasan status buku pribadi yang tersimpan di perangkat Anda.</p>
      </div>

      <div className="stats-grid">
        {cards.map((card) => (
          <div key={card.label} className={`stat-card stat-card--${card.accent}`}>
            <span className="stat-card__label">{card.label}</span>
            <strong className="stat-card__value">{card.value}</strong>
            {typeof card.percent === 'number' && (
              <span className="stat-card__percent">{card.percent}% dari total</span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
