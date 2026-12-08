# Tugas Pertemuan 7 - REST API Pyramid, SQLAlchemy, Alembic & Marshmallow

- **Nama**: Omar Athaya Vito
- **NIM**: 123140198
- **Mata Kuliah**: Paw RB

## Deskripsi Relasi Model
Aplikasi ini mengelola katalog toko dengan 2 model yang saling berelasi (*One-to-Many*):
1. **`Category`** (`categories`): `id`, `name` (unik), `description`. Memiliki relasi `products` ke banyak `Product`.
2. **`Product`** (`products`): `id`, `name`, `price`, `stock`, `category_id` (*Foreign Key* ke `categories.id`). Memiliki relasi `category` ke `Category`.

## Instalasi & Konfigurasi
1. Buat dan aktifkan virtual environment:
   ```bash
   python -m venv venv
   venv\Scripts\activate
   ```
2. Install dependensi:
   ```bash
   pip install -r requirements.txt
   pip install -e .
   ```
3. Salin `.env.example` menjadi `.env` dan sesuaikan `DATABASE_URL` PostgreSQL (atau gunakan SQLite default di `development.ini`).

## Migrasi Database (Alembic)
```bash
alembic upgrade head
```

## Menjalankan Server
```bash
pserve development.ini --reload
```

## Menjalankan Unit Test (pytest)
```bash
pytest -v
```

## Menjalankan Frontend React (Bonus)
```bash
cd frontend
npm install
npm run dev
```
