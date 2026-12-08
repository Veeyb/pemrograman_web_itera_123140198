# Latihan Mandiri 2: Kalkulator Konversi Suhu Interaktif

celcius = float(input("Masukkan suhu dalam Celcius: "))
fahrenheit = celcius * 9 / 5 + 32
kelvin = celcius + 273.15

print(f"Suhu Celcius    : {celcius:.2f} °C")
print(f"Suhu Fahrenheit : {fahrenheit:.2f} °F")
print(f"Suhu Kelvin     : {kelvin:.2f} K")
