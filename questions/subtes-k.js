/* =============================================
   SUBTES K — Interpretasi Data & Tabel/Grafik
   35 soal | Timer: 14 menit
   Data disajikan dalam teks deskriptif yang menggambarkan
   tabel atau grafik secara eksplisit.
   Format tiap soal:
     question     : string soal (berisi deskripsi data + pertanyaan)
     options      : array 5 pilihan (A–E)
     answer       : index jawaban benar (0=A, 1=B, 2=C, 3=D, 4=E)
     explanation  :
       how         : cara menjawab
       why_correct : alasan jawaban benar
       why_wrong   : alasan opsi lain salah
   ============================================= */

window.SUBTES_K = [

  /* ══════════════════════════════════════════
     DATA SET 1 — Penjualan Toko Buku
     Jan:120 | Feb:95 | Mar:140 | Apr:110 | Mei:160 | Jun:130
     ══════════════════════════════════════════ */

  /* 1 */
  {
    question: 'Tabel berikut menunjukkan penjualan buku (unit) di sebuah toko selama 6 bulan:\n\nJan: 120 | Feb: 95 | Mar: 140 | Apr: 110 | Mei: 160 | Jun: 130\n\nBulan dengan penjualan TERTINGGI adalah...',
    options: ['Januari', 'Maret', 'April', 'Mei', 'Juni'],
    answer: 3,
    explanation: {
      how: 'Bandingkan semua nilai: Jan=120, Feb=95, Mar=140, Apr=110, Mei=160, Jun=130. Cari nilai terbesar.',
      why_correct: 'Mei memiliki penjualan 160 unit — nilai tertinggi dari semua bulan.',
      why_wrong: 'Jan(120), Mar(140), Apr(110), Jun(130) semuanya di bawah 160. Feb(95) adalah yang terendah.'
    }
  },

  /* 2 */
  {
    question: 'Tabel penjualan buku (unit):\nJan: 120 | Feb: 95 | Mar: 140 | Apr: 110 | Mei: 160 | Jun: 130\n\nSelisih antara bulan penjualan tertinggi dan terendah adalah...',
    options: ['55 unit', '60 unit', '65 unit', '70 unit', '75 unit'],
    answer: 2,
    explanation: {
      how: 'Tertinggi = Mei (160). Terendah = Feb (95). Selisih = 160 − 95.',
      why_correct: '160 − 95 = 65 unit.',
      why_wrong: '55: 150−95. 60: 155−95. 70: 165−95. 75: 170−95.'
    }
  },

  /* 3 */
  {
    question: 'Tabel penjualan buku (unit):\nJan: 120 | Feb: 95 | Mar: 140 | Apr: 110 | Mei: 160 | Jun: 130\n\nJika target penjualan per bulan adalah 125 unit, berapa bulan yang MENCAPAI atau MELAMPAUI target?',
    options: ['1 bulan', '2 bulan', '3 bulan', '4 bulan', '5 bulan'],
    answer: 2,
    explanation: {
      how: 'Periksa setiap bulan: nilai ≥ 125. Jan=120 ✗, Feb=95 ✗, Mar=140 ✓, Apr=110 ✗, Mei=160 ✓, Jun=130 ✓.',
      why_correct: 'Mar, Mei, Jun memenuhi ≥ 125. Total = 3 bulan.',
      why_wrong: '1 dan 2 bulan: melewatkan beberapa bulan. 4 dan 5 bulan: memasukkan Jan(120) atau Apr(110) yang di bawah target.'
    }
  },

  /* 4 */
  {
    question: 'Tabel penjualan buku (unit):\nJan: 120 | Feb: 95 | Mar: 140 | Apr: 110 | Mei: 160 | Jun: 130\n\nPersentase kenaikan penjualan dari Februari ke Maret adalah...',
    options: ['37,5%', '40,0%', '43,0%', '47,4%', '50,0%'],
    answer: 3,
    explanation: {
      how: 'Persentase kenaikan = ((nilai baru − nilai lama) / nilai lama) × 100% = ((140−95) / 95) × 100%.',
      why_correct: '(45/95) × 100% = 47,37% ≈ 47,4%.',
      why_wrong: '37,5%: 45/120×100 (basis salah). 40%: 40/100×100. 43%: 45/105×100. 50%: 45/90×100.'
    }
  },

  /* 5 */
  {
    question: 'Tabel penjualan buku (unit):\nJan: 120 | Feb: 95 | Mar: 140 | Apr: 110 | Mei: 160 | Jun: 130\n\nJika penjualan Juli diprediksi naik 10% dari Juni, prediksi penjualan Juli adalah...',
    options: ['139 unit', '141 unit', '143 unit', '145 unit', '147 unit'],
    answer: 2,
    explanation: {
      how: 'Penjualan Juli = Jun × 1,10 = 130 × 1,10.',
      why_correct: '130 × 1,10 = 143 unit.',
      why_wrong: '139: 130×1,07. 141: 130×1,085. 145: 130×1,115. 147: 130×1,13.'
    }
  },

  /* ══════════════════════════════════════════
     DATA SET 2 — Nilai Ujian Siswa
     Ani:80,75,90,70,85 | Budi:70,85,75,80,90
     Citra:90,80,70,95,65 | Dani:65,70,85,75,80
     ══════════════════════════════════════════ */

  /* 6 */
  {
    question: 'Tabel nilai ujian 4 siswa di 5 mata pelajaran:\n\n         Mat  IPA  Bhs  Sej  Seni\nAni    :  80   75   90   70   85\nBudi   :  70   85   75   80   90\nCitra  :  90   80   70   95   65\nDani   :  65   70   85   75   80\n\nSiswa dengan nilai TERENDAH dalam Matematika adalah...',
    options: ['Ani', 'Budi', 'Citra', 'Dani', 'Budi dan Dani'],
    answer: 3,
    explanation: {
      how: 'Lihat kolom Matematika: Ani=80, Budi=70, Citra=90, Dani=65. Cari nilai terkecil.',
      why_correct: 'Dani mendapat 65 — nilai Matematika terendah.',
      why_wrong: 'Ani(80), Budi(70), Citra(90) semuanya lebih tinggi dari Dani(65). Pilihan E salah karena Budi(70)>Dani(65).'
    }
  },

  /* 7 */
  {
    question: 'Tabel nilai ujian 4 siswa:\n\n         Mat  IPA  Bhs  Sej  Seni\nAni    :  80   75   90   70   85\nBudi   :  70   85   75   80   90\nCitra  :  90   80   70   95   65\nDani   :  65   70   85   75   80\n\nBerapa siswa yang mendapat nilai di ATAS 80 dalam mata pelajaran IPA?',
    options: ['0', '1', '2', '3', '4'],
    answer: 1,
    explanation: {
      how: 'Lihat kolom IPA: Ani=75, Budi=85, Citra=80, Dani=70. Hitung yang nilainya >80 (bukan ≥80).',
      why_correct: 'Hanya Budi (85) yang nilainya >80. Citra tepat 80 tidak memenuhi. Total = 1 siswa.',
      why_wrong: '0: Budi punya 85>80. 2: Citra=80 tidak >80. 3 dan 4: jauh terlalu banyak.'
    }
  },

  /* 8 */
  {
    question: 'Tabel nilai ujian 4 siswa:\n\n         Mat  IPA  Bhs  Sej  Seni\nAni    :  80   75   90   70   85\nBudi   :  70   85   75   80   90\nCitra  :  90   80   70   95   65\nDani   :  65   70   85   75   80\n\nNilai total Citra lebih tinggi berapa poin dari nilai total Dani?',
    options: ['15 poin', '20 poin', '25 poin', '30 poin', '35 poin'],
    answer: 2,
    explanation: {
      how: 'Total Citra = 90+80+70+95+65 = 400. Total Dani = 65+70+85+75+80 = 375. Selisih = 400−375.',
      why_correct: '400 − 375 = 25 poin.',
      why_wrong: '15: 390−375. 20: 395−375. 30: 405−375. 35: 410−375.'
    }
  },

  /* 9 */
  {
    question: 'Tabel nilai ujian 4 siswa:\n\n         Mat  IPA  Bhs  Sej  Seni\nAni    :  80   75   90   70   85\nBudi   :  70   85   75   80   90\nCitra  :  90   80   70   95   65\nDani   :  65   70   85   75   80\n\nJika nilai kelulusan minimum adalah 75, berapa banyak nilai yang TIDAK LULUS dari seluruh tabel?',
    options: ['4', '5', '6', '7', '8'],
    answer: 2,
    explanation: {
      how: 'Periksa setiap sel — nilai < 75 = tidak lulus. Ani: Sej=70 ✗. Budi: Mat=70 ✗. Citra: Bhs=70 ✗, Seni=65 ✗. Dani: Mat=65 ✗, IPA=70 ✗.',
      why_correct: '6 nilai tidak lulus: Ani-Sej, Budi-Mat, Citra-Bhs, Citra-Seni, Dani-Mat, Dani-IPA.',
      why_wrong: '4 dan 5: melewatkan beberapa. 7 dan 8: memasukkan nilai 75 yang sudah tepat di batas (lulus).'
    }
  },

  /* 10 */
  {
    question: 'Tabel nilai ujian 4 siswa:\n\n         Mat  IPA  Bhs  Sej  Seni\nAni    :  80   75   90   70   85\nBudi   :  70   85   75   80   90\nCitra  :  90   80   70   95   65\nDani   :  65   70   85   75   80\n\nMata pelajaran dengan rata-rata nilai terendah dari seluruh siswa adalah...',
    options: ['Matematika', 'IPA', 'Bahasa', 'Sejarah', 'Seni'],
    answer: 0,
    explanation: {
      how: 'Rata-rata tiap mapel: Mat=(80+70+90+65)/4=76,25. IPA=(75+85+80+70)/4=77,5. Bhs=(90+75+70+85)/4=80. Sej=(70+80+95+75)/4=80. Seni=(85+90+65+80)/4=80.',
      why_correct: 'Matematika memiliki rata-rata 76,25 — terendah dari semua mata pelajaran.',
      why_wrong: 'IPA(77,5) lebih tinggi dari Mat. Bahasa, Sejarah, Seni semuanya rata-rata 80.'
    }
  },

  /* ══════════════════════════════════════════
     DATA SET 3 — Produksi Padi
     Desa A:500,550,600 | Desa B:420,460,480
     Desa C:380,400,440 | Desa D:600,580,560
     ══════════════════════════════════════════ */

  /* 11 */
  {
    question: 'Tabel produksi padi (ton) di 4 desa selama 3 tahun:\n\n         2021   2022   2023\nDesa A:   500    550    600\nDesa B:   420    460    480\nDesa C:   380    400    440\nDesa D:   600    580    560\n\nTotal produksi seluruh desa pada tahun 2022 adalah...',
    options: ['1.880 ton', '1.950 ton', '1.990 ton', '2.010 ton', '2.100 ton'],
    answer: 2,
    explanation: {
      how: 'Jumlahkan seluruh nilai kolom 2022: 550+460+400+580.',
      why_correct: '550+460=1.010, 400+580=980, total=1.990 ton.',
      why_wrong: '1.880: salah satu nilai berbeda. 1.950: keliru. 2.010: 550+460+420+580. 2.100: terlalu besar.'
    }
  },

  /* 12 */
  {
    question: 'Tabel produksi padi (ton):\n\n         2021   2022   2023\nDesa A:   500    550    600\nDesa B:   420    460    480\nDesa C:   380    400    440\nDesa D:   600    580    560\n\nDesa mana yang menunjukkan tren MENURUN setiap tahun?',
    options: ['Desa A', 'Desa B', 'Desa C', 'Desa D', 'Tidak ada'],
    answer: 3,
    explanation: {
      how: 'Periksa arah perubahan tiap desa: A: 500→550→600 (naik). B: 420→460→480 (naik). C: 380→400→440 (naik). D: 600→580→560 (turun).',
      why_correct: 'Desa D: 600→580→560, turun 20 ton setiap tahun secara konsisten.',
      why_wrong: 'Desa A, B, C semuanya tren naik setiap tahun.'
    }
  },

  /* 13 */
  {
    question: 'Tabel produksi padi (ton):\n\n         2021   2022   2023\nDesa A:   500    550    600\nDesa B:   420    460    480\nDesa C:   380    400    440\nDesa D:   600    580    560\n\nPersentase kenaikan produksi Desa C dari 2021 ke 2023 adalah...',
    options: ['10,5%', '12,5%', '15,8%', '18,0%', '20,5%'],
    answer: 2,
    explanation: {
      how: 'Persentase kenaikan = ((440−380) / 380) × 100%.',
      why_correct: '(60/380) × 100% = 15,79% ≈ 15,8%.',
      why_wrong: '10,5%: 60/570×100. 12,5%: 60/480×100. 18,0%: 60/333×100. 20,5%: 60/292×100. Pembagi harus nilai awal (380).'
    }
  },

  /* 14 */
  {
    question: 'Tabel produksi padi (ton):\n\n         2021   2022   2023\nDesa A:   500    550    600\nDesa B:   420    460    480\nDesa C:   380    400    440\nDesa D:   600    580    560\n\nDesa mana yang memiliki total produksi (3 tahun) TERBESAR?',
    options: ['Desa A', 'Desa B', 'Desa C', 'Desa D', 'Desa A dan D sama'],
    answer: 3,
    explanation: {
      how: 'Jumlahkan total 3 tahun tiap desa: A=500+550+600=1.650. B=420+460+480=1.360. C=380+400+440=1.220. D=600+580+560=1.740.',
      why_correct: 'Desa D total 1.740 ton — terbesar dari semua desa.',
      why_wrong: 'A(1.650) < D(1.740). B(1.360) dan C(1.220) jauh lebih kecil. E salah karena 1.740≠1.650.'
    }
  },

  /* 15 */
  {
    question: 'Tabel produksi padi (ton):\n\n         2021   2022   2023\nDesa A:   500    550    600\nDesa B:   420    460    480\nDesa C:   380    400    440\nDesa D:   600    580    560\n\nSelisih antara desa berproduksi tertinggi dan terendah pada tahun 2023 adalah...',
    options: ['120 ton', '140 ton', '160 ton', '180 ton', '200 ton'],
    answer: 2,
    explanation: {
      how: 'Kolom 2023: A=600, B=480, C=440, D=560. Tertinggi=600 (A), Terendah=440 (C). Selisih=600−440.',
      why_correct: '600 − 440 = 160 ton.',
      why_wrong: '120: 600−480(B). 140: 600−460. 180: 600−420. 200: 600−400.'
    }
  },

  /* ══════════════════════════════════════════
     DATA SET 4 — Pengeluaran Rumah Tangga
     Makanan:35% | Transportasi:15% | Pendidikan:20%
     Kesehatan:10% | Hiburan:8% | Tabungan:12%
     Total = Rp5.000.000
     ══════════════════════════════════════════ */

  /* 16 */
  {
    question: 'Diagram lingkaran pengeluaran rumah tangga (total Rp5.000.000/bulan):\n\nMakanan: 35% | Transportasi: 15% | Pendidikan: 20%\nKesehatan: 10% | Hiburan: 8% | Tabungan: 12%\n\nBerapa rupiah yang dialokasikan untuk Pendidikan?',
    options: ['Rp750.000', 'Rp900.000', 'Rp1.000.000', 'Rp1.100.000', 'Rp1.200.000'],
    answer: 2,
    explanation: {
      how: 'Nominal = persentase × total = 20% × Rp5.000.000.',
      why_correct: '0,20 × 5.000.000 = Rp1.000.000.',
      why_wrong: 'Rp750.000: 15%×5jt. Rp900.000: 18%×5jt. Rp1.100.000: 22%×5jt. Rp1.200.000: 24%×5jt.'
    }
  },

  /* 17 */
  {
    question: 'Diagram lingkaran pengeluaran rumah tangga (total Rp5.000.000):\nMakanan: 35% | Transportasi: 15% | Pendidikan: 20%\nKesehatan: 10% | Hiburan: 8% | Tabungan: 12%\n\nSelisih antara alokasi Makanan dan Tabungan dalam rupiah adalah...',
    options: ['Rp1.000.000', 'Rp1.050.000', 'Rp1.150.000', 'Rp1.200.000', 'Rp1.250.000'],
    answer: 2,
    explanation: {
      how: 'Makanan = 35%×5jt = 1.750.000. Tabungan = 12%×5jt = 600.000. Selisih = 1.750.000−600.000.',
      why_correct: '1.750.000 − 600.000 = Rp1.150.000.',
      why_wrong: 'Rp1.000.000: (35−15)%×5jt. Rp1.050.000: (35−14)%×5jt. Rp1.200.000: (35−11)%×5jt. Rp1.250.000: (35−10)%×5jt.'
    }
  },

  /* 18 */
  {
    question: 'Diagram lingkaran pengeluaran rumah tangga (total Rp5.000.000):\nMakanan: 35% | Transportasi: 15% | Pendidikan: 20%\nKesehatan: 10% | Hiburan: 8% | Tabungan: 12%\n\nKategori yang jumlah nominalnya KURANG dari Rp550.000 adalah...',
    options: ['Kesehatan saja', 'Hiburan saja', 'Kesehatan dan Hiburan', 'Tabungan saja', 'Tidak ada'],
    answer: 2,
    explanation: {
      how: 'Hitung nominal: Kesehatan=10%×5jt=500.000. Hiburan=8%×5jt=400.000. Tabungan=12%×5jt=600.000.',
      why_correct: 'Kesehatan(500.000) < 550.000 ✓ dan Hiburan(400.000) < 550.000 ✓. Keduanya di bawah batas.',
      why_wrong: 'A: hanya Kesehatan (melewatkan Hiburan). B: hanya Hiburan (melewatkan Kesehatan). D: Tabungan=600.000 ≥ 550.000. E: ada dua kategori yang memenuhi.'
    }
  },

  /* 19 */
  {
    question: 'Diagram lingkaran pengeluaran rumah tangga (total Rp5.000.000):\nMakanan: 35% | Transportasi: 15% | Pendidikan: 20%\nKesehatan: 10% | Hiburan: 8% | Tabungan: 12%\n\nJika total pengeluaran naik menjadi Rp6.000.000 dengan proporsi yang sama, tambahan nominal untuk Makanan adalah...',
    options: ['Rp300.000', 'Rp350.000', 'Rp400.000', 'Rp450.000', 'Rp500.000'],
    answer: 1,
    explanation: {
      how: 'Tambahan total = 6jt−5jt = 1jt. Tambahan Makanan = 35% × 1jt.',
      why_correct: '0,35 × 1.000.000 = Rp350.000.',
      why_wrong: 'Rp300.000: 30%×1jt. Rp400.000: 40%×1jt. Rp450.000: 45%×1jt. Rp500.000: 50%×1jt.'
    }
  },

  /* 20 */
  {
    question: 'Diagram lingkaran pengeluaran rumah tangga (total Rp5.000.000):\nMakanan: 35% | Transportasi: 15% | Pendidikan: 20%\nKesehatan: 10% | Hiburan: 8% | Tabungan: 12%\n\nRasio antara pengeluaran Pendidikan dan Transportasi adalah...',
    options: ['3:2', '4:3', '5:3', '2:1', '7:4'],
    answer: 1,
    explanation: {
      how: 'Pendidikan=20%, Transportasi=15%. Rasio = 20:15. Sederhanakan dengan GCD(20,15)=5 → 4:3.',
      why_correct: '20:15 = 4:3.',
      why_wrong: '3:2=15:10. 5:3=25:15. 2:1=20:10. 7:4=35:20. Hanya 20:15=4:3 yang benar.'
    }
  },

  /* ══════════════════════════════════════════
     DATA SET 5 — Jumlah Karyawan per Divisi
     Produksi:45 | Pemasaran:30 | Keuangan:20
     SDM:15 | IT:25 | Riset:10 | Total=145
     ══════════════════════════════════════════ */

  /* 21 */
  {
    question: 'Diagram batang jumlah karyawan per divisi:\n\nProduksi: 45 | Pemasaran: 30 | Keuangan: 20\nSDM: 15 | IT: 25 | Riset: 10\n\nPersentase karyawan divisi IT dari total karyawan adalah...',
    options: ['14,5%', '15,9%', '17,2%', '18,5%', '20,0%'],
    answer: 2,
    explanation: {
      how: 'Total = 45+30+20+15+25+10 = 145. Persentase IT = (25/145) × 100%.',
      why_correct: '25/145 × 100% = 17,24% ≈ 17,2%.',
      why_wrong: '14,5%: 21/145. 15,9%: 23/145. 18,5%: 26,8/145. 20%: 29/145.'
    }
  },

  /* 22 */
  {
    question: 'Diagram batang jumlah karyawan per divisi:\nProduksi: 45 | Pemasaran: 30 | Keuangan: 20 | SDM: 15 | IT: 25 | Riset: 10\n\nJika perusahaan merekrut 10 karyawan baru untuk Riset, persentase karyawan Riset dari total baru menjadi...',
    options: ['10,0%', '11,5%', '12,0%', '12,9%', '13,5%'],
    answer: 3,
    explanation: {
      how: 'Riset baru = 10+10 = 20. Total baru = 145+10 = 155. Persentase = (20/155) × 100%.',
      why_correct: '20/155 × 100% = 12,90% ≈ 12,9%.',
      why_wrong: '10,0%: 20/200. 11,5%: 20/174. 12,0%: 20/167. 13,5%: 20/148.'
    }
  },

  /* 23 */
  {
    question: 'Diagram batang jumlah karyawan per divisi:\nProduksi: 45 | Pemasaran: 30 | Keuangan: 20 | SDM: 15 | IT: 25 | Riset: 10\n\nDua divisi TERBESAR menyumbang berapa persen dari total karyawan?',
    options: ['45,2%', '48,5%', '51,7%', '55,0%', '58,3%'],
    answer: 2,
    explanation: {
      how: 'Dua divisi terbesar: Produksi(45) dan Pemasaran(30). Jumlah = 75. Persentase = (75/145) × 100%.',
      why_correct: '75/145 × 100% = 51,72% ≈ 51,7%.',
      why_wrong: '45,2%: 65/145. 48,5%: 70/145. 55%: 79,75/145. 58,3%: 84,5/145.'
    }
  },

  /* 24 */
  {
    question: 'Diagram batang jumlah karyawan per divisi:\nProduksi: 45 | Pemasaran: 30 | Keuangan: 20 | SDM: 15 | IT: 25 | Riset: 10\n\nSelisih antara divisi terbesar dan terkecil adalah...',
    options: ['30', '32', '35', '38', '40'],
    answer: 2,
    explanation: {
      how: 'Terbesar = Produksi(45). Terkecil = Riset(10). Selisih = 45−10.',
      why_correct: '45 − 10 = 35.',
      why_wrong: '30: 45−15(SDM). 32: salah baca. 38: 48−10. 40: 50−10.'
    }
  },

  /* 25 */
  {
    question: 'Diagram batang jumlah karyawan per divisi:\nProduksi: 45 | Pemasaran: 30 | Keuangan: 20 | SDM: 15 | IT: 25 | Riset: 10\n\nJika gaji rata-rata Rp8.000.000/karyawan/bulan, total pengeluaran gaji divisi Pemasaran per bulan adalah...',
    options: ['Rp200 juta', 'Rp220 juta', 'Rp240 juta', 'Rp260 juta', 'Rp280 juta'],
    answer: 2,
    explanation: {
      how: 'Total gaji Pemasaran = 30 karyawan × Rp8.000.000.',
      why_correct: '30 × 8.000.000 = Rp240.000.000 = Rp240 juta.',
      why_wrong: 'Rp200jt: 25×8jt. Rp220jt: 27,5×8jt. Rp260jt: 32,5×8jt. Rp280jt: 35×8jt.'
    }
  },

  /* ══════════════════════════════════════════
     DATA SET 6 — Pertumbuhan GDP
     2018:5,2% | 2019:5,0% | 2020:−2,1%
     2021:3,7% | 2022:5,3% | 2023:5,0%
     ══════════════════════════════════════════ */

  /* 26 */
  {
    question: 'Grafik garis pertumbuhan GDP (%) suatu negara:\n\n2018: 5,2% | 2019: 5,0% | 2020: −2,1%\n2021: 3,7% | 2022: 5,3% | 2023: 5,0%\n\nTahun mana yang mengalami pertumbuhan ekonomi NEGATIF?',
    options: ['2018', '2019', '2020', '2021', '2022'],
    answer: 2,
    explanation: {
      how: 'Cari tahun dengan nilai persentase di bawah 0.',
      why_correct: 'Tahun 2020 memiliki pertumbuhan −2,1% — satu-satunya nilai negatif.',
      why_wrong: 'Semua tahun lain memiliki pertumbuhan positif.'
    }
  },

  /* 27 */
  {
    question: 'Grafik pertumbuhan GDP (%):\n2018: 5,2% | 2019: 5,0% | 2020: −2,1% | 2021: 3,7% | 2022: 5,3% | 2023: 5,0%\n\nTahun mana yang mengalami pertumbuhan TERTINGGI?',
    options: ['2018', '2019', '2020', '2021', '2022'],
    answer: 4,
    explanation: {
      how: 'Bandingkan semua nilai dan cari yang terbesar: 5,2 / 5,0 / −2,1 / 3,7 / 5,3 / 5,0.',
      why_correct: 'Tahun 2022 memiliki pertumbuhan 5,3% — nilai tertinggi.',
      why_wrong: '2018(5,2%), 2019(5,0%), 2021(3,7%) lebih rendah. 2020 paling rendah (−2,1%).'
    }
  },

  /* 28 */
  {
    question: 'Grafik pertumbuhan GDP (%):\n2018: 5,2% | 2019: 5,0% | 2020: −2,1% | 2021: 3,7% | 2022: 5,3% | 2023: 5,0%\n\nRata-rata pertumbuhan GDP dari 2018 hingga 2023 adalah...',
    options: ['3,5%', '3,7%', '4,0%', '4,2%', '4,5%'],
    answer: 1,
    explanation: {
      how: 'Total = 5,2+5,0+(−2,1)+3,7+5,3+5,0 = 22,1. Rata-rata = 22,1÷6.',
      why_correct: '22,1÷6 = 3,683% ≈ 3,7%.',
      why_wrong: '3,5%: 21/6. 4,0%: 24/6. 4,2%: 25,2/6. 4,5%: 27/6.'
    }
  },

  /* 29 */
  {
    question: 'Grafik pertumbuhan GDP (%):\n2018: 5,2% | 2019: 5,0% | 2020: −2,1% | 2021: 3,7% | 2022: 5,3% | 2023: 5,0%\n\nPada tahun mana terjadi PENURUNAN pertumbuhan terbesar dibanding tahun sebelumnya?',
    options: ['2019', '2020', '2021', '2022', '2023'],
    answer: 1,
    explanation: {
      how: 'Hitung selisih tiap tahun terhadap tahun sebelumnya: 2019: 5,0−5,2=−0,2. 2020: −2,1−5,0=−7,1. 2021: 3,7−(−2,1)=+5,8. 2022: 5,3−3,7=+1,6. 2023: 5,0−5,3=−0,3.',
      why_correct: 'Tahun 2020 turun 7,1 poin — jauh lebih besar dari penurunan lainnya.',
      why_wrong: '2019 turun 0,2. 2023 turun 0,3. 2021 dan 2022 justru naik.'
    }
  },

  /* 30 */
  {
    question: 'Grafik pertumbuhan GDP (%):\n2018: 5,2% | 2019: 5,0% | 2020: −2,1% | 2021: 3,7% | 2022: 5,3% | 2023: 5,0%\n\nBerapa tahun yang memiliki pertumbuhan SAMA DENGAN atau di atas 5,0%?',
    options: ['2 tahun', '3 tahun', '4 tahun', '5 tahun', '6 tahun'],
    answer: 2,
    explanation: {
      how: 'Periksa setiap tahun: nilai ≥ 5,0%. 2018(5,2%) ✓, 2019(5,0%) ✓, 2020(−2,1%) ✗, 2021(3,7%) ✗, 2022(5,3%) ✓, 2023(5,0%) ✓.',
      why_correct: '2018, 2019, 2022, 2023 — total 4 tahun memenuhi ≥ 5,0%.',
      why_wrong: '2 bulan (A): terlalu sedikit. 3 bulan (B): melewatkan satu. 5 (D): memasukkan 2021(3,7%). 6 (E): termasuk 2020 yang negatif.'
    }
  },

  /* ══════════════════════════════════════════
     DATA SET 7 — Statistik Campuran
     ══════════════════════════════════════════ */

  /* 31 */
  {
    question: 'Tabel frekuensi nilai ujian 30 siswa:\n\nNilai 50–59: 3 siswa\nNilai 60–69: 7 siswa\nNilai 70–79: 12 siswa\nNilai 80–89: 6 siswa\nNilai 90–99: 2 siswa\n\nModus (kelas nilai yang paling sering muncul) ada pada rentang...',
    options: ['50–59', '60–69', '70–79', '80–89', '90–99'],
    answer: 2,
    explanation: {
      how: 'Modus pada data berkelompok adalah kelas dengan frekuensi tertinggi. Periksa frekuensi setiap kelas.',
      why_correct: 'Rentang 70–79 memiliki frekuensi 12 siswa — tertinggi dari semua kelas.',
      why_wrong: '50–59(3), 60–69(7), 80–89(6), 90–99(2) semuanya di bawah 12.'
    }
  },

  /* 32 */
  {
    question: 'Tabel frekuensi nilai ujian 30 siswa:\nNilai 50–59: 3 | 60–69: 7 | 70–79: 12 | 80–89: 6 | 90–99: 2\n\nPersentase siswa yang mendapat nilai DI BAWAH 70 adalah...',
    options: ['25%', '30%', '33%', '35%', '40%'],
    answer: 2,
    explanation: {
      how: 'Siswa di bawah 70 = kelas 50–59 dan 60–69 = 3+7 = 10. Persentase = (10/30)×100%.',
      why_correct: '10/30 × 100% = 33,3% ≈ 33%.',
      why_wrong: '25%: 7,5/30. 30%: 9/30. 35%: 10,5/30. 40%: 12/30.'
    }
  },

  /* 33 */
  {
    question: 'Penjualan toko selama 5 hari:\nSenin: 200 | Selasa: 180 | Rabu: 220 | Kamis: 190 | Jumat: 210\n\nMedian dari data penjualan tersebut adalah...',
    options: ['190', '200', '205', '210', '220'],
    answer: 1,
    explanation: {
      how: 'Urutkan data: 180, 190, 200, 210, 220. Median = nilai tengah (posisi ke-3 dari 5 data).',
      why_correct: 'Nilai ke-3 dalam data terurut = 200.',
      why_wrong: '190: posisi ke-2. 205: rata-rata dua nilai tengah (tidak diperlukan karena n=5 ganjil). 210: posisi ke-4. 220: nilai terbesar.'
    }
  },

  /* 34 */
  {
    question: 'Skor rata-rata tes karyawan per departemen:\nA: 72 | B: 85 | C: 68 | D: 90 | E: 78\n\nJika departemen dengan skor rata-rata < 75 wajib mengikuti pelatihan, berapa departemen yang harus ikut?',
    options: ['1', '2', '3', '4', '5'],
    answer: 1,
    explanation: {
      how: 'Periksa setiap departemen: A=72 (<75) ✓, B=85 ✗, C=68 (<75) ✓, D=90 ✗, E=78 ✗.',
      why_correct: 'Departemen A(72) dan C(68) memiliki skor < 75. Total = 2 departemen.',
      why_wrong: '1: hanya menghitung C. 3+: memasukkan departemen yang skornya ≥ 75.'
    }
  },

  /* 35 */
  {
    question: 'Tabel silang jumlah karyawan berdasarkan gender dan pendidikan:\n\n             SMA    D3    S1    S2\nPria      :   15    20    35    10\nWanita    :   10    15    30    15\n\nPersentase karyawan S1 dari total seluruh karyawan adalah...',
    options: ['40,0%', '43,3%', '45,0%', '46,7%', '48,0%'],
    answer: 1,
    explanation: {
      how: 'Total S1 = 35+30 = 65. Total semua karyawan = (15+20+35+10)+(10+15+30+15) = 80+70 = 150. Persentase = (65/150)×100%.',
      why_correct: '65/150 × 100% = 43,33% ≈ 43,3%.',
      why_wrong: '40,0%: 60/150. 45,0%: 67,5/150. 46,7%: 70/150. 48,0%: 72/150.'
    }
  }

];
