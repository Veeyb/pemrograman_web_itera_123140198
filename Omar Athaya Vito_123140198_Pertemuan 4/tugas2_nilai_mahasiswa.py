"""Program Pengelolaan Data Nilai Mahasiswa."""


def hitung_nilai_akhir(uts: float, uas: float, tugas: float) -> float:
    """Menghitung nilai akhir mahasiswa berdasarkan bobot persentase.

    Args:
        uts (float): Nilai Ujian Tengah Semester (bobot 30%).
        uas (float): Nilai Ujian Akhir Semester (bobot 40%).
        tugas (float): Nilai Tugas (bobot 30%).

    Returns:
        float: Nilai akhir mahasiswa.
    """
    return (0.30 * uts) + (0.40 * uas) + (0.30 * tugas)


def tentukan_grade(nilai_akhir: float) -> str:
    """Menentukan grade huruf berdasarkan nilai akhir.

    Args:
        nilai_akhir (float): Nilai akhir mahasiswa.

    Returns:
        str: Grade huruf ('A', 'B', 'C', 'D', atau 'E').
    """
    if nilai_akhir >= 80:
        return "A"
    elif 70 <= nilai_akhir < 80:
        return "B"
    elif 60 <= nilai_akhir < 70:
        return "C"
    elif 50 <= nilai_akhir < 60:
        return "D"
    else:
        return "E"


def tampilkan_tabel(data_mahasiswa: list[dict]) -> None:
    """Menampilkan data nilai mahasiswa dalam format tabel yang rapi.

    Args:
        data_mahasiswa (list[dict]): Daftar dictionary data mahasiswa yang telah
            dilengkapi dengan 'nilai_akhir' dan 'grade'.
    """
    garis = "=" * 68
    print(garis)
    print(f"{'No':<4} {'NIM':<12} {'Nama':<25} {'Nilai Akhir':>12} {'Grade':>8}")
    print("-" * 68)
    for idx, mhs in enumerate(data_mahasiswa, start=1):
        print(
            f"{idx:<4} {mhs['nim']:<12} {mhs['nama']:<25} "
            f"{mhs['nilai_akhir']:>12.2f} {mhs['grade']:>8}"
        )
    print(garis)


def main() -> None:
    """Fungsi utama untuk mengelola, menghitung, dan menampilkan nilai mahasiswa."""
    daftar_mahasiswa = [
        {
            "nama": "Omar Athaya Vito",
            "nim": "123140198",
            "nilai_uts": 85,
            "nilai_uas": 90,
            "nilai_tugas": 88,
        },
        {
            "nama": "Budi Santoso",
            "nim": "123140101",
            "nilai_uts": 72,
            "nilai_uas": 75,
            "nilai_tugas": 78,
        },
        {
            "nama": "Siti Aminah",
            "nim": "123140102",
            "nilai_uts": 60,
            "nilai_uas": 65,
            "nilai_tugas": 62,
        },
        {
            "nama": "Andi Pratama",
            "nim": "123140103",
            "nilai_uts": 50,
            "nilai_uas": 55,
            "nilai_tugas": 52,
        },
        {
            "nama": "Dewi Lestari",
            "nim": "123140104",
            "nilai_uts": 40,
            "nilai_uas": 45,
            "nilai_tugas": 42,
        },
    ]

    for mhs in daftar_mahasiswa:
        nilai_akhir = hitung_nilai_akhir(
            mhs["nilai_uts"], mhs["nilai_uas"], mhs["nilai_tugas"]
        )
        mhs["nilai_akhir"] = nilai_akhir
        mhs["grade"] = tentukan_grade(nilai_akhir)

    print("=== Data Nilai Mahasiswa ===")
    tampilkan_tabel(daftar_mahasiswa)

    tertinggi = max(daftar_mahasiswa, key=lambda m: m["nilai_akhir"])
    terendah = min(daftar_mahasiswa, key=lambda m: m["nilai_akhir"])

    print("\n--- Ringkasan Nilai ---")
    print(
        f"Nilai Tertinggi : {tertinggi['nama']} ({tertinggi['nim']}) "
        f"- {tertinggi['nilai_akhir']:.2f} (Grade {tertinggi['grade']})"
    )
    print(
        f"Nilai Terendah  : {terendah['nama']} ({terendah['nim']}) "
        f"- {terendah['nilai_akhir']:.2f} (Grade {terendah['grade']})"
    )


if __name__ == "__main__":
    main()
