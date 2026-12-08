from abc import ABC, abstractmethod


class FileStorage(ABC):
    @abstractmethod
    def upload_file(self, nama_file: str, data_bytes: bytes) -> None:
        pass

    @abstractmethod
    def download_file(self, nama_file: str) -> bytes | None:
        pass


class LocalDiskStorage(FileStorage):
    def __init__(self, folder_lokal: str = "./storage"):
        self.folder_lokal = folder_lokal
        self._files: dict[str, bytes] = {}

    def upload_file(self, nama_file: str, data_bytes: bytes) -> None:
        self._files[nama_file] = data_bytes
        print(f"[LocalDisk] '{nama_file}' ({len(data_bytes)} bytes) disimpan ke {self.folder_lokal}.")

    def download_file(self, nama_file: str) -> bytes | None:
        data = self._files.get(nama_file)
        if data is None:
            print(f"[LocalDisk] File '{nama_file}' tidak ditemukan.")
            return None
        print(f"[LocalDisk] Mengunduh '{nama_file}' dari {self.folder_lokal}.")
        return data


class CloudStorage(FileStorage):
    def __init__(self, bucket_name: str = "itera-cloud-bucket"):
        self.bucket_name = bucket_name
        self._objects: dict[str, bytes] = {}

    def upload_file(self, nama_file: str, data_bytes: bytes) -> None:
        self._objects[nama_file] = data_bytes
        print(f"[CloudStorage] '{nama_file}' ({len(data_bytes)} bytes) diunggah ke bucket '{self.bucket_name}'.")

    def download_file(self, nama_file: str) -> bytes | None:
        data = self._objects.get(nama_file)
        if data is None:
            print(f"[CloudStorage] File '{nama_file}' tidak ditemukan di bucket '{self.bucket_name}'.")
            return None
        print(f"[CloudStorage] Mengunduh '{nama_file}' dari bucket '{self.bucket_name}'.")
        return data


if __name__ == "__main__":
    local = LocalDiskStorage("/data/uploads")
    cloud = CloudStorage("paw-pertemuan5")

    sample_data = b"Halo, ini adalah isi berkas uji coba."
    for storage in (local, cloud):
        storage.upload_file("catatan.txt", sample_data)
        hasil = storage.download_file("catatan.txt")
        print(f"Isi terunduh: {hasil.decode('utf-8')}\n")
