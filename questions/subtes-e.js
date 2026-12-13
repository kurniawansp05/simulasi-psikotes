/* =============================================
   SUBTES E — Analogi Verbal
   35 soal | Timer: 10 menit
   Format tiap soal:
     question     : string soal
     options      : array 5 pilihan (A–E)
     answer       : index jawaban benar (0=A, 1=B, 2=C, 3=D, 4=E)
     explanation  :
       how         : cara menjawab
       why_correct : alasan jawaban benar
       why_wrong   : alasan opsi lain salah
   ============================================= */

window.SUBTES_E = [

  /* 1 */
  {
    question: 'DOKTER : PASIEN = GURU : ...',
    options: ['Sekolah', 'Pelajaran', 'Murid', 'Buku', 'Kelas'],
    answer: 2,
    explanation: {
      how: 'Temukan hubungan antara kata pertama dan kedua: DOKTER melayani/merawat PASIEN. Terapkan hubungan yang sama: GURU melayani/mendidik siapa?',
      why_correct: 'MURID adalah orang yang dilayani dan dididik oleh GURU, sama seperti PASIEN adalah orang yang dirawat oleh DOKTER.',
      why_wrong: 'SEKOLAH adalah tempat kerja guru (bukan penerima layanan). PELAJARAN adalah materi, bukan orang. BUKU adalah alat bantu. KELAS adalah ruangan.'
    }
  },

  /* 2 */
  {
    question: 'PISAU : TAJAM = BATU : ...',
    options: ['Keras', 'Berat', 'Dingin', 'Kasar', 'Padat'],
    answer: 0,
    explanation: {
      how: 'Hubungan: PISAU memiliki sifat khas TAJAM. Sifat khas apakah yang paling identik dengan BATU?',
      why_correct: 'KERAS adalah sifat khas dan paling umum dilekatkan pada BATU, sebagaimana TAJAM adalah sifat khas PISAU.',
      why_wrong: 'BERAT bukan sifat eksklusif batu (banyak benda berat). DINGIN, KASAR, PADAT bisa dimiliki benda lain dan bukan sifat paling dominan/khas batu.'
    }
  },

  /* 3 */
  {
    question: 'NOVEL : HALAMAN = FILM : ...',
    options: ['Layar', 'Studio', 'Menit', 'Sutradara', 'Aktor'],
    answer: 2,
    explanation: {
      how: 'HALAMAN adalah satuan ukuran panjang sebuah NOVEL. Apa satuan ukuran panjang sebuah FILM?',
      why_correct: 'MENIT adalah satuan durasi yang digunakan untuk mengukur panjang sebuah FILM, sama seperti HALAMAN mengukur panjang NOVEL.',
      why_wrong: 'LAYAR adalah tempat tayang film. STUDIO adalah tempat produksi. SUTRADARA dan AKTOR adalah orang yang terlibat, bukan satuan ukuran.'
    }
  },

  /* 4 */
  {
    question: 'PANAS : API = DINGIN : ...',
    options: ['Angin', 'Hujan', 'Es', 'Air', 'Salju'],
    answer: 2,
    explanation: {
      how: 'API adalah sumber/penyebab PANAS. Apa sumber/penyebab paling khas dari DINGIN?',
      why_correct: 'ES adalah benda yang secara langsung menyebabkan atau merepresentasikan rasa DINGIN, paralel dengan API sebagai sumber PANAS.',
      why_wrong: 'ANGIN bisa panas atau dingin. HUJAN dan AIR tidak secara inheren dingin. SALJU bisa jadi alternatif, namun ES lebih langsung dan universal sebagai padanan API.'
    }
  },

  /* 5 */
  {
    question: 'PENULIS : BUKU = PELUKIS : ...',
    options: ['Kuas', 'Cat', 'Kanvas', 'Lukisan', 'Galeri'],
    answer: 3,
    explanation: {
      how: 'BUKU adalah hasil karya yang dibuat oleh PENULIS. Apa hasil karya yang dibuat oleh PELUKIS?',
      why_correct: 'LUKISAN adalah produk/karya yang dihasilkan oleh PELUKIS, sama seperti BUKU adalah karya PENULIS.',
      why_wrong: 'KUAS dan CAT adalah alat pelukis (bukan karya). KANVAS adalah media/bahan. GALERI adalah tempat pameran karya.'
    }
  },

  /* 6 */
  {
    question: 'BURUNG : TERBANG = IKAN : ...',
    options: ['Berenang', 'Berlari', 'Melompat', 'Menyelam', 'Bergerak'],
    answer: 0,
    explanation: {
      how: 'TERBANG adalah cara gerak khas BURUNG. Apa cara gerak khas IKAN?',
      why_correct: 'BERENANG adalah cara gerak khas IKAN di dalam air, sebagaimana TERBANG adalah cara gerak khas BURUNG di udara.',
      why_wrong: 'BERLARI adalah cara gerak hewan darat. MELOMPAT bukan gerak utama ikan. MENYELAM adalah aktivitas masuk ke bawah air, bukan cara bergerak ikan secara umum. BERGERAK terlalu umum.'
    }
  },

  /* 7 */
  {
    question: 'TANGAN : SARUNG TANGAN = KAKI : ...',
    options: ['Sandal', 'Sepatu', 'Kaos kaki', 'Celana', 'Kaus'],
    answer: 2,
    explanation: {
      how: 'SARUNG TANGAN adalah pakaian/penutup yang langsung membungkus TANGAN. Apa pakaian yang langsung membungkus KAKI (bukan telapak kaki)?',
      why_correct: 'KAOS KAKI adalah penutup yang langsung membungkus kaki (seperti sarung tangan membungkus tangan), pola hubungannya adalah bagian tubuh → penutup langsung.',
      why_wrong: 'SEPATU dan SANDAL melindungi telapak kaki, bukan membungkus seluruh kaki. CELANA menutupi paha hingga kaki tapi bukan pasangan langsung seperti sarung tangan. KAUS untuk tubuh atas.'
    }
  },

  /* 8 */
  {
    question: 'BENIH : POHON = TELUR : ...',
    options: ['Ayam', 'Sarang', 'Kuning telur', 'Omelette', 'Anak burung'],
    answer: 4,
    explanation: {
      how: 'BENIH adalah bentuk awal/asal yang tumbuh menjadi POHON. TELUR adalah bentuk awal yang menetas menjadi apa?',
      why_correct: 'ANAK BURUNG (atau anak ayam) adalah makhluk hidup yang dihasilkan dari TELUR setelah menetas, paralel dengan POHON yang tumbuh dari BENIH.',
      why_wrong: 'AYAM adalah induk yang menghasilkan telur (hubungan terbalik). SARANG adalah tempat telur. KUNING TELUR adalah bagian dalam telur. OMELETTE adalah makanan olahan telur.'
    }
  },

  /* 9 */
  {
    question: 'HAKIM : PENGADILAN = DOKTER : ...',
    options: ['Obat', 'Pasien', 'Rumah sakit', 'Operasi', 'Stetoskop'],
    answer: 2,
    explanation: {
      how: 'PENGADILAN adalah tempat bekerja HAKIM. Di mana tempat bekerja DOKTER?',
      why_correct: 'RUMAH SAKIT adalah tempat kerja utama DOKTER, sebagaimana PENGADILAN adalah tempat kerja HAKIM.',
      why_wrong: 'OBAT adalah alat/produk dokter, bukan tempat. PASIEN adalah orang yang dilayani. OPERASI adalah tindakan medis. STETOSKOP adalah alat kerja dokter.'
    }
  },

  /* 10 */
  {
    question: 'HITAM : PUTIH = SIANG : ...',
    options: ['Terang', 'Gelap', 'Malam', 'Fajar', 'Sore'],
    answer: 2,
    explanation: {
      how: 'HITAM dan PUTIH adalah dua warna yang berlawanan (antonim). Apa antonim dari SIANG?',
      why_correct: 'MALAM adalah lawan kata dari SIANG, sebagaimana PUTIH adalah lawan kata dari HITAM.',
      why_wrong: 'TERANG adalah sifat siang, bukan lawannya. GELAP adalah sifat malam, bukan langsung lawan siang. FAJAR adalah waktu peralihan antara malam dan pagi. SORE adalah bagian dari siang yang menjelang malam.'
    }
  },

  /* 11 */
  {
    question: 'BUKU : PERPUSTAKAAN = LUKISAN : ...',
    options: ['Museum', 'Seniman', 'Galeri', 'Kanvas', 'Studio'],
    answer: 2,
    explanation: {
      how: 'PERPUSTAKAAN adalah tempat penyimpanan/koleksi BUKU. Di mana tempat koleksi/pameran LUKISAN?',
      why_correct: 'GALERI adalah tempat koleksi dan pameran LUKISAN, sebagaimana PERPUSTAKAAN adalah tempat koleksi BUKU.',
      why_wrong: 'MUSEUM menyimpan artefak sejarah dan sains (bukan khusus lukisan). SENIMAN adalah pembuat lukisan. KANVAS adalah bahan lukisan. STUDIO adalah tempat membuat karya.'
    }
  },

  /* 12 */
  {
    question: 'LAPAR : MAKAN = HAUS : ...',
    options: ['Air', 'Minum', 'Dahaga', 'Segar', 'Kenyang'],
    answer: 1,
    explanation: {
      how: 'MAKAN adalah tindakan yang dilakukan untuk mengatasi rasa LAPAR. Tindakan apa yang dilakukan untuk mengatasi rasa HAUS?',
      why_correct: 'MINUM adalah tindakan yang dilakukan untuk mengatasi HAUS, sama seperti MAKAN untuk LAPAR. Hubungannya: kondisi → tindakan mengatasi kondisi tersebut.',
      why_wrong: 'AIR adalah benda yang diminum, bukan tindakannya. DAHAGA adalah sinonim haus. SEGAR adalah hasil setelah minum. KENYANG adalah hasil setelah makan (tidak paralel).'
    }
  },

  /* 13 */
  {
    question: 'MAWAR : BUNGA = MERPATI : ...',
    options: ['Terbang', 'Putih', 'Burung', 'Damai', 'Hewan'],
    answer: 2,
    explanation: {
      how: 'BUNGA adalah kategori/jenis yang mencakup MAWAR. MERPATI termasuk dalam kategori apa?',
      why_correct: 'BURUNG adalah kategori yang mencakup MERPATI, sebagaimana BUNGA adalah kategori yang mencakup MAWAR. Hubungannya: spesifik → kategori.',
      why_wrong: 'TERBANG adalah aktivitas merpati. PUTIH adalah warna merpati. DAMAI adalah simbol dari merpati. HEWAN terlalu luas (merpati memang hewan, tapi BURUNG lebih tepat sebagai padanan BUNGA terhadap MAWAR).'
    }
  },

  /* 14 */
  {
    question: 'KOMPUTER : PROGRAM = MANUSIA : ...',
    options: ['Otak', 'Pikiran', 'Ilmu', 'Tubuh', 'Perasaan'],
    answer: 1,
    explanation: {
      how: 'PROGRAM adalah perangkat lunak yang menjalankan/mengendalikan KOMPUTER. Apa padanannya pada MANUSIA — sesuatu yang mengendalikan dan menjalankan aktivitas manusia?',
      why_correct: 'PIKIRAN (atau akal) adalah yang mengendalikan dan mengarahkan perilaku MANUSIA, sebagaimana PROGRAM mengendalikan KOMPUTER.',
      why_wrong: 'OTAK adalah organ fisik (hardware), bukan software/program. ILMU adalah pengetahuan. TUBUH adalah perangkat fisik (hardware). PERASAAN adalah salah satu aspek, bukan pengendali utama.'
    }
  },

  /* 15 */
  {
    question: 'AIR : HAUS = MAKANAN : ...',
    options: ['Kenyang', 'Lapar', 'Enak', 'Gizi', 'Makan'],
    answer: 1,
    explanation: {
      how: 'AIR adalah solusi/jawaban atas rasa HAUS. Apa yang menjadi solusi/jawaban atas LAPAR? Atau: HAUS adalah kondisi yang mendorong konsumsi AIR.',
      why_correct: 'LAPAR adalah kondisi yang mendorong seseorang untuk mengonsumsi MAKANAN, sebagaimana HAUS mendorong konsumsi AIR. Hubungannya: solusi → masalah/kondisi.',
      why_wrong: 'KENYANG adalah hasil setelah makan, bukan kondisi yang membutuhkan makanan. ENAK adalah sifat makanan. GIZI adalah kandungan makanan. MAKAN adalah tindakan, bukan kondisi.'
    }
  },

  /* 16 */
  {
    question: 'DETIK : MENIT = MENIT : ...',
    options: ['Waktu', 'Detik', 'Jam', 'Hari', 'Kalender'],
    answer: 2,
    explanation: {
      how: '60 DETIK membentuk 1 MENIT. Hubungannya adalah satuan waktu kecil → satuan waktu lebih besar. 60 MENIT membentuk apa?',
      why_correct: 'JAM adalah satuan waktu yang terdiri dari 60 MENIT, sama seperti MENIT terdiri dari 60 DETIK.',
      why_wrong: 'WAKTU terlalu umum. DETIK lebih kecil dari menit. HARI terdiri dari 24 jam (melompat satu level). KALENDER adalah alat pencatat waktu.'
    }
  },

  /* 17 */
  {
    question: 'PISANG : KULIT = BUKU : ...',
    options: ['Halaman', 'Isi', 'Sampul', 'Kertas', 'Tulisan'],
    answer: 2,
    explanation: {
      how: 'KULIT adalah lapisan terluar/pelindung dari PISANG. Apa lapisan terluar/pelindung dari BUKU?',
      why_correct: 'SAMPUL adalah lapisan terluar yang melindungi BUKU, sama seperti KULIT adalah lapisan terluar PISANG.',
      why_wrong: 'HALAMAN dan KERTAS adalah bagian dalam buku. ISI adalah konten buku. TULISAN adalah apa yang ada di dalam buku.'
    }
  },

  /* 18 */
  {
    question: 'BENGKEL : MOBIL = RUMAH SAKIT : ...',
    options: ['Dokter', 'Obat', 'Pasien', 'Perawat', 'Ambulans'],
    answer: 2,
    explanation: {
      how: 'BENGKEL adalah tempat yang menerima dan memperbaiki/merawat MOBIL. RUMAH SAKIT adalah tempat yang menerima dan merawat siapa?',
      why_correct: 'PASIEN adalah orang yang masuk dan dirawat di RUMAH SAKIT, sebagaimana MOBIL adalah yang dibawa masuk dan diperbaiki di BENGKEL.',
      why_wrong: 'DOKTER dan PERAWAT adalah orang yang bekerja di sana (bukan objek yang dilayani). OBAT adalah alat pengobatan. AMBULANS adalah kendaraan transportasi pasien.'
    }
  },

  /* 19 */
  {
    question: 'MATA : MELIHAT = TELINGA : ...',
    options: ['Suara', 'Kepala', 'Mendengar', 'Musik', 'Berbicara'],
    answer: 2,
    explanation: {
      how: 'MELIHAT adalah fungsi/kegunaan utama dari MATA. Apa fungsi/kegunaan utama TELINGA?',
      why_correct: 'MENDENGAR adalah fungsi utama TELINGA, sebagaimana MELIHAT adalah fungsi utama MATA.',
      why_wrong: 'SUARA adalah objek yang didengar, bukan fungsi telinga. KEPALA adalah lokasi telinga. MUSIK adalah salah satu jenis suara. BERBICARA adalah fungsi mulut.'
    }
  },

  /* 20 */
  {
    question: 'BAJA : KUAT = KAPAS : ...',
    options: ['Putih', 'Ringan', 'Lembut', 'Tipis', 'Halus'],
    answer: 2,
    explanation: {
      how: 'KUAT adalah sifat khas yang paling melekat pada BAJA. Sifat khas apa yang paling melekat pada KAPAS?',
      why_correct: 'LEMBUT adalah sifat khas KAPAS yang paling dikenal dan sering disebut, sebagaimana KUAT adalah sifat khas BAJA.',
      why_wrong: 'PUTIH adalah warna kapas, bukan sifat mekanis. RINGAN adalah sifat kapas tapi bukan yang paling khas. TIPIS tidak tepat. HALUS mirip lembut namun LEMBUT lebih dominan.'
    }
  },

  /* 21 */
  {
    question: 'CERMIN : PANTULAN = LENSA : ...',
    options: ['Kacamata', 'Pembesaran', 'Bayangan', 'Cahaya', 'Fokus'],
    answer: 1,
    explanation: {
      how: 'PANTULAN adalah efek/fungsi utama yang dihasilkan CERMIN terhadap cahaya. Apa efek/fungsi utama yang dihasilkan LENSA terhadap cahaya?',
      why_correct: 'PEMBESARAN (atau pembiasan) adalah fungsi utama LENSA — memperbesar atau memfokuskan objek, sebagaimana PANTULAN adalah fungsi CERMIN.',
      why_wrong: 'KACAMATA adalah alat yang menggunakan lensa. BAYANGAN dihasilkan oleh cermin juga. CAHAYA adalah input, bukan output. FOKUS adalah hasil dari lensa namun PEMBESARAN lebih tepat sebagai padanan PANTULAN.'
    }
  },

  /* 22 */
  {
    question: 'PETANI : SAWAH = NELAYAN : ...',
    options: ['Jaring', 'Kapal', 'Laut', 'Ikan', 'Pantai'],
    answer: 2,
    explanation: {
      how: 'SAWAH adalah tempat bekerja PETANI. Di mana tempat bekerja NELAYAN?',
      why_correct: 'LAUT adalah tempat kerja NELAYAN, sebagaimana SAWAH adalah tempat kerja PETANI.',
      why_wrong: 'JARING dan KAPAL adalah alat kerja nelayan. IKAN adalah hasil kerja nelayan. PANTAI adalah lokasi tepi laut, bukan tempat nelayan mencari ikan.'
    }
  },

  /* 23 */
  {
    question: 'KERAS : LUNAK = PANAS : ...',
    options: ['Api', 'Hangat', 'Suhu', 'Dingin', 'Sejuk'],
    answer: 3,
    explanation: {
      how: 'LUNAK adalah antonim/lawan dari KERAS. Apa antonim dari PANAS?',
      why_correct: 'DINGIN adalah antonim langsung dari PANAS, sama seperti LUNAK adalah antonim dari KERAS.',
      why_wrong: 'API adalah penyebab panas. HANGAT adalah tingkatan dari panas (bukan antonim). SUHU adalah ukuran panas/dingin. SEJUK mirip dingin tapi lebih moderat; DINGIN lebih tepat sebagai antonim langsung.'
    }
  },

  /* 24 */
  {
    question: 'KOMPOSER : SIMFONI = ARSITEK : ...',
    options: ['Bata', 'Gambar', 'Gedung', 'Tukang', 'Material'],
    answer: 2,
    explanation: {
      how: 'SIMFONI adalah karya yang diciptakan oleh KOMPOSER. Apa karya yang diciptakan oleh ARSITEK?',
      why_correct: 'GEDUNG (bangunan) adalah karya yang dirancang dan diciptakan oleh ARSITEK, sama seperti SIMFONI adalah karya KOMPOSER.',
      why_wrong: 'BATA adalah bahan bangunan. GAMBAR adalah desain/sketsa (alat kerja, bukan hasil akhir). TUKANG adalah pelaksana bangunan. MATERIAL adalah bahan.'
    }
  },

  /* 25 */
  {
    question: 'TINTA : PENA = BENSIN : ...',
    options: ['Api', 'Asap', 'Motor', 'Pompa', 'Tangki'],
    answer: 2,
    explanation: {
      how: 'TINTA adalah bahan bakar/energi yang menggerakkan PENA (sumber yang diperlukan pena untuk berfungsi). BENSIN adalah bahan yang diperlukan untuk menggerakkan apa?',
      why_correct: 'MOTOR (kendaraan bermotor) memerlukan BENSIN untuk dapat bergerak/berfungsi, sebagaimana PENA memerlukan TINTA.',
      why_wrong: 'API adalah hasil pembakaran bensin, bukan yang digerakkan. ASAP adalah produk sampingan. POMPA adalah alat mengisi bensin. TANGKI adalah tempat menyimpan bensin.'
    }
  },

  /* 26 */
  {
    question: 'KATA : KALIMAT = KALIMAT : ...',
    options: ['Huruf', 'Kata', 'Paragraf', 'Buku', 'Cerita'],
    answer: 2,
    explanation: {
      how: 'Beberapa KATA membentuk satu KALIMAT. Hubungannya adalah unit kecil → unit lebih besar. Beberapa KALIMAT membentuk apa?',
      why_correct: 'PARAGRAF terbentuk dari kumpulan beberapa KALIMAT, sama seperti KALIMAT terbentuk dari kumpulan KATA.',
      why_wrong: 'HURUF lebih kecil dari kata. KATA lebih kecil dari kalimat. BUKU melompat beberapa tingkat. CERITA adalah bentuk naratif, bukan unit struktural bahasa.'
    }
  },

  /* 27 */
  {
    question: 'HARIMAU : GANAS = DOMBA : ...',
    options: ['Berbulu', 'Lunak', 'Jinak', 'Putih', 'Lemah'],
    answer: 2,
    explanation: {
      how: 'GANAS adalah sifat khas yang paling dominan pada HARIMAU. Sifat khas apa yang paling dominan pada DOMBA?',
      why_correct: 'JINAK adalah sifat khas DOMBA yang paling dikenal — hewan yang penurut dan tidak berbahaya, berlawanan dengan HARIMAU yang GANAS.',
      why_wrong: 'BERBULU adalah ciri fisik, bukan sifat perilaku. LUNAK dan LEMAH bukan sifat perilaku khas domba. PUTIH adalah warna, bukan sifat khas.'
    }
  },

  /* 28 */
  {
    question: 'PILOT : PESAWAT = MASINIS : ...',
    options: ['Rel', 'Stasiun', 'Kereta', 'Tiket', 'Lokomotif'],
    answer: 2,
    explanation: {
      how: 'PILOT adalah orang yang mengemudikan PESAWAT. Apa yang dikendalikan/dikemudikan oleh MASINIS?',
      why_correct: 'KERETA (api) adalah yang dikendalikan oleh MASINIS, sebagaimana PESAWAT dikendalikan oleh PILOT.',
      why_wrong: 'REL adalah lintasan kereta. STASIUN adalah tempat pemberhentian. TIKET adalah dokumen penumpang. LOKOMOTIF adalah bagian depan kereta — lebih spesifik, namun KERETA lebih tepat sebagai padanan PESAWAT.'
    }
  },

  /* 29 */
  {
    question: 'TELUR : DADAR = GANDUM : ...',
    options: ['Sawah', 'Ladang', 'Roti', 'Tepung', 'Nasi'],
    answer: 2,
    explanation: {
      how: 'DADAR (telur dadar) adalah makanan olahan yang dibuat dari TELUR. Apa makanan yang dibuat/diolah dari GANDUM?',
      why_correct: 'ROTI adalah makanan olahan yang terbuat dari tepung gandum, sebagaimana DADAR adalah olahan dari TELUR.',
      why_wrong: 'SAWAH dan LADANG adalah tempat menanam (bukan olahan). TEPUNG adalah bahan antara gandum → tepung → roti (satu langkah lebih dekat namun bukan produk akhir makanan). NASI berasal dari beras, bukan gandum.'
    }
  },

  /* 30 */
  {
    question: 'SAPU : MENYAPU = GUNTING : ...',
    options: ['Tajam', 'Memotong', 'Rambut', 'Besi', 'Menjahit'],
    answer: 1,
    explanation: {
      how: 'MENYAPU adalah fungsi/tindakan yang dilakukan menggunakan SAPU. Apa fungsi/tindakan dari GUNTING?',
      why_correct: 'MEMOTONG adalah fungsi utama GUNTING, sebagaimana MENYAPU adalah fungsi utama SAPU.',
      why_wrong: 'TAJAM adalah sifat gunting, bukan fungsi. RAMBUT adalah salah satu objek yang dipotong, bukan fungsi alat. BESI adalah bahan gunting. MENJAHIT adalah fungsi jarum, bukan gunting.'
    }
  },

  /* 31 */
  {
    question: 'MATAHARI : TATA SURYA = JANTUNG : ...',
    options: ['Darah', 'Denyut', 'Tubuh', 'Paru-paru', 'Nadi'],
    answer: 2,
    explanation: {
      how: 'MATAHARI adalah pusat dari TATA SURYA (tempat ia berada sekaligus yang menggerakkan sistem itu). JANTUNG adalah pusat dari apa?',
      why_correct: 'TUBUH (manusia) adalah sistem yang berpusat pada JANTUNG sebagai pompa utama, sebagaimana TATA SURYA berpusat pada MATAHARI.',
      why_wrong: 'DARAH adalah yang dipompa jantung. DENYUT adalah aktivitas jantung. PARU-PARU adalah organ lain dalam tubuh. NADI adalah pembuluh tempat darah mengalir.'
    }
  },

  /* 32 */
  {
    question: 'GEOGRAFIS : PETA = SEJARAH : ...',
    options: ['Waktu', 'Museum', 'Kronik', 'Arsip', 'Buku teks'],
    answer: 2,
    explanation: {
      how: 'PETA adalah alat/dokumen yang merepresentasikan informasi GEOGRAFIS. Apa alat/dokumen yang merepresentasikan informasi SEJARAH secara berurutan?',
      why_correct: 'KRONIK adalah catatan peristiwa sejarah yang disusun secara urutan waktu, paralel dengan PETA sebagai representasi data geografis.',
      why_wrong: 'WAKTU adalah dimensi sejarah, bukan alat. MUSEUM menyimpan artefak sejarah tapi bukan dokumen tertulis. ARSIP adalah tempat penyimpanan. BUKU TEKS terlalu umum.'
    }
  },

  /* 33 */
  {
    question: 'LEBAH : MADU = SUTRA : ...',
    options: ['Kain', 'Benang', 'Ulat', 'Sutera', 'Kepompong'],
    answer: 2,
    explanation: {
      how: 'MADU adalah produk yang dihasilkan oleh LEBAH. SUTRA adalah produk yang dihasilkan oleh apa/siapa?',
      why_correct: 'ULAT (sutra/ulat kepompong) adalah makhluk yang menghasilkan SUTRA, sebagaimana LEBAH menghasilkan MADU.',
      why_wrong: 'KAIN adalah produk yang lebih lanjut dari sutra. BENANG adalah hasil pengolahan serat sutra. SUTERA adalah kata lain dari sutra (tidak menjawab pertanyaan). KEPOMPONG adalah pembungkus ulat, bukan penghasil sutra secara langsung.'
    }
  },

  /* 34 */
  {
    question: 'PUISI : SAJAK = PROSA : ...',
    options: ['Novel', 'Narasi', 'Cerita', 'Esai', 'Paragraf'],
    answer: 1,
    explanation: {
      how: 'SAJAK adalah unsur/elemen khas yang membangun PUISI. Apa unsur/elemen khas yang membangun PROSA?',
      why_correct: 'NARASI adalah unsur/cara penyampaian khas dalam PROSA — teks yang mengalir bercerita tanpa ikatan rima, sebagaimana SAJAK adalah unsur khas PUISI.',
      why_wrong: 'NOVEL adalah salah satu bentuk prosa (terlalu spesifik). CERITA adalah konten, bukan unsur teknis. ESAI adalah bentuk prosa argumen. PARAGRAF adalah unit struktural, bukan unsur khas.'
    }
  },

  /* 35 */
  {
    question: 'SINGA : HEWAN BUAS = MAWAR : ...',
    options: ['Merah', 'Bunga Berduri', 'Taman', 'Tanaman Hias', 'Harum'],
    answer: 3,
    explanation: {
      how: 'HEWAN BUAS adalah kategori/klasifikasi yang mencakup SINGA. TANAMAN HIAS adalah kategori yang mencakup MAWAR.',
      why_correct: 'TANAMAN HIAS adalah kategori umum yang mencakup MAWAR, sebagaimana HEWAN BUAS adalah kategori yang mencakup SINGA.',
      why_wrong: 'MERAH adalah warna mawar. BUNGA BERDURI adalah deskripsi fisik, bukan kategori. TAMAN adalah tempat mawar. HARUM adalah sifat mawar.'
    }
  }

];
