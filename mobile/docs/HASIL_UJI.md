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

## Audit sebelum integrasi · 3 Desember 2026

Pengujian memakai export web Expo di Chromium dengan PocketBase 0.40.5 dan database sementara. Gateway lokal meneruskan alias API yang dipakai aplikasi. Ukuran layar yang diperiksa 320, 390, dan 768 piksel.

| Skenario | Hasil audit lokal |
| --- | --- |
| Jelajah dan detail | 50 destinasi tampil. Filter Alam, Kuliner, Jakarta, Sejarah, dan Hidden gem sesuai data. Pencarian kosong dapat direset. Detail Museum Betawi menampilkan Gratis dan tautan sumber. |
| Akun dan koneksi | Konfirmasi password berbeda dan password login salah ditolak. Daftar, keluar, masuk ulang, pemulihan sesi setelah reload, dan uji koneksi lulus. |
| Favorit dan rencana tersimpan | Simpan dan hapus favorit lulus. Simpan, buka, dan hapus itinerary lulus. |
| Generator itinerary | Wilayah Demo menghasilkan tiga tempat dengan anggaran Rp50.000. Perubahan isian menyembunyikan hasil sebelumnya. Anggaran Rp1.000 menghasilkan satu tempat gratis. Waktu 10 menit menampilkan hasil kosong tanpa opsi simpan. |
| Testimoni | Publikasi dan flag tampil di detail. Kegagalan memuat riwayat menutup form sampai data berhasil dimuat ulang. |
| Data kosong dan gangguan API | Acara nyata yang kosong memiliki pesan khusus. Katalog pulih lewat Coba lagi. Detail tetap tampil saat daftar testimoni gagal. Generator tetap bekerja saat acara gagal dimuat. Tab favorit tetap terbuka saat daftar itinerary gagal dimuat. |
| Tes otomatis | Lint, TypeScript, 13 tes Jest, 19 tes aturan domain, dan 7 skenario PocketBase lulus. |

Katalog publik berisi 50 destinasi nyata, sedangkan data operasional untuk menyusun itinerary masih tersedia di Wilayah Demo. Pengujian ini berfokus pada alur aplikasi inti sebelum integrasi.

Pada 5 Desember 2026, tab Rencana diperiksa kembali di browser selebar 320 piksel menggunakan mode pengembangan dan respons API uji. Empat kondisi lulus: satu wilayah demo, beberapa wilayah, satu wilayah nyata, dan tanpa wilayah yang bisa direncanakan. Pemeriksaan juga memastikan perpindahan wilayah memakai titik awal yang sesuai dan perubahan anggaran menyembunyikan hasil lama.

## Integrasi mitra · 8 Desember 2026

- API publik BatasKu mengembalikan dua record yang cocok pada masing-masing dari tiga destinasi kuliner. Pengujian memakai ID record yang dipakai aplikasi.
- API publik PACE mengembalikan katalog dan materi `travel-vocabulary`. Tiga konsep bertema destinasi belum muncul di katalog pada waktu pengecekan. Endpoint mitra tanpa key mengembalikan HTTP 401.
- Expo web di layar 390 piksel menampilkan detail Kampung Melayu, dua makanan BatasKu, dan materi PACE dari respons publik yang direkam. Login, sesi, pengiriman jawaban, skor, dan pembahasan diuji dengan respons simulasi. Kegagalan dan pemulihan layanan kedua mitra diuji secara terpisah.
- Lint, TypeScript, 15 tes Jest mobile, dan 3 tes server integrasi lulus. Uji pada 8 Desember 2026 melalui Expo Go berhasil. Di detail Kampung Melayu Semarang, informasi makanan dari BatasKu dan materi dari PACE tampil. Kuis Kosakata Wisata Umum dapat dimulai, jawaban berhasil dikirim, dan skor dari PACE muncul di aplikasi. Server integrasi berjalan di laptop dan diakses HP melalui hotspot.

### Uji ulang setelah PACE menerbitkan topik tematik

Katalog publik PACE dan server integrasi mengembalikan empat topik wisata beserta materi masing-masing. Pengguna mengonfirmasi ketiga skenario tematik lulus di Expo Go setelah pembaruan PACE.

| Destinasi | Kuis yang diuji | Hasil Expo Go |
| --- | --- | --- |
| Lawang Sewu | Museum dan Sejarah | Materi sesuai, kuis selesai, skor dan pembahasan tampil. |
| Kawasan Pantai Sanur | Pantai dan Sungai | Materi sesuai, kuis selesai, skor dan pembahasan tampil. |
| Kampung Batik Laweyan | Kerajinan dan Tradisi | Materi sesuai, kuis selesai, skor dan pembahasan tampil. |

Kosakata Wisata Umum tersedia sebagai pilihan tambahan dan alurnya telah lulus pada uji Expo Go sebelumnya. Pengujian otomatis mencakup pemetaan ketiga tema di aplikasi serta pengambilan materi, pembuatan sesi, dan pengiriman jawaban keempat topik dengan respons simulasi pada server integrasi.

## Verifikasi kandidat rilis · 9 Desember 2026

| Skenario | Lingkungan | Hasil |
| --- | --- | --- |
| Ketersediaan layanan publik | HTTP langsung ke GHOSTING, PACE, dan BatasKu | Health GHOSTING berstatus `ok`. Katalog PACE berisi delapan konsep, termasuk empat tema wisata. Detail Kampung Melayu dan dua pangan yang dipetakan terbaca. |
| PACE terputus setelah data pernah tampil | Expo web pada DOM uji dengan respons HTTP 503 terkontrol | Katalog kuis dan materi yang tersimpan tampil dengan waktu data. Info BatasKu tetap dapat dimuat. |
| BatasKu terputus lalu pulih | Expo web pada DOM uji dengan respons HTTP 503 terkontrol | Nasi briyani dan roti maryam yang tersimpan tampil dengan pesan gangguan. Muat ulang mengambil data API saat layanan pulih dan menyembunyikan pemberitahuan cache. |
| Kedua mitra terputus pada kunjungan pertama | Expo web pada DOM uji dengan penyimpanan kosong | Detail Kampung Melayu tetap tampil. Kedua panel menampilkan pesan gagal dan tombol muat ulang. |
| Tes otomatis | Jest mobile, Node server integrasi, dan domain backend | 26 tes mobile, 6 tes server integrasi, dan 26 tes domain lulus. Tipe TypeScript dan lint lulus. |
| Paket aplikasi | Expo export | Bundle web dan Android berhasil dihasilkan. Uji pemasangan APK melalui EAS tercatat saat APK tersedia. |

Catatan: hasil simulasi gangguan di atas berasal dari bundle Expo web yang dijalankan di DOM uji, dengan salinan respons sukses dari API publik dan injeksi HTTP 503. Uji yang terkait autentikasi PACE pada perangkat tercatat pada bagian Expo Go. Pengujian APK yang mengakses server integrasi HTTPS dari jaringan berbeda masih menunggu build serta deployment tim.
