# Hasil pemeriksaan awal — 23 November 2026

| Pemeriksaan | Hasil | Batas bukti |
| --- | --- | --- |
| TypeScript strict | Lulus | Kode diperiksa statis |
| Expo ESLint | Lulus | Kode diperiksa statis |
| Jest | 10 tes lulus | Normalisasi URL, HTTP body/auth, 401, login salah, HTML/tunnel error, 204, offline, timeout, tanggal/jam/budget |
| Ekspor bundle Android | Lulus | Bundle Hermes dibuat, bukan APK atau uji perangkat |
| Ekspor Expo web | Lulus | Bundle dibuat, bukan bukti uji UI |
| Kontrak API | Lulus | PocketBase asli 0.40.5 pada database sementara, bukan STB pengguna |
| Register/login dan data milik akun | Lulus kontrak | Respons API dicek; bukan klik layar HP |
| Generate itinerary | Lulus kontrak | Contoh 2026-12-05: 3 tempat, Rp28.000 |
| Simpan/list/hapus itinerary | Lulus kontrak | Autentikasi akun uji lokal |
| Favorit dan testimoni + ringkasan flag | Lulus kontrak | Skema respons sesuai model aplikasi |
| UI browser | Belum diuji | Browser tidak dapat menjangkau server uji lokal dari lingkungan ini |
| Expo Go / Android fisik | Belum diuji | Perlu dijalankan kelompok |
| Tunnel publik kelompok | Belum terverifikasi | Akses dari lingkungan pembuat paket terhalang; perlu cek HP kelompok |
| Mitra Education / Health | Belum diintegrasikan | Kontrak layanan belum disepakati |
| APK | Belum dibuat | Tahap berikutnya |

## Checklist uji HP (isi hasil aktual)

- [ ] `/api/health` tampil dari browser HP.
- [ ] Jelajah memuat data; cari/filter hidden gem; kondisi kosong terlihat.
- [ ] Form menolak email salah, password pendek, konfirmasi berbeda.
- [ ] Daftar, login, logout dan login ulang berhasil.
- [ ] Favorit muncul di Tersimpan dan tetap ada setelah login ulang.
- [ ] Generator menolak tanggal/jam/budget tidak valid.
- [ ] Generator menghasilkan rencana contoh, lalu simpan dan buka kembali.
- [ ] Testimoni serta flag tampil setelah disimpan.
- [ ] Matikan internet HP sementara: error tertangani dan bisa dicoba ulang.
- [ ] Ambil screenshot Jelajah, detail, login, generator/hasil, Tersimpan dan Profil.

Jangan mengubah checklist menjadi Lulus sebelum benar-benar dicoba. Screenshot dalam dokumentasi final harus berasal dari aplikasi yang dijalankan kelompok.
