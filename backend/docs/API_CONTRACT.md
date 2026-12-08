# Kontrak API GHOSTING

Versi API 0.1.0. Base path `/api`. [OpenAPI](openapi.json) merinci skema request dan respons. Data simulasi ditandai dengan `is_demo`.

Base URL publik adalah `https://stw.stei.site/api`. Untuk API Registry, gunakan [Swagger UI](https://stw.stei.site/api/docs/) pada kolom dokumentasi.

| Method | Endpoint | Akses | Fungsi |
|---|---|---|---|
| GET | /api/health | Publik, API key mitra opsional | Alias health melalui gateway |
| GET | /api/ghosting/health | Publik; API key mitra opsional | Status database dan layanan |
| GET | /api/ghosting/destinations | Publik; API key mitra opsional | Daftar destinasi terbit |
| GET | /api/ghosting/destinations/{id} | Publik; API key mitra opsional | Detail budaya dan ringkasan pengalaman |
| GET | /api/ghosting/events | Publik; API key mitra opsional | Informasi event aktif |
| GET | /api/ghosting/flag-categories | Publik; API key mitra opsional | Kategori green flag dan red flag |
| POST | /api/ghosting/recommendations | Publik; API key mitra opsional | Rekomendasi dengan alasan |
| POST | /api/ghosting/itineraries/generate | Publik; API key mitra opsional | Generate itinerary satu hari |
| GET | /api/ghosting/itineraries | Token pengguna | Itinerary milik pengguna |
| POST | /api/ghosting/itineraries | Token pengguna | Simpan itinerary dengan perhitungan server |
| GET | /api/ghosting/itineraries/{id} | Token pengguna | Baca itinerary milik sendiri |
| PUT | /api/ghosting/itineraries/{id} | Token pengguna | Hitung ulang dan ubah itinerary |
| DELETE | /api/ghosting/itineraries/{id} | Token pengguna | Hapus itinerary milik sendiri |
| GET | /api/ghosting/destinations/{id}/reviews | Publik; API key mitra opsional | Testimoni terbit pada destinasi |
| PUT | /api/ghosting/destinations/{id}/review | Token pengguna | Buat atau perbarui satu testimoni milik sendiri |
| DELETE | /api/ghosting/destinations/{id}/review | Token pengguna | Hapus testimoni milik sendiri |
| GET | /api/ghosting/me/reviews | Token pengguna | Testimoni milik sendiri termasuk draf atau tersembunyi |
| POST | /api/ghosting/reviews/{id}/reports | Token pengguna | Laporkan testimoni terbit |
| GET | /api/ghosting/favorites | Token pengguna | Daftar tempat tersimpan milik sendiri |
| PUT | /api/ghosting/favorites/{id} | Token pengguna | Simpan destinasi sebagai favorit secara idempoten |
| DELETE | /api/ghosting/favorites/{id} | Token pengguna | Hapus destinasi favorit milik sendiri |
| POST | /api/ghosting/admin/reviews/{id}/moderation | Superuser | Moderasi testimoni oleh admin superuser |

Endpoint akun: POST /api/auth/records untuk registrasi, POST /api/auth/auth-with-password untuk login, POST /api/auth/auth-refresh untuk pembaruan token.

Katalog Tugas 3 berisi 50 destinasi nyata beserta narasi budaya. Gunakan `GET /api/ghosting/destinations?dataset=real&perPage=100` untuk seluruh katalog, lalu `GET /api/ghosting/destinations/{id}` untuk detail. PACE dapat membaca `story` dan menyimpan hubungan ke kuis lewat `id`. BatasKu dapat menggunakan `region` sebagai konteks kota dan mencocokkan makanan melalui kontrak mitranya.

Filter `dataset` didukung pada daftar destinasi dan event. Nilai `real` memilih data nyata, `demo` memilih simulasi, dan `all` (default) mengambil keduanya. Filter pencarian `q` pada destinasi mencakup nama, deskripsi, dan cerita. Periksa ketersediaan event nyata melalui `GET /api/ghosting/events?dataset=real`.

Detail menyertakan `timezone` dan `schedule_available` untuk menyatakan ketersediaan jam dan durasi. Harga, jam, durasi, koordinat, dan zona waktu yang tidak tercatat dikembalikan sebagai `null`. Rujukan tarif menyertakan `admission_source` dan `admission_audience` jika tersedia. Katalog tetap dapat ditampilkan saat informasi operasional belum lengkap.

Di tab Rencana, `allow_estimates: true` mengizinkan jam kunjungan usulan dan perkiraan durasi. Jadwal pengelola dan hari tutup yang diketahui tetap diterapkan. Tarif yang belum diketahui ditulis sebagai `null` dan dikecualikan dari `total_known_cost`. Anggaran nol hanya menerima aktivitas dengan tarif gratis tercatat. Data rujukan operasional dan koordinat disimpan di [cataloguePlanning.js](../pb_hooks/lib/cataloguePlanning.js).

Urutan perhitungan perpindahan adalah data perjalanan yang tersimpan, estimasi dari dua titik dalam kota yang sama, lalu `manual_travel_minutes` jika pengguna mengisinya. Nilai manual berlaku per perpindahan yang belum mempunyai estimasi, termasuk perjalanan kembali. Estimasi koordinat memperhitungkan moda, pengali jarak garis lurus, dan waktu tambahan. Perhitungan berjalan lokal tanpa layanan peta. Perpindahan yang perlu penyeberangan seperti Lakkang memakai cadangan manual. Tanpa rute atau cadangan, pilih destinasi tersebut sebagai titik awal untuk menyusun kunjungan di lokasi. Sumber perpindahan dicantumkan pada `travel_source`.

Daftar memakai items, page, perPage, totalItems, dan totalPages. Batas perPage 1–100. Status umum 400 untuk input tidak valid, 401 untuk autentikasi, 403 untuk kewenangan, 404 untuk data tidak tersedia atau bukan milik pengguna, 429 untuk rate limit gateway.

Simpan atau ubah itinerary mengirim `title` dan `preferences`. Server menghitung ulang agenda. Generate hanya menghitung rencana. Pembuatan itinerary mengembalikan HTTP 201, pembaruan HTTP 200, dan penghapusan HTTP 204 dengan body kosong. Rencana dengan pilihan wajib yang belum terakomodasi ditandai `partial` dan dirinci di `unscheduled`.

PUT testimoni membuat atau memperbarui satu record per pengguna/destinasi; status hidden hanya dapat diubah melalui admin. GET testimoni publik tidak mengekspos identitas akun.

API key salah ditolak. Akses informasi publik tanpa key tetap tersedia. API key tidak memberi akses ke itinerary pengguna. Dua key mitra yang berbeda dibuat di .env pada STB.

Data simulasi diberi penanda `is_demo`. Field `integrations` pada health API inti menggambarkan koneksi dari STB. Integrasi pada aplikasi memakai katalog publik BatasKu dan [server kuis PACE](../../integration/README.txt) di luar STB.
