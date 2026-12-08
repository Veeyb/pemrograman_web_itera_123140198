# Aplikasi RESTful API Manajemen Mahasiswa & Matakuliah (Pyramid Framework)

- **Nama:** Omar Athaya Vito
- **NIM:** 123140198
- **Kelas Praktikum:** RB

## Deskripsi Singkat
Aplikasi web RESTful API berbasis **Pyramid Framework** dan **PostgreSQL** menggunakan **SQLAlchemy ORM** serta **Alembic** untuk migrasi skema database. Aplikasi ini menyediakan operasi CRUD lengkap untuk manajemen data **Mahasiswa** (`/api/mahasiswa`) dan **Matakuliah** (`/api/matakuliah`).

## Struktur Proyek
- `pyramid_mahasiswa/models/mahasiswa.py`: Model ORM `Mahasiswa`
- `pyramid_mahasiswa/models/matakuliah.py`: Model ORM `Matakuliah`
- `pyramid_mahasiswa/models/__init__.py`: Registrasi model dan konfigurasi session SQLAlchemy + `zope.sqlalchemy`
- `pyramid_mahasiswa/alembic/versions/`: Skrip revisi migrasi Alembic
- `pyramid_mahasiswa/scripts/initialize_db.py`: Skrip seeding data awal (2 Mahasiswa, 3 Matakuliah)
- `pyramid_mahasiswa/views/mahasiswa.py`: View controller CRUD Mahasiswa
- `pyramid_mahasiswa/views/matakuliah.py`: View controller CRUD Matakuliah (dengan validasi `sks > 0` dan `semester > 0`)
- `pyramid_mahasiswa/routes.py`: Konfigurasi URL dispatch dengan predikat `request_method`

## Instalasi & Menjalankan Aplikasi

1. **Aktifkan Virtual Environment**
   ```powershell
   ..\venv\Scripts\Activate.ps1
   ```

2. **Migrasi Database (Alembic)**
   ```powershell
   ..\venv\Scripts\alembic.exe -c development.ini upgrade head
   ```

3. **Seeding Data Awal**
   ```powershell
   ..\venv\Scripts\python.exe -m pyramid_mahasiswa.scripts.initialize_db development.ini
   ```

4. **Menjalankan Server Development**
   ```powershell
   ..\venv\Scripts\pserve.exe development.ini --reload
   ```
   Server berjalan pada `http://localhost:6543`.

## Endpoint API

### Mahasiswa
- `GET /api/mahasiswa` — Mengambil seluruh daftar mahasiswa
- `GET /api/mahasiswa/{id}` — Mengambil detail mahasiswa berdasarkan ID (404 jika tidak ditemukan)
- `POST /api/mahasiswa` — Menambahkan mahasiswa baru (validasi field wajib `nim`, `nama`, `jurusan` -> 400 jika tidak lengkap)
- `PUT /api/mahasiswa/{id}` — Memperbarui data mahasiswa
- `DELETE /api/mahasiswa/{id}` — Menghapus data mahasiswa

### Matakuliah
- `GET /api/matakuliah` — Mengambil seluruh daftar matakuliah
- `GET /api/matakuliah/{id}` — Mengambil detail matakuliah berdasarkan ID (404 jika tidak ditemukan)
- `POST /api/matakuliah` — Menambahkan matakuliah baru (validasi field wajib `kode_mk`, `nama_mk`, `sks`, `semester`, serta `sks > 0` dan `semester > 0` -> 400 jika tidak valid)
- `PUT /api/matakuliah/{id}` — Memperbarui data matakuliah
- `DELETE /api/matakuliah/{id}` — Menghapus data matakuliah

## Bukti Pengujian (Screenshot)
Tambahkan tangkapan layar hasil eksekusi pengujian cURL / Postman untuk seluruh endpoint di bawah ini (simpan gambar di folder `screenshots/`):

### 1. Endpoint Mahasiswa

![Screenshot](mahasiswa.png)

### 2. Endpoint Matakuliah

![Screenshot](matakuliah.png)
