# GHOSTING

**STOPTHEWEDDING · K02 · Tourism & Culture Exchange · TST × PAWM**

GHOSTING membantu pengguna menemukan destinasi dan acara budaya, menyusun itinerary satu hari, serta berbagi pengalaman melalui testimoni green flag dan red flag.

## Layanan publik

| Alamat | Kegunaan |
| --- | --- |
| https://stw.stei.site/api | Base URL API |
| https://stw.stei.site/api/health | Status layanan dan database |
| https://stw.stei.site/api/docs/ | Dokumentasi interaktif Swagger UI |
| https://stw.stei.site/api/ghosting/destinations | Katalog destinasi |

Layanan dan Swagger UI berjalan pada STB melalui PocketBase, Nginx dan Cloudflare Tunnel dalam Docker. Katalog memuat 50 destinasi nyata serta data simulasi bertanda `is_demo`. Gunakan `dataset=real` pada endpoint katalog untuk membaca data nyata.

## Struktur repositori

| Folder | Isi |
| --- | --- |
| `backend/` | Microservice, migrasi, aturan domain, gateway, Docker dan dokumentasi API |
| `mobile/` | Aplikasi Expo/React Native, navigasi, layanan API, aset dan tes |
| `integration/` | Layanan kuis PACE, panduan deployment HTTPS, dan tes |
| `scripts/` | Utilitas penyalinan source pengembangan |

Petunjuk terperinci tersedia pada [README backend](backend/README.md) dan [README mobile](mobile/README.md). Kontrak tersedia sebagai [OpenAPI](backend/docs/openapi.json), [koleksi Postman](backend/postman/GHOSTING.postman_collection.json), dan [kontrak API](backend/docs/API_CONTRACT.md).

## Menjalankan aplikasi

Dari checkout repositori, jalankan pada laptop:

```sh
cd mobile
npm ci
npm run setup
npx expo start
```

Buka menggunakan Expo Go yang mendukung SDK 57. Jika `.env` sudah ada, pastikan `EXPO_PUBLIC_API_URL=https://stw.stei.site/api`; script setup tidak menimpa konfigurasi yang sudah ada. Alamat tersimpan pada **Profil → Pengaturan koneksi** mengalahkan alamat bawaan source.

Akun uji yang telah digunakan: `demo.stw@example.test` (Penjelajah Demo). Password akun demo diberikan pengelola kelompok secara terpisah. Pengguna juga dapat membuat akun uji melalui layar Daftar. Gunakan identitas fiktif.

## Menjalankan backend

Untuk checkout baru, dari folder `backend/`:

```sh
python3 scripts/setup_env.py
docker compose up -d --build
```

Untuk deployment kelompok yang sudah aktif, direktori STB tetap `/www/apps/ghosting-backend`. Public tunnel dijalankan dengan `docker compose --profile public up -d tunnel` setelah `TUNNEL_TOKEN` diisi secara lokal. Origin rute API tunnel adalah `http://gateway:80` pada jaringan Docker. Frontend, Metro dan build mobile berjalan di laptop.

## Pengujian dan status

Pada pengujian 23 November 2026, health publik mengembalikan HTTP 200 dan aplikasi Android berhasil memuat katalog, login/logout, menghasilkan serta menyimpan itinerary, membuka kembali rencana, menyimpan favorit, dan mengirim testimoni. Favorit dan itinerary tetap tersedia setelah login ulang. Tanggal tidak valid serta waktu selesai sebelum mulai ditolak pada form.

Contoh itinerary Wilayah Demo, 5 Desember 2026, 08:00–12:00, anggaran Rp50.000, mobil dan minat budaya menghasilkan 3 tempat, total tiket/aktivitas Rp28.000, selesai 11:51.

Pemeriksaan otomatis mencakup aturan domain backend, suite integrasi PocketBase, tes Jest mobile, dan tes server integrasi PACE. Suite PocketBase juga pernah dijalankan kelompok pada STB. Rincian dan batas buktinya ada pada [hasil uji backend](backend/docs/HASIL_UJI.md) dan [hasil uji mobile](mobile/docs/HASIL_UJI.md).

```sh
# Dari backend/
npm test

# Dari mobile/
npm run typecheck
npm run lint
npm test
```

Status pengujian PACE dan BatasKu tercatat di [hasil uji mobile](mobile/docs/HASIL_UJI.md). Petunjuk akses penguji dan build APK berada di [panduan rilis mobile](mobile/README.md#rilis-android-untuk-penguji).

## Katalog budaya Tugas 3

Migrasi PocketBase menambahkan 50 destinasi nyata dari 10 kota, dengan 40 pilihan kurasi hidden gem dan cerita budaya pada setiap detail. Perencana menggunakan 50 destinasi nyata dan menandai jam usulan, estimasi perpindahan, serta tarif yang belum diketahui. Wilayah Demo tersedia untuk pengujian data simulasi.

- `GET /api/ghosting/destinations?dataset=real&perPage=100` mengembalikan katalog nyata.
- `GET /api/ghosting/destinations/{id}` menyediakan cerita melalui kolom `story`.
- `GET /api/ghosting/events?dataset=real` mengembalikan event nyata yang tersedia.

Lihat [kontrak API](backend/docs/API_CONTRACT.md) untuk filter dan status data. Detail destinasi memakai katalog BatasKu serta materi dan kuis PACE. [Petunjuk menjalankan integrasi](integration/README.txt) menjelaskan server kuis dan konfigurasi Expo.

## Konfigurasi

Commit hanya `.env.example`. Password, token Cloudflare, API key server, database, dependency dan cache tidak disertakan. URL publik API bukan rahasia. Header `X-API-Key` mitra digunakan pada server mitra; endpoint privat tetap memerlukan Bearer token pengguna.
