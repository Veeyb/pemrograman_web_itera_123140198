from library_item import LibraryItem


class Library:
    """Class untuk menyimpan dan mengelola koleksi item perpustakaan."""

    def __init__(self, nama_perpustakaan: str):
        """Inisialisasi perpustakaan dengan koleksi private."""
        self.nama_perpustakaan = nama_perpustakaan
        self.__koleksi: list[LibraryItem] = []  # Private attribute

    def tambah_item(self, item: LibraryItem) -> None:
        """Menambahkan item (Book/Magazine) ke dalam koleksi perpustakaan."""
        if not isinstance(item, LibraryItem):
            raise TypeError("Item harus merupakan turunan dari LibraryItem.")
        if self.cari_berdasarkan_id(item.item_id) is not None:
            print(f"Gagal menambahkan: Item dengan ID '{item.item_id}' sudah ada.")
            return
        self.__koleksi.append(item)
        print(f"Berhasil menambahkan: {item.judul} (ID: {item.item_id})")

    def tampilkan_katalog_tersedia(self) -> None:
        """Menampilkan seluruh item yang saat ini tersedia (tidak sedang dipinjam)."""
        print(f"\n=== Katalog Item Tersedia - {self.nama_perpustakaan} ===")
        item_tersedia = [item for item in self.__koleksi if not item.is_dipinjam]
        if not item_tersedia:
            print("Tidak ada item yang tersedia saat ini.")
            return
        for item in item_tersedia:
            print(item.get_detail())

    def tampilkan_semua_item(self) -> None:
        """Menampilkan seluruh koleksi item beserta status ketersediaannya."""
        print(f"\n=== Seluruh Koleksi - {self.nama_perpustakaan} ===")
        if not self.__koleksi:
            print("Koleksi perpustakaan masih kosong.")
            return
        for item in self.__koleksi:
            print(item.get_detail())

    def cari_berdasarkan_id(self, item_id: str) -> LibraryItem | None:
        """Mencari satu item berdasarkan ID secara tepat (case-insensitive)."""
        for item in self.__koleksi:
            if item.item_id.lower() == item_id.lower():
                return item
        return None

    def cari_berdasarkan_judul(self, kata_kunci: str) -> list[LibraryItem]:
        """Mencari item yang judulnya mengandung kata kunci tertentu."""
        kata_kunci_lower = kata_kunci.lower()
        return [item for item in self.__koleksi if kata_kunci_lower in item.judul.lower()]
