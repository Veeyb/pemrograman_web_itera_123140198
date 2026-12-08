from abc import ABC, abstractmethod


class LibraryItem(ABC):
    """Abstract base class untuk semua item yang ada di perpustakaan."""

    def __init__(self, item_id: str, judul: str, tahun_terbit: int):
        """Inisialisasi atribut dasar item perpustakaan dengan encapsulation."""
        self._item_id = item_id          # Protected attribute
        self._judul = judul              # Protected attribute
        self._tahun_terbit = tahun_terbit
        self.__is_dipinjam = False       # Private attribute

    @property
    def item_id(self) -> str:
        """Mengembalikan ID unik item."""
        return self._item_id

    @property
    def judul(self) -> str:
        """Mengembalikan judul item."""
        return self._judul

    @property
    def is_dipinjam(self) -> bool:
        """Property decorator untuk mengecek status peminjaman item."""
        return self.__is_dipinjam

    @is_dipinjam.setter
    def is_dipinjam(self, status: bool) -> None:
        """Setter untuk mengubah status peminjaman item."""
        if not isinstance(status, bool):
            raise ValueError("Status peminjaman harus berupa boolean (True/False).")
        self.__is_dipinjam = status

    def pinjam(self) -> bool:
        """Menandai item sebagai dipinjam jika sedang tersedia."""
        if self.__is_dipinjam:
            return False
        self.__is_dipinjam = True
        return True

    def kembalikan(self) -> bool:
        """Menandai item sebagai tersedia kembali."""
        if not self.__is_dipinjam:
            return False
        self.__is_dipinjam = False
        return True

    @abstractmethod
    def get_detail(self) -> str:
        """Method abstract untuk menampilkan detail spesifik masing-masing item."""
        pass

    @abstractmethod
    def hitung_denda(self, hari_terlambat: int) -> int:
        """Method abstract untuk menghitung denda keterlambatan pengembalian."""
        pass


class Book(LibraryItem):
    """Subclass yang merepresentasikan item bertipe Buku."""

    def __init__(self, item_id: str, judul: str, tahun_terbit: int, penulis: str, jumlah_halaman: int):
        """Inisialisasi atribut Book dengan memanggil konstruktor parent class."""
        super().__init__(item_id, judul, tahun_terbit)
        self.__penulis = penulis
        self.__jumlah_halaman = jumlah_halaman

    def get_detail(self) -> str:
        """Implementasi polymorphic get_detail() untuk objek Book."""
        status = "Dipinjam" if self.is_dipinjam else "Tersedia"
        return (
            f"[Buku] ID: {self._item_id} | Judul: {self._judul} ({self._tahun_terbit}) | "
            f"Penulis: {self.__penulis} | Halaman: {self.__jumlah_halaman} | Status: {status}"
        )

    def hitung_denda(self, hari_terlambat: int) -> int:
        """Menghitung denda buku sebesar Rp2.000 per hari keterlambatan."""
        if hari_terlambat <= 0:
            return 0
        return hari_terlambat * 2000


class Magazine(LibraryItem):
    """Subclass yang merepresentasikan item bertipe Majalah."""

    def __init__(self, item_id: str, judul: str, tahun_terbit: int, edisi: str, penerbit: str):
        """Inisialisasi atribut Magazine dengan memanggil konstruktor parent class."""
        super().__init__(item_id, judul, tahun_terbit)
        self.__edisi = edisi
        self.__penerbit = penerbit

    def get_detail(self) -> str:
        """Implementasi polymorphic get_detail() untuk objek Magazine."""
        status = "Dipinjam" if self.is_dipinjam else "Tersedia"
        return (
            f"[Majalah] ID: {self._item_id} | Judul: {self._judul} ({self._tahun_terbit}) | "
            f"Edisi: {self.__edisi} | Penerbit: {self.__penerbit} | Status: {status}"
        )

    def hitung_denda(self, hari_terlambat: int) -> int:
        """Menghitung denda majalah sebesar Rp1.000 per hari keterlambatan."""
        if hari_terlambat <= 0:
            return 0
        return hari_terlambat * 1000
