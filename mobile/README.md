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

Lihat [hasil uji](docs/HASIL_UJI.md) untuk skenario Expo Go, hasil uji otomatis, dan cakupan integrasi. Uji kontrak PocketBase dijalankan terpisah dari tes mobile. Untuk integrasi PACE dan BatasKu, buka destinasi nyata seperti Kampung Melayu Semarang.

## Rilis Android untuk penguji

1. Ikuti [panduan layanan integrasi](../integration/README.txt) untuk memperoleh base URL HTTPS layanan integrasi. Uji `/api/health` dan `/api/pace/concepts` dari jaringan lain. Uji mulai dan kirim kuis PACE melalui Expo Go menggunakan base URL itu.
2. Buka PowerShell di `mobile/`. Masuk ke akun Expo tim dengan `npx eas-cli@latest login`. Hubungkan aplikasi ke project EAS milik tim dengan `npx eas-cli@latest init`. Pilih project GHOSTING yang sudah ada atau buat project jika ini build pertama tim.
3. Pada dashboard project Expo, buka **Environment variables** untuk environment **production**. Isi `EXPO_PUBLIC_API_URL=https://stw.stei.site/api` dan `EXPO_PUBLIC_INTEGRATION_URL` dengan base URL HTTPS layanan integrasi. Keduanya URL publik. Key PACE berada di environment server integrasi.
4. Jalankan `npx eas-cli@latest build --platform android --profile release`. Profil `release` menghasilkan APK distribusi internal. Gunakan kredensial Android project tim. Bila project baru belum punya keystore, EAS dapat membuatkannya.
5. Unduh hasilnya sebagai `Aplikasi_Release.apk`. Pasang pada perangkat Android dan uji dari data seluler atau jaringan berbeda. Cek ikon dan splash, login akun uji, itinerary Semarang, kuliner BatasKu, dan skor kuis PACE.
6. Simpan bukti uji perangkat serta tautan APK. Lengkapi pengumpulan dengan URL layanan integrasi, URL repo, laporan pengujian PDF, tautan video kedua anggota, dan berkas lain pada checklist Edunex. Akses akun demo diberikan kepada penguji melalui jalur kelas.

Perintah build dari `mobile/`:

```powershell
npx eas-cli@latest login
npx eas-cli@latest init
npx eas-cli@latest build --platform android --profile release
```

Referensi resmi [APK Android via EAS](https://docs.expo.dev/build-reference/apk/) dan [environment build](https://docs.expo.dev/eas/environment-variables/usage/).
