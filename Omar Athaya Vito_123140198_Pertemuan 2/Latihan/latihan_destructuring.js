// Latihan: Destructuring & Spread/Rest Operators

// 1. Destructure object dengan nested properties minimal 3 level
const universitas = {
  nama: "ITERA",
  fakultas: {
    namaFakultas: "FTI",
    prodi: {
      namaProdi: "Teknik Informatika",
      akreditasi: "Baik Sekali",
    },
  },
};

const {
  nama: namaKampus,
  fakultas: {
    namaFakultas,
    prodi: { namaProdi, akreditasi },
  },
} = universitas;
console.log({ namaKampus, namaFakultas, namaProdi, akreditasi });

// 2. Function dengan rest parameters yang mengembalikan statistik (min, max, average)
const hitungStatistik = (...angka) => {
  if (angka.length === 0) return { min: 0, max: 0, average: 0 };
  const min = Math.min(...angka);
  const max = Math.max(...angka);
  const total = angka.reduce((acc, val) => acc + val, 0);
  const average = total / angka.length;
  return { min, max, average };
};
console.log("Statistik:", hitungStatistik(80, 95, 70, 88, 92));

// 3. Merge 3 objects dengan spread operator dan override beberapa properties
const defaultConfig = { theme: "light", lang: "id", timeout: 3000 };
const userConfig = { theme: "dark", fontSize: 16 };
const envConfig = { timeout: 5000, debug: true };

const finalConfig = {
  ...defaultConfig,
  ...userConfig,
  ...envConfig,
  lang: "en", // override property
};
console.log("Merged Config:", finalConfig);

// 4. Destructuring dalam loop for...of
const daftarMahasiswa = [
  { nama: "Omar", nilai: 90 },
  { nama: "Budi", nilai: 85 },
  { nama: "Siti", nilai: 92 },
];

for (const { nama, nilai } of daftarMahasiswa) {
  console.log(`Mahasiswa: ${nama}, Nilai: ${nilai}`);
}
