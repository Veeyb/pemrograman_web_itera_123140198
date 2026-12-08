// Latihan: Classes, Inheritance, Getter/Setter, Computed Properties, Default Params

// 1 & 2. Class Product dengan inheritance ke DigitalProduct dan PhysicalProduct + Getter/Setter
class Product {
  constructor(name, price) {
    this.name = name;
    this._price = price;
  }

  get price() {
    return this._price;
  }

  set price(value) {
    if (value < 0) {
      throw new Error("Harga tidak boleh negatif.");
    }
    this._price = value;
  }

  getInfo() {
    return `${this.name} - Rp ${this._price.toLocaleString("id-ID")}`;
  }
}

class DigitalProduct extends Product {
  constructor(name, price, fileSizeMB) {
    super(name, price);
    this.fileSizeMB = fileSizeMB;
  }

  getInfo() {
    return `${super.getInfo()} (Digital, ${this.fileSizeMB} MB)`;
  }
}

class PhysicalProduct extends Product {
  constructor(name, price, weightKg) {
    super(name, price);
    this.weightKg = weightKg;
  }

  getInfo() {
    return `${super.getInfo()} (Fisik, ${this.weightKg} kg)`;
  }
}

const ebook = new DigitalProduct("E-Book JS Next Gen", 75000, 12);
const keyboard = new PhysicalProduct("Mechanical Keyboard", 450000, 0.9);
console.log(ebook.getInfo());
console.log(keyboard.getInfo());

// 3. Computed property names untuk membuat object dengan dynamic keys
const keyPrefix = "status";
const dynamicObj = {
  [`${keyPrefix}_aktif`]: true,
  [`${keyPrefix}_level`]: "Admin",
};
console.log("Dynamic Object:", dynamicObj);

// 4. Combine default parameters dengan destructuring dalam function parameter
const buatProfil = ({ nama = "Anonim", role = "Mahasiswa", aktif = true } = {}) => {
  return `${nama} (${role}) - Aktif: ${aktif}`;
};
console.log(buatProfil({ nama: "Omar" }));
console.log(buatProfil());
