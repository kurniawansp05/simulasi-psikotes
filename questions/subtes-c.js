/* =============================================
   SUBTES C — Logika Penalaran & Silogisme
   35 soal | Timer: 12 menit
   Format tiap soal:
     question     : string soal
     options      : array 5 pilihan (A–E)
     answer       : index jawaban benar (0=A, 1=B, 2=C, 3=D, 4=E)
     explanation  :
       how         : cara menjawab
       why_correct : alasan jawaban benar
       why_wrong   : alasan opsi lain salah
   ============================================= */

window.SUBTES_C = [

  /* 1 */
  {
    question: 'Semua dokter adalah sarjana.\nSebagian sarjana adalah penulis.\nKesimpulan yang tepat adalah...',
    options: [
      'Semua dokter adalah penulis.',
      'Sebagian dokter adalah penulis.',
      'Sebagian penulis adalah dokter.',
      'Sebagian dokter mungkin adalah penulis.',
      'Tidak ada dokter yang bukan penulis.'
    ],
    answer: 3,
    explanation: {
      how: 'Ini silogisme kategorik. Premis 1: Semua dokter ⊆ sarjana. Premis 2: Sebagian sarjana ⊆ penulis. Karena "sebagian sarjana" yang menjadi penulis belum tentu dokter, kita hanya bisa menyimpulkan kemungkinan.',
      why_correct: '"Sebagian dokter mungkin adalah penulis" adalah kesimpulan yang sahih — tidak terlalu kuat dan tidak terlalu lemah. Karena ada irisan antara sarjana dan penulis, sebagian dokter (yang termasuk irisan itu) bisa jadi penulis.',
      why_wrong: 'A: Terlalu kuat — tidak semua dokter dipastikan penulis. B: Terlalu kuat — "sebagian" dokter pasti penulis tidak dijamin. C: Membalik subjek tanpa dasar. E: Menyatakan kepastian negatif yang tidak ada dasar logisnya.'
    }
  },

  /* 2 */
  {
    question: 'Jika hari ini hujan, maka jalanan basah.\nJalanan tidak basah.\nKesimpulan yang tepat adalah...',
    options: [
      'Hari ini hujan.',
      'Hari ini tidak hujan.',
      'Mungkin hari ini hujan.',
      'Jalanan menjadi kering.',
      'Hujan berhenti tadi malam.'
    ],
    answer: 1,
    explanation: {
      how: 'Ini bentuk modus tollens: Jika P maka Q; tidak Q; maka tidak P. P = hari ini hujan, Q = jalanan basah. Karena Q tidak terjadi (jalanan tidak basah), maka P tidak terjadi.',
      why_correct: '"Hari ini tidak hujan" adalah kesimpulan modus tollens yang valid: ¬Q → ¬P.',
      why_wrong: 'A: Bertentangan dengan modus tollens. C: Modus tollens menghasilkan kepastian negatif, bukan kemungkinan. D: Kesimpulan di luar premis. E: Tidak ada informasi tentang waktu hujan berhenti.'
    }
  },

  /* 3 */
  {
    question: 'Semua mamalia berdarah panas.\nSemua paus adalah mamalia.\nKesimpulan yang pasti benar adalah...',
    options: [
      'Semua hewan berdarah panas adalah paus.',
      'Sebagian paus bukan berdarah panas.',
      'Semua paus berdarah panas.',
      'Sebagian mamalia adalah paus.',
      'Paus adalah satu-satunya mamalia.'
    ],
    answer: 2,
    explanation: {
      how: 'Silogisme kategorik bentuk Barbara (AAA-1): Semua M adalah P; Semua S adalah M; maka Semua S adalah P. Semua mamalia berdarah panas (M⊆P); Semua paus mamalia (S⊆M); maka Semua paus berdarah panas (S⊆P).',
      why_correct: '"Semua paus berdarah panas" adalah silogisme valid AAA-1.',
      why_wrong: 'A: Membalik kesimpulan secara tidak sah. B: Bertentangan langsung dengan kesimpulan. D: Mungkin benar secara fakta tapi bukan kesimpulan silogisme ini. E: Klaim eksklusif yang tidak ada di premis.'
    }
  },

  /* 4 */
  {
    question: 'Jika Ani belajar, maka ia lulus ujian.\nAni lulus ujian.\nKesimpulan yang tepat adalah...',
    options: [
      'Ani pasti belajar.',
      'Ani tidak belajar.',
      'Ani mungkin belajar atau ada cara lain.',
      'Ani selalu belajar setiap hari.',
      'Lulus ujian tidak memerlukan belajar.'
    ],
    answer: 2,
    explanation: {
      how: 'Ini fallacy of affirming the consequent: Jika P maka Q; Q terjadi; bukan berarti P pasti terjadi. Ada kemungkinan lain yang membuat Ani lulus selain belajar.',
      why_correct: '"Mungkin belajar atau ada cara lain" benar — kesimpulan yang terlalu kuat tidak sahih karena Q bisa disebabkan oleh hal lain.',
      why_wrong: 'A: Fallacy affirming the consequent — tidak valid secara logika. B: Tidak ada dasar untuk menyimpulkan Ani tidak belajar. D dan E: Klaim berlebihan di luar premis.'
    }
  },

  /* 5 */
  {
    question: 'Semua A adalah B.\nTidak ada B yang C.\nKesimpulan yang tepat adalah...',
    options: [
      'Semua A adalah C.',
      'Sebagian A adalah C.',
      'Tidak ada A yang C.',
      'Semua C adalah A.',
      'Sebagian C adalah A.'
    ],
    answer: 2,
    explanation: {
      how: 'Silogisme: Semua A ⊆ B; B ∩ C = ∅. Karena semua A ada di dalam B, dan B tidak beririsan dengan C, maka A tidak beririsan dengan C.',
      why_correct: '"Tidak ada A yang C" valid: A ⊆ B dan B ∩ C = ∅ → A ∩ C = ∅.',
      why_wrong: 'A dan B: Bertentangan dengan kesimpulan yang valid. D dan E: Membalik subjek tanpa dasar — kita tidak tahu apa-apa tentang C selain C ∩ B = ∅.'
    }
  },

  /* 6 */
  {
    question: 'Perhatikan premis berikut:\n• Semua guru adalah pendidik.\n• Pak Joko adalah guru.\nManakah kesimpulan yang PASTI benar?',
    options: [
      'Pak Joko bukan pendidik.',
      'Semua pendidik adalah guru.',
      'Pak Joko adalah pendidik.',
      'Sebagian pendidik adalah Pak Joko.',
      'Pak Joko adalah guru terbaik.'
    ],
    answer: 2,
    explanation: {
      how: 'Silogisme dasar: Semua guru = pendidik; Pak Joko = guru. Substitusi langsung: Pak Joko adalah pendidik.',
      why_correct: '"Pak Joko adalah pendidik" mengikuti langsung dari kedua premis melalui silogisme kategorik.',
      why_wrong: 'A: Berlawanan dengan kesimpulan. B: Konversi ilegal — "semua guru adalah pendidik" ≠ "semua pendidik adalah guru". D: Tidak dapat disimpulkan dari premis ini. E: Tidak ada informasi kualitas dalam premis.'
    }
  },

  /* 7 */
  {
    question: 'Jika saya makan berlebihan, maka saya sakit perut.\nJika saya sakit perut, maka saya tidak bisa bekerja.\nKesimpulan yang tepat adalah...',
    options: [
      'Jika saya tidak makan berlebihan, saya bisa bekerja.',
      'Jika saya sakit perut, saya makan berlebihan.',
      'Jika saya makan berlebihan, saya tidak bisa bekerja.',
      'Jika saya bisa bekerja, saya tidak sakit perut.',
      'Jika saya tidak bisa bekerja, saya sakit perut.'
    ],
    answer: 2,
    explanation: {
      how: 'Ini silogisme hipotetis (rantai kausalitas): Jika P→Q dan Q→R, maka P→R. P = makan berlebihan, Q = sakit perut, R = tidak bisa bekerja. Maka P→R: Jika makan berlebihan → tidak bisa bekerja.',
      why_correct: '"Jika makan berlebihan, tidak bisa bekerja" adalah silogisme hipotetis valid (P→Q→R → P→R).',
      why_wrong: 'A: Negasi anteseden — tidak valid. B: Membalik P dan Q — tidak valid. D dan E: Kontraposisi parsial — perlu lebih teliti, D adalah kontraposisi dari Q→R (valid) tapi bukan kesimpulan utama yang ditanyakan soal ini.'
    }
  },

  /* 8 */
  {
    question: 'Semua pemain basket tinggi badannya.\nBeberapa atlet adalah pemain basket.\nKesimpulan yang PASTI benar adalah...',
    options: [
      'Semua atlet tinggi badannya.',
      'Beberapa atlet tinggi badannya.',
      'Semua orang tinggi adalah pemain basket.',
      'Tidak ada atlet yang pendek.',
      'Beberapa pemain basket bukan atlet.'
    ],
    answer: 1,
    explanation: {
      how: 'Premis 1: Semua pemain basket (PB) ⊆ tinggi. Premis 2: Sebagian atlet ⊆ PB. Maka: sebagian atlet ⊆ PB ⊆ tinggi. Jadi sebagian atlet tinggi.',
      why_correct: '"Beberapa atlet tinggi badannya" valid: atlet yang juga pemain basket pasti tinggi.',
      why_wrong: 'A: Terlalu kuat — hanya sebagian atlet yang diketahui pemain basket. C: Konversi ilegal. D: Atlet yang bukan pemain basket bisa pendek. E: Premis 2 bilang beberapa atlet adalah pemain basket, bukan sebaliknya, tapi ini tidak bertentangan; tidak cukup dasar untuk E.'
    }
  },

  /* 9 */
  {
    question: 'Tidak ada politisi yang jujur.\nSebagian pemimpin adalah politisi.\nKesimpulan yang tepat adalah...',
    options: [
      'Semua pemimpin tidak jujur.',
      'Semua politisi adalah pemimpin.',
      'Sebagian pemimpin tidak jujur.',
      'Tidak ada pemimpin yang jujur.',
      'Semua pemimpin adalah jujur.'
    ],
    answer: 2,
    explanation: {
      how: 'Premis 1: Politisi ∩ Jujur = ∅. Premis 2: Sebagian pemimpin ⊆ Politisi. Maka: sebagian pemimpin (yang politisi) tidak jujur.',
      why_correct: '"Sebagian pemimpin tidak jujur" valid — bagian pemimpin yang merupakan politisi pasti tidak jujur.',
      why_wrong: 'A dan D: Terlalu kuat — hanya sebagian pemimpin yang politisi. B: Membalik premis 2 — tidak valid. E: Bertentangan langsung dengan premis 1.'
    }
  },

  /* 10 */
  {
    question: 'Jika hari Senin, maka ada upacara.\nHari ini Senin.\nKesimpulan yang tepat adalah...',
    options: [
      'Ada upacara hari ini.',
      'Tidak ada upacara hari ini.',
      'Mungkin ada upacara hari ini.',
      'Upacara diadakan setiap hari.',
      'Besok ada upacara.'
    ],
    answer: 0,
    explanation: {
      how: 'Modus ponens: Jika P maka Q; P terjadi; maka Q terjadi. P = hari ini Senin, Q = ada upacara. Karena P benar, Q pasti benar.',
      why_correct: '"Ada upacara hari ini" adalah hasil modus ponens yang valid.',
      why_wrong: 'B: Bertentangan dengan modus ponens. C: Kepastian ada, bukan "mungkin". D: Premis tidak menyatakan upacara setiap hari. E: Tidak ada informasi tentang hari besok.'
    }
  },

  /* 11 */
  {
    question: 'Semua benda logam menghantarkan listrik.\nTembaga adalah logam.\nBesi adalah logam.\nManakah kesimpulan yang BENAR?',
    options: [
      'Hanya tembaga yang menghantarkan listrik.',
      'Semua benda menghantarkan listrik.',
      'Tembaga dan besi menghantarkan listrik.',
      'Besi tidak menghantarkan listrik.',
      'Sebagian logam tidak menghantarkan listrik.'
    ],
    answer: 2,
    explanation: {
      how: 'Terapkan silogisme ke masing-masing: Semua logam menghantarkan listrik; Tembaga adalah logam → Tembaga menghantarkan listrik. Besi adalah logam → Besi menghantarkan listrik.',
      why_correct: '"Tembaga dan besi menghantarkan listrik" mengikuti langsung dari kedua silogisme.',
      why_wrong: 'A: "Hanya tembaga" adalah klaim eksklusif tanpa dasar. B: Terlalu umum — tidak semua benda disebutkan logam. D: Bertentangan dengan premis. E: Bertentangan dengan "semua logam".'
    }
  },

  /* 12 */
  {
    question: 'Jika nilai ujian ≥ 70, maka siswa lulus.\nDina tidak lulus.\nKesimpulan yang tepat adalah...',
    options: [
      'Dina mendapat nilai 70.',
      'Dina mendapat nilai lebih dari 70.',
      'Dina mendapat nilai kurang dari 70.',
      'Dina tidak mengikuti ujian.',
      'Dina mendapat nilai tepat 70.'
    ],
    answer: 2,
    explanation: {
      how: 'Modus tollens: Jika P maka Q; ¬Q; maka ¬P. P = nilai ≥ 70, Q = lulus. Karena Dina tidak lulus (¬Q), maka nilai Dina < 70 (¬P).',
      why_correct: '"Nilai kurang dari 70" adalah negasi dari "nilai ≥ 70", sesuai modus tollens.',
      why_wrong: 'A dan E: Nilai 70 memenuhi P (nilai ≥ 70), yang akan membuat Dina lulus — bertentangan dengan premis. B: Juga memenuhi P. D: Tidak ada informasi tentang kehadiran ujian.'
    }
  },

  /* 13 */
  {
    question: 'Semua pegawai negeri mendapat tunjangan.\nSebagian guru adalah pegawai negeri.\nKesimpulan yang tepat adalah...',
    options: [
      'Semua guru mendapat tunjangan.',
      'Tidak ada guru yang mendapat tunjangan.',
      'Sebagian guru mendapat tunjangan.',
      'Semua yang mendapat tunjangan adalah guru.',
      'Sebagian guru tidak mendapat tunjangan.'
    ],
    answer: 2,
    explanation: {
      how: 'Premis 1: PN ⊆ Tunjangan. Premis 2: Sebagian Guru ⊆ PN. Maka: sebagian guru ⊆ PN ⊆ Tunjangan. Kesimpulan: sebagian guru mendapat tunjangan.',
      why_correct: '"Sebagian guru mendapat tunjangan" valid — guru yang merupakan PN pasti mendapat tunjangan.',
      why_wrong: 'A: Terlalu kuat — hanya sebagian guru yang PN. B: Bertentangan dengan kesimpulan. D: Konversi ilegal. E: Mungkin benar (guru yang bukan PN), tapi ini tidak bisa disimpulkan dari premis.'
    }
  },

  /* 14 */
  {
    question: 'Semua X adalah Y.\nSemua Y adalah Z.\nBeberapa Z adalah W.\nKesimpulan yang PASTI benar adalah...',
    options: [
      'Semua X adalah W.',
      'Beberapa X adalah W.',
      'Semua X adalah Z.',
      'Semua W adalah X.',
      'Tidak ada X yang W.'
    ],
    answer: 2,
    explanation: {
      how: 'Rantai silogisme: X ⊆ Y ⊆ Z, maka X ⊆ Z (semua X adalah Z). Premis ketiga hanya mengatakan sebagian Z adalah W — tidak ada kepastian apakah bagian Z yang merupakan W adalah bagian yang juga X.',
      why_correct: '"Semua X adalah Z" valid melalui silogisme hipotetis dua langkah: X⊆Y dan Y⊆Z → X⊆Z.',
      why_wrong: 'A dan B: Tidak bisa dipastikan karena "beberapa Z adalah W" bisa jadi tidak mencakup X sama sekali. D: Konversi ilegal. E: Mungkin salah, tapi tidak bisa dipastikan benar atau salah.'
    }
  },

  /* 15 */
  {
    question: 'Tidak semua mahasiswa rajin belajar.\nSemua yang rajin belajar lulus tepat waktu.\nKesimpulan yang tepat adalah...',
    options: [
      'Semua mahasiswa lulus tepat waktu.',
      'Tidak ada mahasiswa yang lulus tepat waktu.',
      'Sebagian mahasiswa lulus tepat waktu.',
      'Semua mahasiswa tidak lulus tepat waktu.',
      'Mahasiswa yang malas pasti tidak lulus.'
    ],
    answer: 2,
    explanation: {
      how: '"Tidak semua mahasiswa rajin" = sebagian mahasiswa rajin. Sebagian mahasiswa rajin ⊆ lulus tepat waktu. Maka sebagian mahasiswa lulus tepat waktu.',
      why_correct: '"Sebagian mahasiswa lulus tepat waktu" valid karena sebagian mahasiswa yang rajin pasti lulus.',
      why_wrong: 'A: Terlalu kuat. B dan D: Bertentangan dengan kesimpulan. E: Mahasiswa malas tidak disebut tidak lulus — premis 2 hanya bicara tentang yang rajin.'
    }
  },

  /* 16 */
  {
    question: 'Semua karyawan PT. Maju mendapat bonus.\nRudi tidak mendapat bonus.\nKesimpulan yang PASTI benar adalah...',
    options: [
      'Rudi adalah karyawan PT. Maju.',
      'Rudi bukan karyawan PT. Maju.',
      'Semua karyawan PT. Maju seperti Rudi.',
      'Bonus hanya untuk PT. Maju.',
      'Rudi mengundurkan diri dari PT. Maju.'
    ],
    answer: 1,
    explanation: {
      how: 'Modus tollens: Jika P maka Q; ¬Q; maka ¬P. P = karyawan PT. Maju, Q = dapat bonus. Rudi tidak dapat bonus → Rudi bukan karyawan PT. Maju.',
      why_correct: '"Rudi bukan karyawan PT. Maju" adalah hasil modus tollens yang valid.',
      why_wrong: 'A: Bertentangan — jika Rudi karyawan PT. Maju, ia pasti dapat bonus. C: Tidak relevan. D: Melampaui premis. E: Spekulasi di luar premis.'
    }
  },

  /* 17 */
  {
    question: 'Di sebuah kota: Semua bank buka hari Senin. Sebagian kantor pemerintah buka hari Senin. Semua kantor pos buka hari Senin.\nManakah pernyataan yang TIDAK bisa disimpulkan?',
    options: [
      'Bank dan kantor pos sama-sama buka hari Senin.',
      'Semua kantor pemerintah buka hari Senin.',
      'Kantor pos buka hari Senin.',
      'Bank buka hari Senin.',
      'Sebagian kantor pemerintah buka hari Senin.'
    ],
    answer: 1,
    explanation: {
      how: 'Periksa setiap pernyataan: A dapat disimpulkan. B — "semua kantor pemerintah buka Senin" sedangkan premis hanya bilang "sebagian" → tidak bisa disimpulkan. C langsung dari premis. D langsung dari premis. E langsung dari premis.',
      why_correct: '"Semua kantor pemerintah buka hari Senin" tidak bisa disimpulkan karena premis hanya menyatakan sebagian.',
      why_wrong: 'A, C, D, E semua bisa disimpulkan langsung atau dikombinasikan dari premis-premis yang ada.'
    }
  },

  /* 18 */
  {
    question: 'Jika Budi pergi ke pasar, maka ia membeli sayur.\nJika Budi membeli sayur, maka istrinya masak.\nBudi tidak pergi ke pasar.\nKesimpulan yang tepat adalah...',
    options: [
      'Istri Budi pasti masak.',
      'Istri Budi pasti tidak masak.',
      'Budi membeli sayur.',
      'Istri Budi mungkin masak atau tidak.',
      'Budi pergi ke warung.'
    ],
    answer: 3,
    explanation: {
      how: 'Jika Budi tidak pergi ke pasar (¬P), modus tollens hanya berlaku dari Q ke P, bukan sebaliknya. Negasi anteseden tidak menghasilkan kesimpulan pasti. Istri bisa masak dengan bahan lain.',
      why_correct: '"Istri Budi mungkin masak atau tidak" benar — kita tidak bisa menyimpulkan apapun tentang istri hanya dari ¬P.',
      why_wrong: 'A: Hanya bisa disimpulkan jika Budi pergi ke pasar (modus ponens). B: Tidak ada kepastian negatif — istri bisa masak dengan cara lain. C: Tidak ada pasar, belum tentu tidak beli sayur di tempat lain... tapi juga tidak bisa dipastikan. D adalah jawaban paling aman.'
    }
  },

  /* 19 */
  {
    question: 'Semua hewan berbisa berbahaya.\nUlar kobra adalah hewan berbisa.\nTawon adalah hewan berbisa.\nManakah kesimpulan yang BENAR?',
    options: [
      'Hanya ular kobra yang berbahaya.',
      'Ular kobra dan tawon berbahaya.',
      'Semua hewan berbahaya.',
      'Tawon lebih berbahaya dari ular kobra.',
      'Hewan berbisa yang tidak berbahaya ada.'
    ],
    answer: 1,
    explanation: {
      how: 'Terapkan silogisme: Hewan berbisa → berbahaya. Ular kobra → hewan berbisa → berbahaya. Tawon → hewan berbisa → berbahaya.',
      why_correct: '"Ular kobra dan tawon berbahaya" mengikuti langsung dari dua silogisme tersebut.',
      why_wrong: 'A: "Hanya ular kobra" adalah klaim eksklusif tanpa dasar. C: Terlalu luas. D: Perbandingan tidak ada di premis. E: Bertentangan dengan premis 1.'
    }
  },

  /* 20 */
  {
    question: 'Dalam sebuah kompetisi:\n• Peserta A lebih tinggi nilainya dari B.\n• Peserta B lebih tinggi nilainya dari C.\n• Peserta C lebih tinggi nilainya dari D.\nManakah urutan dari tertinggi ke terendah?',
    options: [
      'B, A, C, D',
      'A, B, D, C',
      'A, B, C, D',
      'D, C, B, A',
      'A, C, B, D'
    ],
    answer: 2,
    explanation: {
      how: 'Gunakan hubungan transitif: A > B > C > D. Susun dari besar ke kecil.',
      why_correct: 'A, B, C, D adalah urutan yang tepat sesuai rantai A>B>C>D.',
      why_wrong: 'A(B,A,C,D): menempatkan B di atas A, padahal A > B. B(A,B,D,C): menempatkan D di atas C, padahal C > D. D: urutan terbalik. E: C dan B tertukar.'
    }
  },

  /* 21 */
  {
    question: 'Semua roses are flowers.\nSome flowers fade quickly.\nTherefore...',
    options: [
      'All roses fade quickly.',
      'No roses fade quickly.',
      'Some roses fade quickly.',
      'Some roses may or may not fade quickly.',
      'All flowers are roses.'
    ],
    answer: 3,
    explanation: {
      how: 'Silogisme: Semua mawar ⊆ bunga. Sebagian bunga ⊆ cepat layu. "Sebagian bunga" yang layu belum tentu mawar. Hanya bisa disimpulkan "mungkin".',
      why_correct: '"Beberapa mawar mungkin layu atau tidak" adalah kesimpulan yang tepat karena tidak ada kepastian irisan antara mawar dan bagian bunga yang layu.',
      why_wrong: 'A: Terlalu kuat — tidak semua mawar dipastikan layu. B: Terlalu kuat negatif. C: Menyatakan kepastian parsial yang tidak terjamin. E: Konversi ilegal.'
    }
  },

  /* 22 */
  {
    question: 'Lima orang duduk berjajar: P, Q, R, S, T.\n• P duduk di sebelah kanan Q.\n• R duduk di antara P dan S.\n• T duduk di ujung paling kiri.\nSiapa yang duduk di posisi paling kanan?',
    options: ['P', 'Q', 'R', 'S', 'T'],
    answer: 3,
    explanation: {
      how: 'T di ujung kiri (posisi 1). R ada di antara P dan S, artinya urutannya P-R-S atau S-R-P. P di sebelah kanan Q → Q-P. Gabungkan: T, Q, P, R, S. Posisi paling kanan = S.',
      why_correct: 'S di posisi paling kanan (posisi 5) dalam urutan T-Q-P-R-S.',
      why_wrong: 'A(P): P di posisi 3. B(Q): Q di posisi 2. C(R): R di posisi 4. E(T): T di posisi 1 (paling kiri).'
    }
  },

  /* 23 */
  {
    question: 'Setiap produk yang lolos QC diberi stiker hijau.\nProduk X tidak diberi stiker hijau.\nKesimpulan yang tepat adalah...',
    options: [
      'Produk X lolos QC.',
      'Produk X tidak lolos QC.',
      'Stiker hijau diberikan untuk semua produk.',
      'Produk X rusak.',
      'QC tidak memeriksa Produk X.'
    ],
    answer: 1,
    explanation: {
      how: 'Modus tollens: Lolos QC → stiker hijau. Tidak ada stiker hijau → tidak lolos QC.',
      why_correct: '"Produk X tidak lolos QC" adalah hasil modus tollens yang valid.',
      why_wrong: 'A: Bertentangan — jika lolos, pasti ada stiker. C: Bertentangan dengan kasus X. D dan E: Spekulasi melampaui premis.'
    }
  },

  /* 24 */
  {
    question: 'Semua pegawai yang datang tepat waktu mendapat poin.\nSemua yang mendapat poin mendapat hadiah akhir tahun.\nArdi tidak mendapat hadiah akhir tahun.\nKesimpulan yang tepat tentang Ardi...',
    options: [
      'Ardi mendapat poin.',
      'Ardi datang tepat waktu.',
      'Ardi tidak mendapat poin.',
      'Ardi adalah karyawan baru.',
      'Ardi mendapat hukuman.'
    ],
    answer: 2,
    explanation: {
      how: 'Rantai: tepat waktu → poin → hadiah. Ardi tidak mendapat hadiah → modus tollens → Ardi tidak mendapat poin → modus tollens → Ardi tidak datang tepat waktu. Kesimpulan langsung: Ardi tidak mendapat poin.',
      why_correct: '"Ardi tidak mendapat poin" valid: hadiah → poin (kontraposisi: ¬hadiah → ¬poin).',
      why_wrong: 'A dan B: Bertentangan dengan modus tollens. D dan E: Spekulasi yang tidak ada di premis.'
    }
  },

  /* 25 */
  {
    question: 'Semua segitiga sama sisi adalah segitiga sama kaki.\nFigur X adalah segitiga sama sisi.\nKesimpulan yang tepat adalah...',
    options: [
      'Figur X bukan segitiga.',
      'Figur X adalah segitiga sama kaki.',
      'Semua segitiga sama kaki adalah sama sisi.',
      'Figur X memiliki empat sisi.',
      'Figur X tidak memiliki sudut yang sama.'
    ],
    answer: 1,
    explanation: {
      how: 'Silogisme dasar: Semua sama sisi ⊆ sama kaki; X adalah sama sisi; maka X adalah sama kaki.',
      why_correct: '"Figur X adalah segitiga sama kaki" valid melalui silogisme kategorik.',
      why_wrong: 'A: Bertentangan — X jelas segitiga. C: Konversi ilegal (tidak semua sama kaki pasti sama sisi). D dan E: Bertentangan dengan sifat segitiga.'
    }
  },

  /* 26 */
  {
    question: 'Jika P maka Q.\nJika R maka Q.\nQ tidak terjadi.\nManakah kesimpulan yang BENAR?',
    options: [
      'P dan R keduanya terjadi.',
      'P atau R mungkin terjadi.',
      'P tidak terjadi dan R tidak terjadi.',
      'P tidak terjadi atau R tidak terjadi.',
      'P terjadi tetapi R tidak terjadi.'
    ],
    answer: 2,
    explanation: {
      how: 'Modus tollens ganda: (P→Q, ¬Q → ¬P) dan (R→Q, ¬Q → ¬R). Karena Q tidak terjadi, baik P maupun R tidak terjadi.',
      why_correct: '"P tidak terjadi dan R tidak terjadi" adalah hasil dua modus tollens sekaligus.',
      why_wrong: 'A: Bertentangan. B: Modus tollens menghasilkan kepastian, bukan kemungkinan. D: "atau" terlalu lemah — keduanya pasti tidak terjadi. E: Hanya menyebut R tidak terjadi tapi P terjadi, padahal P juga tidak terjadi.'
    }
  },

  /* 27 */
  {
    question: 'Tiga orang: Ali, Bima, Cika, masing-masing menyukai warna berbeda (merah, biru, hijau).\n• Ali tidak suka merah.\n• Bima tidak suka biru.\n• Cika tidak suka hijau.\n• Bima tidak suka hijau.\nSiapa yang suka warna merah?',
    options: ['Ali', 'Bima', 'Cika', 'Ali atau Cika', 'Bima atau Cika'],
    answer: 2,
    explanation: {
      how: 'Bima tidak suka biru dan tidak suka hijau → Bima suka merah. Karena Bima suka merah, Ali dan Cika berbagi biru dan hijau. Ali tidak suka merah (sudah diambil Bima). Cika tidak suka hijau → Cika suka biru. Ali suka hijau.',
      why_correct: 'Bima suka merah karena satu-satunya warna tersisa untuknya (bukan biru, bukan hijau).',
      why_wrong: 'A(Ali): Ali tidak suka merah (premis). C(Cika): Cika suka biru (dari eliminasi). D dan E: Jawaban ganda tidak tepat karena ada kepastian.'
    }
  },

  /* 28 */
  {
    question: 'Semua anggota tim A lebih cepat dari anggota tim B.\nSemua anggota tim B lebih cepat dari anggota tim C.\nSeno adalah anggota tim C.\nKesimpulan yang tepat adalah...',
    options: [
      'Seno lebih cepat dari semua anggota tim A.',
      'Seno lebih cepat dari semua anggota tim B.',
      'Semua anggota tim A dan B lebih cepat dari Seno.',
      'Seno adalah anggota tim A.',
      'Seno lebih cepat dari sebagian anggota tim B.'
    ],
    answer: 2,
    explanation: {
      how: 'Tim A > Tim B > Tim C. Seno ∈ Tim C. Maka semua anggota Tim A lebih cepat dari Seno (A > C) dan semua anggota Tim B lebih cepat dari Seno (B > C).',
      why_correct: '"Semua anggota tim A dan B lebih cepat dari Seno" valid karena A > B > C = Seno.',
      why_wrong: 'A dan B: Membalik arah perbandingan. D: Bertentangan — Seno di Tim C. E: "sebagian" terlalu lemah — semua Tim B lebih cepat.'
    }
  },

  /* 29 */
  {
    question: 'Jika seseorang sakit, ia tidak masuk kerja.\nJika tidak masuk kerja, gaji dipotong.\nTono tidak sakit.\nKesimpulan yang tepat tentang gaji Tono...',
    options: [
      'Gaji Tono pasti dipotong.',
      'Gaji Tono pasti tidak dipotong.',
      'Gaji Tono mungkin dipotong atau tidak.',
      'Tono mendapat bonus.',
      'Tono masuk kerja setiap hari.'
    ],
    answer: 2,
    explanation: {
      how: 'Rantai: sakit → tidak masuk → gaji dipotong. Tono tidak sakit (¬P). Ini negasi anteseden — tidak menghasilkan kesimpulan pasti. Tono mungkin tidak masuk karena alasan lain (cuti, izin, dll.).',
      why_correct: '"Mungkin dipotong atau tidak" benar — ¬P tidak menjamin ¬Q (gaji tidak dipotong).',
      why_wrong: 'A: Hanya jika Tono tidak masuk, tapi tidak masuk bukan karena sakit tidak terbukti. B: Terlalu pasti — ada kemungkinan tidak masuk karena alasan lain. D dan E: Spekulasi melampaui premis.'
    }
  },

  /* 30 */
  {
    question: 'Semua kue manis.\nSebagian kue adalah coklat.\nSemua coklat yang manis disukai anak-anak.\nKesimpulan yang PASTI benar...',
    options: [
      'Semua kue disukai anak-anak.',
      'Sebagian kue coklat disukai anak-anak.',
      'Semua coklat disukai anak-anak.',
      'Tidak ada kue yang tidak disukai anak-anak.',
      'Sebagian kue tidak disukai anak-anak.'
    ],
    answer: 1,
    explanation: {
      how: 'Sebagian kue adalah coklat. Semua kue adalah manis → kue coklat juga manis. Semua coklat yang manis disukai anak-anak → kue coklat (yang manis) disukai anak-anak. Maka sebagian kue (yang coklat) disukai anak-anak.',
      why_correct: '"Sebagian kue coklat disukai anak-anak" valid karena kue coklat ⊆ manis → disukai anak-anak.',
      why_wrong: 'A: Terlalu kuat — hanya sebagian kue (yang coklat) yang terbukti disukai. C: Melampaui premis — tidak semua coklat disebutkan ada di kue. D: Terlalu kuat. E: Mungkin benar tapi tidak bisa disimpulkan dari premis ini.'
    }
  },

  /* 31 */
  {
    question: 'Perhatikan pernyataan berikut:\n"Hanya jika hujan, pertandingan ditunda."\nPertandingan ditunda.\nKesimpulan yang tepat adalah...',
    options: [
      'Pasti hujan.',
      'Tidak hujan.',
      'Mungkin hujan.',
      'Pertandingan tidak jadi ditunda.',
      'Pertandingan dipindah lokasi.'
    ],
    answer: 0,
    explanation: {
      how: '"Hanya jika hujan, pertandingan ditunda" berarti ditunda ↔ hujan (bikonditional) atau lebih tepatnya ditunda → hujan. Jika pertandingan ditunda, maka pasti hujan (kontraposisi dari ¬hujan → ¬ditunda).',
      why_correct: '"Pasti hujan" karena "hanya jika hujan" berarti hujan adalah syarat satu-satunya untuk penundaan.',
      why_wrong: 'B: Bertentangan. C: "Hanya jika" memperkuat kepastian menjadi bikonditional. D: Bertentangan dengan premis kedua. E: Spekulasi.'
    }
  },

  /* 32 */
  {
    question: 'Lima karyawan: A, B, C, D, E mendapat nilai kinerja.\n• A lebih tinggi dari C.\n• B lebih rendah dari D.\n• D lebih tinggi dari A.\n• E lebih rendah dari C.\nUrutan dari nilai tertinggi ke terendah adalah...',
    options: [
      'D, A, C, B, E',
      'D, A, C, E, B',
      'A, D, C, E, B',
      'D, B, A, C, E',
      'D, A, B, C, E'
    ],
    answer: 1,
    explanation: {
      how: 'Hubungan: D > A > C > E. Dan B < D. Posisi B: B lebih rendah dari D tapi tidak tahu terhadap A, C, E. Karena tidak ada info lain, B bisa di bawah D tapi di atas atau di bawah A/C/E. Namun dari opsi yang ada, hanya D>A>C>E yang pasti. B posisinya tidak diketahui terhadap A dan C, tapi pilihan B(D,A,C,E,B) menempatkan B paling bawah — ini memenuhi B<D dan konsisten.',
      why_correct: 'D, A, C, E, B: D>A>C>E (dari premis) dan B di bawah D — posisi B di bawah E adalah satu kemungkinan konsisten dengan semua premis.',
      why_wrong: 'A(D,A,C,B,E): menempatkan B di atas E, mungkin tapi tidak terbukti. C: A di atas D, padahal D > A. D(D,B,A,C,E): B di atas A padahal tidak ada premis tentang B vs A yang mendukung ini. E: sama masalah dengan D.'
    }
  },

  /* 33 */
  {
    question: 'Semua buku pelajaran berguna.\nSebagian yang berguna itu mahal.\nKesimpulan yang tepat adalah...',
    options: [
      'Semua buku pelajaran mahal.',
      'Sebagian buku pelajaran mungkin mahal.',
      'Tidak ada buku pelajaran yang mahal.',
      'Semua yang mahal adalah buku pelajaran.',
      'Buku pelajaran selalu mahal.'
    ],
    answer: 1,
    explanation: {
      how: 'Semua buku pelajaran ⊆ berguna. Sebagian berguna ⊆ mahal. Karena "sebagian yang berguna" yang mahal belum tentu termasuk buku pelajaran, hanya bisa disimpulkan "mungkin".',
      why_correct: '"Sebagian buku pelajaran mungkin mahal" tepat — irisan antara buku pelajaran dan mahal belum pasti ada.',
      why_wrong: 'A dan E: Terlalu kuat — tidak dijamin semua mahal. C: Terlalu kuat negatif. D: Konversi ilegal.'
    }
  },

  /* 34 */
  {
    question: 'Di sebuah lomba lari:\n• Raka lebih cepat dari Doni.\n• Doni lebih lambat dari Eka.\n• Eka lebih cepat dari Raka.\nUrutkan peserta dari TERCEPAT ke TERLAMBAT.',
    options: [
      'Raka, Eka, Doni',
      'Eka, Doni, Raka',
      'Eka, Raka, Doni',
      'Doni, Raka, Eka',
      'Raka, Doni, Eka'
    ],
    answer: 2,
    explanation: {
      how: 'Hubungan: Raka > Doni (Raka lebih cepat). Doni < Eka (Eka lebih cepat dari Doni). Eka > Raka (Eka lebih cepat dari Raka). Maka: Eka > Raka > Doni.',
      why_correct: 'Eka, Raka, Doni adalah urutan tercepat ke terlambat sesuai Eka>Raka>Doni.',
      why_wrong: 'A(Raka,Eka,Doni): menempatkan Raka di atas Eka, padahal Eka>Raka. B(Eka,Doni,Raka): menempatkan Doni di atas Raka, padahal Raka>Doni. D dan E: tidak sesuai rantai Eka>Raka>Doni.'
    }
  },

  /* 35 */
  {
    question: 'Semua pegawai yang jujur dipromosikan.\nSemua yang dipromosikan mendapat kenaikan gaji.\nFarhan tidak mendapat kenaikan gaji.\nKesimpulan yang PASTI benar tentang Farhan...',
    options: [
      'Farhan adalah pegawai jujur.',
      'Farhan dipromosikan.',
      'Farhan tidak dipromosikan.',
      'Farhan akan dipecat.',
      'Farhan adalah pegawai baru.'
    ],
    answer: 2,
    explanation: {
      how: 'Rantai: jujur → promosi → kenaikan gaji. Farhan tidak mendapat kenaikan gaji → modus tollens → Farhan tidak dipromosikan → modus tollens → Farhan tidak (terbukti) jujur. Kesimpulan langsung paling valid: Farhan tidak dipromosikan.',
      why_correct: '"Farhan tidak dipromosikan" valid: ¬kenaikan gaji → ¬promosi (kontraposisi dari promosi → kenaikan gaji).',
      why_wrong: 'A dan B: Bertentangan dengan modus tollens. D dan E: Spekulasi yang tidak ada di premis.'
    }
  }

];
