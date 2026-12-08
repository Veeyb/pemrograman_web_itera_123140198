# ==============================================================================
# Latihan Mandiri 1: Pemodelan Entitas Sistem Kasir Toko Online
# ==============================================================================
#
# 1. Entitas: Produk
#    Atribut Data:
#    - id_produk (str): Kode unik identitas produk
#    - nama_produk (str): Nama barang yang dijual
#    - harga (float): Harga satuan produk dalam Rupiah
#    - stok (int): Jumlah ketersediaan barang di gudang
#
#    Metode Perilaku:
#    - kurangi_stok(jumlah): Mengurangi stok saat produk dibeli
#    - tampilkan_info(): Menampilkan detail nama, harga, dan sisa stok
#
# 2. Entitas: Keranjang
#    Atribut Data:
#    - id_keranjang (str): Kode unik keranjang belanja
#    - daftar_item (dict): Menyimpan pasangan produk dan kuantitasnya
#    - total_harga (float): Akumulasi harga seluruh item di keranjang
#
#    Metode Perilaku:
#    - tambah_item(produk, jumlah): Menambahkan produk ke dalam keranjang
#    - hitung_total(): Menghitung ulang total harga belanjaan
#
# 3. Entitas: Pengguna
#    Atribut Data:
#    - id_pengguna (str): Kode unik pengguna
#    - nama (str): Nama lengkap pengguna
#    - email (str): Alamat email untuk akun dan notifikasi
#    - alamat_pengiriman (str): Alamat tujuan pengiriman pesanan
#
#    Metode Perilaku:
#    - checkout(keranjang): Memproses pesanan dari keranjang menjadi transaksi
#    - perbarui_alamat(alamat_baru): Mengubah alamat pengiriman pengguna
# ==============================================================================

print("Pemodelan entitas sistem kasir toko online berhasil dimuat.")
