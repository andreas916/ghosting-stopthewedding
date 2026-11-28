// Catalogue and cultural stories, reviewed on 29 November 2026.
// Operational data stays empty until hours, prices and route inputs are verified.
migrate((app) => {
  const collection = app.findCollectionByNameOrId("destinations");
  for (const name of ["duration_minutes", "open_time", "close_time"]) {
    collection.fields.getByName(name).required = false;
  }
  collection.fields.add(new TextField({name: "timezone", max: 40}));
  app.save(collection);

  const catalogue = [
  {
    "id": "gstdest00000001",
    "name": "Monumen Nasional",
    "region": "Jakarta",
    "timezone": "Asia/Jakarta",
    "description": "Monas menuturkan perjalanan menuju kemerdekaan melalui simbol di puncak tugu dan kisah yang ditampilkan di Museum Sejarah Nasional.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Di tengah Lapangan Merdeka, lidah api berlapis emas di puncak Monas menjadi lambang semangat perjuangan. Pembangunan tugu dimulai pada 1961 dan selesai pada 1975. Dari kejauhan, orang bisa mengenali bentuk apinya bahkan sebelum mengetahui sejarah bangunannya.\n\nDi bagian bawah tugu, Museum Sejarah Nasional mengajak pengunjung melihat kembali perjalanan Indonesia. Puncak dan dasar Monas menawarkan dua cara mengingat masa lalu. Api menyampaikan gagasan lewat satu bentuk yang mudah dikenali, sementara museum mengajak pengunjung mengikuti rangkaian peristiwa yang lebih panjang.",
    "access_notes": "Tentukan area pelataran, museum atau puncak sebelum menjadwalkan.",
    "etiquette": "",
    "hidden_gem": false,
    "curation_reason": "",
    "source": "https://www.indonesia.travel/id/en/muslim-friendly-travel/attraction/monumen-nasional",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000003",
    "name": "Museum Betawi Setu Babakan",
    "region": "Jakarta",
    "timezone": "Asia/Jakarta",
    "description": "Museum di Setu Babakan ini mengenalkan budaya Betawi lewat benda rumah tangga, tradisi pengantin, dan ikon budaya Jakarta.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Museum Betawi pertama kali dibuka untuk umum pada 2017, bersamaan dengan perayaan Lebaran Betawi di Setu Babakan. Saat itu, baru satu ruang pamer yang bisa dikunjungi. Koleksi awalnya turut dihimpun lewat pinjaman dari para kolektor dan museum lain di Jakarta.\n\nGaleri museum kemudian berkembang. Ada ruang yang menceritakan pernikahan Betawi dan ruang yang memperkenalkan kehidupan di rumah Betawi. Kedua tema ini menunjukkan bagaimana budaya bisa dibaca dari hal yang dekat dengan kita. Sebagian benda dipakai untuk menyambut hari penting, sebagian lagi menemani kegiatan sehari-hari.",
    "access_notes": "Cek jam museum dan jadwal kegiatan kawasan secara terpisah.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Koleksi Betawi memberi konteks tentang kesenian dan kehidupan sehari-hari di kawasan budaya Setu Babakan.",
    "source": "https://museum.kemenbud.go.id/museum/profile/museum%2Bbetawi",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000031",
    "name": "Museum Tekstil",
    "region": "Jakarta",
    "timezone": "Asia/Jakarta",
    "description": "Museum Tekstil memperlihatkan bagaimana kain tradisional dirawat dan diwariskan, dari koleksi awal Wastraprema hingga Galeri Batik Indonesia.",
    "categories": [
      "budaya"
    ],
    "story": "Pada 1970-an, sekelompok pemerhati kain tradisional melihat pemakaian wastra mulai berkurang. Mereka membentuk Himpunan Wastraprema dan menyumbangkan 500 kain untuk membantu membangun koleksi. Museum Tekstil di Jakarta diresmikan pada 1976 sebagai tempat menyimpan dan memperkenalkan warisan tersebut.\n\nGaleri Batik Indonesia dibuka di kompleks museum pada 2010 dan menampilkan batik dari berbagai daerah. Melihat beberapa kain berdampingan memberi kesempatan membandingkan warna dan pola yang dipilih pembuatnya. Kain juga mengundang pertanyaan tentang siapa yang memakainya, bagaimana ia dibuat, dan mengapa orang ingin menyimpannya.",
    "access_notes": "Cek ketersediaan lokakarya batik jika ingin ikut.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Koleksi kain membuka cerita tentang motif, bahan dan teknik tekstil dari berbagai daerah.",
    "source": "https://museum.kemenbud.go.id/museum/profile/museum%2Btekstil",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000032",
    "name": "Museum Taman Prasasti",
    "region": "Jakarta",
    "timezone": "Asia/Jakarta",
    "description": "Bekas pemakaman di Tanah Abang menjadi museum terbuka yang menyimpan jejak masyarakat Batavia melalui nisan dan monumen.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Di Taman Prasasti, pengunjung membaca sejarah di ruang terbuka. Lahannya pernah menjadi pemakaman dan kemudian dialihfungsikan menjadi museum. Nisan dan monumen yang dirawat di sini menyimpan jejak orang-orang yang hidup di Batavia, nama kota yang kini dikenal sebagai Jakarta.\n\nPerhatikan perbedaan antara tulisan dan hiasan pada sebuah nisan. Nama atau tanggal adalah informasi yang bisa dibaca langsung. Bentuk dan ragam hias memberi petunjuk tentang cara orang memperingati seseorang pada masanya. Karena koleksinya berkaitan dengan pemakaman, perjalanan melihatnya juga mengajak pengunjung menjaga sikap hormat.",
    "access_notes": "Hormati suasana situs pemakaman dan aturan dokumentasi.",
    "etiquette": "Jaga ketenangan dan hormati benda yang berasal dari pemakaman.",
    "hidden_gem": true,
    "curation_reason": "Nisan dan monumen pemakaman lama menjadi titik masuk untuk membaca perubahan Batavia.",
    "source": "https://www.indonesia.travel/id/id/destination/java/jakarta/museum-prasasti",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000033",
    "name": "Rumah Si Pitung",
    "region": "Jakarta",
    "timezone": "Asia/Jakarta",
    "description": "Rumah panggung di Marunda mempertemukan arsitektur Betawi pesisir dengan cerita rakyat tentang Si Pitung.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Di Marunda, Rumah Si Pitung punya lantai yang terangkat dari tanah dengan tiang penyangga. Bentuk itu memberi gambaran tentang rumah panggung di lingkungan pesisir Betawi. Jika memperhatikan bangunannya, pengunjung dapat membayangkan perbedaan antara ruang tinggal di atas dan kolong di bawah.\n\nNama rumah ini terhubung dengan legenda Si Pitung, tokoh yang dikenal lewat cerita masyarakat Betawi. Cerita rakyat punya beberapa versi dan terus diceritakan ulang. Bangunannya sendiri memberi jejak yang dapat diamati, sementara cerita Si Pitung membantu menjelaskan mengapa tempat di pesisir Jakarta ini lekat dalam ingatan warga.",
    "access_notes": "Cek akses hingga pintu masuk di Marunda.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Rumah panggung di pesisir Marunda memberi konteks untuk mengenal arsitektur Betawi dan cerita rakyat Si Pitung.",
    "source": "https://mitramuseumjakarta.id/sipitung\nhttps://www.indonesia.travel/id/id/muslim-friendly-travel/attraction/rumah-si-pitung",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000005",
    "name": "Jalan Braga",
    "region": "Bandung",
    "timezone": "Asia/Jakarta",
    "description": "Jalan Braga menyimpan jejak kawasan niaga lama Bandung pada fasad, deretan bangunan, dan kehidupan di sepanjang trotoarnya.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Di Jalan Braga, cerita Bandung bisa dibaca dari sebuah koridor. Deretan bangunan lama membantu membayangkan masa ketika kawasan ini tumbuh sebagai tempat orang berbelanja dan bertemu. Bentuk jendela, pintu, dan muka bangunan menjadi petunjuk yang masih bisa diperhatikan dari jalan.\n\nBraga juga merupakan ruang kota yang tetap digunakan. Kegiatan di balik sebuah fasad bisa berubah meski sebagian bentuk muka bangunannya bertahan. Berjalan menyusuri satu blok memberi kesempatan melihat lapisan waktu tersebut. Sebuah koridor niaga menyimpan pertemuan antara rancangan masa lalu dan kebutuhan orang yang hidup di sana sekarang.",
    "access_notes": "Pisahkan akses jalan umum dari jam usaha dan galeri.",
    "etiquette": "",
    "hidden_gem": false,
    "curation_reason": "",
    "source": "https://www.indonesia.travel/id/id/travel-ideas/heritage/sehari-di-bandung-ini-4-spot-bersejarah-yang-bisa-dikunjungi",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000034",
    "name": "Museum Pos Indonesia",
    "region": "Bandung",
    "timezone": "Asia/Jakarta",
    "description": "Di Museum Pos Indonesia, prangko dan timbangan paket membantu menjelaskan perjalanan surat sebelum komunikasi digital.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Sebelum sebuah pesan bisa sampai dalam hitungan detik, surat harus berpindah dari tangan pengirim ke petugas pos dan kemudian ke alamat tujuan. Di Museum Pos Indonesia, benda seperti prangko, timbangan paket, dan alat cetak memberikan gambaran tentang pekerjaan yang membuat perjalanan itu mungkin.\n\nMuseum ini berawal dari Museum PTT yang dibuka di Bandung pada 1931. Koleksinya menyimpan prangko Indonesia dan berbagai negara. Gambar pada selembar prangko bisa memperkenalkan suatu tempat atau peristiwa. Sementara itu, alat yang dipakai petugas menceritakan sisi lain dari perjalanan surat, yaitu kerja rutin yang sering luput dari perhatian.",
    "access_notes": "Cek pintu masuk museum di kompleks Cilaki dan aturan kunjungan.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Prangko dan peralatan pos menceritakan cara orang bertukar kabar sebelum era digital.",
    "source": "https://asosiasimuseumindonesia.org/anggota/9-profil-museum/86-museum-pos-indonesia.html",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000035",
    "name": "Museum Mandala Wangsit Siliwangi",
    "region": "Bandung",
    "timezone": "Asia/Jakarta",
    "description": "Museum di Jalan Lembong ini memperkenalkan sejarah perjuangan di Jawa Barat melalui artefak yang dihimpun dan dirawat.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Museum Mandala Wangsit Siliwangi adalah museum khusus di Jalan Lembong, Bandung. Pengelolaannya berada di lingkungan Kodam III Siliwangi. Benda-benda yang dikumpulkan di sini membantu pengunjung mengenali sejarah perjuangan dari sudut pandang Jawa Barat. Sebuah benda mendapat makna ketika kita tahu siapa yang memakainya dan pada masa apa.\n\nSaat membaca keterangan koleksi, cobalah mencari asal benda dan peristiwa yang berkaitan dengannya. Informasi itu membantu kita menempatkan koleksi dalam urutan sejarah. Museum memberi kesempatan mempelajari bagaimana jejak masa lalu disimpan, diteliti, dan diceritakan kembali kepada orang yang tidak menyaksikan peristiwanya secara langsung.",
    "access_notes": "Cek akses dan jadwal dari pengelola.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Museum tematik untuk memahami sejarah perjuangan di Jawa Barat.",
    "source": "https://www.indonesia.travel/id/id/destination/java/west-java/museum-mandala-wangsit-siliwangi",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000036",
    "name": "Kampung Cibunut Berwarna",
    "region": "Bandung",
    "timezone": "Asia/Jakarta",
    "description": "Warna-warni kampung Cibunut tumbuh bersama kegiatan warga untuk merawat lingkungan dan mengelola sampah.",
    "categories": [
      "budaya"
    ],
    "story": "Wajah Cibunut yang penuh warna punya cerita di baliknya. Warga RW 07 mengembangkan kegiatan lingkungan melalui gagasan kawasan bebas sampah. Upaya yang mulai dirintis pada 2015 ini melibatkan kelompok warga yang mengajak tetangga ikut menjaga kebersihan kampung.\n\nAnak-anak juga punya peran. JaDesta mencatat kegiatan kelompok Bocah Cinta Lingkungan yang ikut membersihkan lingkungan. Jika melihat mural dan gang berwarna, ingat bahwa lingkungan kampung dirawat lewat kebiasaan yang dilakukan bersama. Gambar di dinding menarik perhatian, sedangkan kerja warga membantu menjelaskan perubahan yang terjadi di baliknya.",
    "access_notes": "Gunakan jalur publik dan minta izin sebelum memotret warga.",
    "etiquette": "Gunakan jalur publik. Minta izin sebelum memotret warga atau halaman rumah.",
    "hidden_gem": true,
    "curation_reason": "Mural dan kegiatan warga memberi alasan untuk menjelajah kampung kota di luar koridor wisata utama.",
    "source": "https://jadesta.kemenpar.go.id/desa/kampung_cibunut_berwarna",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000037",
    "name": "Kampung Wisata Kreatif Cigadung",
    "region": "Bandung",
    "timezone": "Asia/Jakarta",
    "description": "Cigadung mengajak pengunjung mengenal batik sebagai bagian dari kerja perajin dan kehidupan kampung kreatif Bandung.",
    "categories": [
      "budaya"
    ],
    "story": "Cigadung berkembang sebagai kampung wisata kreatif melalui kerja warga, kelompok setempat, dan para pelaku usaha. Batik menjadi salah satu pintu masuk untuk memahami kegiatan mereka. Sebelum selembar kain dipakai, perajin perlu memilih pola dan menyiapkan beberapa tahap pengerjaan.\n\nPada batik tulis, malam membantu menahan warna agar bagian tertentu dari pola tetap terlihat. Membayangkan proses itu membuat selembar kain terasa seperti rekaman keputusan perajinnya. JaDesta juga mencatat kegiatan Cigadung di bidang kriya, kuliner, dan seni. Keseluruhannya memperlihatkan bagaimana satu kampung memberi tempat bagi beberapa jenis keterampilan.",
    "access_notes": "Konfirmasi rumah batik, paket dan titik temu.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Kegiatan batik memberi pengalaman mengenal proses kerja perajin Bandung.",
    "source": "https://jadesta.kemenpar.go.id/desa/kwk_cigadung\nhttps://ich.unesco.org/en/RL/batik-indonesian-00170",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000007",
    "name": "Lawang Sewu",
    "region": "Semarang",
    "timezone": "Asia/Jakarta",
    "description": "Nama Lawang Sewu tumbuh dari banyaknya pintu sebuah gedung yang dahulu menjadi kantor perusahaan kereta api di Semarang.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Dalam bahasa Jawa, lawang berarti pintu dan sewu berarti seribu. Warga Semarang menggunakan nama Lawang Sewu karena bangunannya memiliki banyak pintu. Sebutan itu menunjukkan kesan orang terhadap gedung tersebut. Ia menjadi nama yang mudah diingat tanpa perlu menghitung pintu satu per satu.\n\nGedung di dekat Tugu Muda ini dahulu menjadi kantor pusat perusahaan kereta api NIS. Jejak itu membuat Lawang Sewu menarik dibaca dari dua arah. Deretan pintu menunjukkan cara orang mengenal bangunannya, sementara fungsi kantor menghubungkannya dengan sejarah perkeretaapian dan pertumbuhan kota.",
    "access_notes": "Cek tiket dan area kunjungan yang tersedia.",
    "etiquette": "",
    "hidden_gem": false,
    "curation_reason": "",
    "source": "https://visitjawatengah.jatengprov.go.id/id/destinasi-wisata/lawang-sewu",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000038",
    "name": "Kampung Batik Rejomulyo",
    "region": "Semarang",
    "timezone": "Asia/Jakarta",
    "description": "Kampung Batik Rejomulyo memperlihatkan bagaimana beberapa usaha perajin membangun kembali ruang untuk batik di Semarang.",
    "categories": [
      "budaya"
    ],
    "story": "Portal Kampung Tematik Kota Semarang mencatat kegiatan Kampung Batik Rejomulyo mulai berkembang sejak 2005. Beberapa usaha batik tumbuh di kampung ini. Ketika menyusuri kawasannya, hal yang menarik untuk dicari adalah siapa yang memberi bentuk, warna, dan nama pada kain yang kita lihat.\n\nMengenal batik dari kampung perajin membuat perhatian beralih ke proses. Sebelum kain siap dijual, pola dirancang dan diolah pada kain. Perajin mengambil keputusan yang memengaruhi bentuk akhirnya. Rejomulyo memberi konteks lokal pada keterampilan yang sering kita temui pertama kali dalam bentuk baju atau kain yang sudah jadi.",
    "access_notes": "Janji temu dengan perajin untuk aktivitas membatik.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Sentra perajin untuk mengenal batik Semarang melalui pelaku setempat.",
    "source": "https://kampungtematik.semarangkota.go.id/web/kampungtematik_detail/2\nhttps://ich.unesco.org/en/RL/batik-indonesian-00170",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000039",
    "name": "Museum Jawa Tengah Ranggawarsita",
    "region": "Semarang",
    "timezone": "Asia/Jakarta",
    "description": "Museum Ranggawarsita memakai nama seorang pujangga Jawa dan menyimpan beragam koleksi untuk menelusuri masa lalu Jawa Tengah.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Nama Ranggawarsita diambil dari seorang pujangga yang dikenal lewat karya sastra Jawa. Nama itu menjadi pengantar untuk sebuah museum yang cakupannya luas. Di dalamnya tersimpan benda dari berbagai masa yang berkaitan dengan arkeologi, sejarah, dan kehidupan masyarakat Jawa Tengah.\n\nCara membaca koleksi berubah sesuai dengan bendanya. Temuan arkeologi bisa memberi petunjuk tentang kehidupan yang jauh lebih lama, sementara benda budaya membantu membayangkan kegiatan masyarakat yang membuat atau memakainya. Keterangan tentang asal dan masa sebuah benda membantu menghubungkan potongan sejarah itu, seperti menyusun cerita dari beberapa bab.",
    "access_notes": "Cek hari buka, ruang pamer dan tarif terbaru.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Koleksi lintas zaman memberi konteks budaya Jawa Tengah dalam satu kunjungan.",
    "source": "https://visitjawatengah.jatengprov.go.id/id/destinasi-wisata/museum-ranggawarsita",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000040",
    "name": "Kampung Melayu Semarang",
    "region": "Semarang",
    "timezone": "Asia/Jakarta",
    "description": "Kampung Melayu memperlihatkan jejak masyarakat yang berbeda melalui tempat ibadah, pertokoan, dan kuliner di Semarang lama.",
    "categories": [
      "budaya",
      "sejarah",
      "kuliner"
    ],
    "story": "Sejarah Kampung Melayu Semarang berlapis karena kawasan ini dihuni beragam komunitas, termasuk keturunan Arab, Tionghoa, India, dan Banjar. Rute yang diperkenalkan Dinas Pariwisata Kota Semarang mencakup Masjid Menara dan Klenteng Kam Hok Bio. Kedua tempat membantu pengunjung melihat jejak komunitas yang hidup berdekatan.\n\nCerita kampung juga bisa dibaca lewat makanan. Nasi briyani dan roti maryam muncul dalam kegiatan pengenalan kuliner yang didokumentasikan pemkot. Berjalan dari sebuah tempat ibadah ke ruang usaha atau kuliner membuat sejarah kawasan terasa dekat dengan kehidupan sehari-hari. Setiap tempat memberi potongan tentang bagaimana warga menempati dan merawat lingkungan bersama.",
    "access_notes": "Konfirmasi pemandu dan aturan akses masing-masing situs.",
    "etiquette": "Ikuti aturan di setiap rumah ibadah dan minta izin sebelum masuk.",
    "hidden_gem": true,
    "curation_reason": "Rute kampung mempertemukan sejarah perdagangan dan tempat ibadah dari beberapa komunitas.",
    "source": "https://pariwisata.semarangkota.go.id/frontend/web/index.php?id=115&r=site%2Fdaya-tarik-wisata-description",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000041",
    "name": "Kampung Jawi Sukorejo",
    "region": "Semarang",
    "timezone": "Asia/Jakarta",
    "description": "Pasar Jaten di Kampung Jawi menggunakan suasana kampung dan kepeng untuk mengenalkan jajanan serta kebiasaan berbelanja.",
    "categories": [
      "budaya",
      "kuliner"
    ],
    "story": "Di Sukorejo, Gunungpati, Kampung Jawi memberi suasana yang berbeda dari jalan utama Semarang. Dinas Pariwisata Jawa Tengah pernah mendokumentasikan Pasar Jaten dengan tempat makan berbahan bambu dan kayu. Jajanan dijajakan dalam suasana yang mengingatkan pengunjung pada pasar kampung.\n\nSalah satu detail yang membedakan pengalaman itu adalah kepeng, yang dipakai dalam transaksi pada kegiatan yang didokumentasikan. Dari sebuah kepeng, cerita bisa beralih ke cara orang bertukar barang dan bagaimana warga menghadirkan kembali suasana pasar melalui pilihan bahan, makanan, dan cara berjualannya.",
    "access_notes": "Cek agenda Pasar Jaten untuk tanggal perjalanan.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Pasar Jaten memberi konteks jajanan dan budaya warga di perbukitan Gunungpati.",
    "source": "https://visitjawatengah.jatengprov.go.id/id/artikel/5-agenda-rutin-kota-semarang-mulai-dari-kuliner-hingga-pertunjukan-seni-tradisional\nhttps://visitjawatengah.jatengprov.go.id/id/regency/kabupaten-semarang/kuliner/spot-kuliner-suasana-desa-di-kota-semarang",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000011",
    "name": "Kagungan Dalem Kedhaton",
    "region": "Yogyakarta",
    "timezone": "Asia/Jakarta",
    "description": "Kedhaton mempertemukan ruang istana, koleksi, dan tradisi yang masih dirawat di pusat Keraton Yogyakarta.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Kagungan Dalem Kedhaton adalah bagian inti Keraton Yogyakarta. Kompleks ini berkaitan dengan kediaman Sultan dan juga kegiatan budaya keraton. Melihat ruang pamer di tempat ini membantu memahami bahwa bangunan istana menampung cerita dari beberapa sisi, mulai dari kehidupan keluarga hingga seni yang dirawat di lingkungan keraton.\n\nSalah satu ruang pamer mengangkat daur hidup, dari kelahiran hingga akhir hayat. Tema itu memberi petunjuk bahwa budaya keraton dapat dipahami lewat peristiwa yang juga dikenal keluarga di luar istana. Benda dan keterangan yang dipamerkan membantu menjelaskan cara masyarakat memberi makna pada perpindahan dari satu tahap hidup ke tahap berikutnya.",
    "access_notes": "Ikuti ketentuan pakaian dan cek jadwal pengelola.",
    "etiquette": "",
    "hidden_gem": false,
    "curation_reason": "",
    "source": "https://tourism.kratonjogja.id/id-ID/destination/3-kagungan-dalem-kedhaton/",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000012",
    "name": "Kampung Wisata Purbayan",
    "region": "Yogyakarta",
    "timezone": "Asia/Jakarta",
    "description": "Purbayan merawat tradisi Kotagede melalui kerja perajin perak dan kuliner kampung seperti roti kembang waru.",
    "categories": [
      "budaya",
      "kuliner"
    ],
    "story": "Di Purbayan, cerita Kotagede bisa dimulai dari dua hal yang ukurannya kecil, yaitu hasil kerajinan perak dan roti kembang waru. Portal kampung wisata Yogyakarta mencatat bahwa perajin di Purbayan masih mengolah perak. Kegiatan mereka ikut menjaga keterampilan yang membuat Kotagede dikenal sebagai kawasan perak.\n\nAda pula resep yang hidup di dapur kampung. Roti kembang waru, ukel, dan banjar disebut sebagai bagian dari kuliner Purbayan. Kerajinan dan makanan menempuh cara yang berbeda untuk sampai ke generasi berikutnya. Keduanya bertahan karena ada orang yang terus membuatnya dan mengenalkan prosesnya kepada orang lain.",
    "access_notes": "Cek paket warga dan titik temu agar rute sesuai.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Gang Kotagede punya cerita kerajinan perak dan kuliner seperti roti kembang waru.",
    "source": "https://kampungwisata.jogjakota.go.id/Customer/DetailKampung/34",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000042",
    "name": "Museum Sandi",
    "region": "Yogyakarta",
    "timezone": "Asia/Jakarta",
    "description": "Museum Sandi menelusuri cara pesan rahasia dibuat, dikirim, dan dibaca dalam sejarah Indonesia.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Jika sebuah pesan harus sampai kepada orang tertentu, pengirim perlu memikirkan cara agar orang lain tidak mudah memahami isinya. Inilah pertanyaan yang membuka cerita di Museum Sandi. Koleksi persandian membantu pengunjung membayangkan mengapa kerahasiaan komunikasi penting dan bagaimana perangkat serta aturan dipakai untuk menjaganya.\n\nGagasan mendirikan museum muncul saat koleksi persandian diusulkan untuk ditampilkan di Museum Perjuangan Yogyakarta. Persiapan sempat terganggu oleh gempa 2006, lalu dilanjutkan. Kisah pendiriannya memperlihatkan bahwa warisan komunikasi juga perlu dirawat, meskipun benda dan pesan yang tersisa tidak selalu dapat dipahami tanpa penjelasan.",
    "access_notes": "Cek jam dan layanan pemanduan.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Koleksi persandian memberi sudut pandang tentang pengiriman pesan dalam sejarah Indonesia.",
    "source": "https://museum.kemenbud.go.id/museum/profile/museum%2Bsandi",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000043",
    "name": "Museum Dewantara Kirti Griya",
    "region": "Yogyakarta",
    "timezone": "Asia/Jakarta",
    "description": "Bekas rumah Ki Hadjar Dewantara menyimpan benda sehari-hari yang memberi petunjuk tentang kehidupannya dan sejarah Tamansiswa.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Museum Dewantara Kirti Griya menempati bekas tempat tinggal Ki Hadjar Dewantara di kompleks Tamansiswa. Gagasan menjadikan rumah tersebut museum datang dari Ki Hadjar sendiri. Museum kemudian diresmikan oleh Nyi Hadjar Dewantara pada 2 Mei 1970.\n\nPerabot, surat, foto, dan buku memberi gambaran tentang kehidupan seorang tokoh pendidikan dari jarak yang dekat. Sebuah surat bisa membantu pengunjung memahami kegiatan dan hubungan orang pada masanya, sedangkan perabot menunjukkan sisi kehidupan rumah tangga. Koleksi itu membuka jalan untuk mengenal sejarah pendidikan melalui hal yang sederhana dan mudah dibayangkan.",
    "access_notes": "Konfirmasi jadwal dan layanan untuk rombongan.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Rumah dan koleksi Ki Hadjar Dewantara membawa pengunjung ke sejarah Tamansiswa.",
    "source": "https://kebudayaan.jogjakota.go.id/page/index/profil-museum-dewantara-kirti-griya",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000044",
    "name": "Museum Puro Pakualaman",
    "region": "Yogyakarta",
    "timezone": "Asia/Jakarta",
    "description": "Kereta upacara dan naskah di Museum Puro Pakualaman membuka cerita tentang tata kehidupan di lingkungan Pakualaman.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Museum Puro Pakualaman berada di dalam kompleks istana Pakualaman. Koleksinya menyimpan benda yang pernah dipakai di lingkungan istana, dari perlengkapan upacara dan peralatan dapur sampai naskah. Benda-benda itu memperlihatkan perbedaan antara pekerjaan sehari-hari dan kegiatan yang dilakukan pada waktu tertentu.\n\nSalah satu contohnya adalah kereta kerajaan bernama Kyai Roro Kumenyar dan Kyai Manek Koemolo. Dinas Kebudayaan Kota Yogyakarta mencatat kaitannya dengan upacara penobatan Paku Alam. Dari kereta itu, pengunjung dapat melihat bagaimana perjalanan menjadi bagian dari sebuah upacara dan mengapa benda yang dipakai sekali-sekali tetap mendapat perhatian khusus.",
    "access_notes": "Cek jalur museum, jam dan ketentuan masuk kompleks.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Koleksi Pakualaman memberi sudut pandang lain untuk memahami sejarah keraton di Yogyakarta.",
    "source": "https://wkmdisbuddiy.jogjaprov.go.id/museum/index?id=13\nhttps://kebudayaan.jogjakota.go.id/detail/index/858",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000015",
    "name": "Kampung Batik Laweyan",
    "region": "Surakarta",
    "timezone": "Asia/Jakarta",
    "description": "Di Laweyan, sejarah batik Solo terlihat pada kegiatan perajin dan rumah para saudagar di sepanjang gang kampung.",
    "categories": [
      "budaya"
    ],
    "story": "Batik ikut membentuk wajah Kampung Laweyan. Selain kain, jejak perdagangan dapat dilihat dari rumah para saudagar. Tembok tinggi dan ragam gaya bangunan memberi petunjuk bahwa usaha batik berhubungan dengan kehidupan keluarga dan perkembangan kampung. Lorong di antara bangunan menjadi bagian dari cerita itu.\n\nLaweyan juga berkaitan dengan Haji Samanhudi dan Sarekat Dagang Islam. Hubungan ini membuka cara membaca batik dari sisi yang berbeda. Kain dihasilkan oleh keterampilan perajin, lalu berpindah tangan melalui kegiatan dagang. Di Laweyan, keduanya meninggalkan jejak yang bisa diceritakan lewat motif kain maupun rumah yang berdiri di sekitarnya.",
    "access_notes": "Jam tiap rumah batik berbeda. Atur kunjungan untuk lokakarya.",
    "etiquette": "",
    "hidden_gem": false,
    "curation_reason": "",
    "source": "https://visitjawatengah.jatengprov.go.id/id/regency/kota-surakarta/belanja/kampung-batik-laweyan",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000045",
    "name": "Kampung Blangkon Serengan",
    "region": "Surakarta",
    "timezone": "Asia/Jakarta",
    "description": "Kampung Blangkon di Serengan memperkenalkan keterampilan tangan yang membentuk kain menjadi penutup kepala tradisional.",
    "categories": [
      "budaya"
    ],
    "story": "Di Potrojayan, Serengan, sejumlah perajin meneruskan pembuatan blangkon. Bagi orang yang baru pertama melihatnya, blangkon mungkin tampak seperti hasil dari satu potongan kain. Bentuk akhirnya lahir dari langkah-langkah yang dikerjakan perajin, dari menata motif sampai melipat dan menyesuaikan kain pada bentuk kepala.\n\nPemerintah setempat mendokumentasikan kerajinan yang masih dikerjakan secara manual. Itu membuat kampung ini cocok untuk mengenal perbedaan antara melihat hasil dan memahami proses. Motif kain adalah satu bagian dari cerita. Lipatan, bentuk, dan keterampilan tangan perajin menjelaskan bagian lainnya.",
    "access_notes": "Hubungi perajin atau pengelola sebelum berkunjung ke ruang kerja.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Kampung spesialis blangkon menunjukkan bahan, bentuk dan keterampilan perajin Solo.",
    "source": "https://kel-serengan.surakarta.go.id/detail-berita/peresmian-kampung-blangkon-8739\nhttps://kel-serengan.surakarta.go.id/selayang-pandang\nhttps://solodata.surakarta.go.id/uploads/publikasi/Profil_Kelurahan_Serengan_Tahun_2024.pdf",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000046",
    "name": "Lokananta",
    "region": "Surakarta",
    "timezone": "Asia/Jakarta",
    "description": "Lokananta menyimpan jejak musik Indonesia dalam piringan hitam dan arsip rekaman yang tumbuh dari kebutuhan penyiaran radio.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Pada 1956, Lokananta didirikan di Surakarta sebagai pabrik piringan hitam di lingkungan Jawatan Radio. Rekaman bisa digandakan sehingga suara yang pernah direkam dapat diputar lagi di tempat lain. Piringan hitam membantu siaran radio menjangkau pendengar tanpa selalu menghadirkan musisi ke studio saat lagu diputar.\n\nKini koleksi rekaman memberi kesempatan mengikuti perjalanan suara Indonesia dari waktu ke waktu. Sebuah piringan bisa membawa petunjuk tentang judul, penyanyi, dan jenis musik yang direkam. Dari koleksi tersebut, orang juga bisa belajar bahwa menjaga sejarah musik mencakup merawat benda tempat bunyinya disimpan.",
    "access_notes": "Periksa jadwal galeri dan sesi tur pengelola.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Arsip rekaman dan ruang pamer memberi jalur mengenal sejarah musik Indonesia dari Solo.",
    "source": "https://www.lokanantabloc.com/\nhttps://pnri.co.id/id/menelusuri-jejak-lokananta/",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000047",
    "name": "Museum Radya Pustaka",
    "region": "Surakarta",
    "timezone": "Asia/Jakarta",
    "description": "Radya Pustaka bermula dari ruang untuk menghimpun buku dan naskah, lalu berkembang menjadi museum dengan beragam benda sejarah.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Pada 1890, KRA Sosrodiningrat IV mendirikan Paheman Radyapustaka di Surakarta. Lembaga ini menghimpun naskah dan buku yang berkaitan dengan lingkungan Keraton Kasunanan. Tulisan para pujangga dan tokoh istana dapat memberi petunjuk tentang hal yang dianggap penting untuk dicatat pada masa itu.\n\nSeiring waktu, koleksinya bertambah dengan benda bersejarah sumbangan berbagai pihak. Pengunjung dapat mengenali dua jalur untuk memahami masa lalu di sini. Naskah menyimpan gagasan dalam bentuk tulisan, sedangkan benda memberi gambaran tentang apa yang dibuat, digunakan, dan kemudian disimpan oleh orang pada masa berbeda.",
    "access_notes": "Cek ketersediaan ruang pamer karena ada rencana revitalisasi.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Koleksi naskah dan benda budaya membuka cerita tentang tradisi tulis Jawa.",
    "source": "https://museum.kemenbud.go.id/museum/profile/museum%2Bradyapustaka%2Bsurakarta",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000048",
    "name": "Museum Keris Nusantara",
    "region": "Surakarta",
    "timezone": "Asia/Jakarta",
    "description": "Museum Keris Nusantara memperkenalkan keris sebagai pusaka, karya perajin, dan bagian dari kehidupan budaya Indonesia.",
    "categories": [
      "budaya"
    ],
    "story": "Sekilas, pengunjung mungkin lebih dulu mengenali bentuk bilah keris. Di Museum Keris Nusantara, bentuk itu bisa dibaca bersama bagian lain, seperti pegangan dan sarungnya. Setiap bagian memberi ruang bagi perajin untuk menunjukkan keterampilan dan pilihan bentuk yang berbeda.\n\nMuseum di Surakarta ini diresmikan pada 2017 sebagai bagian dari upaya merawat tradisi keris Indonesia. Dengan membandingkan bentuk dan keterangan asal koleksi, pengunjung dapat melihat keragaman keris sebagai karya budaya. Cara sebuah pusaka dirawat dan diceritakan dari generasi ke generasi juga merupakan bagian dari warisan itu.",
    "access_notes": "Cek reservasi dan status ruang pamer sebelum berangkat.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Pameran keris mengangkat ragam bentuk dan nilai budaya pusaka dari berbagai daerah.",
    "source": "https://museum.kemenbud.go.id/museum/profile/museum%2Bkeris%2Bnusantara",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000016",
    "name": "Tugu Pahlawan dan Museum Sepuluh Nopember",
    "region": "Surabaya",
    "timezone": "Asia/Jakarta",
    "description": "Tugu Pahlawan dan Museum Sepuluh Nopember mengenang Pertempuran Surabaya lewat monumen kota dan koleksi sejarah.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Tanggal 10 November 1945 menjadi bagian penting dari ingatan Surabaya tentang perjuangan kemerdekaan. Tugu Pahlawan didirikan untuk memperingati perjuangan itu. Tugu yang menjulang membuat peristiwa tersebut punya penanda yang dapat dikenali orang saat melintasi kawasan kota.\n\nDi kompleks yang sama, Museum Sepuluh Nopember membantu pengunjung menelusuri peristiwa dengan lebih dekat. Tugu mengajak orang berhenti dan mengingat, sementara museum menyediakan ruang untuk melihat bahan sejarah dan memahami urutannya. Keduanya memberi cara yang berbeda untuk meneruskan ingatan tentang peristiwa yang sama.",
    "access_notes": "Cek jam area tugu dan museum secara terpisah.",
    "etiquette": "",
    "hidden_gem": false,
    "curation_reason": "",
    "source": "https://www.indonesia.travel/id/en/travel-ideas/heritage/tempat-bersejarah-di-surabaya",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000018",
    "name": "Kampung Lawas Maspati",
    "region": "Surabaya",
    "timezone": "Asia/Jakarta",
    "description": "Di gang Maspati, pemandu warga mengenalkan sejarah Surabaya lewat bekas sekolah dan rumah tua yang masih menjadi bagian kampung.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Kampung Lawas Maspati menyimpan sejarah yang bisa ditelusuri dengan berjalan kaki. Salah satu jejaknya adalah bangunan yang pernah menjadi sekolah Ongko Loro pada masa kolonial. Ada pula rumah lama yang dikaitkan dengan tokoh yang oleh warga dikenal sebagai ndoro mantri.\n\nDalam tur kampung, warga dapat membantu menjelaskan kenapa bangunan tertentu diingat. Nama, sebutan, dan fungsi lama sebuah tempat sering tidak terlihat dari fasadnya saja. Cerita warga membuat jalan kampung menjadi cara melihat sejarah dari dekat, karena bangunan yang dibicarakan berada di lingkungan yang terus dihuni.",
    "access_notes": "Pastikan ketersediaan tur, pemandu dan titik temu.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Tur warga menghubungkan rumah lama, gang kampung dan cerita hidup masyarakat setempat.",
    "source": "https://jadesta.kemenpar.go.id/desa/kampung_lawas_maspati",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000049",
    "name": "Museum Pendidikan Surabaya",
    "region": "Surabaya",
    "timezone": "Asia/Jakarta",
    "description": "Bekas gedung sekolah Tamansiswa di Surabaya kini menyimpan koleksi yang membantu melihat perubahan cara belajar dari masa ke masa.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Di Jalan Genteng Kali, sebuah bangunan yang dahulu dipakai sebagai sekolah Tamansiswa menampung Museum Pendidikan Surabaya. Bangunannya sendiri memberi titik awal untuk membayangkan kehidupan sebuah sekolah. Ruang yang pernah menjadi tempat belajar kini berperan mengenalkan sejarah pendidikan.\n\nKoleksinya dibagi menurut beberapa masa, dari praaksara hingga kemerdekaan. Pembagian ini membantu melihat bahwa pendidikan punya bentuk yang berubah mengikuti kehidupan masyarakat. Bahan untuk belajar, tempat pengetahuan dibagikan, dan cara orang mengajarkannya dapat dibaca lewat benda serta penjelasan yang menyertai koleksi museum.",
    "access_notes": "Periksa slot kunjungan di portal tiket kota.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Koleksi tematik menceritakan perubahan cara dan sarana belajar di Indonesia.",
    "source": "https://tiketwisata.surabaya.go.id/destination/mpend-museum-pendidikan",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000050",
    "name": "Museum Surabaya Gedung Siola",
    "region": "Surabaya",
    "timezone": "Asia/Jakarta",
    "description": "Gedung Siola berubah dari bangunan pertokoan menjadi salah satu tempat untuk membaca sejarah kehidupan Kota Surabaya.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Di ujung Jalan Tunjungan, gedung yang sekarang dikenal sebagai Siola pernah dipakai oleh toko serba ada Whiteaway Laidlaw. Nama dan fungsi bangunan itu berubah sepanjang perjalanan kota. Muka gedung yang bertahan menjadi penanda bahwa sebuah alamat bisa punya lebih dari satu bab sejarah.\n\nMuseum Surabaya diresmikan di gedung ini pada 2015. Koleksinya berkaitan dengan kehidupan sosial dan budaya kota. Mengunjungi museum di dalam bekas kawasan niaga memberi kesempatan menghubungkan dua cerita. Ada kisah tentang perubahan bangunan, dan ada kisah tentang warga Surabaya yang dapat dibaca lewat benda di ruang pamer.",
    "access_notes": "Periksa jam layanan dan reservasi di portal tiket kota.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Ruang pamer di Siola memberi konteks sejarah Surabaya melalui koleksi yang dekat dengan kehidupan kota.",
    "source": "https://tiketwisata.surabaya.go.id/destination/msura-museum-surabaya\nhttps://disbudporapar.surabaya.go.id/adinda/portaldata/cagarbudaya/detail/siola",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000051",
    "name": "Museum H.O.S. Tjokroaminoto",
    "region": "Surabaya",
    "timezone": "Asia/Jakarta",
    "description": "Rumah di Gang Peneleh ini menyimpan cerita kehidupan H.O.S. Tjokroaminoto dan para pemuda yang pernah tinggal di sekitarnya.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Museum H.O.S. Tjokroaminoto menempati bekas rumah sang tokoh dan keluarganya di Peneleh. Rumah ini juga berhubungan dengan masa muda Soekarno, yang pernah tinggal di sana sebagai anak kos. Alamat yang tampak sederhana tersebut menghubungkan kehidupan rumah tangga dengan cerita pergerakan nasional.\n\nBenda di museum membantu mengenal Tjokroaminoto dari lingkungan sehari-hari. Sebuah rumah memberi gambaran tentang tempat orang tinggal, belajar, dan bertemu. Dari situ, pengunjung bisa membayangkan bagaimana lingkungan yang kecil dapat menjadi titik temu bagi orang yang kemudian berperan dalam sejarah Indonesia.",
    "access_notes": "Periksa slot kunjungan dan alamat rumah museum.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Rumah bersejarah ini memberi ruang untuk mengenal tokoh dan lingkungan pergerakan nasional.",
    "source": "https://tiketwisata.surabaya.go.id/destination/mhost-museum-hos-tjokroaminoto",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000021",
    "name": "Kawasan Pantai Sanur",
    "region": "Denpasar",
    "timezone": "Asia/Makassar",
    "description": "Di pesisir timur Denpasar, jalur tepi laut Sanur menghubungkan pemandangan matahari terbit dengan kehidupan masyarakat pantai.",
    "categories": [
      "budaya",
      "alam"
    ],
    "story": "Sanur menghadap ke timur. Karena itu, pengunjung dapat melihat matahari terbit dari arah laut. Di sepanjang pesisirnya terdapat jalur untuk berjalan kaki yang menghubungkan beberapa bagian pantai. Dengan menyusurinya, orang dapat melihat bahwa nama Sanur mencakup sebuah kawasan yang lebih luas dari satu titik di peta.\n\nPesisir juga menjadi bagian dari kehidupan warga. Perahu dan kegiatan di tepian laut memberi gambaran tentang bagaimana orang berhubungan dengan perairan yang sama, baik untuk kegiatan sehari-hari maupun rekreasi. Bentang pantai di sini membantu menghubungkan cerita alam dengan cara manusia menggunakan dan berbagi ruang pesisir.",
    "access_notes": "Tentukan titik masuk karena Sanur mencakup beberapa pantai.",
    "etiquette": "",
    "hidden_gem": false,
    "curation_reason": "",
    "source": "https://www.indonesia.travel/id/id/destination/bali-nusa-tenggara/bali/daya-tarik-pantai-sanur",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000052",
    "name": "Desa Budaya Kertalangu",
    "region": "Denpasar",
    "timezone": "Asia/Makassar",
    "description": "Kertalangu mempertemukan persawahan di Denpasar Timur dengan pengenalan subak dan kehidupan pertanian Bali.",
    "categories": [
      "budaya",
      "alam"
    ],
    "story": "Di Kesiman Kertalangu, jalur di sekitar sawah membuka pemandangan yang berbeda dari jalan besar Denpasar. Sawah di tengah lingkungan perkotaan memberi kesempatan melihat bagaimana ruang produksi pangan dapat berdekatan dengan rumah dan jalur yang digunakan warga.\n\nDi kawasan ini juga diperkenalkan wisata edukasi Subak Teba Majalangu. Subak berkaitan dengan pengelolaan air pertanian secara bersama. Melihat sawah dari tepinya memberi awal untuk memahami cerita itu. Petak sawah terlihat sebagai bagian dari lanskap, sementara pengaturan air memperlihatkan kerja bersama yang membantu lanskap tersebut bertahan.",
    "access_notes": "Cek akses jalur dan jadwal kegiatan budaya.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Jalur di sekitar persawahan memberi cara melihat lanskap pertanian di Denpasar.",
    "source": "https://bumdesa.denpasarkota.go.id/page/desa-budaya-kertalangu\nhttps://denpasartourism.com/id/article/desa-wisata-kertalangu\nhttps://pariwisata.denpasarkota.go.id/berita/menjelajah-wisata-edukasi-subak-teba-majalangu",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000053",
    "name": "Museum Lukisan Sidik Jari",
    "region": "Denpasar",
    "timezone": "Asia/Makassar",
    "description": "Lukisan I Gusti Ngurah Gede Pemecutan memperlihatkan cara sentuhan jari di atas kanvas dapat membentuk warna dan gambar.",
    "categories": [
      "budaya"
    ],
    "story": "Di Museum Lukisan Sidik Jari, lihat kanvas dari dekat untuk membayangkan bagaimana warna ditaruh pada permukaannya. I Gusti Ngurah Gede Pemecutan dikenal karena menggunakan jari untuk meletakkan warna pada kanvas. Jejak sentuhan yang kecil ikut membentuk gambar ketika dilihat dari jarak yang lebih jauh.\n\nTeknik itu membuat cara membuat lukisan menjadi bagian dari cerita karya. Dari dekat, perhatian tertuju pada titik dan sentuhan warna. Dari jauh, mata menangkap bentuk yang lebih utuh. Perubahan jarak pandang memberi contoh sederhana bagaimana pilihan alat dan gerak tangan seniman memengaruhi apa yang dilihat pengunjung.",
    "access_notes": "Konfirmasi akses museum dan jam langsung ke pengelola.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Teknik lukis dengan sentuhan jari memberi alasan spesifik untuk mengenal karya I Gusti Ngurah Gede Pemecutan.",
    "source": "https://sisparnas.kemenpar.go.id/p/64632\nhttps://pariwisata.denpasarkota.go.id/artikel/museum-sidik-jari",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000054",
    "name": "Tukad Bindu",
    "region": "Denpasar",
    "timezone": "Asia/Makassar",
    "description": "Tukad Bindu di Kesiman memperlihatkan peran komunitas dalam menjadikan tepian sungai ruang rekreasi dan belajar lingkungan.",
    "categories": [
      "budaya",
      "alam"
    ],
    "story": "Di Kesiman, Denpasar Timur, Tukad Bindu dikelola oleh komunitas Yayasan Tukad Bindu. Tepian sungai menjadi ruang untuk berkegiatan dan berjumpa. Dinas Pariwisata Denpasar juga mencatat penggunaannya sebagai tempat edukasi lingkungan, termasuk kegiatan yang berkaitan dengan pertanian dan energi air.\n\nSungai di sini memberi beberapa hal untuk diperhatikan. Alirannya menjadi bagian dari lanskap, sedangkan jalan dan ruang di sekitarnya membantu orang mendekati serta merawat kawasan. Ceritanya mengajak pengunjung melihat hubungan antara air dan lingkungan kota dari sudut pandang warga yang menggunakan ruang tersebut.",
    "access_notes": "Cek kondisi jalur dan kegiatan pada tanggal kunjungan.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Ruang publik tepi sungai memberi konteks bagaimana warga memanfaatkan ruang bersama di Denpasar.",
    "source": "https://pariwisata.denpasarkota.go.id/artikel/tukad-bindu",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000055",
    "name": "Pura Maospahit Gerenceng",
    "region": "Denpasar",
    "timezone": "Asia/Makassar",
    "description": "Pura Maospahit Gerenceng menyimpan jejak arsitektur suci yang tetap perlu dipahami dalam konteks kehidupan dan ibadah masyarakat Bali.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Di Denpasar, Pura Maospahit Gerenceng dikenal karena susunan dan bentuk bangunannya. Balai Pelestarian Kebudayaan mencatat adanya Gedong Candi Raras Majapahit di kompleks ini. Namanya memberi salah satu petunjuk tentang hubungan gagasan arsitektur pura dengan ingatan masyarakat terhadap Majapahit.\n\nSebuah pura punya makna dari bangunan dan dari kegiatan orang yang menggunakannya. Di Gerenceng, unsur yang dirawat sebagai warisan budaya juga berada di ruang suci. Memperhatikan bagian yang dapat dilihat serta mengikuti batas akses membantu pengunjung menghargai sejarah tempat dalam konteks masyarakat yang merawatnya.",
    "access_notes": "Konfirmasi izin masuk, pakaian dan area yang boleh dikunjungi.",
    "etiquette": "Ikuti batas akses dan aturan pakaian serta utamakan kegiatan ibadah.",
    "hidden_gem": true,
    "curation_reason": "Cagar budaya di tengah Denpasar untuk mengenal arsitektur pura dan sejarah lokal.",
    "source": "https://balaibudayabali.com/cagar-budaya/pura-maospahit-gerenceng/",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000022",
    "name": "Istana Maimun",
    "region": "Medan",
    "timezone": "Asia/Jakarta",
    "description": "Arsitektur Istana Maimun mempertemukan pengaruh Melayu, Islam, dan Eropa dalam peninggalan Kesultanan Deli.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Istana Maimun dibangun pada akhir abad ke-19 atas perintah Sultan Ma'mun Al Rasyid Perkasa Alamsyah. Warna kuning pada bangunan menjadi salah satu penanda yang mudah dikenali. Dari bagian luar saja, pengunjung dapat melihat bahwa istana menempati posisi penting dalam cerita perkembangan Kesultanan Deli dan Kota Medan.\n\nPilihan bentuk dan hiasan pada bangunan mempertemukan beberapa pengaruh budaya. Panduan pariwisata Indonesia mencatat pengaruh Melayu, Islam, dan Eropa. Melihatnya dalam satu istana memberi kesempatan memahami bahwa sebuah bangunan dapat memakai gagasan dari beberapa tradisi sekaligus dan tetap menjadi penanda yang khas bagi tempatnya.",
    "access_notes": "Cek ruang yang terbuka untuk umum dan tarif terbaru.",
    "etiquette": "",
    "hidden_gem": false,
    "curation_reason": "",
    "source": "https://www.indonesia.travel/id/id/destination/sumatra/north-sumatra/istana-maimun",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000056",
    "name": "Museum Perkebunan Indonesia",
    "region": "Medan",
    "timezone": "Asia/Jakarta",
    "description": "Peralatan di Museum Perkebunan Indonesia menelusuri sejarah kerja perkebunan dari pengolahan lahan sampai hasilnya diproses.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Musperin I menempati sebuah bangunan lama di Jalan Brigjen Katamso, Medan. Sebelumnya gedung itu berkaitan dengan organisasi pengusaha perkebunan karet di Sumatra Timur. Fungsi barunya sebagai museum memberi kesempatan melihat bagaimana pekerjaan perkebunan pernah ikut membentuk kegiatan ekonomi di sekitarnya.\n\nBenda yang dipamerkan mencakup alat pertanian dan mesin pengolahan. Keduanya mewakili tahap yang berbeda dalam perjalanan hasil kebun. Sebuah alat bisa dipakai ketika tanaman masih dirawat, sementara mesin membantu mengolah hasil setelah dipanen. Dari perbedaan itu, pengunjung dapat memahami bahwa kerja di perkebunan berlanjut hingga hasilnya siap dipakai atau dijual.",
    "access_notes": "Pilih Musperin pertama. Cek jam dan sesi pamer bila dibutuhkan.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Koleksi tematik membantu menjelaskan peran perkebunan dalam perkembangan Sumatera Utara.",
    "source": "https://medantourism.medan.go.id/destinasi_wisata/public/detail/9",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000057",
    "name": "Museum Negeri Provinsi Sumatera Utara",
    "region": "Medan",
    "timezone": "Asia/Jakarta",
    "description": "Ornamen bangunan dan koleksi museum ini membuka cerita tentang keragaman masyarakat Sumatera Utara.",
    "categories": [
      "budaya"
    ],
    "story": "Sebelum masuk ke ruang koleksi, pengunjung Museum Negeri Provinsi Sumatera Utara dapat memperhatikan bagian depan atap. Ragam hiasnya merujuk pada beberapa kelompok budaya, antara lain Melayu, Batak Toba, Karo, dan Nias. Museum memasukkan keragaman tersebut ke dalam rancangan bangunannya.\n\nDi dalam museum, benda dari berbagai daerah membantu menjelaskan bahwa satu provinsi mencakup banyak cara hidup. Keterangan asal koleksi bisa dipakai untuk membandingkan benda dengan latar pembuatnya. Jejak budaya tersebut terlihat dalam benda yang dirawat dan juga dalam pilihan simbol pada bangunan tempat benda itu disimpan.",
    "access_notes": "Cek hari tutup dan jadwal ruang pamer.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Koleksi dan ornamen bangunan mengenalkan ragam budaya daerah melalui satu kunjungan.",
    "source": "https://museum.kemenbud.go.id/museum/profile/uptd%2Bmuseum%2Bnegeri%2Bprovinsi%2Bsumatera%2Butara",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000058",
    "name": "Kuil Shri Mariamman",
    "region": "Medan",
    "timezone": "Asia/Jakarta",
    "description": "Kuil Shri Mariamman di kawasan Little India memperkenalkan jejak komunitas Tamil dan tradisi Hindu di Medan.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Di kawasan yang dikenal sebagai Little India, Kuil Shri Mariamman dapat dikenali dari hiasan dan arca yang berwarna. Kuil ini dibangun pada 1884 dan berkaitan dengan sejarah komunitas Tamil di Medan. Namanya merujuk pada Dewi Mariamman yang dihormati dalam tradisi Hindu.\n\nBangunan kuil memperlihatkan bagaimana komunitas merawat tradisi sambil membangun kehidupan di sebuah kota. Ragam hias membantu pengunjung mengenali bentuk seni yang terkait dengan ibadah. Kuil tetap menjadi ruang bagi umat, sehingga cerita tentang arsitekturnya perlu dibaca bersama penghormatan terhadap kegiatan dan aturan di dalamnya.",
    "access_notes": "Dahulukan kegiatan ibadah. Konfirmasi izin masuk dan aturan foto.",
    "etiquette": "Dahulukan kegiatan ibadah dan minta izin sebelum memotret.",
    "hidden_gem": true,
    "curation_reason": "Kuil di kawasan Little India memberi konteks pada arsitektur serta sejarah komunitas Tamil di Medan.",
    "source": "https://www.indonesia.travel/id/id/destination/sumatra/north-sumatra/kuil-shri-mariamman",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000059",
    "name": "Museum Situs Kota Cina",
    "region": "Medan",
    "timezone": "Asia/Jakarta",
    "description": "Pecahan keramik dan tembikar dari Situs Kota Cina membantu membaca sejarah perdagangan di sekitar Medan Marelan.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Kadang sejarah perdagangan bisa dimulai dari benda kecil. Di Situs Kota Cina, penelitian menemukan pecahan keramik dan tembikar. Temuan semacam itu membantu arkeolog mencari tahu dari mana suatu benda berasal dan jalur apa yang mungkin ditempuh sebelum sampai ke kawasan pesisir Medan.\n\nBenda yang sudah pecah pun menyimpan petunjuk. Bentuk, bahan, dan tempat penemuan membantu peneliti membandingkan situs ini dengan temuan di sekitar Muara Belawan. Cerita museum mengajak pengunjung mengikuti cara kesimpulan sejarah dibangun dari beberapa bukti, termasuk benda sederhana yang mungkin terlewat bila dilihat sepintas.",
    "access_notes": "Konfirmasi museum menerima kunjungan dan hindari area penggalian tanpa izin.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Temuan arkeologi di Medan Marelan menjadi pintu masuk untuk membahas jaringan perdagangan lama.",
    "source": "https://repositori.kemendikdasmen.go.id/14163/1/Katalog%20Museum%20Indonesia%20Jilid%201.pdf\nhttps://ejournal.brin.go.id/amerta/article/view/3444\nhttps://repositori.kemendikdasmen.go.id/16928/1/Sangkhakala_Vol.18_No.1_2015.pdf",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000027",
    "name": "Pantai Air Manis",
    "region": "Padang",
    "timezone": "Asia/Jakarta",
    "description": "Pantai Air Manis dikenal lewat legenda Minangkabau yang mengaitkan sebuah batu di pesisir dengan kisah Malin Kundang.",
    "categories": [
      "budaya",
      "alam"
    ],
    "story": "Dalam cerita rakyat yang dikaitkan dengan Pantai Air Manis, Malin Kundang meninggalkan kampungnya lalu kembali setelah hidupnya berubah. Ia menolak mengakui ibunya. Dalam versi yang umum diceritakan, sang ibu kemudian mengutuk Malin menjadi batu. Kisah ini hidup sebagai legenda yang diwariskan kembali kepada generasi berikutnya.\n\nDi pantai, pengunjung mengenal batu yang dikaitkan dengan sosok Malin Kundang. Benda itu membuat orang mudah mengingat cerita ketika melihat tempatnya. Hubungan antara lokasi dan legenda memberi contoh bagaimana sebuah kisah dapat melekat pada lanskap, sekaligus membawa percakapan tentang keluarga, sikap, dan ingatan bersama.",
    "access_notes": "Cek tiket kawasan dan pisahkan biaya wahana atau parkir.",
    "etiquette": "",
    "hidden_gem": false,
    "curation_reason": "",
    "source": "https://sisparnas.kemenpar.go.id/p/56919\nhttps://www.indonesia.travel/id/id/destination/sumatra/west-sumatra/pantai-air-manis",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000026",
    "name": "Kota Tua Batang Arau",
    "region": "Padang",
    "timezone": "Asia/Jakarta",
    "description": "Bangunan lama, perahu, dan tepian Batang Arau memperlihatkan kaitan antara kehidupan pelabuhan dan perkembangan Kota Padang.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Di sepanjang Batang Arau, deretan bangunan tua memperlihatkan beberapa gaya arsitektur, termasuk pengaruh Belanda dan Tionghoa. Sungai berada dekat dengan bangunan-bangunan tersebut. Kedekatan ini memberi petunjuk mengapa tepian air menjadi tempat yang penting bagi perjalanan, perdagangan, dan pertemuan warga.\n\nPerahu yang terlihat dari tepian serta Jembatan Siti Nurbaya membantu pengunjung membaca hubungan sungai dengan jalan kota. Ada bangunan yang dipakai kembali untuk kegiatan baru, sementara bagian arsitekturnya masih mengingatkan orang pada masa sebelumnya. Kawasan Batang Arau memperlihatkan bagaimana satu ruang bisa menampung dua usia kota sekaligus.",
    "access_notes": "Periksa izin sebelum memasuki gedung atau tempat ibadah.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Berjalan di koridor sungai memberi konteks perdagangan, permukiman dan arsitektur lama Padang.",
    "source": "https://padang.go.id/berita/mengunjungi-kota-tua-di-padang-saat-libur-lebaran",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000025",
    "name": "Museum Adityawarman",
    "region": "Padang",
    "timezone": "Asia/Jakarta",
    "description": "Museum Adityawarman mengenalkan budaya Sumatera Barat melalui koleksi benda, kain, dan alat musik serta bentuk bangunan yang berciri rumah gadang.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Museum Adityawarman dibuka pada 1977. Namanya mengingatkan pada seorang raja Minangkabau yang hidup pada abad ke-14. Bangunan museum memakai bentuk yang mengingatkan pada rumah gadang, sehingga cerita tentang budaya Minangkabau sudah mulai terlihat sebelum pengunjung memasuki ruang pamer.\n\nDi antara koleksi yang dicatat museum terdapat kain dan benda terkait kehidupan sehari-hari, juga alat musik seperti rabab darek. Tiap benda membuka sisi berbeda dari budaya Sumatera Barat. Kain berkaitan dengan cara berpakaian dan kegiatan sosial, sementara alat musik memberi petunjuk tentang bunyi dan seni yang hadir dalam kehidupan masyarakat.",
    "access_notes": "Cek jadwal termasuk hari libur dan jenis tiket.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Koleksi dan bangunan bergaya rumah gadang memberi pengantar budaya Minangkabau.",
    "source": "https://museum.kemenbud.go.id/museum/profile/uptd%2Bmuseum%2Badityawarman\nhttps://www.indonesia.travel/id/id/destination/sumatra/west-sumatra/adityawarman-museum",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000060",
    "name": "Kampung Adat Rimbo Tarok",
    "region": "Padang",
    "timezone": "Asia/Jakarta",
    "description": "Rimbo Tarok merawat rumah gadang beratap Kajang Padati dan memperkenalkan tradisi Minangkabau pesisir melalui kegiatan warga.",
    "categories": [
      "budaya"
    ],
    "story": "Di Kampung Adat Rimbo Tarok, Kuranji, salah satu rumah gadangnya punya bentuk atap yang mungkin berbeda dari bayangan pertama pengunjung. Kajang Padati, namanya, memiliki bentuk yang menyerupai atap pedati. Bentuk ini memberi contoh keragaman rumah tradisional di wilayah Minangkabau.\n\nRumah tersebut juga membantu memahami fungsi rumah gadang dalam kehidupan bersama. JaDesta mencatat kegiatan adat serta seni seperti pasambahan dan randai di kampung ini. Menghubungkan bentuk rumah dengan kegiatan masyarakat membuat pengunjung melihat budaya sebagai bagian dari kehidupan sehari-hari yang melibatkan bangunan, bahasa, dan pertunjukan.",
    "access_notes": "Hubungi pengelola untuk sesi dan titik temu.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Kampung di Kuranji menawarkan konteks randai dan tradisi pasambahan bersama warga.",
    "source": "https://jadesta.kemenpar.go.id/desa/kampung_adat_rimbo_tarok",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000061",
    "name": "Kawasan Wisata Sungai Bangek",
    "region": "Padang",
    "timezone": "Asia/Jakarta",
    "description": "Sungai Bangek menghubungkan bentang sungai di Koto Tangah dengan kesenian warga seperti randai dan silek aie.",
    "categories": [
      "budaya",
      "alam"
    ],
    "story": "Sungai Bangek di Koto Tangah, Padang, memperkenalkan lubuk, aliran air, dan jalur hutan sebagai bagian dari kawasan wisata. Nama lubuk biasa dipakai untuk menyebut bagian sungai yang lebih dalam. Beberapa tempat di kawasan ini dikenal dengan nama yang berkaitan dengan aliran dan bentuk sungainya.\n\nJaDesta juga mencatat seni setempat seperti randai, rago-rago, dan silek aie. Kegiatan ini memberi cara lain untuk mengenal kawasan melalui orang yang hidup di sekitarnya. Cerita Sungai Bangek bisa bermula dari bentuk bentang alamnya, lalu beralih ke cara warga memberi nama, memakai ruang, dan membawa kesenian ke dalam pengalaman berkunjung.",
    "access_notes": "Cek kondisi sungai dan konfirmasi sesi seni secara terpisah.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Kawasan di Koto Tangah menggabungkan wisata sungai dengan pilihan kegiatan seni seperti randai dan silek.",
    "source": "https://jadesta.kemenpar.go.id/desa/sungai_bangek_ecotourism_1",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000029",
    "name": "Anjungan Pantai Losari",
    "region": "Makassar",
    "timezone": "Asia/Makassar",
    "description": "Anjungan Losari adalah ruang publik tepi laut yang memperkenalkan kota pelabuhan Makassar dan identitas budaya Sulawesi Selatan.",
    "categories": [
      "budaya",
      "alam"
    ],
    "story": "Losari punya pelataran yang berhadapan langsung dengan laut. Tempat ini membuat warga dapat berjalan, duduk, atau bertemu di tepian kota. Pada sore hari, arah pandang ke laut menjadi salah satu alasan orang mengingat kawasan ini. Pelataran juga memberi ruang untuk orang yang datang dengan tujuan berbeda.\n\nBeberapa anjungan membawa nama yang merujuk pada identitas masyarakat Sulawesi Selatan. Nama seperti Bugis, Mandar, dan Toraja membuat pengunjung dapat membaca satu lapisan tambahan ketika berjalan menyusuri kawasan. Dari tepi laut, Losari memperkenalkan Makassar sebagai kota yang memberi tempat bagi beragam orang dan tradisi.",
    "access_notes": "Tentukan anjungan atau titik masuk yang dipakai.",
    "etiquette": "",
    "hidden_gem": false,
    "curation_reason": "",
    "source": "https://makassarkota.go.id/destinasi/2\nhttps://hut.makassarkota.go.id/hut-souvenir/ikon/pantai-losari\nhttps://hut.makassarkota.go.id/program/53",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000062",
    "name": "Desa Wisata Lakkang",
    "region": "Makassar",
    "timezone": "Asia/Makassar",
    "description": "Lakkang memperlihatkan sisi Makassar yang dibentuk oleh sungai, penyeberangan, dan kehidupan kampung di kawasan Tallo.",
    "categories": [
      "budaya",
      "alam"
    ],
    "story": "Menuju kampung Lakkang, sungai menjadi bagian dari cerita perjalanan. Permukiman ini berada di kawasan Tallo dan dapat dituju dengan penyeberangan. Jalurnya memberi pengalaman berbeda dari berpindah antarkawasan melalui jalan besar di pusat Makassar. Kedatangan melalui sungai membantu menjelaskan letak kampung dalam bentang kotanya.\n\nSaat memikirkan kehidupan kampung di delta, perahu menjadi salah satu benda yang paling mudah dihubungkan dengan cara orang berpindah. Air dapat menjadi jalur penghubung antara permukiman dan bagian kota lain. Lakkang memperlihatkan bagaimana kondisi alam di sekitar kampung ikut membentuk pengalaman sehari-hari penghuni dan pengunjung.",
    "access_notes": "Pastikan titik dermaga dan ketersediaan penyeberangan.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Kampung di delta sungai menawarkan lanskap dan sejarah yang berbeda dari pusat Makassar.",
    "source": "https://jadesta.kemenpar.go.id/desa/lakkang_1\nhttps://download.garuda.kemdikbud.go.id/article.php?article=2724395&title=PENGEMBANGAN+SISTEM+TRANSPORTASI+SUNGAI+DALAM+MENDUKUNG+EKOWISATA+SUNGAI+TALLO+KOTA+MAKASSAR&val=24761",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000063",
    "name": "Kampung Seni Paropo",
    "region": "Makassar",
    "timezone": "Asia/Makassar",
    "description": "Kampung Paropo memperkenalkan tradisi Makassar melalui kesenian warga dan perayaan yang melibatkan orang satu kampung.",
    "categories": [
      "budaya"
    ],
    "story": "Kampung Paropo berada di tengah Kota Makassar. JaDesta mencatat tradisi warga seperti Maudu Lompoa ri Paropo dan Songka Bala. Nama kegiatan itu menjadi titik awal untuk bertanya bagaimana sebuah perayaan disiapkan, siapa yang terlibat, dan mengapa warga ingin meneruskannya.\n\nTradisi kampung dapat dipelajari melalui orang yang mempraktikkannya. Sebagian cerita tersampaikan melalui pertunjukan, sebagian dikenalkan lewat cara warga berkumpul dan menyiapkan kegiatan. Paropo menunjukkan bahwa kebudayaan perkotaan juga tumbuh dari kelompok kecil yang punya kesempatan untuk menjaga dan menceritakan tradisi mereka sendiri.",
    "access_notes": "Konfirmasi jadwal sanggar dan apakah menerima pengunjung.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Kegiatan seni warga membuka kesempatan mengenal tradisi pertunjukan setempat.",
    "source": "https://jadesta.kemenpar.go.id/desa/kampoeng_paropo",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000064",
    "name": "Kompleks Makam Raja-Raja Tallo",
    "region": "Makassar",
    "timezone": "Asia/Makassar",
    "description": "Kompleks Makam Raja-Raja Tallo membantu mengenal sejarah Tallo lewat bentuk makam, ragam hias, dan inskripsi.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Kompleks ini berkaitan dengan para penguasa Tallo, salah satu kerajaan yang berperan dalam sejarah Makassar. Makam yang dirawat di sini membantu pengunjung membayangkan perjalanan masyarakat Tallo, termasuk perkembangan tradisi Islam di lingkungan kerajaan. Batu, bentuk makam, dan tulisan merupakan bagian dari jejak yang dapat diamati.\n\nCara orang memperingati penguasa juga meninggalkan petunjuk tentang zamannya. Ragam hias dan inskripsi dapat memberi informasi yang berbeda dari sekadar melihat ukuran bangunan. Karena kompleks ini juga merupakan situs pemakaman, pengunjung dapat mengenal sejarahnya sambil menjaga sikap hormat terhadap tempat serta orang yang datang untuk berziarah.",
    "access_notes": "Ikuti aturan situs sakral dan konfirmasi akses dengan pengelola.",
    "etiquette": "Jaga ketenangan di situs makam dan hormati pengunjung yang berziarah.",
    "hidden_gem": true,
    "curation_reason": "Situs makam membantu membaca sejarah Tallo melalui arsitektur dan inskripsi.",
    "source": "https://makassarkota.go.id/destinasi/9",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  },
  {
    "id": "gstdest00000030",
    "name": "Museum Kota Makassar",
    "region": "Makassar",
    "timezone": "Asia/Makassar",
    "description": "Museum Kota Makassar menggunakan bekas balai kota untuk menceritakan perubahan kota, pemerintahan, dan kehidupan masyarakatnya.",
    "categories": [
      "budaya",
      "sejarah"
    ],
    "story": "Gedung yang kini ditempati Museum Kota Makassar dahulu merupakan balai kota. Perubahan fungsi bangunan membuat tempat yang pernah dipakai mengurus pemerintahan itu menjadi ruang untuk membaca sejarahnya. Dari depan gedung, pengunjung mendapat satu petunjuk sebelum melihat koleksi yang memperkenalkan kota dari dekat.\n\nBenda yang didokumentasikan museum mencakup peta lama dan foto yang berkaitan dengan pemerintahan kota. Peta membantu membayangkan letak dan hubungan antarwilayah, sementara foto menyimpan penanda orang atau peristiwa. Melihat dua jenis sumber ini berdampingan memberi cara untuk memahami bagaimana ingatan tentang kota dibentuk dan diteruskan.",
    "access_notes": "Rujukan lama berbeda soal tarif. Periksa jadwal dan tarif pengelola.",
    "etiquette": "",
    "hidden_gem": true,
    "curation_reason": "Gedung bekas balai kota memberi tempat untuk membaca sejarah perdagangan dan kehidupan Makassar.",
    "source": "https://www.makassarkota.go.id/destinasi/7\nhttps://museum.kemenbud.go.id/museum/profile/upt%2Bmuseum%2Bkota%2Bmakassar",
    "information_updated_at": "2026-11-29",
    "status": "published",
    "is_demo": false
  }
];
  for (const entry of catalogue) {
    const record = new Record(collection);
    for (const key of Object.keys(entry)) record.set(key, entry[key]);
    app.save(record);
  }
});
