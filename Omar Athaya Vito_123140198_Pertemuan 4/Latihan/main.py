from password_gen import buat_password_acak


if __name__ == "__main__":
    print("Password acak (default 8):", buat_password_acak())
    print("Password acak (12 karakter):", buat_password_acak(12))
