import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('Aplikasi Manajemen Buku Pribadi', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('menampilkan pesan validasi saat form disubmit dalam keadaan kosong', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /tambah buku/i }));

    expect(screen.getByText(/judul buku wajib diisi/i)).toBeInTheDocument();
    expect(screen.getByText(/nama penulis wajib diisi/i)).toBeInTheDocument();
  });

  it('dapat menambahkan buku baru ke daftar', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText(/judul buku/i), {
      target: { value: 'Atomic Habits' },
    });
    fireEvent.change(screen.getByLabelText(/^penulis$/i), {
      target: { value: 'James Clear' },
    });
    fireEvent.change(screen.getByLabelText(/^status$/i), {
      target: { value: 'milik' },
    });

    fireEvent.click(screen.getByRole('button', { name: /tambah buku/i }));

    expect(screen.getByText('Atomic Habits')).toBeInTheDocument();
    expect(screen.getByText(/James Clear/i)).toBeInTheDocument();
  });

  it('dapat mengedit buku yang sudah ada', () => {
    render(<App />);

    const editButtons = screen.getAllByRole('button', { name: /edit/i });
    fireEvent.click(editButtons[0]);

    const titleInput = screen.getByLabelText(/judul buku/i);
    fireEvent.change(titleInput, { target: { value: 'Clean Code (Edisi Revisi)' } });
    fireEvent.click(screen.getByRole('button', { name: /simpan perubahan/i }));

    expect(screen.getByText('Clean Code (Edisi Revisi)')).toBeInTheDocument();
  });

  it('dapat menghapus buku dari daftar', () => {
    render(<App />);

    expect(screen.getByText('Clean Code')).toBeInTheDocument();
    const deleteButtons = screen.getAllByRole('button', { name: /hapus/i });
    fireEvent.click(deleteButtons[0]);

    expect(screen.queryByText('Clean Code')).not.toBeInTheDocument();
  });

  it('dapat memfilter buku berdasarkan status dan kata kunci pencarian', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Sedang Dibaca' }));
    expect(screen.getByText('The Pragmatic Programmer')).toBeInTheDocument();
    expect(screen.queryByText('Clean Code')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Semua' }));
    fireEvent.change(screen.getByPlaceholderText(/cari judul atau penulis/i), {
      target: { value: 'Kleppmann' },
    });

    expect(
      screen.getByText('Designing Data-Intensive Applications')
    ).toBeInTheDocument();
    expect(screen.queryByText('Clean Code')).not.toBeInTheDocument();
  });

  it('dapat berpindah ke halaman Statistik melalui navigasi', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('link', { name: /statistik/i }));
    expect(screen.getByText(/statistik koleksi buku/i)).toBeInTheDocument();
    expect(screen.getByText(/total buku/i)).toBeInTheDocument();
  });
});
