# Latihan Mandiri 3: Game Tebak Angka Rahasia Sederhana

angka_rahasia = 7

while True:
    tebakan = int(input("Tebak angka rahasia (1-10): "))
    if tebakan < angka_rahasia:
        print("Terlalu kecil!")
    elif tebakan > angka_rahasia:
        print("Terlalu besar!")
    else:
        print("Selamat, tebakan benar!")
        break
