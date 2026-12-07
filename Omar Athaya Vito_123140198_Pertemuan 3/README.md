
# Aplikasi Manajemen Buku Pribadi

Aplikasi web berbasis React untuk mencatat, mengelola, memfilter, dan memantau statistik koleksi buku pribadi (dimiliki, sedang dibaca, dan ingin dibeli) dengan penyimpanan di `localStorage`.

## Identitas Mahasiswa
- **Nama Lengkap**: Omar Athaya Vito
- **NIM**: 123140198

## Fitur Utama

- **Tambah Buku Baru**: Menambahkan buku dengan judul, penulis, dan status (`milik`, `baca`, `beli`) disertai validasi input wajib.
- **Edit & Hapus Buku**: Memperbarui informasi buku atau menghapusnya dari daftar.
- **Filter Status**: Menyaring buku berdasarkan status (`Semua`, `Dimiliki`, `Sedang Dibaca`, `Ingin Dibeli`).
- **Pencarian**: Mencari buku secara real-time berdasarkan judul atau nama penulis.
- **Statistik Koleksi**: Halaman khusus (`/stats`) untuk melihat ringkasan jumlah dan persentase buku per status.

## Instalasi & Cara Menjalankan

Pastikan Node.js (v18+) terpasang

```bash
# 1. Pasang seluruh dependensi
npm install

# 2. Jalankan server pengembangan (Vite)
npm run dev

# 3. Jalankan unit test (Vitest + React Testing Library)
npm test
```

## Fitur React yang Digunakan

1. **Functional Components & Hooks (`useState`, `useEffect`, `useMemo`)**: Seluruh komponen dibangun sebagai functional component dengan pengelolaan state lokal dan efek samping.
2. **Custom Hooks**:
   - `useLocalStorage` (`src/hooks/useLocalStorage.js`): Menyinkronkan state koleksi buku dengan `localStorage` secara otomatis.
   - `useBookStats` (`src/hooks/useBookStats.js`): Menghitung total buku, jumlah per status, dan persentase.
3. **Context API (`src/context/BookContext.jsx`)**: Mengelola state global buku, filter, pencarian, dan operasi CRUD agar dapat diakses lintas halaman.
4. **React Router (`react-router-dom`)**: Navigasi multi-halaman antara halaman Koleksi (`/`) dan Statistik (`/stats`).
5. **PropTypes (`prop-types`)**: Validasi tipe props pada seluruh komponen (`BookForm`, `BookFilter`, `BookList`, `BookProvider`).

## Screenshot Antarmuka & Hasil Testing

![](ss_npm_test.png)
![](ss_tampilan_antarmuka.png)
