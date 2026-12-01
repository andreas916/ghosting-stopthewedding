# GHOSTING backend

Kelompok STOPTHEWEDDING — Tugas 2 TST × PAWM, Tourism & Culture Exchange.

GHOSTING menyediakan informasi wisata dan budaya, rekomendasi, penyusunan itinerary satu hari, serta testimoni green flag dan red flag. Paket ini melanjutkan pola PocketBase, Nginx, dan Docker dari KatalogKu. Logika rekomendasi dan itinerary ditulis dalam JavaScript hooks. Data aplikasi disimpan pada volume baru yang terpisah dari KatalogKu.

## Status paket

- Sudah dibuat: koleksi, migrasi otomatis, endpoint bisnis, autentikasi pengguna PocketBase, pemeriksaan kepemilikan itinerary/testimoni/favorit, moderasi admin, konfigurasi Docker dan gateway, contoh request, OpenAPI, serta pengujian.
- Sudah diuji pada PocketBase asli versi 0.40.5 untuk Linux amd64: 19 pengujian aturan domain dan 6 kelompok pengujian API integrasi, seluruhnya lulus. Lihat docs/HASIL_UJI.md.
- Pembaruan 23 November 2026: core, gateway dan tunnel Docker berjalan pada STB ARM64. Enam suite integrasi backend lulus pada STB. Domain kelas https://stw.stei.site/api telah diuji melalui health HTTP 200 dan aplikasi Android: katalog, login/logout, itinerary tersimpan, favorit serta testimoni berhasil. Konfirmasi API Registry masih menunggu informasi kelas.
- Dua mitra sudah ditentukan temanya: Education & Learning dan Health & Wellbeing. Koneksi ke API mereka belum diimplementasikan karena kontrak belum tersedia. Kolom integrations pada health endpoint menyatakan not_connected.
- Katalog Tugas 3 memuat 50 destinasi nyata. Sepuluh destinasi demo, agenda demo, dan matriks waktu perpindahan demo digunakan untuk pengujian. Data katalog simulasi ditandai dengan `is_demo`.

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

Setelah gateway diperbarui, buka [Swagger UI](https://stw.stei.site/api/docs/) dan pilih **Operasional → GET /api/health → Try it out → Execute** untuk menguji koneksi tanpa akun. Halaman memuat [spesifikasi OpenAPI](https://stw.stei.site/api/openapi.json) dari gateway yang sama dan aset Swagger UI dari jsDelivr.

Pilihan **Servers** menentukan tujuan request. Pilihan bawaan `/` menggunakan gateway yang menyajikan OpenAPI. Pilihan `https://stw.stei.site` menunjuk langsung ke gateway publik dan berguna saat kontrak diimpor dari file. Path di OpenAPI sudah diawali `/api`. Jika Swagger dibuka secara lokal melalui port forwarding, gunakan `/` untuk menguji gateway lokal.

**Authorize** memasang kredensial pada request yang relevan. Untuk endpoint data pribadi, panggil `POST /api/auth/auth-with-password` dengan akun uji dan tempel nilai `token` ke **BearerAuth**. Swagger menambahkan awalan `Bearer`. **ApiKey** menggunakan header `X-API-Key` yang opsional untuk endpoint publik GHOSTING. Moderasi memerlukan token superuser yang hanya digunakan pengelola.

Halaman publik Swagger UI dan OpenAPI keduanya disajikan oleh gateway di STB. Saat STB atau tunnel berhenti, dokumentasi tetap bisa dibaca dari `docs/openapi.json` dan `docs/API_CONTRACT.md` di repo. Request langsung melalui **Try it out** memerlukan API aktif.

Import postman/GHOSTING.postman_collection.json ke Postman. Base URL publik bawaan adalah https://stw.stei.site/api. Untuk pengujian langsung pada STB, gunakan http://127.0.0.1:8088/api. Isi testEmail dan testPassword akun uji, lalu jalankan registrasi jika akun belum ada, login, dan endpoint berikutnya. Akun demo kelompok yang telah diuji adalah demo.stw@example.test; password disampaikan pengelola secara terpisah. Token dicatat hanya pada environment Postman lokal; jangan commit environment yang berisi token.

Alternatif: gunakan api.http dengan extension REST Client di VS Code. Kontrak rinci tersedia di docs/openapi.json dan docs/API_CONTRACT.md.

## Publikasi HTTPS

Domain kelompok K02 yang aktif adalah **stw.stei.site**. Base URL **https://stw.stei.site/api**; health **https://stw.stei.site/api/health**. Kelompok memverifikasi HTTP 200 melalui curl dan browser HP pada 23 November 2026.

Connector bernama k02-stopthewedding berjalan sebagai service Docker `tunnel`. Token disimpan pada `.env` STB dan tidak disertakan pada repositori. Rute hostname API mengarah ke **HTTP gateway:80**, bukan localhost di container tunnel.

```bash
docker compose --profile public up -d tunnel
docker compose --profile public ps
curl -i --max-time 15 https://stw.stei.site/api/health
```

Deployment aktif berada pada `/www/apps/ghosting-backend`. STB dan koneksi internet harus tetap tersedia; pemutusan sesi SSH tidak otomatis menghentikan container. Entri API Registry belum dikonfirmasi dan menunggu tautan atau instruksi kelas.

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

## Status pengumpulan

Source tersedia pada https://github.com/andreas916/ghosting-stopthewedding. Backend pada STB dan akses HTTPS publik telah diuji; aplikasi Android berhasil memanggil API, login, menyimpan rencana/favorit dan mengirim testimoni. Rincian ada pada docs/HASIL_UJI.md.

Dokumentasi editable sedang diselaraskan dengan deployment tersebut. README.pdf teknis akan ditambahkan setelah peninjauan kelompok; PDF lama telah dikeluarkan agar tidak menyajikan status yang keliru. PDF dokumentasi aplikasi untuk form adalah berkas terpisah. Konfirmasi Registry serta distribusi akses mitra belum dicatat selesai.

Identitas dua tema mitra sudah diketahui, tetapi layanan dan kontrak integrasinya belum disepakati. Status education dan health tetap not_connected sampai integrasi nyata dilakukan pada Tugas 3. Data wilayah nyata hanya diperlukan bila mengganti demonstrasi sintetis dengan informasi wisata nyata.

## Referensi teknis

- Fondasi praktikum kelompok: 18224110_18224126_Pocketbase.zip, KatalogKu dengan PocketBase 0.40.5, Nginx, dan Docker.
- Rancangan Tugas 1 GHOSTING dan dokumen Tugas Besar TST × PWAM.
- PocketBase JavaScript routing: https://pocketbase.io/docs/js-routing/
- PocketBase migrations: https://pocketbase.io/docs/js-migrations/
- PocketBase record operations: https://pocketbase.io/docs/js-records/
- PocketBase JavaScript runtime: https://pocketbase.io/docs/js-overview/
