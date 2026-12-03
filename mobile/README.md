# GHOSTING Mobile

Aplikasi informasi wisata dan budaya milik STOPTHEWEDDING, kelas K02. Frontend menggunakan Expo SDK 57, React Native, TypeScript dan Expo Router. Bekal komponen, navigasi, Context, form serta pemanggilan API mengembangkan pola praktikum KatalogKu Modul 1–6.

## Menjalankan dari repositori

Jalankan pada laptop dari folder `mobile/`:

```sh
npm ci
npm run setup
npx expo start
```

Pindai QR melalui Expo Go yang mendukung SDK 57. Laptop dan HP harus saling terjangkau. Jika diperlukan, `npx expo start --tunnel` menyediakan jalur Metro; backend tetap memakai Cloudflare Tunnel pada STB.

Base URL bawaan adalah **https://stw.stei.site/api**. `npm run setup` membuat `.env` hanya jika belum ada. Bila `.env` lama masih berisi Quick Tunnel, ubah `EXPO_PUBLIC_API_URL` ke URL tersebut, lalu mulai ulang Metro dengan `npx expo start --clear`.

Alamat runtime dapat disimpan melalui **Profil → Pengaturan koneksi → Uji koneksi → Simpan alamat**. Nilai tersimpan mengalahkan `.env`; **Gunakan alamat awal** mengembalikan nilai bawaan. Health dapat diperiksa melalui https://stw.stei.site/api/health.

## Akun uji

Akun `demo.stw@example.test` bernama Penjelajah Demo telah digunakan untuk pengujian Android. Password demo disampaikan pengelola kelompok secara terpisah. Layar Daftar dapat membuat akun uji fiktif baru. Form memvalidasi nama, email, password minimal 8 karakter dan konfirmasi password.

## Navigasi dan fitur

| Tab atau layar | Fungsi |
| --- | --- |
| Jelajah | Katalog, filter kota/kategori/hidden gem, pencarian, dan akses acara |
| Detail destinasi | Jam, biaya, durasi, budaya, etika, akses, favorit dan testimoni |
| Rencana | Form preferensi, generator, agenda dan penyimpanan itinerary |
| Tersimpan | Daftar rencana serta destinasi favorit milik akun |
| Profil | Identitas, login/logout dan pengaturan koneksi |
| Stack tambahan | Login/daftar, acara, form testimoni dan detail itinerary |

Kategori di Jelajah menyaring berdasarkan tag destinasi dan dapat digabung dengan kota, pencarian, serta Hidden gem. Pilihannya mengikuti katalog kota yang dipilih. Tag yang ada di semua destinasi dalam pilihan kota cukup ditampilkan pada kartu.

Kartu menampilkan nominal tarif jika tersedia. Detail menyertakan sumber untuk tarif publik yang dicatat di aplikasi. Perhitungan anggaran itinerary tetap memakai biaya dari API.

Token native memakai SecureStore; versi web memakai sessionStorage. Cache identitas memakai AsyncStorage. Data favorit, itinerary dan testimoni tersimpan melalui API akun; kepemilikannya diperiksa backend. Sesi dipisahkan berdasarkan alamat API.

## Contoh pengujian itinerary

Isi daerah **Wilayah Demo**, tanggal `2026-12-05`, mulai `08:00`, selesai `12:00`, anggaran `50000`, Mobil, minat Budaya, dan Titik awal contoh. Tanpa pilihan acara, tempat wajib atau kembali ke awal, dataset bawaan menghasilkan 3 tempat, Rp28.000 dan selesai 11:51. Beri nama **Jelajah Budaya Demo**, simpan, lalu buka melalui Tersimpan.

Data masih sintetis. Biaya hanya tiket/aktivitas yang tercatat; transportasi dan konsumsi tidak dihitung. Waktu perpindahan bukan data lalu lintas. Algoritme greedy berjalan pada backend dan tidak menjamin hasil optimal.

## Struktur source

`src/app/` memuat rute; `src/components/` komponen bersama; `src/context/` sesi, koneksi dan pilihan tempat; `src/services/` pemanggilan API; `src/hooks/` pengelolaan form/data; `src/utils/` validasi dan format. Logo header menggunakan `assets/logo.png`. Ikon launcher dan splash diatur terpisah melalui `app.json`.

## Pemeriksaan

```sh
npm run typecheck
npm run lint
npm test
```

TypeScript, ESLint dan 10 tes Jest lulus. Ekspor web serta bundle Android pernah berhasil dibuat pada implementasi awal; bundle bukan APK. Uji kontrak memakai PocketBase asli dalam database sementara. Uji Android oleh kelompok pada 23 November 2026 membuktikan login/logout, katalog, itinerary, favorit, testimoni dan dua validasi form; lihat [hasil uji](docs/HASIL_UJI.md).

Pengujian perangkat belum mencakup seluruh operasi hapus, pelaporan/moderasi, validasi form akun, acara, dan pemulihan jaringan terkontrol. Pengujian antarmuka browser belum selesai. Versi web mungkin memerlukan penyesuaian header CORS gateway; salinan konfigurasi tersedia pada `ops/nginx-web.conf` dan belum diterapkan pada STB. Expo Go native tidak mengikuti pembatasan CORS browser.

## Pekerjaan lanjutan

Konfirmasi API Registry dan finalisasi dokumentasi PDF masih diperlukan untuk pengumpulan. Kontrak serta pemanggilan dua API mitra, penanganan gangguan mitra, ikon/splash release, EAS APK dan video mengikuti tahap selanjutnya. Tidak ada klaim integrasi Education atau Health yang sudah berjalan.
