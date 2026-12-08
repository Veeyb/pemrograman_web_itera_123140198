"""Program utama untuk menguji modul math_operations."""

import math_operations
from math_operations import (
    PI,
    celsius_ke_fahrenheit,
    celsius_ke_kelvin,
    keliling_lingkaran,
    luas_lingkaran,
)


def main() -> None:
    """Menjalankan pengujian seluruh fungsi pada modul math_operations dengan input."""
    print("=== Pengujian Modul Matematika (math_operations) ===")
    print(f"Konstanta PI yang digunakan: {PI}\n")

    try:
        # Menggunakan cara impor: import math_operations
        print("--- 1. Persegi (via import math_operations) ---")
        sisi = float(input("Masukkan panjang sisi persegi: "))
        print(f"Luas Persegi     : {math_operations.luas_persegi(sisi):.2f}")
        print(f"Keliling Persegi : {math_operations.keliling_persegi(sisi):.2f}\n")

        print("--- 2. Persegi Panjang (via import math_operations) ---")
        panjang = float(input("Masukkan panjang persegi panjang: "))
        lebar = float(input("Masukkan lebar persegi panjang  : "))
        print(
            f"Luas Persegi Panjang     : "
            f"{math_operations.luas_persegi_panjang(panjang, lebar):.2f}"
        )
        print(
            f"Keliling Persegi Panjang : "
            f"{math_operations.keliling_persegi_panjang(panjang, lebar):.2f}\n"
        )

        # Menggunakan cara impor: from math_operations import ...
        print("--- 3. Lingkaran (via from math_operations import ...) ---")
        jari_jari = float(input("Masukkan jari-jari lingkaran: "))
        print(f"Luas Lingkaran     : {luas_lingkaran(jari_jari):.2f}")
        print(f"Keliling Lingkaran : {keliling_lingkaran(jari_jari):.2f}\n")

        print("--- 4. Konversi Suhu (via from math_operations import ...) ---")
        suhu_c = float(input("Masukkan suhu dalam Celsius: "))
        print(f"Ke Fahrenheit : {celsius_ke_fahrenheit(suhu_c):.2f} F")
        print(f"Ke Kelvin     : {celsius_ke_kelvin(suhu_c):.2f} K")
    except ValueError:
        print("Error: Masukkan nilai angka yang valid.")


if __name__ == "__main__":
    main()
