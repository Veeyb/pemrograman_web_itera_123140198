// Latihan: Let, Const, Arrow Functions, & Template Literals

// 1. Coba ubah nilai const dan tangkap error-nya
const PI = 3.14;
try {
  // @ts-ignore
  PI = 3.14159;
} catch (error) {
  console.log("Error mengubah const:", error.message);
}

// 2. Bandingkan behavior var vs let di dalam dan luar block
if (true) {
  var variabelVar = "Bisa diakses di luar block (function-scoped)";
  let variabelLet = "Hanya di dalam block (block-scoped)";
  console.log("Di dalam block (let):", variabelLet);
}
console.log("Di luar block (var):", variabelVar);

// 3. Arrow function dengan berbagai sintaks
const sapa = () => "Halo dari arrow function tanpa parameter!";
const kuadrat = (x) => x * x;
const tambah = (a, b) => a + b;
const hitungLuasPersegiPanjang = (panjang, lebar) => {
  const luas = panjang * lebar;
  return `Luas: ${luas}`;
};

console.log(sapa());
console.log("Kuadrat 5:", kuadrat(5));
console.log("Tambah 3 + 7:", tambah(3, 7));
console.log(hitungLuasPersegiPanjang(10, 4));

// 4. Template literals untuk membuat HTML string
const mahasiswa = {
  nama: "Omar Athaya Vito",
  nim: "123140198",
  prodi: "Teknik Informatika",
};

const kartuHTML = `
  <div class="card">
    <h3>${mahasiswa.nama}</h3>
    <p>NIM: ${mahasiswa.nim}</p>
    <p>Prodi: ${mahasiswa.prodi}</p>
  </div>
`;
console.log("HTML String:\n", kartuHTML);
