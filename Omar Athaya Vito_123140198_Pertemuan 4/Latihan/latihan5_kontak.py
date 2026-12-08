# Latihan Mandiri 5: Katalog Kontak Sederhana

kontak = {
    "Omar": "081234567890",
    "Budi": "082345678901",
    "Siti": "083456789012",
}


def tambah_kontak(nama: str, nomor: str) -> None:
    kontak[nama] = nomor
    print(f"Kontak '{nama}' berhasil ditambahkan.")


def cari_kontak(nama: str) -> None:
    nomor = kontak.get(nama)
    if nomor:
        print(f"Nomor {nama}: {nomor}")
    else:
        print(f"Kontak '{nama}' tidak ditemukan.")


def tampilkan_semua_kontak() -> None:
    print("=== Daftar Kontak ===")
    for nama, nomor in kontak.items():
        print(f"- {nama}: {nomor}")


if __name__ == "__main__":
    tambah_kontak("Andi", "084567890123")
    cari_kontak("Omar")
    cari_kontak("TidakAda")
    tampilkan_semua_kontak()
