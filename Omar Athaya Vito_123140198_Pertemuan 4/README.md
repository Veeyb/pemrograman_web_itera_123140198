# Tugas Pertemuan 4 - Pemrograman Web (Python)

## Identitas Mahasiswa
- **Nama**: Omar Athaya Vito
- **NIM**: 123140198

## Deskripsi Program

1. **`tugas1_bmi.py` (Program Penghitung BMI Sederhana)**
   - Meminta input berat badan (kg) dan tinggi badan (m) dari pengguna.
   - Menghitung nilai BMI menggunakan rumus `berat / (tinggi * tinggi)`.
   - Menentukan kategori berat badan (`Berat badan kurang`, `Berat badan normal`, `Berat badan berlebih`, atau `Obesitas`) menggunakan percabangan `if-elif-else`.
   - Menampilkan hasil BMI dengan 2 angka desimal menggunakan f-string.

2. **`tugas2_nilai_mahasiswa.py` (Program Pengelolaan Data Nilai Mahasiswa)**
   - Menyimpan minimal 5 data mahasiswa dalam struktur `list` of `dict` dengan kunci `nama`, `nim`, `nilai_uts`, `nilai_uas`, dan `nilai_tugas`.
   - Menghitung nilai akhir dengan bobot `30% UTS + 40% UAS + 30% Tugas` serta menentukan grade (`A` hingga `E`).
   - Menampilkan seluruh data mahasiswa dalam format tabel yang rapi di terminal.
   - Mencari dan menampilkan mahasiswa dengan nilai akhir tertinggi dan terendah.

3. **`math_operations.py` & `main.py` (Modul Matematika & Program Utama)**
   - `math_operations.py` berisi konstanta `PI = 3.14159`, fungsi luas dan keliling untuk 3 bangun datar (persegi, persegi panjang, lingkaran), serta 2 fungsi konversi suhu (Celsius ke Fahrenheit dan Celsius ke Kelvin).
   - `main.py` mengimpor modul `math_operations` menggunakan dua cara berbeda (`import math_operations` dan `from math_operations import ...`) serta meminta `input()` dari pengguna untuk menguji seluruh fungsi yang tersedia.

## Cara Menjalankan Program

Pastikan Python 3 sudah terpasang, lalu jalankan perintah berikut di terminal dari dalam folder proyek:

```bash
# Soal 1: Program Penghitung BMI
python tugas1_bmi.py

# Soal 2: Program Pengelolaan Data Nilai Mahasiswa
python tugas2_nilai_mahasiswa.py

# Soal 3: Program Utama Modul Matematika
python main.py
```

## Screenshot Bukti Eksekusi Program


- **Soal 1 (`tugas1_bmi.py`)**:

   ![Screenshot Tugas 1](t1.png)
   
- **Soal 2 (`tugas2_nilai_mahasiswa.py`)**:

   ![Screenshot Tugas 2](t2.png)

- **Soal 3 (`main.py`)**:

   ![Screenshot Main](main.png)
