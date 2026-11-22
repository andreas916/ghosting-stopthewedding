# Hasil pengujian awal GHOSTING

Tanggal pengujian 22 November 2026. Lingkungan Linux amd64 di workspace pengembangan, bukan STB kelompok.

## Uji aturan domain

Node test runner: 19 lulus, 0 gagal. Cakupan: tanggal valid, kecocokan minat, data draf, destinasi tanpa ulasan, biaya nol, anggaran negatif, moda tidak dikenal, batas waktu dan biaya, data perpindahan hilang, tempat wajib tidak tersedia, perjalanan kembali, jadwal event, tanggal event berbeda, moderasi flag, tanggal testimoni, penutupan destinasi, dan biaya tidak diketahui.

## Uji API dengan PocketBase asli

PocketBase 0.40.5 Linux amd64: 6 kelompok uji lulus, 0 gagal. Database dibuat sementara dengan migrasi proyek dan akun uji acak, lalu dihapus.

1. Katalog, health, pagination, API key benar/salah, login wajib, dan penolakan akses API koleksi mentah.
2. Rekomendasi, generate itinerary, input tidak valid, dan event jadwal tetap.
3. Simpan/baca/ubah/hapus itinerary serta penolakan akses pengguna lain.
4. Pembuatan/pembaruan testimoni, kategori flag, pelaporan ganda, moderasi admin, ringkasan setelah disembunyikan, serta larangan penulis menerbitkan ulang konten tersembunyi.
5. Favorit idempoten, kepemilikan data, dan penghapusan oleh pemilik.
6. Destinasi draf tidak tampil dan filter tanggal event.

## Belum diverifikasi

Docker build, konfigurasi Nginx saat berjalan, resource STB ARM64, jaringan kelompok, Cloudflare Tunnel, HTTPS domain kelas, API dua mitra, dan aplikasi mobile. File Compose baru diperiksa strukturnya, belum dijalankan karena Docker tidak tersedia pada lingkungan pengembangan.

Status pengujian lokal tidak sama dengan bukti deployment atau penyelesaian pengumpulan Tugas 2. Tambahkan hasil uji STB dan URL yang benar-benar aktif setelah penerapan.


## Pembaruan dari log kelompok pada STB

Kelompok menjalankan deployment di /www/apps/ghosting-backend. Core healthy dan gateway aktif; /api/health dan katalog mengembalikan 200. Generator contoh menghasilkan 3 destinasi, total Rp28.000, selesai 11:51. Enam suite tests/integration.py berhasil dijalankan kelompok pada STB. Screenshot HP menunjukkan aplikasi terbuka, tetapi alamat Quick Tunnel belum dapat ditemukan (UnknownHostException), sehingga koneksi API dari HP belum terbukti. Sesi SSH dan status tunnel akan dicek saat pengelola STB tersedia.
