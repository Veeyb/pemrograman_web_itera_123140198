# StudentDash — Personal Dashboard Mahasiswa

**StudentDash** adalah aplikasi *personal dashboard* interaktif berbasis web yang dirancang khusus untuk membantu produktivitas mahasiswa sehari-hari. Desain antarmuka mengacu pada referensi Penpot (`Dash (dark)` dan `Dash (light)`) dengan tata letak *bento grid*, palet warna gelap (`#141416`, `#1c1d20`, `#31efb8`), serta dukungan mode terang (*light mode*).

## Fitur Utama
- **Manajemen Tugas & Catatan (CRUD):** Tambah, edit, tandai selesai, filter berdasarkan kategori (*Tugas*, *Catatan*, *Ujian*), cari, dan hapus item.
- **Jadwal Kuliah (CRUD):** Kelola jadwal mata kuliah mingguan beserta hari, jam, dan ruang kelas.
- **Penyimpanan Lokal (`localStorage`):** Seluruh data tugas, jadwal kuliah, dan preferensi tema tersimpan otomatis di browser.
- **Cuaca Real-time Kampus ITERA:** Mengambil data suhu dan kecepatan angin terkini di ITERA (Lampung Selatan) melalui Open-Meteo API.
- **Inspirasi Harian:** Menampilkan kutipan motivasi acak dari DummyJSON Quotes API.
- **Sinkronisasi Contoh Tugas:** Menginisialisasi daftar tugas awal dari JSONPlaceholder API.
- **Jam Digital & Tema:** Jam *real-time* dan tombol *toggle* Dark/Light mode.

## Screenshot Antarmuka
> Buka `index.html` di browser, lalu ambil screenshot antarmuka yang sudah jadi dan simpan sebagai `screenshot.png` di folder ini.

![Screenshot StudentDash](screenshot.png)

## Daftar Fitur ES6+ & Baris Kode (`app.js`)
1. **`let` dan `const`:** Digunakan secara konsisten di seluruh `app.js` (contoh: `const newItem` pada baris 169, `const filtered` pada baris 231, `const res` pada baris 291).
2. **Classes (`class`):**
   - `class TaskItem` — baris 2–10
   - `class ScheduleItem` — baris 13–20
   - `class DashboardApp` — baris 23–365
3. **Arrow Functions (`=>`):**
   - Event listener `submit` form tugas — baris 93
   - Event listener `input` pencarian — baris 105
   - Filter & mapping array pada `toggleTask`, `updateTask`, `deleteTask`, `renderTasks` — baris 175, 181, 187, 231–263
4. **Template Literals (`` ` ``):**
   - Rendering dinamis daftar tugas pada `renderTasks()` — baris 238–259
   - Rendering dinamis jadwal kuliah pada `renderSchedules()` — baris 276–289
   - Format tampilan cuaca & kutipan pada `fetchWeather()` dan `fetchQuote()` — baris 296–298, 307–308
5. **Asynchronous Functions (`async` / `await` & `fetch()`):**
   - `async init()` — baris 144–153
   - `async fetchWeather()` — baris 291–302
   - `async fetchQuote()` — baris 304–313
   - `async fetchSampleTasks()` — baris 315–329
6. **Destructuring & Spread Operator (`...`):**
   - Destructuring parameter pada `constructor` `TaskItem` (baris 3), `ScheduleItem` (baris 14), `addTask` (baris 168), `updateTask` (baris 180), dan `renderTasks` (baris 240).
   - Spread operator untuk pembaruan state *immutable* pada `addTask` (baris 170), `toggleTask` (baris 175), `addSchedule` (baris 194), dan `fetchSampleTasks` (baris 323).
