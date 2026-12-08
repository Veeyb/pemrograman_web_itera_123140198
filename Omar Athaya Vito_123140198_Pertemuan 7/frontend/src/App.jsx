import { useEffect, useState } from "react";

export default function App() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [catName, setCatName] = useState("");
  const [catDesc, setCatDesc] = useState("");
  const [prodName, setProdName] = useState("");
  const [prodPrice, setProdPrice] = useState("");
  const [prodStock, setProdStock] = useState("");
  const [prodCatId, setProdCatId] = useState("");
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      const [catRes, prodRes] = await Promise.all([
        fetch("/api/categories"),
        fetch("/api/products"),
      ]);
      const catJson = await catRes.json();
      const prodJson = await prodRes.json();
      setCategories(catJson.data || []);
      setProducts(prodJson.data || []);
      if (!prodCatId && catJson.data?.length > 0) {
        setProdCatId(String(catJson.data[0].id));
      }
    } catch {
      setError("Gagal terhubung ke backend Pyramid (pastikan pserve berjalan).");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddCategory = async (e) => {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: catName, description: catDesc }),
    });
    if (!res.ok) {
      const err = await res.json();
      setError(JSON.stringify(err.error));
      return;
    }
    setCatName("");
    setCatDesc("");
    fetchData();
  };

  const handleDeleteCategory = async (id) => {
    await fetch(`/api/categories/${id}`, { method: "DELETE" });
    fetchData();
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: prodName,
        price: Number(prodPrice),
        stock: Number(prodStock || 0),
        category_id: Number(prodCatId),
      }),
    });
    if (!res.ok) {
      const err = await res.json();
      setError(JSON.stringify(err.error));
      return;
    }
    setProdName("");
    setProdPrice("");
    setProdStock("");
    fetchData();
  };

  const handleDeleteProduct = async (id) => {
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    fetchData();
  };

  return (
    <div style={{ maxWidth: 860, margin: "2rem auto", fontFamily: "system-ui, sans-serif", padding: "0 1rem" }}>
      <h1>Manajemen Katalog Toko (Pyramid + React)</h1>
      {error && <p style={{ color: "#b91c1c", background: "#fee2e2", padding: "0.75rem", borderRadius: 6 }}>{error}</p>}

      <section style={{ marginBottom: "2rem" }}>
        <h2>Kategori</h2>
        <form onSubmit={handleAddCategory} style={{ display: "flex", gap: 8, marginBottom: 12 }}>
          <input placeholder="Nama kategori" value={catName} onChange={(e) => setCatName(e.target.value)} required />
          <input placeholder="Deskripsi" value={catDesc} onChange={(e) => setCatDesc(e.target.value)} />
          <button type="submit">Tambah Kategori</button>
        </form>
        <ul>
          {categories.map((c) => (
            <li key={c.id} style={{ marginBottom: 6 }}>
              <strong>{c.name}</strong> {c.description ? `- ${c.description}` : ""}{" "}
              <button onClick={() => handleDeleteCategory(c.id)}>Hapus</button>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Produk</h2>
        <form onSubmit={handleAddProduct} style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
          <input placeholder="Nama produk" value={prodName} onChange={(e) => setProdName(e.target.value)} required />
          <input type="number" placeholder="Harga" value={prodPrice} onChange={(e) => setProdPrice(e.target.value)} required />
          <input type="number" placeholder="Stok" value={prodStock} onChange={(e) => setProdStock(e.target.value)} />
          <select value={prodCatId} onChange={(e) => setProdCatId(e.target.value)} required>
            <option value="">Pilih Kategori</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <button type="submit">Tambah Produk</button>
        </form>
        <ul>
          {products.map((p) => (
            <li key={p.id} style={{ marginBottom: 6 }}>
              <strong>{p.name}</strong> — Rp {Number(p.price).toLocaleString("id-ID")} (Stok: {p.stock}) [{p.category_name}]{" "}
              <button onClick={() => handleDeleteProduct(p.id)}>Hapus</button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
