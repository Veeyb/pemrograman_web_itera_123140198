import { useState, useEffect } from 'react';

/**
 * Custom hook untuk menyinkronkan state React dengan localStorage.
 * @param {string} key - Kunci penyimpanan di localStorage.
 * @param {*} initialValue - Nilai awal jika data belum ada di localStorage.
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('Gagal membaca dari localStorage:', error);
      return initialValue;
    }
  });

  // Simpan perubahan ke localStorage setiap kali key atau storedValue berubah
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error('Gagal menyimpan ke localStorage:', error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
