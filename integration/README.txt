GHOSTING · Integrasi Tugas 3

Alur pengguna
Buka Jelajah, lalu pilih detail destinasi. Di Kampung Melayu Semarang,
pengguna dapat membaca cerita GHOSTING, melihat informasi kandungan per
porsi untuk nasi briyani dan roti maryam dari BatasKu, serta membuka
materi dan kuis bahasa Inggris dari PACE. Sesi kuis memakai akun GHOSTING.
Soal, skor, dan pembahasan berasal dari PACE.

Arsitektur
- Aplikasi Expo tetap membaca destinasi dari API inti GHOSTING di STB.
- Aplikasi membaca katalog publik BatasKu melalui GET /api/foods.
- Untuk PACE, aplikasi memanggil server integrasi Node di luar STB.
  Server memeriksa sesi GHOSTING dan mengirim referensi peserta samaran
  serta X-API-Key ke PACE. Server juga meneruskan katalog dan materi PACE
  yang publik. Expo Go dapat membaca katalog dan materi PACE secara
  langsung jika alamat server integrasi belum diatur.

Cocokan data
- Purbayan: Roti Kembang Waru, Kue Ukel & Banjar.
- Kampung Melayu: Nasi Briyani, Roti Maryam.
- Kampung Jawi: Klepon & Getuk, Wedang Jahe Pasar Jaten.
  Setiap pasangan memakai ID record BatasKu. Nilai zat ditampilkan per
  porsi dari API dan tidak diubah oleh GHOSTING.
- PACE: pilih satu tema yang tersedia, dengan urutan sejarah, alam,
  lalu budaya. Kosakata Wisata Umum muncul jika tersedia di katalog PACE.
  Katalog publik PACE sudah memuat empat konsep wisata dan materi masing-masing.
  Coba Lawang Sewu untuk Museum dan Sejarah, Kawasan Pantai Sanur untuk
  Pantai dan Sungai, dan Kampung Batik Laweyan untuk Kerajinan dan Tradisi.
  Dokumentasi PACE mencatat 10 soal per kuis tematik dan 15 soal untuk
  Kosakata Wisata Umum.

Jalankan server lokal (Node.js 22.9+)
1. Dari root repo, masuk ke folder integration.
2. Salin .env.example menjadi .env. Isi PACE_PARTNER_API_KEY dengan
   key khusus GHOSTING dari PACE. GHOSTING_API_URL dan PACE_API_URL
   sudah memakai alamat publik kedua layanan.
3. Jalankan: node --env-file=.env server.mjs
4. Buka http://localhost:8788/api/health. pace_configured menunjukkan
   apakah nilai key diisi, sedangkan akses PACE dibuktikan saat mulai kuis.
5. Atur EXPO_PUBLIC_INTEGRATION_URL pada mobile/.env ke
   http://<IP-LAN-komputer>:8788/api untuk Expo Go pada Wi-Fi yang sama.
   Untuk browser di komputer itu, gunakan http://localhost:8788/api.
6. Dari mobile, jalankan npx expo start --clear. Masuk ke GHOSTING,
   buka Kampung Melayu Semarang, baca materi, lalu coba kuis.

Key hanya diletakkan di integration/.env atau secret environment hosting.
EXPO_PUBLIC_INTEGRATION_URL hanya berisi URL. Untuk akses penguji di luar
LAN, jalankan server pada host di luar STB dengan URL HTTPS dan set variabel
Expo ke URL tersebut.

Uji
- node --test integration/server.test.mjs
- cd mobile, lalu npm run typecheck, npm run lint, dan npm test.
- Cek dua makanan pada setiap destinasi, materi dari tiap tema yang sesuai,
  dan Kosakata Wisata Umum. Mulai dan selesaikan kuis hingga skor serta
  pembahasan tampil. Cek juga kegagalan tiap mitra.
- Sebelum key PACE tersedia, jalur katalog dan materi dapat dicoba.
  Pengujian otomatis memakai respons simulasi untuk sesi dan skor.

Dokumentasi mitra
PACE: https://placeholder.stei.site/api/docs
BatasKu: https://apaaja.stei.fun/api/foods
