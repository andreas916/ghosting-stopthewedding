# GHOSTING

**STOPTHEWEDDING · K02 · Tourism & Culture Exchange · Tugas Besar TST × PAWM**

Aplikasi informasi wisata untuk menjelajahi destinasi dan acara budaya, menyusun itinerary satu hari, serta berbagi testimoni green flag dan red flag. GHOSTING tidak menangani reservasi atau penjualan tiket.

## Susunan proyek

| Lokasi | Isi |
| --- | --- |
| `backend/` | Microservice PocketBase, aturan domain, migrasi, Nginx, Docker, kontrak API dan tes |
| `mobile/` | Aplikasi Expo dari proyek lokal anggota kelompok, termasuk logo PNG terbaru |
| `docs/` | Dokumentasi editable untuk milestone Tugas 2 |
| `scripts/salin-mobile.cjs` | Menyalin source mobile lokal tanpa mengubah folder asal |

Jika folder `mobile/` belum berisi `package.json`, jalankan langkah persiapan pada `PANDUAN_REPOSITORI.md` terlebih dahulu. Paket persiapan repositori tidak menyertakan ulang mobile versi lama agar perubahan logo anggota kelompok tidak tertimpa.

## Status implementasi

- Backend telah dijalankan kelompok di STB melalui Docker. Log kelompok memperlihatkan health, katalog dan generator berhasil, serta 6 suite integrasi backend lulus.
- Pemeriksaan awal source mobile: TypeScript dan ESLint lulus, 10 tes Jest lulus, ekspor bundle web dan Android lulus. Bundle Android bukan APK.
- Aplikasi berhasil dibuka di HP. Screenshot awal menampilkan halaman Jelajah dan keadaan gagal terhubung (`UnknownHostException`), sehingga pengambilan data, login dan penyimpanan di HP belum dinyatakan berhasil.
- Quick Tunnel sebelumnya belum dapat diakses dari HP. Status STB/tunnel akan dicek ketika anggota pengelola STB tersedia. Domain kelas K02 dan API Registry masih menunggu penyelesaian akses/informasi kelas.
- Education & Learning serta Health & Wellbeing adalah dua tema mitra. Layanan dan kontrak mereka belum disepakati; belum ada integrasi aktif.
- Semua destinasi, acara dan matriks perpindahan bawaan adalah data sintetis untuk demonstrasi.

## Menjalankan mobile di laptop

Dari folder `mobile`:

```sh
npm ci
npm run setup
npx expo start
```

Buka dengan Expo Go yang mendukung SDK 57. Laptop dan HP menggunakan jaringan yang saling menjangkau. Jika dibutuhkan, `npx expo start --tunnel` membuat tunnel Metro; itu terpisah dari tunnel API di STB. Alamat API dapat diubah melalui Profil → Pengaturan koneksi.

Akun demo belum ditetapkan. Setelah API aktif, buat akun fiktif lewat aplikasi; jangan gunakan identitas pribadi asli. Kredensial demo dan hasil uji HP ditambahkan ke dokumentasi setelah benar-benar dicoba.

## Menjalankan backend di STB

Untuk deployment yang SUDAH ada, gunakan `/www/apps/ghosting-backend` seperti selama ini. Penataan repositori tidak mengharuskan pemindahan deployment atau database STB.

Untuk deployment baru dari checkout repositori, masuk ke folder `backend`, buat konfigurasi dengan `python3 scripts/setup_env.py`, lalu jalankan `docker compose up -d --build`. Gateway lokal berada pada `http://127.0.0.1:8088/api` dan dashboard admin hanya pada port lokal 8093. Detail arsitektur, akses dan endpoint ada di `backend/README.md`.

Frontend, Metro dan build APK dijalankan di laptop; STB hanya menjalankan layanan backend yang diizinkan tugas.

## Pemeriksaan

Mobile, dari `mobile/`:

```sh
npm run typecheck
npm run lint
npm test
```

Backend, dari `backend/`, menggunakan Node yang mendukung `node --test`:

```sh
npm test
```

Tes integrasi backend menggunakan PocketBase asli dan database sementara; petunjuk di `backend/tests/integration.py`. Laporan hasil terbaru ada pada `docs/Dokumentasi_Tugas_2_GHOSTING.docx` dan catatan uji masing-masing proyek.

## Konfigurasi dan data lokal

Commit `.env.example`, bukan `.env`. Dependency, database PocketBase, cache Expo, log dan hasil build tidak disertakan ke Git. API key server mitra dan token Cloudflare tidak ditaruh pada source mobile. URL API publik boleh berada di `.env.example`, namun Quick Tunnel dapat berubah.
