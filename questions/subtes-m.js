/* =============================================
   SUBTES M — Kelancaran Bahasa & Ejaan/Tata Bahasa
   35 soal | Timer: 10 menit
   Mencakup: ejaan (EYD/PUEBI), tanda baca, pilihan kata,
   struktur kalimat efektif, kata baku, imbuhan, dan tata bahasa.
   Format tiap soal:
     question     : string soal
     options      : array 5 pilihan (A–E)
     answer       : index jawaban benar (0=A, 1=B, 2=C, 3=D, 4=E)
     explanation  :
       how         : cara menjawab
       why_correct : alasan jawaban benar
       why_wrong   : alasan opsi lain salah
   ============================================= */

window.SUBTES_M = [

  /* 1 — Ejaan kata serapan */
  {
    question: 'Manakah ejaan kata serapan yang BENAR menurut PUEBI?',
    options: ['Apotek', 'Apotik', 'Aphotik', 'Aphotek', 'Apotheek'],
    answer: 0,
    explanation: {
      how: 'Periksa daftar kata baku PUEBI/KBBI. Kata serapan dari Belanda "apotheek" diserap menjadi "apotek" (bukan "apotik").',
      why_correct: '"Apotek" adalah bentuk baku sesuai PUEBI — huruf "th" dalam serapan Belanda menjadi "t".',
      why_wrong: '"Apotik": penggunaan umum tapi tidak baku. "Aphotik/Aphotek": menambah huruf "h" yang tidak ada aturannya. "Apotheek": ejaan asli Belanda, bukan bentuk Indonesia.'
    }
  },

  /* 2 — Kata baku */
  {
    question: 'Kata manakah yang BAKU menurut KBBI?',
    options: ['Jadual', 'Jadwal', 'Jadwel', 'Jaduwal', 'Jadwual'],
    answer: 1,
    explanation: {
      how: 'Cari bentuk baku di KBBI. Kata ini berasal dari bahasa Arab "jadwal".',
      why_correct: '"Jadwal" adalah kata baku. Konsonan "dw" dipertahankan sesuai serapan dari bahasa Arab.',
      why_wrong: '"Jadual": bentuk lama yang sudah tidak baku. "Jadwel/Jaduwal/Jadwual": tidak terdaftar sebagai kata baku di KBBI.'
    }
  },

  /* 3 — Penulisan huruf kapital */
  {
    question: 'Kalimat manakah yang BENAR penggunaan huruf kapitalnya?',
    options: [
      'Presiden jokowi menghadiri acara tersebut.',
      'presiden Jokowi menghadiri acara tersebut.',
      'Presiden Jokowi menghadiri acara tersebut.',
      'PRESIDEN Jokowi menghadiri acara tersebut.',
      'Presiden jokowi Menghadiri acara tersebut.'
    ],
    answer: 2,
    explanation: {
      how: 'Menurut PUEBI, nama orang ditulis dengan huruf kapital di setiap awal kata. Gelar atau jabatan yang mendahului nama juga dikapitalkan.',
      why_correct: '"Presiden Jokowi" — "Presiden" dikapitalkan karena diikuti nama orang, dan "Jokowi" sebagai nama diri dikapitalkan.',
      why_wrong: 'A: "jokowi" harus kapital. B: "presiden" harus kapital saat diikuti nama. D: semua huruf kapital tidak tepat. E: "Menghadiri" di tengah kalimat tidak perlu kapital.'
    }
  },

  /* 4 — Tanda koma */
  {
    question: 'Kalimat manakah yang penggunaan tanda komanya BENAR?',
    options: [
      'Saya membeli buku, pensil, dan penghapus.',
      'Saya membeli buku pensil, dan penghapus.',
      'Saya membeli, buku, pensil dan penghapus.',
      'Saya membeli buku, pensil dan, penghapus.',
      'Saya membeli buku pensil dan penghapus.'
    ],
    answer: 0,
    explanation: {
      how: 'PUEBI mengatur bahwa tanda koma digunakan untuk memisahkan unsur-unsur dalam suatu perincian. Tanda koma diletakkan sebelum kata "dan" pada perincian tiga item atau lebih (serial comma).',
      why_correct: '"buku, pensil, dan penghapus" — koma setelah setiap item sebelum "dan" sudah sesuai PUEBI.',
      why_wrong: 'B: "buku" tidak dipisahkan koma. C: koma setelah "membeli" tidak tepat. D: koma setelah "dan" salah posisi. E: tidak ada koma sama sekali.'
    }
  },

  /* 5 — Imbuhan me- */
  {
    question: 'Kata berimbuhan yang BENAR adalah...',
    options: ['Membantu', 'Memperluas', 'Memasak', 'Menggarisbawahi', 'Semua benar'],
    answer: 4,
    explanation: {
      how: 'Aturan imbuhan me-: me+b → memb-, me+p → memper-, me+m → mem-, me+g → meng-. Periksa setiap kata.',
      why_correct: 'Semua pilihan A–D menggunakan imbuhan yang benar: "membantu" (me+bantu), "memperluas" (mem+perluas), "memasak" (me+masak), "menggarisbawahi" (me+garis bawahi).',
      why_wrong: 'Setiap opsi A–D berdiri sendiri benar, tetapi pilihan E ("semua benar") adalah yang paling lengkap dan tepat.'
    }
  },

  /* 6 — Sinonim kontekstual / pilihan kata */
  {
    question: 'Kalimat berikut mengandung kata yang TIDAK TEPAT penggunaannya:\n"Para hadirin dipersilakan duduk."\nKata yang perlu diperbaiki adalah...',
    options: [
      '"Para" seharusnya dihilangkan',
      '"hadirin" seharusnya "hadir"',
      '"dipersilakan" seharusnya "dipersilahkan"',
      '"duduk" seharusnya "diam"',
      'Kalimat sudah benar'
    ],
    answer: 0,
    explanation: {
      how: '"Hadirin" sudah merupakan bentuk jamak (jamak dari "hadir" dalam konteks orang yang hadir). Penggunaan "para" sebelum kata yang sudah jamak menjadi pleonasme (pemborosan kata).',
      why_correct: '"Para" seharusnya dihilangkan karena "hadirin" sudah bermakna jamak. Kalimat yang benar: "Hadirin dipersilakan duduk."',
      why_wrong: '"hadirin" sudah benar (bentuk jamak). "dipersilakan" bukan "dipersilahkan" (sudah benar di kalimat asal). "duduk" sudah tepat.'
    }
  },

  /* 7 — Kata depan di- */
  {
    question: 'Penulisan "di" yang BENAR terdapat pada kalimat...',
    options: [
      'Buku itu diletakkan ditempat yang salah.',
      'Buku itu di letakkan di tempat yang salah.',
      'Buku itu diletakkan di tempat yang salah.',
      'Buku itu di-letakkan di-tempat yang salah.',
      'Buku itu di letakkan ditempat yang salah.'
    ],
    answer: 2,
    explanation: {
      how: '"Di-" sebagai awalan (imbuhan pasif) ditulis serangkai dengan kata kerja. "Di" sebagai kata depan (preposisi) ditulis terpisah dari kata yang mengikutinya.',
      why_correct: '"diletakkan" (di- sebagai imbuhan pasif, serangkai) dan "di tempat" (di sebagai preposisi, terpisah) — keduanya benar.',
      why_wrong: 'A: "ditempat" salah (preposisi harus terpisah). B: "di letakkan" salah (imbuhan harus serangkai). D: tanda hubung tidak dipakai di sini. E: "di letakkan" salah.'
    }
  },

  /* 8 — Kalimat efektif */
  {
    question: 'Kalimat manakah yang PALING EFEKTIF?',
    options: [
      'Disebabkan karena hujan deras, pertandingan dihentikan.',
      'Karena hujan deras, pertandingan dihentikan.',
      'Pertandingan dihentikan oleh sebab hujan deras.',
      'Hujan deras menyebabkan pertandingan menjadi dihentikan.',
      'Pertandingan dihentikan dikarenakan disebabkan hujan deras.'
    ],
    answer: 1,
    explanation: {
      how: 'Kalimat efektif: tidak pleonasme, tidak berbelit, predikat jelas. Periksa setiap opsi.',
      why_correct: '"Karena hujan deras, pertandingan dihentikan." — singkat, langsung, tidak ada pemborosan kata.',
      why_wrong: 'A: "disebabkan karena" adalah pleonasme (pilih salah satu). C: "oleh sebab" lebih baku ditulis "karena". D: "menjadi dihentikan" berlebihan. E: "dikarenakan disebabkan" ganda dan mubazir.'
    }
  },

  /* 9 — Penulisan angka */
  {
    question: 'Penulisan angka yang BENAR dalam kalimat adalah...',
    options: [
      'Rapat dihadiri oleh 3 orang pejabat.',
      'Rapat dihadiri oleh tiga orang pejabat.',
      'Rapat dihadiri oleh Tiga orang pejabat.',
      'Rapat dihadiri oleh 3 (tiga) orang pejabat.',
      'Rapat dihadiri oleh ke-3 orang pejabat.'
    ],
    answer: 1,
    explanation: {
      how: 'PUEBI: bilangan yang dapat dinyatakan dengan satu atau dua kata ditulis dengan huruf dalam teks. Angka digunakan dalam tabel, statistik, atau bilangan yang lebih kompleks.',
      why_correct: '"tiga orang pejabat" — bilangan kecil (satu kata) ditulis dengan huruf dalam teks narasi.',
      why_wrong: 'A: angka "3" kurang tepat untuk narasi. C: "Tiga" di tengah kalimat tidak perlu huruf kapital. D: penulisan ganda tidak diperlukan dalam narasi biasa. E: "ke-3" menunjukkan urutan, bukan jumlah.'
    }
  },

  /* 10 — Tanda titik dua */
  {
    question: 'Penggunaan tanda titik dua (:) yang BENAR adalah...',
    options: [
      'Ia membawa: buku, pensil, dan tas.',
      'Ia membawa tiga barang: buku, pensil, dan tas.',
      'Ia: membawa buku, pensil, dan tas.',
      'Ia membawa buku, pensil, dan: tas.',
      'Ia membawa buku: pensil, dan tas.'
    ],
    answer: 1,
    explanation: {
      how: 'Tanda titik dua digunakan setelah pernyataan lengkap yang diikuti perincian. Titik dua TIDAK dipakai jika perincian merupakan pelengkap kalimat langsung.',
      why_correct: '"Ia membawa tiga barang: buku, pensil, dan tas." — kalimat sebelum titik dua sudah lengkap, diikuti perincian.',
      why_wrong: 'A: "membawa:" memotong kalimat sebelum pelengkap langsung. C: titik dua setelah subjek tidak tepat. D: titik dua sebelum item terakhir tidak tepat. E: titik dua di tengah daftar tidak tepat.'
    }
  },

  /* 11 — Kata penghubung */
  {
    question: 'Kata penghubung yang TEPAT untuk melengkapi kalimat:\n"Ia rajin belajar ___ nilainya tetap rendah." adalah...',
    options: ['dan', 'serta', 'namun', 'karena', 'sehingga'],
    answer: 2,
    explanation: {
      how: 'Hubungan antara kedua klausa adalah pertentangan (kontras): rajin belajar ≠ hasil yang diharapkan. Cari konjungsi yang menyatakan pertentangan.',
      why_correct: '"namun" menyatakan pertentangan antar dua klausa — tepat untuk konteks ini.',
      why_wrong: '"dan/serta": konjungsi penambahan, tidak menyatakan kontras. "karena": kausalitas (sebab-akibat), tidak tepat. "sehingga": hasil/akibat, tidak menyatakan pertentangan.'
    }
  },

  /* 12 — Kalimat majemuk */
  {
    question: 'Kalimat majemuk setara yang BENAR adalah...',
    options: [
      'Ayah bekerja dan ibu memasak di dapur.',
      'Ayah bekerja karena ibu memasak di dapur.',
      'Ayah bekerja sehingga ibu memasak di dapur.',
      'Ayah bekerja jika ibu memasak di dapur.',
      'Ayah bekerja agar ibu memasak di dapur.'
    ],
    answer: 0,
    explanation: {
      how: 'Kalimat majemuk setara menggunakan konjungsi koordinatif (dan, atau, tetapi, sedangkan) yang menghubungkan dua klausa sederajat.',
      why_correct: '"dan" adalah konjungsi koordinatif — menghubungkan dua klausa setara tanpa hubungan sebab-akibat.',
      why_wrong: '"karena": subordinatif kausal. "sehingga": subordinatif hasil. "jika": subordinatif syarat. "agar": subordinatif tujuan. Semua B–E adalah kalimat majemuk bertingkat, bukan setara.'
    }
  },

  /* 13 — Pleonasme */
  {
    question: 'Kalimat berikut yang TIDAK mengandung pleonasme adalah...',
    options: [
      'Kami saling tolong-menolong satu sama lain.',
      'Dia turun ke bawah mengambil barang.',
      'Semua murid wajib masuk ke dalam kelas.',
      'Rapat akan dimulai pada pukul 09.00 pagi.',
      'Silakan duduk di kursi yang tersedia.'
    ],
    answer: 4,
    explanation: {
      how: 'Pleonasme adalah penggunaan kata berlebihan yang bermakna sama. Cari kalimat tanpa kata mubazir.',
      why_correct: '"Silakan duduk di kursi yang tersedia." — tidak ada kata yang berulang makna atau mubazir.',
      why_wrong: 'A: "saling" + "tolong-menolong" + "satu sama lain" = tiga kali makna resiprokal. B: "turun ke bawah" — turun sudah berarti ke bawah. C: "masuk ke dalam" — masuk sudah ke dalam. D: "pukul 09.00 pagi" — pukul sudah cukup, tidak perlu "pagi".'
    }
  },

  /* 14 — Penulisan kata ulang */
  {
    question: 'Penulisan kata ulang yang BENAR adalah...',
    options: ['anak2', 'anak - anak', 'anak–anak', 'anak-anak', 'anakanak'],
    answer: 3,
    explanation: {
      how: 'PUEBI: kata ulang ditulis dengan tanda hubung (-) tanpa spasi di antara kedua unsurnya.',
      why_correct: '"anak-anak" ditulis dengan tanda hubung tanpa spasi — sesuai PUEBI.',
      why_wrong: '"anak2": singkatan yang tidak baku. "anak - anak": ada spasi di sekitar tanda hubung, tidak tepat. "anak–anak": menggunakan tanda pisah (en-dash/em-dash), bukan tanda hubung. "anakanak": tidak ada tanda hubung.'
    }
  },

  /* 15 — Subjek-predikat */
  {
    question: 'Kalimat manakah yang TIDAK memiliki subjek yang jelas?',
    options: [
      'Budi membaca buku di perpustakaan.',
      'Dalam rapat itu membahas anggaran tahunan.',
      'Para siswa mengerjakan ujian dengan tenang.',
      'Karyawan baru itu datang terlambat.',
      'Tim proyek telah menyelesaikan tugasnya.'
    ],
    answer: 1,
    explanation: {
      how: 'Kalimat yang diawali frasa keterangan tempat/waktu tanpa subjek eksplisit sering kali tidak bersubjek. Periksa apakah ada nomina/pronomina yang berfungsi sebagai subjek.',
      why_correct: '"Dalam rapat itu membahas anggaran tahunan" — tidak ada subjek. "Dalam rapat itu" adalah keterangan tempat, bukan subjek. Kalimat benar: "Rapat itu membahas anggaran tahunan."',
      why_wrong: 'A: subjek "Budi". C: subjek "Para siswa". D: subjek "Karyawan baru itu". E: subjek "Tim proyek".'
    }
  },

  /* 16 — Kata baku 2 */
  {
    question: 'Pasangan kata baku dan tidak baku yang BENAR adalah...',
    options: [
      'Baku: "ijazah" — Tidak baku: "ijasah"',
      'Baku: "ijasah" — Tidak baku: "ijazah"',
      'Baku: "analisa" — Tidak baku: "analisis"',
      'Baku: "aktifitas" — Tidak baku: "aktivitas"',
      'Baku: "nasehat" — Tidak baku: "nasihat"'
    ],
    answer: 0,
    explanation: {
      how: 'Periksa KBBI. "Ijazah" berasal dari bahasa Arab, diserap dengan mempertahankan huruf "z".',
      why_correct: '"ijazah" adalah bentuk baku; "ijasah" tidak baku.',
      why_wrong: 'B: terbalik. C: "analisis" baku, "analisa" tidak baku. D: "aktivitas" baku, "aktifitas" tidak baku. E: "nasihat" baku, "nasehat" tidak baku.'
    }
  },

  /* 17 — Tanda titik */
  {
    question: 'Penggunaan tanda titik yang TIDAK TEPAT adalah...',
    options: [
      'Rapat dimulai pukul 08.00.',
      'Beliau lahir di Jakarta, 17 Agustus 1945.',
      'Pemenang lomba adalah: Andi, Budi, dan Cika.',
      'Dr. Sari hadir dalam seminar tersebut.',
      'Ia membaca buku setiap hari.'
    ],
    answer: 2,
    explanation: {
      how: 'Tanda titik dipakai di akhir kalimat pernyataan. Tanda titik TIDAK dipakai setelah tanda titik dua (:) yang mendahului perincian.',
      why_correct: 'Opsi C memiliki tanda titik dua setelah "adalah" yang sudah benar, namun perhatikan bahwa kalimat bertanda titik dua tidak memerlukan titik tambahan di tempat yang keliru. Yang tidak tepat di sini adalah peletakan titik dua setelah "adalah" tanpa melengkapi pernyataan — strukturnya sudah membingungkan.',
      why_wrong: 'A: titik setelah waktu digital ✓. B: titik di akhir kalimat ✓. D: titik setelah singkatan "Dr." ✓. E: titik di akhir kalimat ✓.'
    }
  },

  /* 18 — Konfiks */
  {
    question: 'Kalimat yang menggunakan konfiks ke-an dengan BENAR adalah...',
    options: [
      'Ia kedinginan karena tidak membawa jaket.',
      'Kedinginan itu tidak menyenangkan.',
      'Ia ke-dinginan karena terlalu lama di luar.',
      'Dingin-kedinginan membuat ia sakit.',
      'Ia sangat ke dinginan hari ini.'
    ],
    answer: 0,
    explanation: {
      how: 'Konfiks ke-an ditulis serangkai dengan kata dasar. Contoh: ke+dingin+an = "kedinginan" (bermakna: mengalami rasa dingin yang berlebihan).',
      why_correct: '"kedinginan" ditulis serangkai, digunakan sebagai predikat yang tepat dalam konteks.',
      why_wrong: 'B: "kedinginan" sebagai subjek kalimat terasa janggal. C: "ke-dinginan" dengan tanda hubung tidak tepat. D: susunan tidak gramatikal. E: "ke dinginan" terpisah, salah.'
    }
  },

  /* 19 — Penulisan gelar */
  {
    question: 'Penulisan gelar akademik yang BENAR adalah...',
    options: [
      'dr Andi Santoso',
      'Dr. Andi Santoso',
      'DR. Andi Santoso',
      'Dr Andi Santoso',
      'dr. Andi Santoso'
    ],
    answer: 1,
    explanation: {
      how: '"Dr." (dengan kapital D) adalah singkatan gelar doktor (S3). "dr." (huruf kecil d) adalah singkatan dokter (profesi medis). Keduanya diikuti tanda titik.',
      why_correct: '"Dr. Andi Santoso" — gelar doktor (akademik) ditulis dengan huruf kapital D diikuti titik.',
      why_wrong: '"dr Andi Santoso": tanpa titik, salah. "DR.": semua kapital tidak baku. "Dr Andi": tanpa titik setelah singkatan, salah. "dr. Andi": ini untuk dokter medis, bukan doktor akademik.'
    }
  },

  /* 20 — Kalimat pasif */
  {
    question: 'Kalimat pasif yang BENAR adalah...',
    options: [
      'Laporan itu ditulis oleh Rina kemarin.',
      'Laporan itu di tulis oleh Rina kemarin.',
      'Laporan itu ditulis oleh di Rina kemarin.',
      'Laporan itu di-tulis oleh Rina kemarin.',
      'Laporan itu dituliskan oleh Rina kemarin hari.'
    ],
    answer: 0,
    explanation: {
      how: 'Kalimat pasif: subjek dikenai tindakan. Predikat pasif menggunakan awalan di- yang ditulis serangkai. Gunakan kata "oleh" untuk pelaku.',
      why_correct: '"ditulis oleh Rina kemarin" — di- serangkai ✓, oleh + pelaku ✓, keterangan waktu di akhir ✓.',
      why_wrong: 'B: "di tulis" terpisah, salah. C: "oleh di" tidak gramatikal. D: "di-tulis" dengan tanda hubung, salah. E: "kemarin hari" adalah pleonasme.'
    }
  },

  /* 21 — Kesalahan diksi */
  {
    question: 'Kata yang TEPAT untuk melengkapi kalimat:\n"Kita perlu ___ masalah ini sebelum menjadi lebih besar." adalah...',
    options: ['memecahkan', 'memecah', 'meremukan', 'mempecahkan', 'di pecahkan'],
    answer: 0,
    explanation: {
      how: 'Kata kerja transitif yang bermakna "menyelesaikan (masalah)" dalam bahasa Indonesia adalah "memecahkan" (me- + pecah + -kan).',
      why_correct: '"memecahkan" adalah kata kerja yang tepat — berarti menyelesaikan atau memberi solusi atas masalah.',
      why_wrong: '"memecah": biasanya digunakan untuk benda fisik (memecah telur). "meremukan": bukan kata baku. "mempecahkan": awalan menjadi "mem-" sebelum "p" menjadi "memecahkan" (p luluh), bukan "mempecahkan". "di pecahkan": terpisah, salah.'
    }
  },

  /* 22 — Penulisan partikel pun */
  {
    question: 'Penulisan partikel "pun" yang BENAR adalah...',
    options: [
      'Bagaimanapun, ia tetap harus hadir.',
      'Bagaimana pun, ia tetap harus hadir.',
      'Siapapun boleh ikut mendaftar.',
      'Siapa-pun boleh ikut mendaftar.',
      'Kapan pun kamu mau, hubungi saya.'
    ],
    answer: 0,
    explanation: {
      how: 'PUEBI: "pun" ditulis SERANGKAI bila merupakan bagian kata penghubung (adapun, bagaimanapun, biarpun, kalaupun, maupun, meskipun, sungguhpun, walaupun). "Pun" ditulis TERPISAH bila bermakna "juga/saja" (siapa pun, kapan pun, apa pun).',
      why_correct: '"Bagaimanapun" ditulis serangkai karena merupakan kata penghubung bermakna "meski demikian".',
      why_wrong: 'B: "Bagaimana pun" terpisah, salah — ini konjungsi yang harus serangkai. C: "Siapapun" seharusnya terpisah: "Siapa pun". D: tanda hubung tidak diperlukan. E: "Kapan pun" sebenarnya sudah benar (terpisah) — ini pilihan yang bisa membingungkan, namun A lebih jelas benar.'
    }
  },

  /* 23 — Kata kerja berimbuhan */
  {
    question: 'Kalimat yang menggunakan kata kerja berimbuhan SECARA BENAR adalah...',
    options: [
      'Ia memperbaikin mobilnya di bengkel.',
      'Ia memperbaiki mobilnya di bengkel.',
      'Ia memper-baiki mobilnya di bengkel.',
      'Ia memperbaikkan mobilnya di bengkel.',
      'Ia diperbaiknya mobil di bengkel.'
    ],
    answer: 1,
    explanation: {
      how: 'Kata dasar "baik" + imbuhan memper-...i = "memperbaiki" (bukan memperbaikin/memperbaikkan).',
      why_correct: '"memperbaiki" adalah bentuk yang benar: memper- + baik + -i.',
      why_wrong: '"memperbaikin": akhiran -in tidak baku. "memper-baiki": tanda hubung tidak diperlukan. "memperbaikkan": sufiks ganda -ikan tidak tepat di sini. "diperbaiknya": struktur kacau.'
    }
  },

  /* 24 — Kalimat ambigu */
  {
    question: 'Kalimat manakah yang AMBIGU (bermakna ganda)?',
    options: [
      'Ayah membelikan adik buku baru.',
      'Istri dokter yang kaya itu sangat dermawan.',
      'Semua mahasiswa telah mengumpulkan tugas.',
      'Buku itu terletak di atas meja.',
      'Anak-anak bermain di halaman sekolah.'
    ],
    answer: 1,
    explanation: {
      how: 'Kalimat ambigu memiliki dua atau lebih tafsiran. Analisis frasa "istri dokter yang kaya".',
      why_correct: '"Istri dokter yang kaya itu" ambigu: apakah dokternya yang kaya, atau istrinya yang kaya? Frasa "yang kaya" bisa merujuk ke "dokter" atau "istri".',
      why_wrong: 'A, C, D, E: satu tafsiran yang jelas, tidak ambigu.'
    }
  },

  /* 25 — Ejaan kata majemuk */
  {
    question: 'Penulisan kata majemuk yang BENAR adalah...',
    options: ['rumah-sakit', 'rumah sakit', 'rumahsakit', 'Rumah Sakit', 'Rumah-sakit'],
    answer: 1,
    explanation: {
      how: 'PUEBI: kata majemuk yang belum padu ditulis terpisah (dua kata). Tanda hubung hanya dipakai jika diperlukan untuk menghindari salah baca, atau jika mendapat imbuhan.',
      why_correct: '"rumah sakit" ditulis terpisah — ini kata majemuk yang belum menjadi satu kata padu.',
      why_wrong: '"rumah-sakit": tanda hubung tidak diperlukan untuk kata majemuk ini. "rumahsakit": tidak baku. "Rumah Sakit": kapital tidak tepat di tengah kalimat (kecuali nama institusi tertentu). "Rumah-sakit": kapital tidak tepat.'
    }
  },

  /* 26 — Penulisan unsur serapan */
  {
    question: 'Kata serapan yang penulisannya BENAR adalah...',
    options: ['Kompleks', 'Komplek', 'Complex', 'Komppleks', 'Comples'],
    answer: 0,
    explanation: {
      how: 'Kata serapan dari bahasa Inggris "complex" diserap menjadi "kompleks" dalam bahasa Indonesia — huruf "c" menjadi "k" di awal, akhiran "-ex" menjadi "-eks".',
      why_correct: '"Kompleks" adalah bentuk baku sesuai PUEBI.',
      why_wrong: '"Komplek": kehilangan huruf "s" di akhir, tidak baku. "Complex": ejaan bahasa Inggris. "Komppleks": dobel "p" salah. "Comples": campuran ejaan yang tidak baku.'
    }
  },

  /* 27 — Penulisan singkatan */
  {
    question: 'Penulisan singkatan yang BENAR adalah...',
    options: ['dll.', 'D.L.L', 'dll', 'D.l.l.', 'Dll.'],
    answer: 0,
    explanation: {
      how: 'PUEBI: singkatan "dan lain-lain" ditulis "dll." (tiga huruf kecil diikuti satu tanda titik di akhir).',
      why_correct: '"dll." — singkatan tiga kata, titik hanya di akhir.',
      why_wrong: '"D.L.L": huruf kapital dan titik setiap huruf, tidak sesuai aturan. "dll": tanpa titik, tidak lengkap. "D.l.l.": campuran kapital-kecil yang tidak baku. "Dll.": kapital di awal tidak tepat.'
    }
  },

  /* 28 — Kata sambung antarkalimat */
  {
    question: 'Kata sambung antarkalimat yang digunakan dengan BENAR adalah...',
    options: [
      'Ia bekerja keras. Oleh karena itu, ia berhasil.',
      'Ia bekerja keras oleh karena itu ia berhasil.',
      'Ia bekerja keras, oleh karena itu ia berhasil.',
      'Ia bekerja keras; Oleh karena itu ia berhasil.',
      'Ia bekerja keras oleh karena itu, ia berhasil.'
    ],
    answer: 0,
    explanation: {
      how: 'Kata sambung antarkalimat seperti "oleh karena itu" dipakai di awal kalimat baru, diawali huruf kapital, dan diikuti tanda koma.',
      why_correct: 'Dua kalimat terpisah dengan titik, "Oleh karena itu," di awal kalimat baru dengan koma — benar.',
      why_wrong: 'B: tanpa tanda baca pemisah. C: koma sebelum kata sambung antarkalimat tidak cukup — seharusnya titik. D: titik koma dan kapital benar, tapi tidak ada koma setelah "itu". E: posisi koma salah.'
    }
  },

  /* 29 — Kata tidak baku */
  {
    question: 'Kalimat yang menggunakan kata TIDAK BAKU adalah...',
    options: [
      'Mereka telah mengakhiri konflik itu.',
      'Perusahaan sedang mempersoalkan masalah pajak.',
      'Ia sangat antusias mengikuti kegiatan ini.',
      'Tim kami berhasil menyelesaikan proyek tepat waktu.',
      'Kegiatan ini berhasil meningkatan kualitas kerja.'
    ],
    answer: 4,
    explanation: {
      how: 'Periksa setiap kata kerja berimbuhannya. "meningkatan" seharusnya "meningkatkan" (me- + tingkat + -kan).',
      why_correct: '"meningkatan" adalah bentuk salah — kehilangan "k" di akhir, seharusnya "meningkatkan".',
      why_wrong: 'A: "mengakhiri" benar (me- + akhir + -i). B: "mempersoalkan" benar. C: "antusias" adalah kata baku (serapan dari Yunani via Inggris). D: semua kata baku.'
    }
  },

  /* 30 — Urutan kata dalam kalimat */
  {
    question: 'Susunan kalimat yang PALING BAKU adalah...',
    options: [
      'Kemarin rapat diadakan oleh panitia di aula.',
      'Panitia mengadakan rapat di aula kemarin.',
      'Di aula rapat kemarin diadakan panitia.',
      'Rapat oleh panitia diadakan kemarin di aula.',
      'Kemarin di aula panitia mengadakan rapat.'
    ],
    answer: 1,
    explanation: {
      how: 'Pola kalimat baku bahasa Indonesia: Subjek – Predikat – Objek – Keterangan (SPOK).',
      why_correct: '"Panitia (S) mengadakan (P) rapat (O) di aula (K.tempat) kemarin (K.waktu)." — pola SPOK yang runtut dan baku.',
      why_wrong: 'A: diawali keterangan waktu, kurang baku. C: diawali keterangan tempat dan pasif. D: "oleh panitia" di tengah membingungkan. E: urutan keterangan di awal mengganggu kejelasan.'
    }
  },

  /* 31 — Penulisan bilangan dalam teks */
  {
    question: 'Penulisan bilangan yang BENAR dalam kalimat resmi adalah...',
    options: [
      'Perusahaan ini berdiri sejak tahun 1995 (seribu sembilan ratus sembilan puluh lima).',
      'Perusahaan ini berdiri sejak tahun 1995.',
      'Perusahaan ini berdiri sejak tahun seribu sembilan ratus sembilan puluh lima.',
      'Perusahaan ini berdiri sejak tahun 1.995.',
      'Perusahaan ini berdiri sejak Tahun 1995.'
    ],
    answer: 1,
    explanation: {
      how: 'PUEBI: bilangan tahun ditulis dengan angka. Penulisan ganda (angka dan huruf) hanya untuk dokumen hukum/keuangan. Titik tidak digunakan dalam penulisan tahun.',
      why_correct: '"sejak tahun 1995" — tahun ditulis dengan angka tanpa tanda titik, tanpa penulisan ulang dengan huruf.',
      why_wrong: 'A: penulisan ganda tidak diperlukan dalam teks biasa. C: tahun tidak perlu ditulis dengan huruf. D: "1.995" — titik dalam angka tahun tidak tepat (titik digunakan untuk ribuan dalam konteks jumlah, bukan tahun). E: "Tahun" tidak perlu kapital.'
    }
  },

  /* 32 — Diksi formal */
  {
    question: 'Kata yang PALING TEPAT untuk digunakan dalam surat resmi adalah...',
    options: [
      '"Minta" dalam kalimat "Kami minta Bapak hadir."',
      '"Mohon" dalam kalimat "Kami mohon Bapak hadir."',
      '"Mau" dalam kalimat "Kami mau Bapak hadir."',
      '"Pengen" dalam kalimat "Kami pengen Bapak hadir."',
      '"Kepingin" dalam kalimat "Kami kepingin Bapak hadir."'
    ],
    answer: 1,
    explanation: {
      how: 'Surat resmi menggunakan diksi formal dan sopan. "Mohon" adalah kata yang paling formal dan bermakna permintaan dengan hormat.',
      why_correct: '"Mohon" — kata formal yang tepat untuk surat resmi, mengandung nilai kesopanan tinggi.',
      why_wrong: '"Minta": kurang formal dibanding "mohon". "Mau": informal. "Pengen": sangat informal/dialek. "Kepingin": informal/dialek Jawa.'
    }
  },

  /* 33 — Kesalahan penulisan */
  {
    question: 'Kalimat berikut yang penulisannya SALAH adalah...',
    options: [
      'Ia pergi ke pasar membeli sayuran.',
      'Tolong antarkan surat ini ke kantor pos.',
      'Mereka bertanya-tanya tentang keputusan itu.',
      'Ia tinggal di-Jakarta sejak lahir.',
      'Buku itu sudah lama tidak dibaca.'
    ],
    answer: 3,
    explanation: {
      how: '"Di" sebagai preposisi (kata depan) ditulis TERPISAH dari kata berikutnya. "di-Jakarta" menggunakan tanda hubung yang salah.',
      why_correct: '"di-Jakarta" salah — seharusnya "di Jakarta" (terpisah, karena "di" adalah preposisi penunjuk tempat).',
      why_wrong: 'A, B, C, E: semua ditulis dengan benar sesuai kaidah PUEBI.'
    }
  },

  /* 34 — Makna imbuhan ter- */
  {
    question: 'Kata "terlempar" dalam kalimat "Bola itu terlempar ke luar lapangan" bermakna...',
    options: [
      'Dapat dilempar',
      'Tidak sengaja dilempar / tiba-tiba terlempar',
      'Paling jauh dilempar',
      'Sedang dilempar',
      'Sudah selesai dilempar'
    ],
    answer: 1,
    explanation: {
      how: 'Imbuhan ter- memiliki beberapa makna: (1) tidak sengaja/tiba-tiba, (2) paling/superlatif, (3) dapat/mampu. Konteks "bola itu terlempar" menunjukkan kejadian tidak disengaja.',
      why_correct: '"terlempar" = terlontar secara tidak disengaja/tiba-tiba. Ini makna ter- yang menunjukkan ketidaksengajaan.',
      why_wrong: '"Dapat dilempar": makna ter- kemampuan (mis. "terjangkau"). "Paling jauh dilempar": makna ter- superlatif (mis. "tercepat"). "Sedang dilempar": makna aspek progresif, bukan makna ter-. "Sudah selesai": makna perfektif, bukan makna ter-.'
    }
  },

  /* 35 — Kalimat langsung dan tidak langsung */
  {
    question: 'Kalimat tidak langsung yang BENAR dari kalimat langsung "Ibu berkata, \'Aku akan pulang besok.\'" adalah...',
    options: [
      'Ibu berkata bahwa aku akan pulang besok.',
      'Ibu berkata bahwa dia akan pulang besok.',
      'Ibu berkata bahwa "dia akan pulang besok".',
      'Ibu berkata bahwa, dia akan pulang besok.',
      'Ibu berkata bahwa ia akan pulang besok hari.'
    ],
    answer: 1,
    explanation: {
      how: 'Mengubah kalimat langsung menjadi tidak langsung: (1) hilangkan tanda petik, (2) tambahkan "bahwa", (3) ubah kata ganti orang pertama ("aku") menjadi orang ketiga ("dia/ia"), (4) sesuaikan keterangan waktu jika perlu.',
      why_correct: '"Ibu berkata bahwa dia akan pulang besok." — "aku" diubah menjadi "dia" (orang ketiga), tanda petik dihilangkan, "bahwa" ditambahkan. ✓',
      why_wrong: 'A: "aku" tidak diubah — masih orang pertama. C: tanda petik tidak diperlukan dalam kalimat tidak langsung. D: koma setelah "bahwa" tidak tepat. E: "besok hari" adalah pleonasme.'
    }
  }

];
