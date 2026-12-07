import { useMemo } from 'react';

/**
 * Custom hook untuk menghitung statistik koleksi buku berdasarkan status.
 * @param {Array} books - Daftar objek buku.
 */
export function useBookStats(books) {
  return useMemo(() => {
    const total = books.length;
    const milik = books.filter((book) => book.status === 'milik').length;
    const baca = books.filter((book) => book.status === 'baca').length;
    const beli = books.filter((book) => book.status === 'beli').length;

    const toPercent = (count) => (total === 0 ? 0 : Math.round((count / total) * 100));

    return {
      total,
      milik,
      baca,
      beli,
      percentages: {
        milik: toPercent(milik),
        baca: toPercent(baca),
        beli: toPercent(beli),
      },
    };
  }, [books]);
}
