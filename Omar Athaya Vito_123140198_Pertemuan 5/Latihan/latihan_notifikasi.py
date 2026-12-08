class NotifikasiEmail:
    def kirim(self, pesan: str, penerima: str) -> None:
        print(f"[EMAIL] Ke {penerima}: {pesan}")


class NotifikasiSMS:
    def kirim(self, pesan: str, penerima: str) -> None:
        print(f"[SMS] Ke {penerima}: {pesan}")


class NotifikasiWhatsApp:
    def kirim(self, pesan: str, penerima: str) -> None:
        print(f"[WHATSAPP] Ke {penerima}: {pesan}")


def broadcast_pengumuman(daftar_channel: list, pesan: str) -> None:
    print("=== Memulai Broadcast Pengumuman Darurat ===")
    for channel, penerima in daftar_channel:
        channel.kirim(pesan, penerima)


if __name__ == "__main__":
    saluran = [
        (NotifikasiEmail(), "admin@itera.ac.id"),
        (NotifikasiSMS(), "+6281234567890"),
        (NotifikasiWhatsApp(), "+6289876543210"),
    ]
    broadcast_pengumuman(saluran, "Pemeliharaan server dimulai pukul 23:00 WIB.")
