import '@testing-library/jest-dom';

// Polyfill localStorage untuk environment test jika belum tersedia
if (typeof window.localStorage === 'undefined') {
  let store = {};
  Object.defineProperty(window, 'localStorage', {
    value: {
      getItem: (key) => (key in store ? store[key] : null),
      setItem: (key, value) => {
        store[key] = String(value);
      },
      removeItem: (key) => {
        delete store[key];
      },
      clear: () => {
        store = {};
      },
    },
    writable: true,
  });
}
