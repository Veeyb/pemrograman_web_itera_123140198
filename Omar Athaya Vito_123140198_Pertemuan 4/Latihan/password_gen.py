import random
import string


def buat_password_acak(panjang: int = 8) -> str:
    karakter = string.ascii_letters + string.digits
    return "".join(random.choice(karakter) for _ in range(panjang))
