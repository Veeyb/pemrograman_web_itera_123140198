# Tugas Pertemuan 5 - Sistem Manajemen Perpustakaan Sederhana (OOP Python)

## Identitas Mahasiswa
- **Nama Lengkap**: Omar Athaya Vito
- **NIM**: 123140198
- **Kelas Praktikum**: Pemrograman Web (PAW)

## Deskripsi Program
Program ini merupakan sistem manajemen perpustakaan sederhana berbasis *Object-Oriented Programming* (OOP) menggunakan Python. Program dibagi menjadi tiga modul utama:
- `library_item.py`: Mendefinisikan *abstract class* `LibraryItem(ABC)` serta dua *subclass* yaitu `Book` dan `Magazine`.
- `library.py`: Mendefinisikan class `Library` untuk menyimpan dan mengelola koleksi item perpustakaan.
- `main.py`: Skrip utama untuk menguji fitur penambahan item, penampilan katalog tersedia, peminjaman/pengembalian, perhitungan denda, serta pencarian item berdasarkan ID atau judul.

### Penerapan 4 Pilar OOP
1. **Class & Abstraction**:
   - `LibraryItem` dibuat sebagai *abstract class* (mewarisi `ABC`) yang mendefinisikan kerangka dasar item perpustakaan beserta *abstract method* `get_detail()` dan `hitung_denda()`.
   - `Library` merepresentasikan entitas pengelola koleksi perpustakaan.
2. **Inheritance**:
   - `Book` dan `Magazine` mewarisi atribut dan method dasar (`_item_id`, `_judul`, `_tahun_terbit`, `pinjam()`, `kembalikan()`) dari `LibraryItem` menggunakan `super().__init__(...)`.
3. **Encapsulation**:
   - Atribut penting dilindungi menggunakan *access modifiers*: *protected* (`_item_id`, `_judul`, `_tahun_terbit`) dan *private* (`__is_dipinjam`, `__penulis`, `__jumlah_halaman`, `__edisi`, `__penerbit`, serta `__koleksi` pada `Library`).
   - Menggunakan `@property` decorator (`item_id`, `judul`, dan `is_dipinjam` beserta `@is_dipinjam.setter`) untuk mengontrol akses dan validasi data.
4. **Polymorphism**:
   - Method `get_detail()` dan `hitung_denda(hari_terlambat)` diimplementasikan berbeda pada `Book` (denda Rp2.000/hari) dan `Magazine` (denda Rp1.000/hari), namun dapat dipanggil secara seragam melalui referensi `LibraryItem`.

## Panduan Menjalankan Program
Pastikan Python 3 sudah terpasang, lalu jalankan perintah berikut di terminal dari dalam folder `Omar Athaya Vito_123140198_Pertemuan 5`:

```bash
python main.py
```

## Output Program
Berikut adalah hasil eksekusi `python main.py` di terminal:

![Screenshot hasil](sshasil.png)