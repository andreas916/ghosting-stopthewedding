# GHOSTING backend

Kelompok STOPTHEWEDDING — Tugas 2 TST × PAWM, Tourism & Culture Exchange.

GHOSTING menyediakan informasi wisata dan budaya, rekomendasi, penyusunan itinerary satu hari, serta testimoni green flag dan red flag. Paket ini melanjutkan pola PocketBase, Nginx, dan Docker dari KatalogKu. Logika rekomendasi dan itinerary ditulis dalam JavaScript hooks. Data aplikasi disimpan pada volume baru yang terpisah dari KatalogKu.

## Status paket

- Sudah dibuat: koleksi, migrasi otomatis, endpoint bisnis, autentikasi pengguna PocketBase, pemeriksaan kepemilikan itinerary/testimoni/favorit, moderasi admin, konfigurasi Docker dan gateway, contoh request, OpenAPI, serta pengujian.
- Sudah diuji pada PocketBase asli versi 0.40.5 untuk Linux amd64: 19 pengujian aturan domain dan 6 kelompok pengujian API integrasi, seluruhnya lulus. Lihat docs/HASIL_UJI.md.
- Pembaruan 23 November 2026: kelompok telah menjalankan core dan Nginx melalui Docker pada STB ARM64. Log yang dikirim menunjukkan health dan katalog berhasil, generator menghasilkan itinerary, serta seluruh 6 suite integrasi backend lulus di STB. Aplikasi telah terbuka pada HP tetapi koneksi ke URL Quick Tunnel gagal ditemukan; domain kelas dan uji API dari HP belum selesai.
- Dua mitra sudah ditentukan temanya: Education & Learning dan Health & Wellbeing. Koneksi ke API mereka belum diimplementasikan karena kontrak belum tersedia. Kolom integrations pada health endpoint menyatakan not_connected.
- Seluruh 10 destinasi, satu event, dan matriks waktu perpindahan bawaan adalah DATA SINTETIS. Label is_demo menandainya. Data ini untuk pengujian, bukan informasi wisata nyata atau bukti event berlangsung.

## Langkah pertama di STB

1. Salin folder ghosting-backend ke direktori baru, misalnya /www/apps/ghosting-backend. Pertahankan folder dan volume KatalogKu yang lama.
2. Dari terminal SSH STB jalankan:

```bash
cd /www/apps/ghosting-backend
python3 scripts/setup_env.py
docker compose up -d --build
docker compose ps
curl http://127.0.0.1:8088/api/health
```

Jika health menghasilkan service GHOSTING dan status ok, backend telah berjalan pada STB. Jika gagal, periksa docker compose logs --tail=60 core gateway. Jangan membagikan token atau isi .env.

Script setup_env membuat .env dan dua API key mitra acak yang berbeda, tanpa mencetak nilainya dan tanpa menimpa .env yang sudah ada. Pengulangan startup Docker aman; migrasi yang telah selesai tidak dijalankan ulang.

Gateway menggunakan port 8088 dan dashboard lokal 8093 agar tidak bertabrakan dengan port praktikum KatalogKu 8080, 8091, dan 8092. Secara bawaan keduanya hanya terikat ke 127.0.0.1. Untuk pengujian LAN, ubah BIND_IP menjadi IP antarmuka STB yang sesuai atau 0.0.0.0 di .env lalu jalankan ulang Compose; akses ini hanya untuk jaringan pengembangan yang kalian kendalikan. Publikasi akhir menggunakan tunnel kelas, bukan dashboard admin.

## Arsitektur

Client mengakses Nginx gateway yang meneruskan permintaan ke PocketBase core dan JavaScript hooks. Data disimpan pada SQLite dalam volume ghosting_data.

PocketBase core menjalankan modul Eksplorasi Wisata, Perencanaan Perjalanan, Ulasan Komunitas, serta Identitas dan Akses. Pemisahan bounded context diterapkan melalui kepemilikan koleksi dan fungsi domain, bukan dengan mewajibkan kontainer untuk setiap konteks. Adapter dua kelompok mitra pada Tugas 3 akan dijalankan di luar STB.

Kontainer core dibatasi 256 MiB dan 0,50 CPU, gateway 64 MiB dan 0,20 CPU, serta tunnel 96 MiB dan 0,20 CPU. Data bertahan pada named volume. Batas ini merupakan konfigurasi awal yang perlu dipantau dengan docker stats pada STB.

## Data dan aturan bisnis

