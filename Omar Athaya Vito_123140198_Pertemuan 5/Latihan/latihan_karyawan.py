class Karyawan:
    UMR = 3_200_000

    def __init__(self, nama: str, jabatan: str, gaji_pokok: float):
        self.nama = nama
        self.jabatan = jabatan
        self.__gaji_pokok = 0.0
        self.gaji_pokok = gaji_pokok

    @property
    def gaji_pokok(self) -> float:
        return self.__gaji_pokok

    @gaji_pokok.setter
    def gaji_pokok(self, nilai: float) -> None:
        if nilai < self.UMR:
            raise ValueError(f"Gaji pokok tidak boleh di bawah UMR (Rp {self.UMR:,.0f}).")
        self.__gaji_pokok = nilai

    def hitung_gaji_bersih(self, pajak_persen: float) -> float:
        potongan_pajak = self.__gaji_pokok * (pajak_persen / 100)
        return self.__gaji_pokok - potongan_pajak


if __name__ == "__main__":
    karyawan1 = Karyawan("Budi Santoso", "Backend Developer", 6_500_000)
    print(f"Nama        : {karyawan1.nama}")
    print(f"Jabatan     : {karyawan1.jabatan}")
    print(f"Gaji Pokok  : Rp {karyawan1.gaji_pokok:,.0f}")
    print(f"Gaji Bersih : Rp {karyawan1.hitung_gaji_bersih(5):,.0f}")

    try:
        karyawan1.gaji_pokok = 2_500_000
    except ValueError as err:
        print(f"Validasi berhasil: {err}")
