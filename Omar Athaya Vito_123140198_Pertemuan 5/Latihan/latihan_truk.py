class Kendaraan:
    def __init__(self, merk: str, tahun: int):
        self.merk = merk
        self.tahun = tahun

    def deskripsi(self) -> str:
        return f"Kendaraan {self.merk} tahun {self.tahun}"


class Truk(Kendaraan):
    def __init__(self, merk: str, tahun: int, kapasitas_maksimal_ton: float):
        super().__init__(merk, tahun)
        self.kapasitas_maksimal_ton = kapasitas_maksimal_ton
        self.muatan_saat_ini = 0.0

    def muat_barang(self, berat_ton: float) -> None:
        if berat_ton <= 0:
            print("Berat barang harus lebih dari 0 ton.")
            return
        if self.muatan_saat_ini + berat_ton > self.kapasitas_maksimal_ton:
            print(
                f"Gagal memuat {berat_ton} ton! "
                f"Melebihi kapasitas maksimal ({self.kapasitas_maksimal_ton} ton)."
            )
            return
        self.muatan_saat_ini += berat_ton
        print(f"Berhasil memuat {berat_ton} ton. Total muatan: {self.muatan_saat_ini} ton.")

    def deskripsi(self) -> str:
        return (
            f"Truk {self.merk} ({self.tahun}) | "
            f"Muatan: {self.muatan_saat_ini}/{self.kapasitas_maksimal_ton} ton"
        )


if __name__ == "__main__":
    truk_kargo = Truk("Hino Ranger", 2023, 15.0)
    print(truk_kargo.deskripsi())
    truk_kargo.muat_barang(8.5)
    truk_kargo.muat_barang(7.0)
    truk_kargo.muat_barang(5.0)
    print(truk_kargo.deskripsi())
