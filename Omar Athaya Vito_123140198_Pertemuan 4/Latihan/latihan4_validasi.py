# Latihan Mandiri 4: Fungsi Validator Password

def validasi_password(password: str) -> bool:
    if len(password) < 8:
        return False
    return any(karakter.isdigit() for karakter in password)


if __name__ == "__main__":
    daftar_uji = ["abc123", "password", "Rahasia123", "ITERA2026", "short1"]
    for pwd in daftar_uji:
        status = "VALID" if validasi_password(pwd) else "TIDAK VALID"
        print(f"Password '{pwd}': {status}")
