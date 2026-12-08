class Buku:
    def __init__(self, judul: str, penulis: str, harga_asli: float, jumlah_halaman: int):
        self.judul = judul
        self.penulis = penulis
        self.harga_asli = harga_asli
        self.jumlah_halaman = jumlah_halaman

    def hitung_harga_diskon(self, persen: float) -> float:
        if not 0 <= persen <= 100:
            raise ValueError("Persentase diskon harus antara 0 hingga 100.")
        potongan = self.harga_asli * (persen / 100)
        return self.harga_asli - potongan

    def __str__(self) -> str:
        return (
            f"=== Kartu Buku ===\n"
            f"Judul   : {self.judul}\n"
            f"Penulis : {self.penulis}\n"
            f"Harga   : Rp {self.harga_asli:,.0f}\n"
            f"Halaman : {self.jumlah_halaman} hal"
        )

    def __len__(self) -> int:
        return self.jumlah_halaman


if __name__ == "__main__":
    buku1 = Buku("Clean Code", "Robert C. Martin", 250000, 464)
    print(buku1)
    print(f"Jumlah halaman (len): {len(buku1)}")
    print(f"Harga setelah diskon 20%: Rp {buku1.hitung_harga_diskon(20):,.0f}")