- destinasi terbit saja yang masuk rekomendasi; status draf atau arsip tidak diekspos sebagai kandidat.
- rekomendasi menilai kecocokan kategori minat dan memberi tambahan prioritas kecil pada kurasi hidden gem; biaya dan wilayah menjadi penyaring. Ringkasan ulasan ditampilkan sebagai konteks, bukan skor keselamatan.
- itinerary memeriksa jam kunjungan, durasi, anggaran tiket/aktivitas, estimasi perpindahan sesuai moda, pilihan wajib, serta event dengan jadwal tetap.
- generator adalah heuristik greedy yang konservatif: event pilihan dijadwalkan lebih dahulu, lalu destinasi wajib sesuai urutan input, lalu kandidat rekomendasi. Sistem tidak menjamin susunan optimal; rencana parsial menjelaskan pilihan yang belum terakomodasi.
- agenda event mencakup kunjungan ke destinasinya, sehingga versi ini tidak menambahkan kunjungan kedua ke destinasi yang sama. Waktu tunggu dicatat. Perjalanan kembali hanya dihitung jika titik akhir dipilih.
- waktu perpindahan yang tidak tersedia tidak dianggap nol. Biaya yang belum diketahui tidak dianggap gratis. Transportasi, konsumsi, dan biaya lain di luar data tercatat tidak masuk total biaya.
- input titik awal/akhir versi ini berupa ID destinasi yang tersedia atau demo-start. Titik koordinat bebas dan API rute langsung belum didukung. Untuk wilayah nyata, kurasi titik perjalanan dan matriks akses yang sesuai terlebih dahulu.
- itinerary disimpan melalui preferensi yang dihitung ulang di server, bukan menerima agenda atau total biaya buatan client. Snapshot informasi disimpan agar perubahan katalog tidak diam-diam mengubah rencana lama.
- satu testimoni per pengguna per destinasi; hanya testimoni terbit dihitung dalam ringkasan. Testimoni yang disembunyikan admin tidak dapat diterbitkan ulang melalui pembaruan oleh penulis.
- tanggal kunjungan testimoni tidak boleh di masa depan. Tidak ada klaim verifikasi kunjungan. Waktu referensi tanggal menggunakan WIB.
- pengguna hanya dapat mengakses itinerary, favorit, dan testimoni miliknya melalui endpoint privat. Respons testimoni publik tidak membagikan email atau identitas akun penulis.

## Akses pengguna dan admin

Registrasi dan login tersedia melalui /api/auth/records serta /api/auth/auth-with-password. Kirim token sebagai Authorization: Bearer TOKEN untuk endpoint privat.

Admin menggunakan akun superuser PocketBase, bukan akun pengguna biasa. Buat akun dari STB dengan:

```bash
bash scripts/create_admin.sh
```

Dari laptop, buka tunnel SSH ke dashboard lokal:

```bash
ssh -L 8093:127.0.0.1:8093 USER_STB@IP_STB
```

Kemudian buka http://127.0.0.1:8093/_/ di browser laptop. Ganti USER_STB dan IP_STB sesuai akses milik kelompok. Dashboard digunakan untuk kurasi destinasi, event, matriks perjalanan, dan laporan moderasi. Gateway tidak memublikasikan dashboard atau API mentah koleksi.

## Akses dua kelompok mitra

Data informasi dan generator sementara dapat dibaca publik melalui gateway yang dibatasi pemanggilannya. Setiap mitra mendapat API key sendiri melalui header X-API-Key; key yang salah ditolak. Nama variabel untuk mitra adalah PARTNER_EDUCATION_KEY dan PARTNER_HEALTH_KEY. Key ini menandai akses server mitra, bukan pengganti token akun untuk data privat; jangan menaruh key server dalam aplikasi mobile.

Kedua key dapat diganti di .env dan diaktifkan dengan docker compose up -d. Kredensial admin tidak diberikan kepada kelompok lain. Buat akun pengguna uji melalui registrasi dan bagikan secara terpisah bila diperlukan. Kontrak dua arah yang harus disepakati meliputi layanan, endpoint, bentuk data, autentikasi, batas panggilan, lokasi/waktu referensi, serta penanganan gangguan.

## Daftar endpoint

