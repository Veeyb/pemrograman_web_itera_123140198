"""Program Penghitung BMI (Body Mass Index) Sederhana."""


def hitung_bmi(berat: float, tinggi: float) -> float:
    """Menghitung nilai Body Mass Index (BMI).

    Args:
        berat (float): Berat badan dalam satuan kilogram (kg).
        tinggi (float): Tinggi badan dalam satuan meter (m).

    Returns:
        float: Nilai BMI hasil perhitungan.
    """
    return berat / (tinggi * tinggi)


def kategori_bmi(bmi: float) -> str:
    """Menentukan kategori status berat badan berdasarkan nilai BMI.

    Args:
        bmi (float): Nilai BMI yang telah dihitung.

    Returns:
        str: Kategori status berat badan.
    """
    if bmi < 18.5:
        return "Berat badan kurang"
    elif 18.5 <= bmi < 25:
        return "Berat badan normal"
    elif 25 <= bmi < 30:
        return "Berat badan berlebih"
    else:
        return "Obesitas"


def main() -> None:
    """Fungsi utama untuk menerima input pengguna dan menampilkan hasil BMI."""
    print("=== Program Penghitung BMI Sederhana ===")
    try:
        berat = float(input("Masukkan berat badan (kg): "))
        tinggi = float(input("Masukkan tinggi badan (m): "))

        if berat <= 0 or tinggi <= 0:
            print("Error: Berat badan dan tinggi badan harus lebih dari 0.")
            return

        bmi = hitung_bmi(berat, tinggi)
        kategori = kategori_bmi(bmi)

        print("\n--- Hasil Perhitungan BMI ---")
        print(f"Berat Badan : {berat:.2f} kg")
        print(f"Tinggi Badan: {tinggi:.2f} m")
        print(f"Nilai BMI   : {bmi:.2f}")
        print(f"Kategori    : {kategori}")
    except ValueError:
        print("Error: Masukkan angka yang valid untuk berat dan tinggi badan.")


if __name__ == "__main__":
    main()
