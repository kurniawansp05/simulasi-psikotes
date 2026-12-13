/* =============================================
   SUBTES H — Penalaran Spasial & Bangun Ruang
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

window.SUBTES_H = [

  /* 1 — Sisi kubus */
  {
    question: 'Sebuah kubus memiliki panjang rusuk 4 cm. Berapakah luas permukaan totalnya?',
    options: ['64 cm²', '80 cm²', '96 cm²', '112 cm²', '128 cm²'],
    answer: 2,
    explanation: {
      how: 'Kubus memiliki 6 sisi yang identik. Luas satu sisi = rusuk² = 4² = 16 cm². Luas total = 6 × 16.',
      why_correct: '6 × 16 = 96 cm².',
      why_wrong: '64 (A): hanya 4 sisi. 80 (B): 5 sisi. 112 (D): 7 sisi. 128 (E): 8 sisi. Kubus punya tepat 6 sisi.'
    }
  },

  /* 2 — Volume balok */
  {
    question: 'Sebuah balok berukuran panjang 10 cm, lebar 5 cm, dan tinggi 3 cm. Berapakah volumenya?',
    options: ['100 cm³', '120 cm³', '150 cm³', '160 cm³', '180 cm³'],
    answer: 2,
    explanation: {
      how: 'Volume balok = panjang × lebar × tinggi = 10 × 5 × 3.',
      why_correct: '10 × 5 × 3 = 150 cm³.',
      why_wrong: '100 (A): 10×5×2. 120 (B): 10×4×3. 160 (D): 10×5×3,2. 180 (E): 10×6×3.'
    }
  },

  /* 3 — Bayangan cermin */
  {
    question: 'Huruf "F" dicerminkan secara vertikal (cermin kiri-kanan). Hasilnya paling mirip dengan...',
    options: ['ꟻ (F terbalik kiri-kanan)', 'F diputar 90° searah jarum jam', 'F diputar 180°', 'F dibalik atas-bawah', 'F tetap sama'],
    answer: 0,
    explanation: {
      how: 'Cerminan vertikal (kiri-kanan) membalik sisi kiri dan kanan. Bagian horizontal F yang mengarah ke kanan akan mengarah ke kiri.',
      why_correct: 'Cerminan kiri-kanan dari F adalah F yang "kakinya" mengarah ke kiri — seperti huruf ꟻ.',
      why_wrong: 'Rotasi 90° mengubah orientasi, bukan mencerminkan. Rotasi 180° membalik atas-bawah sekaligus kiri-kanan. Balik atas-bawah adalah cerminan horizontal (beda arah). F tidak mungkin tetap sama karena tidak simetris.'
    }
  },

  /* 4 — Jumlah rusuk bangun */
  {
    question: 'Berapa jumlah rusuk pada sebuah prisma segitiga?',
    options: ['6', '7', '8', '9', '10'],
    answer: 3,
    explanation: {
      how: 'Prisma segitiga memiliki 2 alas segitiga (masing-masing 3 rusuk) dan 3 rusuk tegak yang menghubungkan kedua alas.',
      why_correct: '(3 rusuk alas bawah) + (3 rusuk alas atas) + (3 rusuk tegak) = 9 rusuk.',
      why_wrong: '6 (A): hanya rusuk alas. 7 (B) dan 8 (C): keliru menghitung rusuk tegak. 10 (E): terlalu banyak (itu jumlah rusuk prisma segiempat).'
    }
  },

  /* 5 — Jaring-jaring kubus */
  {
    question: 'Mana dari konfigurasi 6 persegi berikut yang merupakan jaring-jaring kubus yang VALID?\n\nA: 4 persegi dalam satu baris + 2 persegi di sisi kanan baris ke-2 dan ke-3\nB: 2 baris masing-masing 3 persegi yang bersebelahan (seperti kisi 2×3)\nC: 6 persegi dalam satu baris lurus\nD: 1 baris 4 persegi + 1 persegi di atas ujung kiri + 1 persegi di bawah ujung kanan\nE: 3 persegi di baris atas + 3 persegi di baris bawah tanpa ada yang terhubung',
    options: ['A', 'B', 'C', 'D', 'E'],
    answer: 3,
    explanation: {
      how: 'Jaring-jaring kubus yang valid harus bisa dilipat menjadi kubus tanpa tumpang tindih. Ada 11 jenis jaring kubus yang valid. Jaring berbentuk "T", "L", "十" atau variasi 4-persegi-satu-baris-plus-2 biasanya valid.',
      why_correct: 'D (4 persegi satu baris + 1 di atas ujung kiri + 1 di bawah ujung kanan) adalah pola jaring kubus valid — sering disebut pola "T-memanjang".',
      why_wrong: 'B (kisi 2×3): ketika dilipat, dua sisi akan bertumpang tindih — tidak valid. C (6 dalam satu baris lurus): tidak bisa dilipat menjadi kubus karena dua sisi ujung tidak akan bertemu. E: persegi tidak terhubung, tidak bisa dilipat.'
    }
  },

  /* 6 — Volume tabung */
  {
    question: 'Sebuah tabung memiliki jari-jari alas 7 cm dan tinggi 10 cm. Berapakah volumenya? (π ≈ 22/7)',
    options: ['1.320 cm³', '1.450 cm³', '1.540 cm³', '1.650 cm³', '1.760 cm³'],
    answer: 2,
    explanation: {
      how: 'Volume tabung = π × r² × t = (22/7) × 7² × 10 = (22/7) × 49 × 10.',
      why_correct: '(22/7) × 49 = 22 × 7 = 154. Lalu 154 × 10 = 1.540 cm³.',
      why_wrong: '1.320 (A): menggunakan r=6. 1.450 (B): keliru menghitung. 1.650 (D): menggunakan r=7,5. 1.760 (E): menggunakan π=22/7 tetapi r=8.'
    }
  },

  /* 7 — Bayangan rotasi */
  {
    question: 'Panah yang menunjuk ke ATAS (↑) diputar 90° searah jarum jam. Ke mana panah menunjuk setelah diputar?',
    options: ['Atas', 'Kanan', 'Bawah', 'Kiri', 'Miring 45°'],
    answer: 1,
    explanation: {
      how: 'Rotasi 90° searah jarum jam: Atas → Kanan → Bawah → Kiri → Atas. Jadi Atas + 90° CW = Kanan.',
      why_correct: 'Setelah rotasi 90° searah jarum jam, panah yang semula menunjuk ke atas akan menunjuk ke kanan.',
      why_wrong: 'Bawah (C): rotasi 180°. Kiri (D): rotasi 90° berlawanan jarum jam (atau 270° CW). Atas (A): rotasi 360° (tidak berubah). Miring 45° (E): bukan hasil rotasi 90° tepat.'
    }
  },

  /* 8 — Irisan bangun ruang */
  {
    question: 'Sebuah bola dipotong tepat di tengah menjadi dua bagian sama besar. Bentuk penampang potongannya adalah...',
    options: ['Elips', 'Lingkaran', 'Setengah lingkaran', 'Oval', 'Persegi panjang'],
    answer: 1,
    explanation: {
      how: 'Irisan horizontal tepat di tengah bola memotong bola pada bidang ekuator. Semua titik pada bidang potong berjarak sama dari pusat.',
      why_correct: 'Penampang irisan bola tepat di tengah adalah lingkaran dengan jari-jari sama dengan jari-jari bola.',
      why_wrong: 'Elips (A) dan Oval (D): terjadi jika pemotongan miring, bukan tepat di tengah. Setengah lingkaran (C): ini bentuk setiap potongan, bukan penampang irisannya. Persegi panjang (E): bukan bentuk irisan bola.'
    }
  },

  /* 9 — Sisi segitiga dan bangun datar */
  {
    question: 'Berapa banyak garis diagonal yang dapat ditarik dalam sebuah segi enam beraturan (menghubungkan dua titik sudut yang tidak bersebelahan)?',
    options: ['6', '8', '9', '11', '12'],
    answer: 2,
    explanation: {
      how: 'Jumlah diagonal = n(n-3)/2, di mana n adalah jumlah sisi. Untuk segi enam: n=6, maka 6(6-3)/2 = 6×3/2 = 9.',
      why_correct: '9 diagonal — menggunakan rumus n(n-3)/2 = 6(3)/2 = 9.',
      why_wrong: '6 (A): hanya jumlah sisinya. 8 (B): salah hitung. 11 (D): jumlah diagonal segi delapan (n=5: 5(2)/2=5; n=7: 14). 12 (E): bukan hasil rumus yang benar untuk n=6.'
    }
  },

  /* 10 — Lipatan kertas */
  {
    question: 'Selembar kertas berbentuk persegi dilipat tepat di tengah secara horizontal (atas ke bawah), lalu dilipat lagi tepat di tengah secara vertikal (kiri ke kanan). Berapa lapisan kertas yang terbentuk?',
    options: ['2', '3', '4', '6', '8'],
    answer: 2,
    explanation: {
      how: 'Setiap lipatan menggandakan jumlah lapisan. Mulai 1 lapisan: lipat 1 → 2 lapisan, lipat 2 → 4 lapisan.',
      why_correct: 'Dua kali lipatan = 2² = 4 lapisan.',
      why_wrong: '2 (A): hanya satu kali lipatan. 3 (B): bukan bilangan pangkat 2. 6 (D) dan 8 (E): membutuhkan lebih dari 2 kali lipatan.'
    }
  },

  /* 11 — Pandangan dari atas */
  {
    question: 'Sebuah kerucut diletakkan tegak di meja dengan alas di bawah. Jika dilihat tepat dari ATAS, bentuk yang terlihat adalah...',
    options: ['Segitiga', 'Persegi', 'Lingkaran', 'Setengah lingkaran', 'Trapesium'],
    answer: 2,
    explanation: {
      how: 'Pandangan dari atas (proyeksi vertikal) kerucut yang berdiri tegak dengan alas di bawah akan memperlihatkan alasnya — yaitu lingkaran — dengan titik puncak di tengah.',
      why_correct: 'Dari atas, tampak lingkaran alas dengan titik pusat sebagai ujung puncak. Bentuknya adalah lingkaran.',
      why_wrong: 'Segitiga (A): tampak dari samping, bukan dari atas. Persegi (B): tidak ada sisi lurus pada kerucut. Setengah lingkaran (D): dari atas terlihat lingkaran penuh karena alas yang menghadap ke atas. Trapesium (E): bukan proyeksi kerucut.'
    }
  },

  /* 12 — Kubus bertumpuk */
  {
    question: 'Tiga kubus satuan ditumpuk membentuk menara setinggi 3. Berapa banyak sisi permukaan yang TIDAK terlihat (tersembunyi karena bersentuhan antar kubus)?',
    options: ['2', '3', '4', '6', '8'],
    answer: 2,
    explanation: {
      how: 'Setiap sambungan antar kubus menyembunyikan 2 sisi (satu dari masing-masing kubus). Ada 2 sambungan pada 3 kubus bertumpuk.',
      why_correct: '2 sambungan × 2 sisi per sambungan = 4 sisi tersembunyi.',
      why_wrong: '2 (A): hanya menghitung 1 sambungan. 3 (B): setengah dari total sambungan. 6 (D): menghitung alas bawah juga. 8 (E): terlalu banyak.'
    }
  },

  /* 13 — Luas segitiga */
  {
    question: 'Sebuah segitiga siku-siku memiliki alas 8 cm dan tinggi 6 cm. Berapakah luasnya?',
    options: ['20 cm²', '24 cm²', '28 cm²', '30 cm²', '48 cm²'],
    answer: 1,
    explanation: {
      how: 'Luas segitiga = ½ × alas × tinggi = ½ × 8 × 6.',
      why_correct: '½ × 8 × 6 = ½ × 48 = 24 cm².',
      why_wrong: '20 (A): ½ × 8 × 5. 28 (C): ½ × 8 × 7. 30 (D): ½ × 10 × 6. 48 (E): lupa dibagi 2 (tidak dikalikan ½).'
    }
  },

  /* 14 — Rotasi benda 3D */
  {
    question: 'Sebuah huruf "L" (kapital) diputar 180° di tempat (rotasi setengah putaran). Hasilnya paling menyerupai...',
    options: ['L', 'Γ (L terbalik kiri-kanan)', '⌐ (L terbalik atas-bawah)', '∟ (L cermin)', 'J'],
    answer: 2,
    explanation: {
      how: 'Rotasi 180° setara dengan membalik benda sekaligus secara horizontal dan vertikal. Kaki L yang di bawah akan ke atas, dan sisi yang ke kanan akan ke kiri.',
      why_correct: 'Rotasi 180° dari L menghasilkan bentuk "⌐" — kaki pendek ada di kiri atas, bukan di kanan bawah.',
      why_wrong: 'L (A): tidak ada perubahan. Γ (B): hanya cerminan kiri-kanan (rotasi 0° + flip). ∟ (D): hanya cerminan atas-bawah. J (E): bentuk berbeda, bukan hasil rotasi L.'
    }
  },

  /* 15 — Sudut dalam poligon */
  {
    question: 'Berapa besar jumlah seluruh sudut dalam sebuah segi lima (pentagon) beraturan?',
    options: ['360°', '450°', '480°', '540°', '600°'],
    answer: 3,
    explanation: {
      how: 'Jumlah sudut dalam poligon = (n-2) × 180°, di mana n adalah jumlah sisi. Untuk segi lima: (5-2) × 180° = 3 × 180°.',
      why_correct: '3 × 180° = 540°.',
      why_wrong: '360° (A): jumlah sudut luar poligon mana pun, bukan sudut dalam. 450° (B): (4-2+1)×180°, salah. 480° (C): keliru. 600° (E): (5+1)×100, salah.'
    }
  },

  /* 16 — Bayangan bangun */
  {
    question: 'Sebuah silinder berdiri tegak. Jika dilihat dari SAMPING (proyeksi horizontal), bentuk yang terlihat adalah...',
    options: ['Lingkaran', 'Elips', 'Persegi', 'Persegi panjang', 'Trapesium'],
    answer: 3,
    explanation: {
      how: 'Pandangan dari samping silinder tegak memperlihatkan kedua sisi dinding dan dua bidang alas/tutup sebagai garis lurus.',
      why_correct: 'Dari samping, silinder tegak terlihat seperti persegi panjang — tinggi silinder menjadi panjang, diameter menjadi lebar.',
      why_wrong: 'Lingkaran (A): tampak dari atas atau bawah. Elips (B): tampak dari sudut miring. Persegi (C): hanya jika tinggi = diameter. Trapesium (E): bukan bentuk proyeksi silinder tegak.'
    }
  },

  /* 17 — Potongan kubus */
  {
    question: 'Sebuah kubus dipotong sejajar salah satu sisinya, tepat di tengah. Bentuk penampang potongannya adalah...',
    options: ['Segitiga', 'Lingkaran', 'Persegi', 'Persegi panjang', 'Trapesium'],
    answer: 2,
    explanation: {
      how: 'Potongan sejajar sisi kubus akan menghasilkan penampang yang sama dengan bentuk sisinya.',
      why_correct: 'Karena sisi kubus berbentuk persegi, irisan sejajar sisi menghasilkan penampang berbentuk persegi.',
      why_wrong: 'Segitiga (A): hasil irisan diagonal sudut ke sudut. Lingkaran (B): tidak ada lengkungan pada kubus. Persegi panjang (D): terjadi pada balok (bukan kubus) atau irisan non-sejajar. Trapesium (E): irisan miring tertentu.'
    }
  },

  /* 18 — Hitungan kubus dari gambar */
  {
    question: 'Sebuah bangunan tersusun dari kubus-kubus satuan. Lapisan bawah membentuk susunan 3×3, lapisan tengah 2×2, dan lapisan atas 1×1. Berapa total kubus satuan yang digunakan?',
    options: ['9', '12', '14', '16', '18'],
    answer: 2,
    explanation: {
      how: 'Hitung kubus per lapisan: lapisan bawah 3×3=9, lapisan tengah 2×2=4, lapisan atas 1×1=1. Jumlahkan semua.',
      why_correct: '9 + 4 + 1 = 14 kubus satuan.',
      why_wrong: '9 (A): hanya lapisan bawah. 12 (B): 9+3 atau salah hitung lapisan. 16 (D): 9+4+3. 18 (E): 9+6+3.'
    }
  },

  /* 19 — Simetri lipat */
  {
    question: 'Berapa sumbu simetri yang dimiliki oleh sebuah persegi panjang (bukan persegi)?',
    options: ['0', '1', '2', '4', '8'],
    answer: 2,
    explanation: {
      how: 'Sumbu simetri adalah garis yang membagi bangun menjadi dua bagian yang saling cermin. Persegi panjang (panjang ≠ lebar) hanya memiliki sumbu horizontal (tengah) dan vertikal (tengah), tidak bisa diagonal.',
      why_correct: 'Persegi panjang punya 2 sumbu simetri: satu horizontal (memotong di tengah sisi panjang) dan satu vertikal (memotong di tengah sisi pendek).',
      why_wrong: '0 (A): ada sumbu simetri. 1 (B): melewatkan satu sumbu. 4 (D): ini milik persegi (tambah 2 diagonal). 8 (E): terlalu banyak.'
    }
  },

  /* 20 — Luas permukaan bola */
  {
    question: 'Sebuah bola memiliki jari-jari 7 cm. Berapakah luas permukaannya? (π ≈ 22/7)',
    options: ['484 cm²', '616 cm²', '704 cm²', '784 cm²', '1.232 cm²'],
    answer: 1,
    explanation: {
      how: 'Luas permukaan bola = 4πr² = 4 × (22/7) × 7² = 4 × (22/7) × 49.',
      why_correct: '4 × (22/7) × 49 = 4 × 22 × 7 = 4 × 154 = 616 cm².',
      why_wrong: '484 (A): 4 × (22/7) × 49 − koreksi salah. 704 (C): menggunakan π≈3,2. 784 (D): 4 × 196 (lupa π). 1.232 (E): keliru menggunakan rumus volume.'
    }
  },

  /* 21 — Jumlah titik sudut */
  {
    question: 'Berapa jumlah titik sudut (vertex) pada sebuah limas segi empat?',
    options: ['4', '5', '6', '7', '8'],
    answer: 1,
    explanation: {
      how: 'Limas segi empat memiliki satu alas berbentuk persegi (4 titik sudut) + 1 titik puncak.',
      why_correct: '4 (alas) + 1 (puncak) = 5 titik sudut.',
      why_wrong: '4 (A): hanya alas, lupa puncak. 6 (C): ini titik sudut prisma segitiga. 7 (D): terlalu banyak. 8 (E): titik sudut kubus.'
    }
  },

  /* 22 — Transformasi gabungan */
  {
    question: 'Titik A berada di koordinat (3, 2). Jika titik A dicerminkan terhadap sumbu-Y, koordinat barunya adalah...',
    options: ['(3, −2)', '(−3, 2)', '(−3, −2)', '(2, 3)', '(−2, −3)'],
    answer: 1,
    explanation: {
      how: 'Cerminan terhadap sumbu-Y: nilai x berubah tanda (negatif), nilai y tetap. (x, y) → (−x, y).',
      why_correct: '(3, 2) dicerminkan terhadap sumbu-Y → (−3, 2).',
      why_wrong: '(3, −2) (A): ini cerminan terhadap sumbu-X, bukan Y. (−3, −2) (C): cerminan terhadap titik asal. (2, 3) (D): pertukaran koordinat. (−2, −3) (E): rotasi 90°.'
    }
  },

  /* 23 — Proyeksi 3D ke 2D */
  {
    question: 'Sebuah piramida (limas segi empat) dilihat dari ATAS. Proyeksinya paling menyerupai...',
    options: [
      'Segitiga dengan titik di tengah',
      'Persegi dengan dua garis diagonal dari sudut ke sudut',
      'Lingkaran dengan titik di tengah',
      'Persegi panjang dengan satu garis diagonal',
      'Segi enam beraturan'
    ],
    answer: 1,
    explanation: {
      how: 'Pandangan dari atas piramida memperlihatkan alas (persegi) dan empat rusuk miring yang menuju puncak di tengah.',
      why_correct: 'Dari atas, tampak persegi (alas) dengan 4 garis yang bertemu di satu titik pusat (proyeksi 4 rusuk miring). Ini terlihat seperti persegi dengan dua diagonal.',
      why_wrong: 'Segitiga (A): pandangan dari samping. Lingkaran (C): pandangan atas kerucut atau bola. Persegi panjang dengan satu diagonal (D): tidak tepat — semua 4 rusuk terlihat. Segi enam (E): bukan bentuk proyeksi piramida segi empat.'
    }
  },

  /* 24 — Bangun dari irisan */
  {
    question: 'Sebuah tabung dipotong miring (bukan sejajar alas). Bentuk penampang irisannya adalah...',
    options: ['Lingkaran', 'Persegi panjang', 'Elips', 'Parabola', 'Trapesium'],
    answer: 2,
    explanation: {
      how: 'Irisan miring pada silinder/tabung menghasilkan kurva irisan kerucut. Irisan miring yang tidak memotong alas menghasilkan elips.',
      why_correct: 'Irisan miring tabung menghasilkan elips — lingkaran yang "tertarik" ke arah kemiringan potongan.',
      why_wrong: 'Lingkaran (A): irisan sejajar alas (tidak miring). Persegi panjang (B): irisan sepanjang sumbu tabung. Parabola (D): irisan pada kerucut, bukan tabung. Trapesium (E): bukan irisan tabung.'
    }
  },

  /* 25 — Lipatan dan lubang */
  {
    question: 'Selembar kertas persegi dilipat sekali di tengah (kiri ke kanan), kemudian dilubangi tepat di tengah. Ketika kertas dibuka, berapa lubang yang ada?',
    options: ['1', '2', '3', '4', '8'],
    answer: 1,
    explanation: {
      how: 'Kertas dilipat sekali: ada 2 lapisan. Melubangi 1 titik menembus kedua lapisan. Ketika dibuka, ada 2 lubang — satu di tiap sisi dari garis lipatan.',
      why_correct: '2 lubang — satu di sisi kiri dan satu di sisi kanan, simetris terhadap garis lipatan tengah.',
      why_wrong: '1 (A): hanya jika kertas tidak dilipat. 3 (C) dan 4 (D): membutuhkan lebih dari satu lipatan atau lebih dari satu lubang. 8 (E): 3 kali lipatan.'
    }
  },

  /* 26 — Volume limas */
  {
    question: 'Sebuah limas segi empat memiliki alas 6 cm × 6 cm dan tinggi 9 cm. Berapakah volumenya?',
    options: ['54 cm³', '72 cm³', '96 cm³', '108 cm³', '216 cm³'],
    answer: 3,
    explanation: {
      how: 'Volume limas = ⅓ × luas alas × tinggi = ⅓ × (6×6) × 9 = ⅓ × 36 × 9.',
      why_correct: '⅓ × 36 × 9 = ⅓ × 324 = 108 cm³.',
      why_wrong: '54 (A): ⅓ × 36 × 4,5. 72 (B): ⅓ × 36 × 6. 96 (C): keliru. 216 (E): 36 × 6 (lupa ⅓).'
    }
  },

  /* 27 — Pola kubus warna */
  {
    question: 'Sebuah kubus besar 3×3×3 dicat seluruh permukaannya lalu dipotong menjadi 27 kubus kecil. Berapa kubus kecil yang memiliki tepat 2 sisi yang dicat?',
    options: ['6', '8', '12', '18', '24'],
    answer: 2,
    explanation: {
      how: 'Kubus kecil yang memiliki tepat 2 sisi dicat adalah kubus yang berada di RUSUK (bukan di sudut, bukan di tengah sisi). Kubus 3×3×3 memiliki 12 rusuk. Setiap rusuk memuat 1 kubus yang bukan sudut (3-2=1).',
      why_correct: '12 rusuk × 1 kubus per rusuk = 12 kubus dengan tepat 2 sisi dicat.',
      why_wrong: '6 (A): jumlah sisi kubus besar. 8 (B): kubus di SUDUT (3 sisi dicat). 18 (D): terlalu banyak. 24 (E): hampir semua kubus kecuali yang di tengah.'
    }
  },

  /* 28 — Terjemahan koordinat */
  {
    question: 'Sebuah bangun datar digeser (translasi) sejauh 4 satuan ke kanan dan 3 satuan ke bawah. Jika salah satu titik sudutnya semula di (1, 5), koordinat barunya adalah...',
    options: ['(5, 2)', '(5, 8)', '(−3, 2)', '(5, −2)', '(−3, 8)'],
    answer: 0,
    explanation: {
      how: 'Translasi: tambahkan nilai pergeseran ke koordinat. 4 ke kanan berarti x+4; 3 ke bawah berarti y−3. (1+4, 5−3).',
      why_correct: '(1+4, 5−3) = (5, 2).',
      why_wrong: '(5, 8) (B): y+3 bukan y−3. (−3, 2) (C): x−4 bukan x+4. (5, −2) (D): 5−3=2 bukan −2. (−3, 8) (E): kedua nilai salah.'
    }
  },

  /* 29 — Bangun ruang dari penggabungan */
  {
    question: 'Jika sebuah setengah bola (hemisphere) diletakkan di atas sebuah silinder dengan diameter yang sama, bangun gabungan ini disebut...',
    options: ['Kapsul', 'Ovoid', 'Toroid', 'Parabola', 'Elipsoid'],
    answer: 0,
    explanation: {
      how: 'Gabungan silinder + setengah bola di atas (dan bisa juga di bawah) membentuk bentuk seperti kapsul obat — dua ujung membulat dengan bagian tengah silindris.',
      why_correct: 'Kapsul adalah istilah yang digunakan untuk bangun gabungan silinder + satu atau dua setengah bola di ujungnya.',
      why_wrong: 'Ovoid (B): bentuk seperti telur (asimetris). Toroid (C): bentuk donat. Parabola (D): kurva 2D, bukan bangun 3D. Elipsoid (E): seperti bola yang memanjang di satu sumbu.'
    }
  },

  /* 30 — Sudut pandang isometri */
  {
    question: 'Susunan kubus satuan dilihat dari perspektif isometri terlihat seperti tangga 3 anak tangga (1-2-3 kubus dari kanan ke kiri). Berapa total kubus yang digunakan?',
    options: ['3', '4', '5', '6', '7'],
    answer: 3,
    explanation: {
      how: 'Tangga 3 anak dengan tinggi 1, 2, 3: kolom kanan = 1 kubus, kolom tengah = 2 kubus, kolom kiri = 3 kubus.',
      why_correct: '1 + 2 + 3 = 6 kubus satuan.',
      why_wrong: '3 (A): hanya menghitung 1 kubus per kolom. 4 (B): 1+1+2. 5 (C): 1+2+2. 7 (D): 1+2+4.'
    }
  },

  /* 31 — Rusuk prisma */
  {
    question: 'Sebuah prisma segi enam memiliki berapa rusuk?',
    options: ['12', '14', '16', '18', '20'],
    answer: 3,
    explanation: {
      how: 'Prisma segi-n memiliki 3n rusuk: n rusuk alas bawah + n rusuk alas atas + n rusuk tegak. Untuk n=6: 6+6+6=18.',
      why_correct: '3 × 6 = 18 rusuk.',
      why_wrong: '12 (A): 2n=12, hanya menghitung dua alas. 14 (B): keliru. 16 (C): 2×6+4. 20 (E): 2n+n+2, salah formula.'
    }
  },

  /* 32 — Luas trapesium */
  {
    question: 'Sebuah trapesium memiliki sisi sejajar 8 cm dan 12 cm, serta tinggi 5 cm. Berapakah luasnya?',
    options: ['40 cm²', '45 cm²', '50 cm²', '55 cm²', '60 cm²'],
    answer: 2,
    explanation: {
      how: 'Luas trapesium = ½ × (sisi sejajar 1 + sisi sejajar 2) × tinggi = ½ × (8+12) × 5.',
      why_correct: '½ × 20 × 5 = ½ × 100 = 50 cm².',
      why_wrong: '40 (A): ½ × 16 × 5. 45 (B): ½ × (8+10) × 5. 55 (D): ½ × 22 × 5. 60 (E): (8+12)/2 × 6.'
    }
  },

  /* 33 — Bayangan cermin diagonal */
  {
    question: 'Titik P berada di koordinat (4, 1). Jika P dicerminkan terhadap garis y = x, koordinat bayangannya adalah...',
    options: ['(1, 4)', '(−4, 1)', '(4, −1)', '(−1, −4)', '(−4, −1)'],
    answer: 0,
    explanation: {
      how: 'Cerminan terhadap garis y=x: koordinat x dan y ditukar. (x, y) → (y, x).',
      why_correct: '(4, 1) dicerminkan terhadap y=x → (1, 4).',
      why_wrong: '(−4, 1) (B): cerminan terhadap sumbu-Y. (4, −1) (C): cerminan terhadap sumbu-X. (−1, −4) (D): pertukaran + pembalikan tanda. (−4, −1) (E): cerminan terhadap titik asal.'
    }
  },

  /* 34 — Bidang diagonal */
  {
    question: 'Berapa bidang diagonal yang dapat dibentuk dalam sebuah kubus?',
    options: ['2', '4', '6', '8', '12'],
    answer: 2,
    explanation: {
      how: 'Bidang diagonal kubus adalah bidang yang memotong kubus melalui dua rusuk yang berhadapan dan tidak sebidang. Kubus memiliki 6 bidang diagonal.',
      why_correct: 'Kubus memiliki 6 bidang diagonal — masing-masing memuat 4 titik sudut (diagonal-diagonal sisi yang berhadapan).',
      why_wrong: '2 (A): hanya menghitung bidang diagonal satu arah. 4 (B): setengah dari total. 8 (D): jumlah diagonal ruang dan bidang digabung. 12 (E): jumlah rusuk kubus.'
    }
  },

  /* 35 — Rotasi bangun komposit */
  {
    question: 'Sebuah huruf "S" diputar 180°. Hasilnya paling menyerupai...',
    options: [
      'Huruf S yang sama',
      'Huruf Z',
      'Huruf S terbalik atas-bawah',
      'Huruf 2',
      'Huruf 8'
    ],
    answer: 0,
    explanation: {
      how: 'Rotasi 180° memutar benda setengah putaran penuh. Periksa apakah huruf S memiliki simetri rotasi 180°.',
      why_correct: 'Huruf S memiliki simetri rotasi ordo 2 — ia tampak sama setelah diputar 180°. Ini karena lengkungan atas S menjadi lengkungan bawah dan sebaliknya, menghasilkan bentuk S yang identik.',
      why_wrong: 'Z (B): S diputar 90°, bukan 180°. S terbalik atas-bawah (C): ini cerminan, bukan rotasi — keduanya berbeda untuk huruf asimetris (namun S memang simetri rotasi). Angka 2 (D) dan 8 (E): bukan hasil rotasi S.'
    }
  }

];