| Method | Endpoint | Akses |
|---|---|---|
| GET | /api/ghosting/health | Publik |
| GET | /api/ghosting/destinations | Publik |
| GET | /api/ghosting/destinations/{id} | Publik |
| GET | /api/ghosting/events | Publik |
| GET | /api/ghosting/flag-categories | Publik |
| POST | /api/ghosting/recommendations | Publik |
| POST | /api/ghosting/itineraries/generate | Publik |
| GET | /api/ghosting/itineraries | Pengguna |
| POST | /api/ghosting/itineraries | Pengguna |
| GET | /api/ghosting/itineraries/{id} | Pengguna |
| PUT | /api/ghosting/itineraries/{id} | Pengguna |
| DELETE | /api/ghosting/itineraries/{id} | Pengguna |
| GET | /api/ghosting/destinations/{id}/reviews | Publik |
| PUT | /api/ghosting/destinations/{id}/review | Pengguna |
| DELETE | /api/ghosting/destinations/{id}/review | Pengguna |
| GET | /api/ghosting/me/reviews | Pengguna |
| POST | /api/ghosting/reviews/{id}/reports | Pengguna |
| GET | /api/ghosting/favorites | Pengguna |
| PUT | /api/ghosting/favorites/{id} | Pengguna |
| DELETE | /api/ghosting/favorites/{id} | Pengguna |
| POST | /api/ghosting/admin/reviews/{id}/moderation | Admin |
| POST | /api/auth/records | Publik |
| POST | /api/auth/auth-with-password | Publik |
| POST | /api/auth/auth-refresh | Pengguna |
| GET | /api/health | Publik |

## Menjalankan contoh request

Import postman/GHOSTING.postman_collection.json ke Postman. Isi baseUrl dengan http://IP_STB:8088/api setelah akses LAN diaktifkan, atau alamat HTTPS kelas setelah tunnel aktif. Isi testEmail dan testPassword sendiri, lalu jalankan registrasi, login, dan endpoint berikutnya. Token dicatat hanya pada environment Postman lokal; jangan commit environment yang berisi token.

Alternatif: gunakan api.http dengan extension REST Client di VS Code. Kontrak rinci tersedia di docs/openapi.json dan docs/API_CONTRACT.md.

## Publikasi HTTPS setelah uji lokal berhasil

1. Pastikan kelas K01 atau K02 dan pesan slug yang tersedia di Registry. Kandidat alamat GHOSTING harus dikonfirmasi; tidak ada klaim bahwa domain telah terdaftar.
2. Buat Cloudflare Tunnel sesuai akun dan ketentuan kelas, lalu tambahkan hostname satu tingkat pada domain kelas.
3. Tujuan tunnel adalah HTTP gateway:80 pada jaringan Docker ini. Dashboard 8093 tidak dipublikasikan.
4. Isi TUNNEL_TOKEN dalam .env, lalu jalankan:

```bash
docker compose --profile public up -d
```

5. Uji /api/health, katalog, login, penyimpanan itinerary, dan penolakan akses pengguna lain dari jaringan luar. Catat URL layanan dan dokumentasi dalam Registry.

Quick tunnel acak dapat dipakai untuk uji sementara, tetapi bukan pengganti alamat kelas pada pengumpulan akhir.

## Operasional

```bash
docker compose ps
docker compose logs --tail=60 core gateway
docker stats
```

Backup konsisten dibuat dari dashboard Settings -> Backups lalu diunduh. Hindari menyalin satu file SQLite yang masih aktif tanpa prosedur backup. Pembaruan kode dilakukan melalui Git atau salinan sumber terkontrol, kemudian docker compose up -d --build. Jangan menjalankan docker compose down -v kecuali memang ingin menghapus data GHOSTING. Jangan mengubah atau menghentikan stack KatalogKu saat menyalin proyek baru.

## Pengujian

```bash
node --test tests/domain.test.js
python3 tests/integration.py --pocketbase /PATH/KE/BINARY/POCKETBASE
```

Node diperlukan hanya untuk pengujian aturan domain, bukan untuk menjalankan kontainer PocketBase. Integrasi Python menggunakan database sementara dan akun acak, kemudian menghapusnya; pengujian tidak diarahkan ke database produksi STB.

## Berkas pengumpulan yang masih harus dilengkapi

- URL publik dan entri API Registry milik kelompok.
- URL repository GHOSTING dengan kode yang benar-benar dipasang.
- Hasil uji Docker, STB ARM64, dan HTTPS publik beserta bukti.
- Data wilayah nyata bila akan dipresentasikan sebagai informasi wisata nyata.
- Identitas dan kontrak kedua mitra untuk dilanjutkan pada Tugas 3.

README.pdf dalam paket berfungsi sebagai dokumentasi awal. Isikan URL dan hasil deployment setelah langkah tersebut benar-benar selesai.

## Referensi teknis

- Fondasi praktikum kelompok: 18224110_18224126_Pocketbase.zip, KatalogKu dengan PocketBase 0.40.5, Nginx, dan Docker.
- Rancangan Tugas 1 GHOSTING dan dokumen Tugas Besar TST × PWAM.
- PocketBase JavaScript routing: https://pocketbase.io/docs/js-routing/
- PocketBase migrations: https://pocketbase.io/docs/js-migrations/
- PocketBase record operations: https://pocketbase.io/docs/js-records/
- PocketBase JavaScript runtime: https://pocketbase.io/docs/js-overview/
