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

## Deployment dan pengujian STB kelompok

Deployment di `/www/apps/ghosting-backend` berhasil dibangun dan dijalankan pada STB ARM64. Core berstatus healthy, gateway berjalan dan enam suite `tests/integration.py` lulus menggunakan binary PocketBase dari container serta database uji sementara.

Pada 23 November 2026, connector Docker k02-stopthewedding mencatat empat koneksi tunnel terdaftar. Health publik https://stw.stei.site/api/health menghasilkan HTTP/2 200, service GHOSTING, database ok dan status ok. Browser HP serta aplikasi Android kelompok juga berhasil mengakses layanan.

Uji aplikasi melalui API publik membuktikan katalog, login/logout, generate/simpan/buka itinerary, favorit, testimoni dan ringkasan flag. Setelah login ulang, itinerary dan favorit tetap tersedia. Contoh generator menghasilkan tiga tempat, Rp28.000 dan selesai 11:51. Rincian interaksi perangkat ada pada `mobile/docs/HASIL_UJI.md` dari root repositori.

## Batas verifikasi

Bukti Docker dan HTTPS di atas berasal dari log serta screenshot kelompok. Tidak ada klaim pengukuran penggunaan CPU/memori STB atau uji ketahanan jangka panjang; batas resource sudah dinyatakan dalam Compose. API dua mitra tetap not_connected. Uji UI browser dan APK belum selesai. Detail lokasi penyimpanan data dan akun fiktif tetap mengikuti konfigurasi proyek.
