# GHOSTING · STOPTHEWEDDING · K02

Aplikasi Expo/React Native bertema Tourism & Culture, dikembangkan dari pola proyek KatalogKu Modul 1–6 milik anggota kelompok. Proyek KatalogKu asli tidak ditimpa. Ini implementasi awal PAWM untuk milestone Tugas 2; integrasi dua kelompok, APK, dan publikasi domain kelas belum selesai.

## Mulai di laptop kamu

STB teman tetap menjalankan backend. Jalankan aplikasi ini di **laptop kamu**, bukan di terminal SSH/STB.

1. Ekstrak ZIP ke folder baru, misalnya `D:\Kuliah\GHOSTING`. Jangan menimpa KatalogKu.
2. Buka folder **ghosting-app** di VS Code. Pilih Terminal → New Terminal. Pastikan terminal berada di folder yang berisi `package.json`.
3. Jalankan satu per satu:

```sh
npm ci
npm run setup
npx expo start
```

`npm run setup` membuat `.env` dari `.env.example` jika belum ada. Tidak menemukan `.env` di proyek lama bukan masalah. Variabel `EXPO_PUBLIC_API_URL` hanya berisi alamat API publik; jangan mengisinya dengan password, API key mitra, atau token Cloudflare.

4. Laptop kamu dan HP berada di Wi-Fi yang sama. Buka Expo Go yang mendukung SDK 57 lalu pindai QR pada terminal (Android melalui Expo Go, iPhone melalui kamera). Proyek asal juga menggunakan Expo SDK 57.
5. Jika QR tidak tersambung karena jaringan, hentikan Metro dengan Ctrl+C dan coba `npx expo start --tunnel`. Ini tunnel Metro untuk mengirim aplikasi ke HP, berbeda dari Cloudflare Tunnel backend di STB.

## Periksa backend dari HP

Buka di browser HP:

https://filme-roommate-measure-beautifully.trycloudflare.com/api/health

Respons yang diharapkan memuat `service: GHOSTING` dan `status: ok`. Alamat tersebut diberikan kelompok; akses publik dari lingkungan pembuat paket belum berhasil diverifikasi. Backend lokal dan backend STB telah diuji secara terpisah. Jangan menganggap keberhasilan tes lokal membuktikan tunnel aktif.

Quick Tunnel bergantung pada proses `cloudflared` dan dapat berganti alamat ketika dijalankan ulang. Biarkan backend dan tunnel di STB hidup. Jika alamat berubah, buka **Profil → Pengaturan koneksi**, masukkan URL baru berakhiran `/api`, lalu Uji koneksi → Simpan alamat. Alternatif: ubah `.env`, lalu mulai ulang Metro dengan `npx expo start --clear`. Pengaturan tersimpan di aplikasi mengalahkan nilai `.env`; gunakan tombol Gunakan alamat awal jika ingin kembali ke nilai `.env`.

## Urutan coba paling singkat

1. Jelajah: data Wilayah Demo tampil; cari Desa Kerajinan Contoh dan coba tombol Hidden gem.
2. Profil → Masuk atau buat akun → Daftar. Gunakan nama dan email fiktif, password minimal 8 karakter. Akun uji baru disimpan pada backend STB. Tidak ada akun/password bersama yang ditanam di kode.
3. Buka detail destinasi → Simpan tempat. Buka Tersimpan → Tempat untuk mengecek.
4. Rencana: daerah Wilayah Demo, tanggal `2026-12-05`, 08:00–12:00, anggaran `50000`, Mobil, minat Budaya, Titik awal contoh. Jangan memilih acara atau tempat wajib dahulu. Tekan Susun itinerary. Pada dataset bawaan, contoh ini menghasilkan 3 tempat, biaya kunjungan Rp28.000, selesai 11:51.
5. Beri nama, Simpan rencana, lalu buka Tersimpan → Rencana. Keluar dan masuk lagi untuk memastikan tersimpan pada akun.
6. Detail destinasi → Tulis atau perbarui testimoni. Pilih flag, isi cerita, gunakan tanggal kunjungan yang tidak di masa depan, lalu simpan.

Data destinasi, acara, dan waktu perpindahan masih **sintetis**. Ini bukan rute nyata, data lalu lintas, atau jaminan keamanan. Biaya mencakup tiket/aktivitas yang tercatat. Generator memakai aturan greedy di backend, bukan AI generatif, dan tidak menjamin solusi optimal.

## Fitur yang diimplementasikan

