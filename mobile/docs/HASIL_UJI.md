# Hasil pengujian GHOSTING Mobile

Pembaruan 23 November 2026. Backend publik: https://stw.stei.site/api. Hasil perangkat di bawah berdasarkan screenshot dan konfirmasi kelompok pada Android melalui Expo Go; bukan pengujian UI otomatis oleh pembuat source.

## Pemeriksaan otomatis

| Pemeriksaan | Hasil | Lingkup |
| --- | --- | --- |
| TypeScript strict dan ESLint | Lulus | Source mobile |
| Jest | 10 lulus | URL, HTTP/auth, 401, login salah, error HTML, 204, offline/timeout dan validasi planner |
| Kontrak API | Lulus | PocketBase 0.40.5 terisolasi, database sementara |
| Ekspor web dan bundle Android awal | Lulus | Pembuatan bundle, bukan APK atau uji UI |

## Pengujian Android oleh kelompok

| Skenario | Hasil | Bukti aktual |
| --- | --- | --- |
| Health HTTPS dari browser HP | Berhasil | Konfirmasi kelompok; HTTP 200 juga tercatat pada curl |
| Pengaturan koneksi | Berhasil | URL https://stw.stei.site/api tersimpan dan katalog terhubung |
| Jelajah | Berhasil | 10 destinasi demo tampil; rekomendasi Kuliner tampil di urutan awal |
| Detail destinasi | Berhasil | Desa Kerajinan Contoh, jam 08:00–17:00, biaya Rp15.000 |
| Login dan logout | Berhasil | Profil Penjelajah Demo, tampilan keluar, form login dan data setelah login ulang |
| Generate itinerary | Berhasil | Tiga tempat, Rp28.000, selesai 11:51 |
| Simpan dan buka itinerary | Berhasil | Jelajah Budaya Demo muncul di Tersimpan lalu dapat dibuka |
| Simpan favorit | Berhasil | Desa Kerajinan Contoh muncul di tab Tempat |
| Data setelah login ulang | Berhasil | Favorit dan itinerary masih tersedia |
| Kirim testimoni | Berhasil | Satu testimoni simulasi tanggal 23 November 2026 tampil |
| Ringkasan flag | Sesuai | Biaya transparan: 1; Akses sulit: 1 |
| Tanggal tidak valid | Ditolak | 2026-02-30 memunculkan pesan format/tanggal valid |
| Waktu terbalik | Ditolak | 12:00–08:00 memunculkan Waktu selesai harus setelah mulai |
| Gagal terhubung sebelumnya | Teramati | Quick Tunnel lama memunculkan UnknownHostException; layar tetap tampil |

Parameter generator: Wilayah Demo, 2026-12-05, 08:00–12:00, budget 50000, car, demo-start, minat budaya, tanpa tempat/acara wajib atau kembali ke awal. Agenda: Kebun Tradisi Contoh 08:28–09:13; Desa Kerajinan Contoh 09:38–10:38; Pasar Seni Contoh 11:06–11:51.

Screenshot validasi menggunakan teks daerah Wilayah Demo Anjay. Kedua kasus ditolak pada validasi tanggal/waktu; screenshot tersebut bukan bukti generator menemukan data untuk daerah tersebut. Data contoh yang tersedia tetap Wilayah Demo.

## Belum dibuktikan melalui uji perangkat

- Seluruh variasi validasi akun dan registrasi ulang pada perangkat.
- Pencarian tanpa hasil, acara, pilihan wajib, perjalanan kembali dan rencana parsial.
- Hapus itinerary/favorit/testimoni, pelaporan dan moderasi melalui layar.
- Pemulihan jaringan yang sengaja diputus dan disambungkan kembali.
- UI browser, APK release serta integrasi API dua kelompok mitra.

Sebagian aturan di atas telah diuji otomatis pada domain/kontrak API, tetapi hasil tersebut tidak disamakan dengan uji interaksi HP. Screenshot perangkat disertakan pada dokumen pengumpulan kelompok.
