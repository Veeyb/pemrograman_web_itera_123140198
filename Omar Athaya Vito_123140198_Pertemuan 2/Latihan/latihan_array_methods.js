// Latihan: Modern Array Methods (reduce, map, filter, flatMap)

const transaksi = [
  { id: 1, kategori: "Elektronik", jumlah: 2, harga: 1500000, lunas: true },
  { id: 2, kategori: "Buku", jumlah: 3, harga: 80000, lunas: true },
  { id: 3, kategori: "Elektronik", jumlah: 1, harga: 500000, lunas: false },
  { id: 4, kategori: "Buku", jumlah: 2, harga: 120000, lunas: true },
];

// 1. Implementasi fungsi groupBy menggunakan reduce()
const groupBy = (arr, key) =>
  arr.reduce((acc, item) => {
    const groupKey = item[key];
    acc[groupKey] = acc[groupKey] || [];
    acc[groupKey].push(item);
    return acc;
  }, {});

console.log("Group by kategori:", groupBy(transaksi, "kategori"));

// 2. Fungsi untuk menghitung rata-rata dari array of objects
const hitungRataRata = (arr, key) => {
  if (arr.length === 0) return 0;
  const total = arr.reduce((sum, item) => sum + item[key], 0);
  return total / arr.length;
};
console.log("Rata-rata harga:", hitungRataRata(transaksi, "harga"));

// 3. Transform struktur array bersarang menjadi struktur flat
const kelas = [
  { namaKelas: "PAW-RA", mahasiswa: ["Omar", "Budi"] },
  { namaKelas: "PAW-RB", mahasiswa: ["Siti", "Andi"] },
];
const semuaMahasiswa = kelas.flatMap((k) => k.mahasiswa);
console.log("Array flat mahasiswa:", semuaMahasiswa);

// 4. Gabungkan filter, map, dan reduce untuk analisis data kompleks
// Total pendapatan dari transaksi yang sudah lunas
const totalPendapatanLunas = transaksi
  .filter((t) => t.lunas)
  .map((t) => t.jumlah * t.harga)
  .reduce((total, subtotal) => total + subtotal, 0);

console.log("Total pendapatan lunas: Rp", totalPendapatanLunas.toLocaleString("id-ID"));