- Empat tab: Jelajah, Rencana, Tersimpan, Profil; layar detail dan form memakai stack Expo Router.
- Rekomendasi sesuai minat, pencarian nama/deskripsi, hidden gem terkurasi, acara budaya.
- Detail destinasi: biaya/jam/durasi, cerita budaya, etika, akses, sumber dan tanggal informasi.
- Pendaftaran, login, refresh sesi dan logout. Token native memakai SecureStore; simulasi web memakai sessionStorage. Data akun lokal hanya cache; data favorit/rencana/testimoni tersimpan melalui API.
- Generator itinerary satu hari: daerah, tanggal, waktu, budget, moda, titik awal, kembali ke awal, minat, destinasi wajib, acara pada tanggal pilihan.
- Simpan/buka/hapus itinerary milik akun, simpan/hapus favorit.
- Tulis/perbarui testimoni, ringkasan green/red flag, laporkan testimoni kepada admin. Status hidden tetap mengikuti moderasi backend.
- Validasi form dan kondisi loading, error, data kosong; layar pengaturan alamat API.

## Struktur kode dan bekal praktikum

`src/app/` berisi rute Expo Router; `(tabs)` berisi empat tab. `src/components/ui.tsx` menyediakan komponen bersama. `src/context/AppContext.tsx` menangani koneksi, sesi dan pilihan tempat. `src/services/ApiService.ts` memusatkan endpoint; `clientCore.js` menangani HTTP, timeout dan pesan error. `src/hooks/useForm.ts` meneruskan pola form Modul 6, sementara navigasi, Context, pemanggilan API dan AsyncStorage menerapkan kembali bekal Modul 1–6. Tampilan dan domain katalog produk diubah menjadi wisata. Modul 7 ke atas tidak dianggap sudah dikerjakan pengguna; testing dan SecureStore ditambahkan pada implementasi ini.

## Pemeriksaan pengembang

```sh
npm run typecheck
npm run lint
npm test
npm run export:web
```

Hasil di lingkungan pembuat paket: typecheck dan lint lulus; 10 tes Jest lulus; ekspor web lulus. Ekspor bundle Android diperiksa terpisah (lihat `docs/HASIL_UJI.md`). Uji kontrak dengan PocketBase asli terisolasi lulus untuk register/login, rekomendasi, generator, simpan/baca/hapus itinerary, favorit, dan testimoni. Pengujian ini tidak memakai data STB pengguna dan tidak membuat akun publik.

Uji UI browser terhalang lingkungan pengujian; **belum ada verifikasi tampilan atau screenshot perangkat**. Expo Go/Android fisik, koneksi melalui Quick Tunnel, dan APK masih menunggu uji kelompok. PDF terlampir adalah draf dokumentasi implementasi; tambahkan bukti screenshot setelah uji HP sebelum dipakai sebagai dokumentasi pengumpulan.

## Jika menguji versi web

PocketBase dapat mengirim header CORS sendiri ketika request memiliki Origin. Gateway backend awal juga menambahkan `Access-Control-Allow-Origin`. Supaya versi web tidak mendapat dua header tersebut, tersedia salinan gateway yang disesuaikan di `ops/nginx-web.conf`, dengan `proxy_hide_header Access-Control-Allow-Origin;`. Ini belum diterapkan pada STB. Expo Go native tidak menjalankan pembatasan CORS browser. Jangan mengganti konfigurasi STB dahulu hanya untuk langkah mencoba di HP; bahas perbaikan gateway saat uji web diperlukan.

## Yang masih harus diselesaikan untuk pengumpulan

- Uji Expo Go pada HP melalui API STB dan tambahkan screenshot asli ke dokumentasi PAWM.
- Pulihkan akses Cloudflare kelas dan siapkan domain K02 `.stei.site`; Quick Tunnel bukan bukti pemenuhan domain kelas.
- Buat/push repositori kelompok dan pastikan README.pdf backend tersedia. Proyek ini belum dipush ke GitHub.
- Daftarkan URL layanan pada API Registry ketika tautannya tersedia.
- Sepakati kontrak layanan dengan kelompok Education & Learning dan Health & Wellbeing, lalu kerjakan integrasi Tugas 3. Belum ada endpoint mitra fiktif atau klaim integrasi berhasil.
- Sesudah uji dan URL stabil: build EAS APK, README akun demo, video, dan pengujian integrasi akhir sesuai panduan.

Rujukan: slide 20, 22–24 dokumen Tugas Besar TST–PWAM; formulir Tugas 2 meminta dokumentasi kerangka app, navigasi, layar, login dan API sendiri. Dokumentasi PAWM ini melengkapi README.pdf backend, bukan menggantikannya.
