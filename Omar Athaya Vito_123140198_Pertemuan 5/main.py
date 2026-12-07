from library import Library
from library_item import Book, Magazine


def main():
    # 1. Membuat objek Library
    perpus = Library("Perpustakaan ITERA")

    # 2. Menambahkan beberapa Book dan Magazine ke perpustakaan
    print("=== Menambahkan Item ke Perpustakaan ===")
    buku1 = Book("B001", "Clean Code", 2008, "Robert C. Martin", 464)
    buku2 = Book("B002", "Python Crash Course", 2019, "Eric Matthes", 544)
    majalah1 = Magazine("M001", "National Geographic", 2024, "Edisi Januari", "NatGeo Media")
    majalah2 = Magazine("M002", "Tempo", 2024, "Edisi Teknologi", "Tempo Inti Media")

    perpus.tambah_item(buku1)
    perpus.tambah_item(buku2)
    perpus.tambah_item(majalah1)
    perpus.tambah_item(majalah2)

    # 3. Menampilkan katalog item yang tersedia
    perpus.tampilkan_katalog_tersedia()

    # 4. Demonstrasi status ketersediaan (peminjaman & pengembalian)
    print("\n=== Demonstrasi Peminjaman Item ===")
    if buku1.pinjam():
        print(f"'{buku1.judul}' berhasil dipinjam. Status is_dipinjam: {buku1.is_dipinjam}")
    if majalah1.pinjam():
        print(f"'{majalah1.judul}' berhasil dipinjam. Status is_dipinjam: {majalah1.is_dipinjam}")

    # Menampilkan katalog tersedia setelah ada item yang dipinjam
    perpus.tampilkan_katalog_tersedia()

    # Mengembalikan item dan menghitung denda keterlambatan (Polymorphism)
    print("\n=== Demonstrasi Pengembalian & Hitung Denda (Polymorphism) ===")
    if buku1.kembalikan():
        denda_buku = buku1.hitung_denda(3)
        print(f"'{buku1.judul}' dikembalikan (terlambat 3 hari). Denda: Rp{denda_buku:,}")
    if majalah1.kembalikan():
        denda_majalah = majalah1.hitung_denda(3)
        print(f"'{majalah1.judul}' dikembalikan (terlambat 3 hari). Denda: Rp{denda_majalah:,}")

    # 5. Mencari item berdasarkan ID dan Judul
    print("\n=== Pencarian Item ===")
    hasil_id = perpus.cari_berdasarkan_id("B002")
    print("Cari ID 'B002':", hasil_id.get_detail() if hasil_id else "Tidak ditemukan")

    hasil_judul = perpus.cari_berdasarkan_judul("tempo")
    print("Cari Judul 'tempo':")
    if hasil_judul:
        for item in hasil_judul:
            print(" ->", item.get_detail())
    else:
        print(" -> Tidak ditemukan")


if __name__ == "__main__":
    main()
