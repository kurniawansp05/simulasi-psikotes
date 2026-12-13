/* =============================================
   SUBTES F — Pemahaman Bacaan & Wacana
   35 soal | Timer: 15 menit
   7 wacana × 5 soal per wacana
   Format tiap soal:
     question     : string soal
     options      : array 5 pilihan (A–E)
     answer       : index jawaban benar (0=A, 1=B, 2=C, 3=D, 4=E)
     explanation  :
       how         : cara menjawab
       why_correct : alasan jawaban benar
       why_wrong   : alasan opsi lain salah
   ============================================= */

window.SUBTES_F = [

  /* ══════════════════════════════════════════
     WACANA 1 — Hutan Mangrove
     ══════════════════════════════════════════
     Hutan mangrove adalah ekosistem pesisir yang tumbuh di daerah
     peralihan antara daratan dan lautan. Tumbuhan mangrove memiliki
     adaptasi unik berupa akar napas dan akar tunjang yang memungkinkan
     mereka bertahan di lingkungan berair dan berlumpur. Ekosistem ini
     berperan sebagai pelindung pantai dari abrasi dan gelombang badai,
     sekaligus menjadi habitat penting bagi berbagai spesies ikan, udang,
     dan burung. Selain itu, mangrove menyerap karbon dioksida dalam
     jumlah besar sehingga berperan dalam mitigasi perubahan iklim.
     Namun, laju kerusakan hutan mangrove akibat alih fungsi lahan
     menjadi tambak dan permukiman terus meningkat. Indonesia, yang
     memiliki 23% hutan mangrove dunia, menghadapi tantangan serius
     dalam menjaga kelestarian ekosistem ini.
  ══════════════════════════════════════════ */

  /* 1 */
  {
    question: 'Bacaan 1:\n\nHutan mangrove adalah ekosistem pesisir yang tumbuh di daerah peralihan antara daratan dan lautan. Tumbuhan mangrove memiliki adaptasi unik berupa akar napas dan akar tunjang yang memungkinkan mereka bertahan di lingkungan berair dan berlumpur. Ekosistem ini berperan sebagai pelindung pantai dari abrasi dan gelombang badai, sekaligus menjadi habitat penting bagi berbagai spesies ikan, udang, dan burung. Selain itu, mangrove menyerap karbon dioksida dalam jumlah besar sehingga berperan dalam mitigasi perubahan iklim. Namun, laju kerusakan hutan mangrove akibat alih fungsi lahan menjadi tambak dan permukiman terus meningkat. Indonesia, yang memiliki 23% hutan mangrove dunia, menghadapi tantangan serius dalam menjaga kelestarian ekosistem ini.\n\nApa gagasan utama wacana di atas?',
    options: [
      'Adaptasi fisik tumbuhan mangrove di lingkungan berlumpur',
      'Pentingnya hutan mangrove dan ancaman kelestariannya',
      'Peran Indonesia sebagai pemilik mangrove terbesar dunia',
      'Dampak perubahan iklim terhadap ekosistem pesisir',
      'Cara kerja akar napas pada tumbuhan mangrove'
    ],
    answer: 1,
    explanation: {
      how: 'Gagasan utama adalah ide pokok yang mencakup seluruh isi wacana. Baca setiap paragraf dan temukan benang merah yang menghubungkan semua informasi.',
      why_correct: 'Wacana membahas peran penting mangrove (pelindung pantai, habitat, penyerap karbon) sekaligus ancaman kerusakannya (alih fungsi lahan). Pilihan B mencakup kedua aspek ini secara menyeluruh.',
      why_wrong: 'A hanya membahas satu detail (adaptasi akar). C adalah fakta pendukung di akhir wacana, bukan gagasan utama. D membalik sebab-akibat; mangrove yang membantu mitigasi iklim, bukan sebaliknya. E terlalu teknis dan hanya satu detail kecil.'
    }
  },

  /* 2 */
  {
    question: 'Bacaan 1 (lihat soal no. 1)\n\nMenurut wacana, apa fungsi akar napas dan akar tunjang pada tumbuhan mangrove?',
    options: [
      'Menyerap karbon dioksida dari udara',
      'Melindungi pantai dari abrasi gelombang',
      'Memungkinkan tumbuhan bertahan di lingkungan berair dan berlumpur',
      'Menyediakan habitat bagi ikan dan udang',
      'Mempercepat pertumbuhan mangrove di daerah kering'
    ],
    answer: 2,
    explanation: {
      how: 'Cari kalimat yang secara eksplisit menyebutkan fungsi akar napas dan akar tunjang di dalam wacana.',
      why_correct: 'Wacana menyatakan secara langsung: "akar napas dan akar tunjang yang memungkinkan mereka bertahan di lingkungan berair dan berlumpur." Ini adalah jawaban literal dari teks.',
      why_wrong: 'A adalah fungsi mangrove secara keseluruhan (menyerap CO₂), bukan fungsi akar spesifik. B adalah peran ekosistem mangrove, bukan akar. D adalah fungsi ekosistem sebagai habitat. E tidak disebutkan dalam wacana.'
    }
  },

  /* 3 */
  {
    question: 'Bacaan 1 (lihat soal no. 1)\n\nBerdasarkan wacana, penyebab utama kerusakan hutan mangrove adalah...',
    options: [
      'Perubahan iklim dan naiknya permukaan laut',
      'Pencemaran air laut oleh limbah industri',
      'Alih fungsi lahan menjadi tambak dan permukiman',
      'Penebangan liar untuk bahan kayu bakar',
      'Berkurangnya populasi ikan dan udang di pesisir'
    ],
    answer: 2,
    explanation: {
      how: 'Cari kalimat yang membahas kerusakan mangrove dan penyebabnya secara eksplisit.',
      why_correct: 'Wacana menyebut secara eksplisit: "kerusakan hutan mangrove akibat alih fungsi lahan menjadi tambak dan permukiman." Ini adalah pernyataan langsung dalam teks.',
      why_wrong: 'A, B, D, dan E tidak disebutkan dalam wacana. Meskipun secara umum bisa menjadi ancaman mangrove, teks hanya menyebutkan alih fungsi lahan sebagai penyebab.'
    }
  },

  /* 4 */
  {
    question: 'Bacaan 1 (lihat soal no. 1)\n\nKata "mitigasi" dalam kalimat "mangrove menyerap karbon dioksida dalam jumlah besar sehingga berperan dalam mitigasi perubahan iklim" paling tepat bermakna...',
    options: [
      'Penyebab',
      'Pemantauan',
      'Penaggulangan/pengurangan dampak',
      'Penyebaran',
      'Pembalikan'
    ],
    answer: 2,
    explanation: {
      how: 'Gunakan konteks kalimat. Mangrove menyerap CO₂ → ini berkontribusi pada apa terhadap perubahan iklim? Kata "mitigasi" berasal dari Inggris "mitigation" yang berarti mengurangi/meringankan.',
      why_correct: 'Mitigasi berarti upaya mengurangi atau meringankan dampak negatif. Karena mangrove menyerap CO₂, ia membantu mengurangi dampak perubahan iklim.',
      why_wrong: 'PENYEBAB (A) bertentangan dengan logika — mangrove justru membantu, bukan menyebabkan. PEMANTAUAN (B) berarti monitoring. PENYEBARAN (D) tidak relevan. PEMBALIKAN (E) terlalu ekstrem; mitigasi hanya mengurangi, bukan membalikkan.'
    }
  },

  /* 5 */
  {
    question: 'Bacaan 1 (lihat soal no. 1)\n\nSimpulan yang paling tepat dari wacana di atas adalah...',
    options: [
      'Hutan mangrove hanya bermanfaat bagi nelayan dan petani tambak',
      'Indonesia harus segera mengalihkan semua lahan tambak menjadi mangrove',
      'Hutan mangrove memiliki nilai ekologis tinggi dan perlu dilindungi dari alih fungsi lahan',
      'Penyerapan karbon oleh mangrove cukup untuk mengatasi perubahan iklim global',
      'Akar mangrove adalah satu-satunya faktor yang menentukan ketahanan pantai'
    ],
    answer: 2,
    explanation: {
      how: 'Simpulan harus mencerminkan keseluruhan isi wacana — manfaat dan ancaman — tanpa berlebihan atau menyempitkan makna.',
      why_correct: 'C merangkum dua tema utama wacana: nilai ekologis mangrove (pelindung pantai, habitat, penyerap karbon) dan ancaman alih fungsi lahan, tanpa melebih-lebihkan.',
      why_wrong: 'A terlalu sempit dan salah — mangrove bermanfaat luas, bukan hanya untuk nelayan. B terlalu ekstrem; wacana tidak menyarankan ini. D melebih-lebihkan — wacana tidak menyatakan mangrove cukup mengatasi perubahan iklim. E terlalu mutlak dan hanya fokus pada satu detail.'
    }
  },

  /* ══════════════════════════════════════════
     WACANA 2 — Revolusi Industri 4.0
     ══════════════════════════════════════════ */

  /* 6 */
  {
    question: 'Bacaan 2:\n\nRevolusi Industri 4.0 ditandai dengan integrasi teknologi digital, kecerdasan buatan (AI), dan otomasi dalam proses produksi. Berbeda dengan revolusi sebelumnya yang bertumpu pada mesin uap atau listrik, Revolusi 4.0 menempatkan data sebagai "bahan bakar" utama. Konektivitas antara mesin, sistem, dan manusia melalui Internet of Things (IoT) menciptakan ekosistem manufaktur yang adaptif. Di satu sisi, efisiensi produksi meningkat drastis dan biaya operasional menurun. Di sisi lain, banyak pekerjaan yang sebelumnya dilakukan manusia kini digantikan oleh mesin dan algoritma, memunculkan kekhawatiran tentang pengangguran struktural. Para ahli sepakat bahwa kunci menghadapi era ini adalah peningkatan keterampilan (reskilling) tenaga kerja agar mampu berkolaborasi dengan teknologi, bukan bersaing melawannya.\n\nApa yang membedakan Revolusi Industri 4.0 dari revolusi sebelumnya menurut wacana?',
    options: [
      'Penggunaan mesin uap yang lebih canggih',
      'Pemanfaatan energi listrik yang lebih efisien',
      'Penempatan data sebagai bahan bakar utama dan integrasi digital',
      'Meningkatnya jumlah tenaga kerja manusia di pabrik',
      'Berkurangnya ketergantungan pada konektivitas internet'
    ],
    answer: 2,
    explanation: {
      how: 'Cari kalimat pembanding yang secara eksplisit membedakan Revolusi 4.0 dengan revolusi sebelumnya.',
      why_correct: 'Wacana menyatakan: "Berbeda dengan revolusi sebelumnya yang bertumpu pada mesin uap atau listrik, Revolusi 4.0 menempatkan data sebagai \'bahan bakar\' utama." Jawaban C merangkum ini dengan tepat.',
      why_wrong: 'A dan B adalah ciri revolusi sebelumnya (bukan 4.0). D bertentangan dengan isi wacana — justru pekerjaan manusia digantikan mesin. E berlawanan; IoT justru meningkatkan konektivitas.'
    }
  },

  /* 7 */
  {
    question: 'Bacaan 2 (lihat soal no. 6)\n\nMenurut wacana, dampak negatif Revolusi Industri 4.0 yang paling ditekankan adalah...',
    options: [
      'Meningkatnya biaya produksi industri',
      'Kerusakan lingkungan akibat otomasi',
      'Pengangguran struktural akibat pekerjaan manusia digantikan mesin',
      'Ketergantungan berlebihan pada energi listrik',
      'Menurunnya kualitas produk manufaktur'
    ],
    answer: 2,
    explanation: {
      how: 'Identifikasi kalimat yang membahas dampak negatif secara eksplisit.',
      why_correct: 'Wacana menyebutkan: "banyak pekerjaan yang sebelumnya dilakukan manusia kini digantikan oleh mesin dan algoritma, memunculkan kekhawatiran tentang pengangguran struktural." Ini adalah satu-satunya dampak negatif yang dibahas.',
      why_wrong: 'A salah; wacana justru menyebut biaya operasional menurun. B, D, dan E tidak disebutkan dalam wacana sama sekali.'
    }
  },

  /* 8 */
  {
    question: 'Bacaan 2 (lihat soal no. 6)\n\nMenurut para ahli yang disebutkan dalam wacana, kunci menghadapi Revolusi Industri 4.0 adalah...',
    options: [
      'Membatasi penggunaan AI agar tidak menggantikan pekerja',
      'Meningkatkan keterampilan tenaga kerja agar bisa berkolaborasi dengan teknologi',
      'Mengembalikan sistem produksi ke model revolusi industri sebelumnya',
      'Memperbanyak pabrik padat karya untuk menyerap pengangguran',
      'Mengalihkan investasi dari teknologi ke sumber daya manusia'
    ],
    answer: 1,
    explanation: {
      how: 'Cari kalimat yang memuat pendapat para ahli dalam wacana.',
      why_correct: 'Wacana menyatakan: "kunci menghadapi era ini adalah peningkatan keterampilan (reskilling) tenaga kerja agar mampu berkolaborasi dengan teknologi, bukan bersaing melawannya." Jawaban B mencerminkan ini persis.',
      why_wrong: 'A bertentangan — wacana tidak menyarankan membatasi AI. C bertentangan dengan semangat wacana. D tidak disebutkan. E tidak disebutkan; wacana tidak memisahkan teknologi dan SDM sebagai dua investasi yang saling bertentangan.'
    }
  },

  /* 9 */
  {
    question: 'Bacaan 2 (lihat soal no. 6)\n\nFrasa "pengangguran struktural" dalam wacana paling tepat merujuk pada...',
    options: [
      'Pengangguran akibat resesi ekonomi musiman',
      'Pengangguran akibat pekerja tidak memiliki keterampilan yang sesuai dengan kebutuhan pasar yang berubah',
      'Pengangguran sementara selama transisi antar pekerjaan',
      'Pengangguran akibat pekerja menolak bekerja dengan gaji rendah',
      'Pengangguran yang hanya terjadi di sektor pertanian'
    ],
    answer: 1,
    explanation: {
      how: 'Gunakan konteks wacana. Pengangguran ini muncul karena mesin menggantikan pekerjaan manusia — artinya ada ketidakcocokan antara keterampilan yang dimiliki dan yang dibutuhkan.',
      why_correct: 'Pengangguran struktural dalam konteks ini merujuk pada hilangnya lapangan kerja secara permanen karena perubahan struktur industri (otomasi/AI), sehingga pekerja lama tidak lagi dibutuhkan tanpa reskilling.',
      why_wrong: 'A adalah pengangguran siklus. C adalah pengangguran friksional. D adalah pengangguran sukarela. E terlalu sempit pada satu sektor.'
    }
  },

  /* 10 */
  {
    question: 'Bacaan 2 (lihat soal no. 6)\n\nTone/sudut pandang penulis wacana terhadap Revolusi Industri 4.0 adalah...',
    options: [
      'Sangat positif; penulis memuji tanpa syarat kemajuan teknologi',
      'Sangat negatif; penulis menentang otomasi industri',
      'Berimbang; penulis mengakui manfaat sekaligus tantangannya',
      'Netral sepenuhnya; penulis tidak memberikan penilaian apapun',
      'Pesimistis; penulis meramalkan kehancuran akibat teknologi'
    ],
    answer: 2,
    explanation: {
      how: 'Perhatikan bagaimana penulis menyajikan informasi — apakah hanya satu sisi atau dua sisi? Perhatikan frasa "di satu sisi... di sisi lain..."',
      why_correct: 'Penulis secara eksplisit menyajikan dua sisi: sisi positif (efisiensi meningkat, biaya turun) dan sisi negatif (pengangguran struktural), lalu menawarkan solusi. Ini mencerminkan sudut pandang berimbang.',
      why_wrong: 'A salah — penulis juga mengakui dampak negatif. B salah — penulis tidak menentang, bahkan menawarkan solusi kolaborasi. D salah — penulis memberikan penilaian dan solusi. E salah — penulis optimistis dengan solusi reskilling.'
    }
  },

  /* ══════════════════════════════════════════
     WACANA 3 — Pola Tidur Remaja
     ══════════════════════════════════════════ */

  /* 11 */
  {
    question: 'Bacaan 3:\n\nPenelitian terkini menunjukkan bahwa remaja membutuhkan 8–10 jam tidur per malam untuk mendukung perkembangan otak dan fisik yang optimal. Namun, survei di berbagai negara menemukan bahwa rata-rata remaja hanya tidur 6–7 jam per malam. Kurang tidur pada remaja dikaitkan dengan penurunan konsentrasi, peningkatan risiko depresi, dan melemahnya sistem imun. Salah satu faktor utama yang memperparah masalah ini adalah penggunaan gawai sebelum tidur. Cahaya biru yang dipancarkan layar gawai menghambat produksi melatonin, hormon yang mengatur siklus tidur. Para peneliti merekomendasikan agar remaja menghindari gawai setidaknya satu jam sebelum tidur dan menjaga jadwal tidur yang konsisten setiap hari.\n\nApa masalah utama yang dibahas dalam wacana?',
    options: [
      'Dampak gawai terhadap kesehatan mata remaja',
      'Kurangnya jam tidur remaja dan faktor penyebabnya',
      'Perbedaan kebutuhan tidur antara remaja dan orang dewasa',
      'Cara meningkatkan produksi melatonin secara alami',
      'Pengaruh depresi terhadap pola tidur remaja'
    ],
    answer: 1,
    explanation: {
      how: 'Identifikasi topik sentral yang dibahas dari awal hingga akhir wacana.',
      why_correct: 'Wacana membahas kurangnya tidur remaja (6–7 jam vs kebutuhan 8–10 jam) dan faktor penyebabnya (terutama gawai/cahaya biru). Jawaban B merangkum tema sentral ini.',
      why_wrong: 'A terlalu sempit (hanya tentang mata, tidak disebutkan). C bukan fokus utama wacana. D adalah detail teknis, bukan masalah utama. E membalik hubungan sebab-akibat — kurang tidur yang menyebabkan risiko depresi, bukan sebaliknya.'
    }
  },

  /* 12 */
  {
    question: 'Bacaan 3 (lihat soal no. 11)\n\nMengapa cahaya biru dari gawai disebut memperparah masalah tidur remaja?',
    options: [
      'Karena memaksa mata bekerja keras sehingga menyebabkan kelelahan',
      'Karena menghambat produksi melatonin yang mengatur siklus tidur',
      'Karena membuat remaja tetap terjaga dengan menyajikan konten menarik',
      'Karena meningkatkan tekanan darah sehingga sulit rileks',
      'Karena merusak jam biologis dengan memancarkan panas berlebih'
    ],
    answer: 1,
    explanation: {
      how: 'Cari kalimat yang secara eksplisit menjelaskan mekanisme cahaya biru mempengaruhi tidur.',
      why_correct: 'Wacana menyatakan secara langsung: "Cahaya biru yang dipancarkan layar gawai menghambat produksi melatonin, hormon yang mengatur siklus tidur."',
      why_wrong: 'A adalah efek kelelahan mata yang tidak disebutkan wacana. C adalah alasan logis tapi bukan yang disebutkan wacana. D (tekanan darah) tidak disebutkan. E (panas) tidak disebutkan dan tidak akurat secara ilmiah.'
    }
  },

  /* 13 */
  {
    question: 'Bacaan 3 (lihat soal no. 11)\n\nManakah dampak kurang tidur pada remaja yang TIDAK disebutkan dalam wacana?',
    options: [
      'Penurunan konsentrasi',
      'Peningkatan risiko depresi',
      'Melemahnya sistem imun',
      'Gangguan pertumbuhan tinggi badan',
      'Semua disebutkan dalam wacana'
    ],
    answer: 3,
    explanation: {
      how: 'Periksa satu per satu dampak yang disebutkan wacana dan bandingkan dengan pilihan jawaban.',
      why_correct: 'Wacana menyebut tiga dampak: penurunan konsentrasi (A), peningkatan risiko depresi (B), dan melemahnya sistem imun (C). Gangguan pertumbuhan tinggi badan (D) tidak disebutkan dalam wacana.',
      why_wrong: 'A, B, dan C semuanya disebutkan secara eksplisit dalam wacana. E salah karena D tidak disebutkan.'
    }
  },

  /* 14 */
  {
    question: 'Bacaan 3 (lihat soal no. 11)\n\nRekomendasi para peneliti berdasarkan wacana adalah...',
    options: [
      'Remaja harus tidur minimal 10 jam setiap malam tanpa pengecualian',
      'Gawai harus dilarang sepenuhnya di kalangan remaja',
      'Remaja perlu menghindari gawai setidaknya satu jam sebelum tidur dan menjaga jadwal tidur konsisten',
      'Orang tua harus mengontrol penggunaan gawai anak sepanjang hari',
      'Sekolah perlu memulai pelajaran lebih siang agar remaja bisa tidur lebih lama'
    ],
    answer: 2,
    explanation: {
      how: 'Cari kalimat yang secara eksplisit memuat rekomendasi peneliti dalam wacana.',
      why_correct: 'Wacana menyatakan: "Para peneliti merekomendasikan agar remaja menghindari gawai setidaknya satu jam sebelum tidur dan menjaga jadwal tidur yang konsisten setiap hari." Jawaban C adalah kutipan langsung rekomendasi ini.',
      why_wrong: 'A berlebihan — wacana menyebut 8–10 jam, bukan "minimal 10 jam tanpa pengecualian". B terlalu ekstrem; wacana hanya merekomendasikan menghindari satu jam sebelum tidur. D dan E tidak disebutkan dalam wacana.'
    }
  },

  /* 15 */
  {
    question: 'Bacaan 3 (lihat soal no. 11)\n\nBerdasarkan wacana, hubungan antara melatonin dan tidur adalah...',
    options: [
      'Melatonin diproduksi oleh gawai untuk membantu tidur',
      'Melatonin adalah hormon yang mengatur siklus tidur dan produksinya terhambat oleh cahaya biru',
      'Melatonin hanya diproduksi saat remaja tidur lebih dari 8 jam',
      'Melatonin menyebabkan kantuk berlebihan jika diproduksi terlalu banyak',
      'Melatonin tidak berkaitan langsung dengan kualitas tidur'
    ],
    answer: 1,
    explanation: {
      how: 'Temukan pernyataan wacana tentang melatonin dan gabungkan informasinya secara utuh.',
      why_correct: 'Wacana menyebut melatonin sebagai "hormon yang mengatur siklus tidur" dan bahwa produksinya "dihambat oleh cahaya biru gawai." Jawaban B merangkum keduanya dengan tepat.',
      why_wrong: 'A salah secara fakta — melatonin diproduksi tubuh, bukan gawai. C tidak disebutkan dalam wacana. D tidak disebutkan. E bertentangan langsung dengan isi wacana.'
    }
  },

  /* ══════════════════════════════════════════
     WACANA 4 — Ekonomi Kreatif
     ══════════════════════════════════════════ */

  /* 16 */
  {
    question: 'Bacaan 4:\n\nEkonomi kreatif adalah sektor yang mengandalkan kreativitas, bakat, dan kekayaan intelektual sebagai faktor produksi utama. Berbeda dari sektor manufaktur tradisional yang bergantung pada bahan baku fisik, nilai dalam ekonomi kreatif lahir dari ide dan inovasi. Sub-sektor ekonomi kreatif mencakup kuliner, fashion, kerajinan, film, musik, desain, dan teknologi informasi. Di Indonesia, ekonomi kreatif menyumbang sekitar 7–8% terhadap Produk Domestik Bruto (PDB) dan menyerap jutaan tenaga kerja. Pertumbuhan platform digital telah membuka pasar global bagi pelaku ekonomi kreatif lokal, memungkinkan seorang pengrajin di pedesaan menjual produknya ke mancanegara tanpa perantara. Namun, tantangan utama yang dihadapi adalah perlindungan hak kekayaan intelektual dan akses terhadap permodalan.\n\nApa yang membedakan ekonomi kreatif dari sektor manufaktur tradisional menurut wacana?',
    options: [
      'Ekonomi kreatif menggunakan lebih banyak tenaga kerja',
      'Ekonomi kreatif bergantung pada bahan baku fisik yang lebih mahal',
      'Nilai dalam ekonomi kreatif lahir dari ide dan inovasi, bukan bahan baku fisik',
      'Ekonomi kreatif hanya berkembang di kota besar',
      'Ekonomi kreatif tidak membutuhkan modal sama sekali'
    ],
    answer: 2,
    explanation: {
      how: 'Cari kalimat pembanding yang secara eksplisit membedakan ekonomi kreatif dengan sektor manufaktur.',
      why_correct: 'Wacana menyatakan: "Berbeda dari sektor manufaktur tradisional yang bergantung pada bahan baku fisik, nilai dalam ekonomi kreatif lahir dari ide dan inovasi." Jawaban C adalah parafrase langsung dari pernyataan ini.',
      why_wrong: 'A tidak disebutkan sebagai pembeda. B salah — justru manufaktur yang bergantung bahan baku fisik. D bertentangan — wacana menyebut pengrajin pedesaan pun bisa berjualan global. E salah — wacana justru menyebut akses permodalan sebagai tantangan.'
    }
  },

  /* 17 */
  {
    question: 'Bacaan 4 (lihat soal no. 16)\n\nPeran platform digital bagi pelaku ekonomi kreatif lokal menurut wacana adalah...',
    options: [
      'Mempersulit persaingan dengan produk impor',
      'Membuka pasar global tanpa perantara',
      'Menggantikan kebutuhan akan kreativitas dengan algoritma',
      'Meningkatkan biaya produksi bagi pengrajin',
      'Membatasi jangkauan pemasaran hanya untuk konsumen dalam negeri'
    ],
    answer: 1,
    explanation: {
      how: 'Cari kalimat yang membahas peran platform digital dalam wacana.',
      why_correct: 'Wacana menyatakan: "Pertumbuhan platform digital telah membuka pasar global bagi pelaku ekonomi kreatif lokal... tanpa perantara." Jawaban B merangkum ini persis.',
      why_wrong: 'A bertentangan — platform membuka, bukan mempersulit persaingan. C tidak disebutkan dan berlawanan dengan semangat wacana. D tidak disebutkan — wacana justru menyiratkan platform mengurangi biaya (tanpa perantara). E bertentangan; "pasar global" berarti jangkauan internasional.'
    }
  },

  /* 18 */
  {
    question: 'Bacaan 4 (lihat soal no. 16)\n\nTantangan utama yang dihadapi pelaku ekonomi kreatif menurut wacana adalah...',
    options: [
      'Kurangnya bahan baku dan sumber daya alam',
      'Persaingan tidak sehat dari produsen asing',
      'Perlindungan hak kekayaan intelektual dan akses permodalan',
      'Rendahnya minat konsumen terhadap produk kreatif lokal',
      'Keterbatasan infrastruktur teknologi di pedesaan'
    ],
    answer: 2,
    explanation: {
      how: 'Cari kalimat yang secara eksplisit menyebutkan tantangan pelaku ekonomi kreatif.',
      why_correct: 'Wacana menyebut secara langsung: "tantangan utama yang dihadapi adalah perlindungan hak kekayaan intelektual dan akses terhadap permodalan."',
      why_wrong: 'A berkaitan dengan manufaktur, bukan ekonomi kreatif. B tidak disebutkan. D tidak disebutkan. E tidak disebutkan; wacana bahkan mencontohkan pengrajin pedesaan yang sukses melalui platform digital.'
    }
  },

  /* 19 */
  {
    question: 'Bacaan 4 (lihat soal no. 16)\n\nIstilah "kekayaan intelektual" dalam konteks wacana paling tepat merujuk pada...',
    options: [
      'Pengetahuan akademis yang diperoleh dari universitas',
      'Hak atas hasil ciptaan kreatif seperti karya seni, desain, dan inovasi',
      'Kepemilikan aset fisik bernilai tinggi seperti pabrik dan mesin',
      'Kemampuan intelektual individu yang diukur dengan tes IQ',
      'Simpanan uang dan modal yang dimiliki pelaku usaha'
    ],
    answer: 1,
    explanation: {
      how: 'Gunakan konteks wacana. Ekonomi kreatif mengandalkan "kreativitas, bakat, dan kekayaan intelektual" — tiga hal ini berkaitan dengan hasil karya/ciptaan, bukan aset fisik.',
      why_correct: 'Kekayaan intelektual (intellectual property) adalah istilah hukum yang merujuk pada hak atas hasil kreasi pikiran manusia: karya seni, desain, paten, merek dagang, dsb.',
      why_wrong: 'A salah — pengetahuan akademis tidak otomatis menjadi kekayaan intelektual yang dilindungi. C mendeskripsikan aset fisik/kapital. D tentang kecerdasan kognitif. E tentang modal finansial.'
    }
  },

  /* 20 */
  {
    question: 'Bacaan 4 (lihat soal no. 16)\n\nContoh yang diberikan wacana untuk menggambarkan dampak positif platform digital adalah...',
    options: [
      'Perusahaan teknologi yang mengakuisisi usaha kecil',
      'Pengrajin pedesaan yang bisa menjual produknya ke mancanegara',
      'Pemerintah yang mengekspor kuliner tradisional',
      'Desainer fashion yang membuka toko di kota besar',
      'Musisi yang mendapat pelajaran musik online'
    ],
    answer: 1,
    explanation: {
      how: 'Cari kalimat yang memuat contoh konkret dalam wacana.',
      why_correct: 'Wacana menyebut contoh eksplisit: "seorang pengrajin di pedesaan menjual produknya ke mancanegara tanpa perantara" sebagai ilustrasi dampak positif platform digital.',
      why_wrong: 'A, C, D, dan E tidak disebutkan dalam wacana. Hanya contoh pengrajin pedesaan yang muncul secara eksplisit.'
    }
  },

  /* ══════════════════════════════════════════
     WACANA 5 — Polusi Plastik Laut
     ══════════════════════════════════════════ */

  /* 21 */
  {
    question: 'Bacaan 5:\n\nSetiap tahun, diperkirakan 8 juta ton sampah plastik masuk ke lautan dunia, membentuk "benua plastik" yang mengancam ekosistem laut. Plastik tidak terurai secara biologis, melainkan terpecah menjadi partikel kecil yang disebut mikroplastik. Mikroplastik telah ditemukan dalam tubuh ikan, kerang, burung laut, bahkan dalam air minum dan garam dapur yang dikonsumsi manusia. Penelitian terbaru menemukan mikroplastik dalam darah dan jaringan paru-paru manusia, menimbulkan kekhawatiran tentang dampak kesehatan jangka panjang. Negara-negara maju mulai memberlakukan larangan penggunaan plastik sekali pakai, sementara teknologi daur ulang kimia dikembangkan untuk mengurai polimer plastik menjadi bahan bakar. Namun, solusi sejati membutuhkan perubahan paradigma dari "buang dan ganti" menjadi ekonomi sirkular yang meminimalkan limbah.\n\nApa yang dimaksud dengan "mikroplastik" berdasarkan wacana?',
    options: [
      'Plastik khusus yang digunakan dalam industri mikro-elektronik',
      'Partikel kecil yang terbentuk dari plastik yang terpecah, bukan terurai secara biologis',
      'Jenis plastik baru yang ramah lingkungan dan mudah terurai',
      'Limbah plastik yang hanya ditemukan di permukaan laut',
      'Plastik dengan ukuran standar yang digunakan untuk kemasan makanan'
    ],
    answer: 1,
    explanation: {
      how: 'Cari definisi eksplisit dari mikroplastik dalam teks wacana.',
      why_correct: 'Wacana mendefinisikan mikroplastik secara langsung: "Plastik tidak terurai secara biologis, melainkan terpecah menjadi partikel kecil yang disebut mikroplastik."',
      why_wrong: 'A salah — tidak ada kaitan dengan elektronik. C bertentangan — wacana justru menyebut plastik tidak terurai secara biologis. D salah — mikroplastik ditemukan dalam tubuh hewan dan manusia, bukan hanya di permukaan laut. E tidak relevan.'
    }
  },

  /* 22 */
  {
    question: 'Bacaan 5 (lihat soal no. 21)\n\nMana dari pernyataan berikut yang SESUAI dengan isi wacana?',
    options: [
      'Plastik terurai secara biologis dalam waktu 100 tahun',
      'Mikroplastik hanya membahayakan ekosistem laut, tidak manusia',
      'Mikroplastik telah ditemukan dalam darah dan jaringan paru-paru manusia',
      'Semua negara di dunia sudah melarang plastik sekali pakai',
      'Teknologi daur ulang kimia sudah sepenuhnya menyelesaikan masalah polusi plastik'
    ],
    answer: 2,
    explanation: {
      how: 'Periksa satu per satu pernyataan dan bandingkan dengan isi wacana — mana yang didukung teks?',
      why_correct: 'Wacana menyatakan: "Penelitian terbaru menemukan mikroplastik dalam darah dan jaringan paru-paru manusia." Pernyataan C sesuai dengan ini.',
      why_wrong: 'A salah — wacana menyebut plastik tidak terurai secara biologis, bukan 100 tahun. B salah — wacana jelas menyebut dampaknya pada manusia. D salah — hanya "negara-negara maju" yang mulai memberlakukan larangan, bukan semua negara. E salah — wacana menyebut teknologi ini masih "dikembangkan" dan belum menjadi solusi penuh.'
    }
  },

  /* 23 */
  {
    question: 'Bacaan 5 (lihat soal no. 21)\n\nSolusi jangka panjang yang ditekankan penulis untuk mengatasi polusi plastik adalah...',
    options: [
      'Memperbanyak tempat pembuangan sampah di lautan',
      'Mengganti semua plastik dengan logam yang lebih tahan lama',
      'Melarang produksi plastik secara global',
      'Mengubah paradigma ke ekonomi sirkular yang meminimalkan limbah',
      'Mendaur ulang semua plastik yang sudah ada di lautan'
    ],
    answer: 3,
    explanation: {
      how: 'Cari kalimat penutup atau kalimat yang menggunakan kata-kata seperti "solusi sejati" atau "sesungguhnya".',
      why_correct: 'Wacana menutup dengan: "solusi sejati membutuhkan perubahan paradigma dari \'buang dan ganti\' menjadi ekonomi sirkular yang meminimalkan limbah." Jawaban D merangkum ini persis.',
      why_wrong: 'A tidak masuk akal dan bertentangan dengan semangat wacana. B tidak disebutkan. C merupakan langkah yang lebih ekstrem dari yang disebutkan wacana (hanya plastik sekali pakai yang dilarang). E adalah langkah yang ada di wacana (teknologi daur ulang) tapi bukan "solusi sejati" yang ditekankan penulis.'
    }
  },

  /* 24 */
  {
    question: 'Bacaan 5 (lihat soal no. 21)\n\nMenurut wacana, di mana saja mikroplastik telah ditemukan? (Pilih yang PALING LENGKAP sesuai teks)',
    options: [
      'Hanya dalam tubuh ikan dan kerang',
      'Dalam tubuh ikan, kerang, dan burung laut',
      'Dalam tubuh ikan, kerang, burung laut, air minum, dan garam dapur',
      'Dalam tubuh ikan, kerang, burung laut, air minum, garam dapur, darah, dan paru-paru manusia',
      'Hanya dalam air minum dan garam dapur yang dikonsumsi manusia'
    ],
    answer: 3,
    explanation: {
      how: 'Kumpulkan semua lokasi penemuan mikroplastik yang disebutkan dalam wacana secara berurutan.',
      why_correct: 'Wacana menyebut secara berurutan: ikan, kerang, burung laut, air minum, garam dapur (dari kalimat pertama tentang mikroplastik), kemudian darah dan jaringan paru-paru manusia (kalimat berikutnya). Jawaban D paling lengkap.',
      why_wrong: 'A, B, C, dan E hanya mencakup sebagian dari lokasi yang disebutkan wacana, sehingga tidak lengkap.'
    }
  },

  /* 25 */
  {
    question: 'Bacaan 5 (lihat soal no. 21)\n\nIstilah "ekonomi sirkular" dalam wacana paling tepat dipahami sebagai...',
    options: [
      'Sistem ekonomi yang berputar mengikuti siklus pasar saham',
      'Sistem produksi yang meminimalkan limbah dengan mendaur ulang dan menggunakan kembali sumber daya',
      'Ekonomi yang hanya berlaku di negara-negara yang berbentuk kepulauan',
      'Model bisnis berbasis langganan yang berulang setiap bulan',
      'Sistem barter yang digunakan sebelum adanya uang'
    ],
    answer: 1,
    explanation: {
      how: 'Gunakan konteks wacana. Ekonomi sirkular disebutkan sebagai lawan dari "buang dan ganti" — artinya barang tidak dibuang tapi diputar kembali ke siklus produksi.',
      why_correct: 'Ekonomi sirkular adalah model yang bertentangan dengan model linear "buang dan ganti" — ia mendaur ulang, memperbaiki, dan menggunakan kembali sumber daya untuk meminimalkan limbah.',
      why_wrong: 'A salah — tidak ada kaitan dengan pasar saham. C, D, E tidak relevan dengan konteks wacana tentang limbah plastik.'
    }
  },

  /* ══════════════════════════════════════════
     WACANA 6 — Urbanisasi di Indonesia
     ══════════════════════════════════════════ */

  /* 26 */
  {
    question: 'Bacaan 6:\n\nUrbanisasi di Indonesia terus berlangsung dengan laju yang tinggi. Pada tahun 2020, sekitar 56% penduduk Indonesia tinggal di perkotaan, dan angka ini diproyeksikan mencapai 70% pada tahun 2045. Perpindahan penduduk dari desa ke kota umumnya didorong oleh harapan mendapatkan pekerjaan dan akses pendidikan yang lebih baik. Namun, urbanisasi yang tidak terkendali menimbulkan sejumlah masalah: kemacetan, polusi udara, permukiman kumuh, dan tekanan pada infrastruktur kota. Di sisi lain, desa yang ditinggalkan menghadapi kekurangan tenaga produktif. Pemerintah berupaya menyeimbangkan kondisi ini melalui program pembangunan desa, transmigrasi berbasis kesukarelaan, dan pengembangan kota-kota menengah sebagai pusat pertumbuhan alternatif.\n\nApa faktor pendorong utama urbanisasi di Indonesia menurut wacana?',
    options: [
      'Kebijakan pemerintah yang mewajibkan perpindahan ke kota',
      'Bencana alam yang menghancurkan permukiman pedesaan',
      'Harapan mendapatkan pekerjaan dan akses pendidikan yang lebih baik',
      'Meningkatnya harga lahan pertanian di pedesaan',
      'Perkembangan transportasi yang mempermudah perpindahan'
    ],
    answer: 2,
    explanation: {
      how: 'Cari kalimat yang secara eksplisit menyebutkan alasan/faktor perpindahan penduduk desa ke kota.',
      why_correct: 'Wacana menyatakan: "Perpindahan penduduk dari desa ke kota umumnya didorong oleh harapan mendapatkan pekerjaan dan akses pendidikan yang lebih baik."',
      why_wrong: 'A salah — transmigrasi yang ada bersifat sukarela, bukan kewajiban. B, D, dan E tidak disebutkan dalam wacana.'
    }
  },

  /* 27 */
  {
    question: 'Bacaan 6 (lihat soal no. 26)\n\nDampak urbanisasi terhadap desa yang disebutkan dalam wacana adalah...',
    options: [
      'Peningkatan produksi pertanian akibat mekanisasi',
      'Meningkatnya pendapatan warga desa dari kiriman uang kota',
      'Berkurangnya tenaga produktif di desa',
      'Bertambahnya fasilitas pendidikan di pedesaan',
      'Penurunan harga lahan di pedesaan'
    ],
    answer: 2,
    explanation: {
      how: 'Cari kalimat yang membahas kondisi desa sebagai dampak urbanisasi.',
      why_correct: 'Wacana menyebutkan: "desa yang ditinggalkan menghadapi kekurangan tenaga produktif." Jawaban C adalah parafrase langsung dari ini.',
      why_wrong: 'A, B, D, dan E tidak disebutkan dalam wacana. Hanya kekurangan tenaga produktif yang disebut sebagai dampak pada desa.'
    }
  },

  /* 28 */
  {
    question: 'Bacaan 6 (lihat soal no. 26)\n\nProgram pemerintah untuk menyeimbangkan urbanisasi yang disebutkan wacana mencakup...',
    options: [
      'Larangan perpindahan penduduk ke ibu kota',
      'Pembangunan desa, transmigrasi sukarela, dan pengembangan kota menengah',
      'Pemberian subsidi bagi penduduk yang kembali ke desa',
      'Pembatasan izin mendirikan bangunan di kota besar',
      'Program wajib militer untuk membangun wilayah perbatasan'
    ],
    answer: 1,
    explanation: {
      how: 'Cari kalimat yang secara eksplisit menyebutkan upaya/program pemerintah.',
      why_correct: 'Wacana menyebut tiga program: "pembangunan desa, transmigrasi berbasis kesukarelaan, dan pengembangan kota-kota menengah sebagai pusat pertumbuhan alternatif." Jawaban B merangkum ketiganya.',
      why_wrong: 'A, C, D, dan E tidak disebutkan dalam wacana.'
    }
  },

  /* 29 */
  {
    question: 'Bacaan 6 (lihat soal no. 26)\n\nBerdasarkan data dalam wacana, berapa persentase penduduk Indonesia yang diproyeksikan tinggal di perkotaan pada tahun 2045?',
    options: ['56%', '60%', '65%', '70%', '75%'],
    answer: 3,
    explanation: {
      how: 'Cari data numerik dalam wacana yang berhubungan dengan proyeksi tahun 2045.',
      why_correct: 'Wacana menyatakan: "angka ini diproyeksikan mencapai 70% pada tahun 2045." Jawaban D adalah angka yang tepat sesuai wacana.',
      why_wrong: '56% (A) adalah angka tahun 2020, bukan proyeksi 2045. 60%, 65%, dan 75% tidak disebutkan dalam wacana.'
    }
  },

  /* 30 */
  {
    question: 'Bacaan 6 (lihat soal no. 26)\n\nManakah pernyataan yang PALING TEPAT menggambarkan pandangan wacana terhadap urbanisasi?',
    options: [
      'Urbanisasi adalah proses yang sepenuhnya merugikan dan harus dihentikan',
      'Urbanisasi adalah proses alami yang tidak perlu dikelola',
      'Urbanisasi membawa harapan bagi individu namun menimbulkan tekanan pada kota dan desa',
      'Urbanisasi hanya terjadi di negara berkembang seperti Indonesia',
      'Urbanisasi akan berhenti dengan sendirinya jika ekonomi membaik'
    ],
    answer: 2,
    explanation: {
      how: 'Identifikasi sikap penulis dengan melihat bagaimana ia menggambarkan sisi positif dan negatif urbanisasi.',
      why_correct: 'Wacana menggambarkan sisi positif bagi individu (harapan pekerjaan dan pendidikan) sekaligus dampak negatif pada kota (kemacetan, polusi, permukiman kumuh) dan desa (kekurangan tenaga produktif). Jawaban C merangkum ini.',
      why_wrong: 'A terlalu negatif; wacana tidak menyarankan menghentikan urbanisasi. B salah; penulis menyebut perlunya program penyeimbang. D tidak disebutkan. E tidak disebutkan dan tidak logis.'
    }
  },

  /* ══════════════════════════════════════════
     WACANA 7 — Kecerdasan Buatan dalam Pendidikan
     ══════════════════════════════════════════ */

  /* 31 */
  {
    question: 'Bacaan 7:\n\nKecerdasan buatan (AI) mulai merambah dunia pendidikan dengan berbagai inovasi. Sistem pembelajaran adaptif berbasis AI mampu menganalisis gaya belajar dan kecepatan pemahaman setiap siswa, lalu menyesuaikan materi dan tingkat kesulitan secara otomatis. Chatbot AI memungkinkan siswa mendapatkan jawaban atas pertanyaan mereka kapan saja tanpa harus menunggu guru. Di sisi lain, kemunculan alat AI seperti generator teks otomatis menimbulkan kekhawatiran tentang integritas akademik — siswa berpotensi menggunakannya untuk mengerjakan tugas tanpa proses belajar yang sesungguhnya. Para pendidik berpendapat bahwa AI sebaiknya diperlakukan sebagai alat bantu, bukan pengganti proses berpikir. Oleh karena itu, literasi AI — kemampuan memahami dan menggunakan AI secara bijak — menjadi kompetensi penting yang perlu diajarkan di sekolah.\n\nApa manfaat sistem pembelajaran adaptif berbasis AI menurut wacana?',
    options: [
      'Menggantikan guru secara penuh di dalam kelas',
      'Menyesuaikan materi dan tingkat kesulitan sesuai gaya belajar setiap siswa',
      'Memungkinkan siswa lulus tanpa ujian',
      'Mempercepat kurikulum agar siswa selesai lebih cepat',
      'Mengotomatisasi seluruh proses penilaian tugas siswa'
    ],
    answer: 1,
    explanation: {
      how: 'Cari kalimat yang secara eksplisit menjelaskan cara kerja dan manfaat sistem pembelajaran adaptif.',
      why_correct: 'Wacana menyatakan: "Sistem pembelajaran adaptif berbasis AI mampu menganalisis gaya belajar dan kecepatan pemahaman setiap siswa, lalu menyesuaikan materi dan tingkat kesulitan secara otomatis."',
      why_wrong: 'A bertentangan — para pendidik justru menekankan AI sebagai alat bantu, bukan pengganti guru. C, D, dan E tidak disebutkan dalam wacana.'
    }
  },

  /* 32 */
  {
    question: 'Bacaan 7 (lihat soal no. 31)\n\nKekhawatiran utama terkait penggunaan AI di dunia pendidikan yang disebutkan wacana adalah...',
    options: [
      'AI terlalu mahal untuk diadopsi sekolah di negara berkembang',
      'Siswa menjadi ketergantungan pada internet',
      'Generator teks otomatis berpotensi digunakan untuk mengerjakan tugas tanpa belajar',
      'AI tidak mampu memahami bahasa Indonesia dengan baik',
      'Guru kehilangan pekerjaan akibat digantikan chatbot'
    ],
    answer: 2,
    explanation: {
      how: 'Identifikasi kalimat yang membahas risiko atau kekhawatiran tentang AI dalam pendidikan.',
      why_correct: 'Wacana menyebutkan: "kemunculan alat AI seperti generator teks otomatis menimbulkan kekhawatiran tentang integritas akademik — siswa berpotensi menggunakannya untuk mengerjakan tugas tanpa proses belajar yang sesungguhnya."',
      why_wrong: 'A tidak disebutkan. B tidak disebutkan. D tidak disebutkan. E meskipun bisa menjadi kekhawatiran umum, tidak disebutkan dalam wacana ini.'
    }
  },

  /* 33 */
  {
    question: 'Bacaan 7 (lihat soal no. 31)\n\nApa yang dimaksud dengan "literasi AI" dalam konteks wacana?',
    options: [
      'Kemampuan memprogram dan membangun sistem AI',
      'Kemampuan membaca buku tentang kecerdasan buatan',
      'Kemampuan memahami dan menggunakan AI secara bijak',
      'Kemampuan mendeteksi dan memblokir penggunaan AI di sekolah',
      'Pengetahuan tentang sejarah perkembangan kecerdasan buatan'
    ],
    answer: 2,
    explanation: {
      how: 'Cari definisi eksplisit dari "literasi AI" yang diberikan wacana.',
      why_correct: 'Wacana mendefinisikan langsung: "literasi AI — kemampuan memahami dan menggunakan AI secara bijak." Ini adalah definisi harfiah dari teks.',
      why_wrong: 'A lebih kepada kemampuan teknis membangun AI. B salah — literasi bukan hanya membaca buku. D bertentangan — tujuannya adalah penggunaan bijak, bukan pemblokiran. E tentang sejarah, bukan penggunaan.'
    }
  },

  /* 34 */
  {
    question: 'Bacaan 7 (lihat soal no. 31)\n\nMenurut para pendidik yang disebutkan dalam wacana, bagaimana seharusnya AI diperlakukan dalam proses pembelajaran?',
    options: [
      'Sebagai pengganti guru yang lebih efisien',
      'Sebagai materi ujian utama di sekolah',
      'Sebagai alat bantu, bukan pengganti proses berpikir',
      'Sebagai ancaman yang perlu dibatasi penggunaannya',
      'Sebagai kurikulum wajib di semua jenjang pendidikan'
    ],
    answer: 2,
    explanation: {
      how: 'Cari kalimat yang memuat pendapat para pendidik secara eksplisit.',
      why_correct: 'Wacana menyatakan: "Para pendidik berpendapat bahwa AI sebaiknya diperlakukan sebagai alat bantu, bukan pengganti proses berpikir."',
      why_wrong: 'A bertentangan langsung dengan pendapat para pendidik. B tidak disebutkan. D terlalu negatif; pendidik tidak menyarankan pembatasan, melainkan penggunaan bijak. E tidak disebutkan.'
    }
  },

  /* 35 */
  {
    question: 'Bacaan 7 (lihat soal no. 31)\n\nSimpulan yang paling tepat dari keseluruhan wacana tentang AI dalam pendidikan adalah...',
    options: [
      'AI harus segera diterapkan sepenuhnya di semua sekolah tanpa penundaan',
      'AI tidak cocok untuk dunia pendidikan karena lebih banyak mudarat daripada manfaatnya',
      'AI menawarkan potensi besar dalam pendidikan, namun perlu diimbangi dengan literasi AI dan etika penggunaan',
      'Satu-satunya cara memanfaatkan AI di pendidikan adalah melalui chatbot',
      'Pemerintah harus melarang AI untuk mencegah kecurangan akademik'
    ],
    answer: 2,
    explanation: {
      how: 'Simpulan harus mencerminkan keseluruhan isi wacana — manfaat, risiko, dan solusi — tanpa melebih-lebihkan satu sisi.',
      why_correct: 'Wacana menyajikan manfaat AI (pembelajaran adaptif, chatbot), risiko (integritas akademik), dan solusi (literasi AI). Jawaban C merangkum ketiga aspek ini secara berimbang dan akurat.',
      why_wrong: 'A terlalu optimistis dan mengabaikan risiko. B terlalu negatif; wacana jelas mengakui manfaat besar AI. D mempersempit manfaat AI hanya pada chatbot. E terlalu ekstrem dan bertentangan dengan rekomendasi literasi AI dalam wacana.'
    }
  }

];
