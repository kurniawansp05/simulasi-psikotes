/* =============================================
   SUBTES N — Memori Jangka Pendek / Hafalan Terstruktur
   35 soal | Timer: 10 menit
   Setiap soal menyajikan stimulus (tabel data, daftar nama/kode,
   urutan kejadian, jadwal, atau cerita pendek) di dalam teks soal,
   lalu menanyakan detail spesifik yang harus diingat.
   Format tiap soal:
     question     : string soal (berisi stimulus + pertanyaan)
     options      : array 5 pilihan (A–E)
     answer       : index jawaban benar (0=A, 1=B, 2=C, 3=D, 4=E)
     explanation  :
       how         : cara menjawab / strategi mengingat
       why_correct : alasan jawaban benar (merujuk data di stimulus)
       why_wrong   : alasan opsi lain salah
   ============================================= */

window.SUBTES_N = [

  /* 1 — Daftar nama & jabatan */
  {
    question: 'Perhatikan daftar berikut:\n\n  1. Andi   — Manajer Keuangan\n  2. Budi   — Kepala Gudang\n  3. Citra  — Staf HRD\n  4. Deni   — Supervisor Produksi\n  5. Erna   — Direktur Operasional\n\nSiapakah yang menjabat sebagai Kepala Gudang?',
    options: ['Andi', 'Budi', 'Citra', 'Deni', 'Erna'],
    answer: 1,
    explanation: {
      how: 'Baca daftar dan kaitkan nama dengan jabatan. Fokus pada kata kunci "Kepala Gudang" lalu lacak ke nomor dua.',
      why_correct: 'Nomor 2 dalam daftar: Budi — Kepala Gudang.',
      why_wrong: 'Andi = Manajer Keuangan. Citra = Staf HRD. Deni = Supervisor Produksi. Erna = Direktur Operasional.'
    }
  },

  /* 2 — Jadwal keberangkatan */
  {
    question: 'Perhatikan jadwal keberangkatan bus berikut:\n\n  Bus Merah  : 06.30 — Tujuan Surabaya\n  Bus Biru   : 07.15 — Tujuan Yogyakarta\n  Bus Hijau  : 08.00 — Tujuan Bandung\n  Bus Kuning : 09.45 — Tujuan Semarang\n  Bus Putih  : 11.00 — Tujuan Malang\n\nBus manakah yang berangkat pukul 09.45?',
    options: ['Bus Merah', 'Bus Biru', 'Bus Hijau', 'Bus Kuning', 'Bus Putih'],
    answer: 3,
    explanation: {
      how: 'Cari baris dengan jam keberangkatan 09.45 dalam jadwal. Strategi: hafal urutan waktu dan warna bus yang terkait.',
      why_correct: 'Bus Kuning berangkat pukul 09.45 menuju Semarang.',
      why_wrong: 'Bus Merah = 06.30. Bus Biru = 07.15. Bus Hijau = 08.00. Bus Putih = 11.00.'
    }
  },

  /* 3 — Kode produk */
  {
    question: 'Perhatikan daftar kode produk berikut:\n\n  PRD-001 : Meja Kayu\n  PRD-002 : Kursi Plastik\n  PRD-003 : Lemari Besi\n  PRD-004 : Rak Bambu\n  PRD-005 : Meja Kaca\n\nProduk dengan kode PRD-003 adalah...',
    options: ['Meja Kayu', 'Kursi Plastik', 'Lemari Besi', 'Rak Bambu', 'Meja Kaca'],
    answer: 2,
    explanation: {
      how: 'Hubungkan kode PRD-00X dengan nama produk. Kode ke-3 → produk ketiga dalam daftar.',
      why_correct: 'PRD-003 = Lemari Besi (item ke-3 dalam daftar).',
      why_wrong: 'PRD-001 = Meja Kayu. PRD-002 = Kursi Plastik. PRD-004 = Rak Bambu. PRD-005 = Meja Kaca.'
    }
  },

  /* 4 — Cerita pendek */
  {
    question: 'Bacalah teks berikut dengan saksama:\n\n"Rini pergi ke toko buku pada hari Senin. Ia membeli 3 buku: satu novel, satu kamus, dan satu buku resep. Harga total pembeliannya adalah Rp120.000. Ia membayar dengan uang Rp150.000 dan mendapat kembalian Rp30.000."\n\nBerapa buku yang dibeli Rini?',
    options: ['1 buku', '2 buku', '3 buku', '4 buku', '5 buku'],
    answer: 2,
    explanation: {
      how: 'Baca kalimat kedua: "membeli 3 buku: satu novel, satu kamus, dan satu buku resep." Angka 3 disebutkan secara eksplisit.',
      why_correct: 'Rini membeli 3 buku, diperinci: novel, kamus, dan buku resep.',
      why_wrong: '1 buku: hanya satu jenis. 2 buku: kurang dari yang disebutkan. 4 dan 5 buku: melebihi yang disebutkan dalam teks.'
    }
  },

  /* 5 — Urutan kejadian */
  {
    question: 'Perhatikan urutan kejadian berikut:\n\n  1. Dani bangun tidur\n  2. Dani mandi\n  3. Dani sarapan\n  4. Dani berangkat ke kantor\n  5. Dani tiba di kantor pukul 08.30\n\nAktivitas apakah yang dilakukan Dani setelah mandi?',
    options: ['Bangun tidur', 'Mandi lagi', 'Sarapan', 'Berangkat ke kantor', 'Tiba di kantor'],
    answer: 2,
    explanation: {
      how: 'Lihat urutan: mandi = nomor 2. Aktivitas setelah nomor 2 adalah nomor 3 = sarapan.',
      why_correct: 'Nomor 3 setelah mandi (nomor 2) adalah sarapan.',
      why_wrong: 'Bangun tidur (1) sebelum mandi. Mandi (2) adalah aktivitas yang sudah dilakukan. Berangkat ke kantor (4) dua langkah setelah mandi. Tiba di kantor (5) paling akhir.'
    }
  },

  /* 6 — Tabel nilai */
  {
    question: 'Perhatikan tabel nilai ujian berikut:\n\n  Nama   | Mat | IPA | Bahasa\n  -------|-----|-----|-------\n  Aldi   |  85 |  78 |  90\n  Binta  |  70 |  88 |  75\n  Cika   |  92 |  65 |  80\n  Dodi   |  60 |  95 |  85\n\nSiapakah yang mendapat nilai IPA tertinggi?',
    options: ['Aldi', 'Binta', 'Cika', 'Dodi', 'Nilai IPA sama semua'],
    answer: 3,
    explanation: {
      how: 'Fokus pada kolom IPA: Aldi=78, Binta=88, Cika=65, Dodi=95. Bandingkan: 95 adalah yang tertinggi.',
      why_correct: 'Dodi mendapat nilai IPA 95 — tertinggi di antara keempat siswa.',
      why_wrong: 'Aldi IPA=78. Binta IPA=88. Cika IPA=65. Ketiga nilai ini lebih rendah dari 95.'
    }
  },

  /* 7 — Daftar belanja */
  {
    question: 'Perhatikan daftar belanja berikut:\n\n  1. Susu        — Rp15.000\n  2. Roti tawar  — Rp12.000\n  3. Telur (1 kg)— Rp28.000\n  4. Gula pasir  — Rp14.000\n  5. Minyak goreng — Rp22.000\n\nBarang manakah yang harganya Rp14.000?',
    options: ['Susu', 'Roti tawar', 'Telur', 'Gula pasir', 'Minyak goreng'],
    answer: 3,
    explanation: {
      how: 'Cari baris dengan harga Rp14.000: nomor 4 — Gula pasir.',
      why_correct: 'Gula pasir seharga Rp14.000 (nomor 4 dalam daftar).',
      why_wrong: 'Susu=Rp15.000. Roti tawar=Rp12.000. Telur=Rp28.000. Minyak goreng=Rp22.000.'
    }
  },

  /* 8 — Nomor telepon */
  {
    question: 'Perhatikan daftar kontak berikut:\n\n  Andi    : 0812-3456-7890\n  Bela    : 0813-2109-8765\n  Candra  : 0821-5678-4321\n  Dewi    : 0857-9988-1122\n  Edwin   : 0878-4455-6677\n\nNomor telepon milik Candra adalah...',
    options: ['0812-3456-7890', '0813-2109-8765', '0821-5678-4321', '0857-9988-1122', '0878-4455-6677'],
    answer: 2,
    explanation: {
      how: 'Temukan baris "Candra" lalu baca nomornya. Strategi: ingat awalan nomor Candra dimulai dengan 0821.',
      why_correct: 'Candra: 0821-5678-4321 (baris ketiga).',
      why_wrong: '0812 = Andi. 0813 = Bela. 0857 = Dewi. 0878 = Edwin.'
    }
  },

  /* 9 — Cerita: detail tokoh */
  {
    question: 'Bacalah teks berikut:\n\n"Seminar itu dihadiri oleh lima pembicara. Pak Hendra membahas ekonomi digital. Bu Lestari membahas gizi dan kesehatan. Pak Yusuf membahas hukum ketenagakerjaan. Bu Nadia membahas pendidikan karakter. Pak Irvan membahas ketahanan pangan."\n\nSiapakah pembicara yang membahas hukum ketenagakerjaan?',
    options: ['Pak Hendra', 'Bu Lestari', 'Pak Yusuf', 'Bu Nadia', 'Pak Irvan'],
    answer: 2,
    explanation: {
      how: 'Hubungkan setiap nama dengan topiknya. "Hukum ketenagakerjaan" → Pak Yusuf (pembicara ketiga).',
      why_correct: 'Pak Yusuf membahas hukum ketenagakerjaan, disebutkan di kalimat ketiga.',
      why_wrong: 'Pak Hendra = ekonomi digital. Bu Lestari = gizi dan kesehatan. Bu Nadia = pendidikan karakter. Pak Irvan = ketahanan pangan.'
    }
  },

  /* 10 — Pasangan kode huruf-angka */
  {
    question: 'Perhatikan tabel kode berikut:\n\n  A = 4   B = 7   C = 2\n  D = 9   E = 1   F = 6\n  G = 3   H = 8   I = 5\n\nBerapakah nilai dari kode "D + F"?',
    options: ['13', '14', '15', '16', '17'],
    answer: 2,
    explanation: {
      how: 'Cari nilai D dan F dari tabel: D=9, F=6. Hitung: 9+6=15.',
      why_correct: 'D=9 dan F=6. Jumlahnya = 15.',
      why_wrong: '13: 9+4=A+D. 14: 7+7 atau kombinasi lain. 16: 9+7=D+B. 17: 8+9=H+D.'
    }
  },

  /* 11 — Jadwal rapat mingguan */
  {
    question: 'Perhatikan jadwal rapat tim berikut:\n\n  Senin    : Tim Pemasaran — Ruang A\n  Selasa   : Tim Keuangan  — Ruang B\n  Rabu     : Tim SDM       — Ruang C\n  Kamis    : Tim Produksi  — Ruang A\n  Jumat    : Tim IT        — Ruang D\n\nTim manakah yang menggunakan Ruang A pada hari Kamis?',
    options: ['Tim Pemasaran', 'Tim Keuangan', 'Tim SDM', 'Tim Produksi', 'Tim IT'],
    answer: 3,
    explanation: {
      how: 'Cari baris "Kamis": Tim Produksi — Ruang A. Konfirmasi: Ruang A ✓.',
      why_correct: 'Tim Produksi menggunakan Ruang A pada hari Kamis.',
      why_wrong: 'Tim Pemasaran = Senin Ruang A. Tim Keuangan = Selasa Ruang B. Tim SDM = Rabu Ruang C. Tim IT = Jumat Ruang D.'
    }
  },

  /* 12 — Urutan warna & posisi */
  {
    question: 'Perhatikan urutan warna kotak dari kiri ke kanan:\n\n  Merah — Kuning — Hijau — Biru — Ungu — Oranye\n\nWarna apakah yang berada di posisi keempat?',
    options: ['Hijau', 'Biru', 'Ungu', 'Oranye', 'Kuning'],
    answer: 1,
    explanation: {
      how: 'Hitung posisi dari kiri: 1=Merah, 2=Kuning, 3=Hijau, 4=Biru, 5=Ungu, 6=Oranye.',
      why_correct: 'Posisi keempat = Biru.',
      why_wrong: 'Hijau = posisi 3. Ungu = posisi 5. Oranye = posisi 6. Kuning = posisi 2.'
    }
  },

  /* 13 — Cerita: angka penting */
  {
    question: 'Bacalah teks berikut:\n\n"Gudang perusahaan menyimpan 450 unit produk A, 280 unit produk B, dan 320 unit produk C. Produk A diproduksi pada bulan Maret, produk B pada bulan Januari, dan produk C pada bulan Februari."\n\nBerapa unit produk B yang tersimpan di gudang?',
    options: ['450 unit', '280 unit', '320 unit', '750 unit', '1050 unit'],
    answer: 1,
    explanation: {
      how: 'Temukan informasi produk B: "280 unit produk B". Angka ini disebutkan langsung di kalimat pertama.',
      why_correct: 'Produk B = 280 unit, disebutkan di bagian tengah kalimat pertama.',
      why_wrong: '450 = produk A. 320 = produk C. 750 dan 1050 adalah hasil penjumlahan, bukan nilai tunggal produk B.'
    }
  },

  /* 14 — Pasangan nama-negara */
  {
    question: 'Perhatikan daftar delegasi berikut:\n\n  Ahmad    — Indonesia\n  Pierre   — Perancis\n  Tanaka   — Jepang\n  Carlos   — Brasil\n  Yusupov  — Uzbekistan\n\nDelegasi dari Brasil bernama...',
    options: ['Ahmad', 'Pierre', 'Tanaka', 'Carlos', 'Yusupov'],
    answer: 3,
    explanation: {
      how: 'Cari baris "Brasil" dalam daftar: Carlos — Brasil.',
      why_correct: 'Carlos adalah delegasi dari Brasil (baris keempat).',
      why_wrong: 'Ahmad = Indonesia. Pierre = Perancis. Tanaka = Jepang. Yusupov = Uzbekistan.'
    }
  },

  /* 15 — Daftar hasil pertandingan */
  {
    question: 'Perhatikan hasil pertandingan babak penyisihan:\n\n  Pertandingan 1 : Tim A vs Tim B — Skor 2:1\n  Pertandingan 2 : Tim C vs Tim D — Skor 0:3\n  Pertandingan 3 : Tim E vs Tim F — Skor 1:1\n  Pertandingan 4 : Tim G vs Tim H — Skor 4:2\n\nBerapa skor pertandingan antara Tim E dan Tim F?',
    options: ['2:1', '0:3', '1:1', '4:2', '3:0'],
    answer: 2,
    explanation: {
      how: 'Cari baris dengan Tim E vs Tim F: Pertandingan 3 — Skor 1:1.',
      why_correct: 'Tim E vs Tim F = Skor 1:1 (Pertandingan 3).',
      why_wrong: '2:1 = Tim A vs Tim B. 0:3 = Tim C vs Tim D. 4:2 = Tim G vs Tim H. 3:0 tidak ada dalam daftar.'
    }
  },

  /* 16 — Cerita: urutan & detail */
  {
    question: 'Bacalah teks berikut:\n\n"Pak Joko mempunyai 4 anak: Rina (12 tahun), Doni (9 tahun), Sari (15 tahun), dan Bayu (7 tahun). Rina hobi menggambar, Doni hobi sepak bola, Sari hobi membaca, dan Bayu hobi bermain lego."\n\nSiapakah anak Pak Joko yang paling muda?',
    options: ['Rina', 'Doni', 'Sari', 'Bayu', 'Pak Joko'],
    answer: 3,
    explanation: {
      how: 'Bandingkan usia keempat anak: Rina=12, Doni=9, Sari=15, Bayu=7. Yang terkecil adalah 7 tahun = Bayu.',
      why_correct: 'Bayu berusia 7 tahun — paling muda di antara keempat anak.',
      why_wrong: 'Rina=12 tahun. Doni=9 tahun. Sari=15 tahun (paling tua). Pak Joko adalah orang tua, bukan anak.'
    }
  },

  /* 17 — Kode warna-angka */
  {
    question: 'Perhatikan kode warna berikut:\n\n  Merah  = 10   Biru   = 25\n  Hijau  = 15   Kuning = 30\n  Ungu   = 20   Oranye = 35\n\nBerapakah selisih antara kode Kuning dan kode Merah?',
    options: ['10', '15', '20', '25', '30'],
    answer: 2,
    explanation: {
      how: 'Kuning=30, Merah=10. Selisih = 30-10 = 20.',
      why_correct: '30 − 10 = 20.',
      why_wrong: '10: selisih Merah-Biru bukan ini. 15: selisih Hijau-Merah. 25: nilai kode Biru. 30: nilai kode Kuning itu sendiri.'
    }
  },

  /* 18 — Daftar penumpang */
  {
    question: 'Perhatikan daftar penumpang kereta berikut:\n\n  Kursi 1A : Fauzi    — Tujuan Bandung\n  Kursi 1B : Gina     — Tujuan Cirebon\n  Kursi 2A : Hendra   — Tujuan Surabaya\n  Kursi 2B : Indah    — Tujuan Yogyakarta\n  Kursi 3A : Jaya     — Tujuan Solo\n\nSiapa penumpang di kursi 2B?',
    options: ['Fauzi', 'Gina', 'Hendra', 'Indah', 'Jaya'],
    answer: 3,
    explanation: {
      how: 'Cari baris "Kursi 2B": Indah — Tujuan Yogyakarta.',
      why_correct: 'Kursi 2B ditempati Indah.',
      why_wrong: 'Fauzi = 1A. Gina = 1B. Hendra = 2A. Jaya = 3A.'
    }
  },

  /* 19 — Cerita: transaksi keuangan */
  {
    question: 'Bacalah teks berikut:\n\n"Toko Maju mencatat penjualan selama 3 hari: Senin Rp2.500.000, Selasa Rp1.800.000, dan Rabu Rp3.200.000. Pada Kamis toko tutup. Jumat penjualan kembali sebesar Rp2.100.000."\n\nBerapa penjualan toko pada hari Selasa?',
    options: ['Rp2.500.000', 'Rp1.800.000', 'Rp3.200.000', 'Rp2.100.000', 'Rp0'],
    answer: 1,
    explanation: {
      how: 'Cari data hari Selasa dalam teks: "Selasa Rp1.800.000".',
      why_correct: 'Penjualan hari Selasa = Rp1.800.000.',
      why_wrong: 'Rp2.500.000 = Senin. Rp3.200.000 = Rabu. Rp2.100.000 = Jumat. Rp0 = Kamis (toko tutup).'
    }
  },

  /* 20 — Urutan alfabet & posisi */
  {
    question: 'Perhatikan daftar nama yang diurutkan secara alfabetis:\n\n  1. Agus\n  2. Bima\n  3. Catur\n  4. Diana\n  5. Eka\n  6. Fajar\n  7. Gilang\n\nNama siapakah yang berada di posisi ke-5?',
    options: ['Diana', 'Eka', 'Fajar', 'Gilang', 'Catur'],
    answer: 1,
    explanation: {
      how: 'Hitung urutan: 1=Agus, 2=Bima, 3=Catur, 4=Diana, 5=Eka.',
      why_correct: 'Posisi ke-5 = Eka.',
      why_wrong: 'Diana = posisi 4. Fajar = posisi 6. Gilang = posisi 7. Catur = posisi 3.'
    }
  },

  /* 21 — Peta rute */
  {
    question: 'Perhatikan informasi rute perjalanan berikut:\n\n  Jakarta  → Cikarang  : 45 km\n  Cikarang → Karawang  : 30 km\n  Karawang → Subang    : 55 km\n  Subang   → Bandung   : 40 km\n\nBerapa jarak dari Cikarang ke Subang (melewati Karawang)?',
    options: ['30 km', '55 km', '75 km', '85 km', '170 km'],
    answer: 3,
    explanation: {
      how: 'Cikarang→Karawang=30 km, Karawang→Subang=55 km. Jumlah: 30+55=85 km.',
      why_correct: 'Jarak Cikarang ke Subang lewat Karawang = 30 + 55 = 85 km.',
      why_wrong: '30 km: hanya Cikarang→Karawang. 55 km: hanya Karawang→Subang. 75 km: 30+45 (salah rute). 170 km: total semua rute.'
    }
  },

  /* 22 — Tabel jadwal piket */
  {
    question: 'Perhatikan jadwal piket kelas berikut:\n\n  Senin   : Aldo, Bina\n  Selasa  : Cika, Dian\n  Rabu    : Aldo, Erna\n  Kamis   : Bina, Faiz\n  Jumat   : Cika, Gilang\n\nSiapakah yang piket pada hari Kamis?',
    options: ['Aldo dan Bina', 'Cika dan Dian', 'Aldo dan Erna', 'Bina dan Faiz', 'Cika dan Gilang'],
    answer: 3,
    explanation: {
      how: 'Cari baris "Kamis": Bina, Faiz.',
      why_correct: 'Piket Kamis: Bina dan Faiz.',
      why_wrong: 'Aldo & Bina = Senin. Cika & Dian = Selasa. Aldo & Erna = Rabu. Cika & Gilang = Jumat.'
    }
  },

  /* 23 — Cerita: data pegawai */
  {
    question: 'Bacalah teks berikut:\n\n"Departemen IT memiliki 5 pegawai. Hasan bergabung tahun 2018, Irma bergabung tahun 2015, Joko bergabung tahun 2020, Kira bergabung tahun 2017, dan Leni bergabung tahun 2019."\n\nSiapakah pegawai yang paling lama bekerja di departemen IT?',
    options: ['Hasan', 'Irma', 'Joko', 'Kira', 'Leni'],
    answer: 1,
    explanation: {
      how: 'Bandingkan tahun bergabung: Hasan=2018, Irma=2015, Joko=2020, Kira=2017, Leni=2019. Tahun paling awal = paling lama bekerja = 2015 = Irma.',
      why_correct: 'Irma bergabung tahun 2015 — paling awal, sehingga paling lama bekerja.',
      why_wrong: 'Hasan=2018, Kira=2017, Leni=2019, Joko=2020 — semua bergabung setelah Irma.'
    }
  },

  /* 24 — Daftar produk & kategori */
  {
    question: 'Perhatikan daftar inventaris berikut:\n\n  INV-A01 : Laptop       — Elektronik\n  INV-B02 : Meja Kerja   — Furnitur\n  INV-C03 : Printer      — Elektronik\n  INV-D04 : Lemari Arsip — Furnitur\n  INV-E05 : Proyektor    — Elektronik\n\nBarang manakah yang masuk kategori Furnitur?',
    options: ['Laptop dan Printer', 'Meja Kerja dan Lemari Arsip', 'Printer dan Proyektor', 'Laptop dan Proyektor', 'Semua barang'],
    answer: 1,
    explanation: {
      how: 'Filter baris dengan kategori "Furnitur": INV-B02 Meja Kerja dan INV-D04 Lemari Arsip.',
      why_correct: 'Meja Kerja (INV-B02) dan Lemari Arsip (INV-D04) adalah kategori Furnitur.',
      why_wrong: 'Laptop, Printer, Proyektor = kategori Elektronik. Semua barang tidak benar karena ada elektronik.'
    }
  },

  /* 25 — Cerita: perjalanan waktu */
  {
    question: 'Bacalah teks berikut:\n\n"Kereta berangkat dari Stasiun Gambir pukul 07.20. Pemberhentian pertama di Stasiun Jatinegara pukul 07.45. Kemudian berhenti di Stasiun Bekasi pukul 08.10. Tiba di Stasiun Cikarang pukul 08.40."\n\nPukul berapa kereta tiba di Stasiun Bekasi?',
    options: ['07.20', '07.45', '08.10', '08.40', '09.00'],
    answer: 2,
    explanation: {
      how: 'Cari informasi Stasiun Bekasi: "berhenti di Stasiun Bekasi pukul 08.10".',
      why_correct: 'Kereta tiba di Stasiun Bekasi pukul 08.10.',
      why_wrong: '07.20 = berangkat dari Gambir. 07.45 = tiba di Jatinegara. 08.40 = tiba di Cikarang. 09.00 tidak disebutkan.'
    }
  },

  /* 26 — Matriks kode 3x3 */
  {
    question: 'Perhatikan matriks kode berikut:\n\n  Baris 1: Alpha — Beta  — Gamma\n  Baris 2: Delta — Epsilon— Zeta\n  Baris 3: Eta   — Theta  — Iota\n\nKode apakah yang berada di Baris 2, Kolom 3?',
    options: ['Delta', 'Epsilon', 'Zeta', 'Eta', 'Theta'],
    answer: 2,
    explanation: {
      how: 'Navigasikan ke Baris 2 (baris tengah): Delta — Epsilon — Zeta. Kolom 3 = item ketiga = Zeta.',
      why_correct: 'Baris 2, Kolom 3 = Zeta.',
      why_wrong: 'Delta = Baris 2 Kolom 1. Epsilon = Baris 2 Kolom 2. Eta = Baris 3 Kolom 1. Theta = Baris 3 Kolom 2.'
    }
  },

  /* 27 — Cerita: urutan pembayaran */
  {
    question: 'Bacalah teks berikut:\n\n"Di loket pembayaran, ada 5 orang antre: Wati, Xena, Yadi, Zaki, dan Arif. Wati adalah orang pertama. Xena berada di belakang Yadi. Yadi berada langsung di belakang Wati. Zaki berada di posisi terakhir. Arif berada di antara Xena dan Zaki."\n\nSiapakah yang berada di posisi keempat?',
    options: ['Wati', 'Yadi', 'Xena', 'Arif', 'Zaki'],
    answer: 3,
    explanation: {
      how: 'Susun urutan: Wati=1, Yadi=2 (langsung di belakang Wati), Xena=3 (di belakang Yadi), Arif=4 (antara Xena dan Zaki), Zaki=5.',
      why_correct: 'Arif berada di posisi keempat.',
      why_wrong: 'Wati=1. Yadi=2. Xena=3. Zaki=5.'
    }
  },

  /* 28 — Tabel jadwal penerbangan */
  {
    question: 'Perhatikan jadwal penerbangan berikut:\n\n  GA-101 : Jakarta → Bali      — 06.00\n  GA-202 : Jakarta → Surabaya  — 07.30\n  GA-303 : Jakarta → Medan     — 09.00\n  GA-404 : Jakarta → Makassar  — 11.15\n  GA-505 : Jakarta → Balikpapan— 13.45\n\nPenerbangan dengan nomor GA-303 tujuan ke mana?',
    options: ['Bali', 'Surabaya', 'Medan', 'Makassar', 'Balikpapan'],
    answer: 2,
    explanation: {
      how: 'Cari baris GA-303: Jakarta → Medan — 09.00.',
      why_correct: 'GA-303 terbang ke Medan.',
      why_wrong: 'GA-101 = Bali. GA-202 = Surabaya. GA-404 = Makassar. GA-505 = Balikpapan.'
    }
  },

  /* 29 — Cerita: spesifikasi barang */
  {
    question: 'Bacalah teks berikut:\n\n"Perusahaan membeli 4 unit laptop dengan spesifikasi berbeda:\n• Laptop A: RAM 8 GB, SSD 256 GB, harga Rp8.500.000\n• Laptop B: RAM 16 GB, SSD 512 GB, harga Rp12.000.000\n• Laptop C: RAM 4 GB, SSD 128 GB, harga Rp5.500.000\n• Laptop D: RAM 32 GB, SSD 1 TB, harga Rp18.000.000"\n\nLaptop manakah yang memiliki RAM 16 GB?',
    options: ['Laptop A', 'Laptop B', 'Laptop C', 'Laptop D', 'Tidak ada yang 16 GB'],
    answer: 1,
    explanation: {
      how: 'Cari spesifikasi "RAM 16 GB": Laptop B — RAM 16 GB, SSD 512 GB.',
      why_correct: 'Laptop B memiliki RAM 16 GB.',
      why_wrong: 'Laptop A = 8 GB. Laptop C = 4 GB. Laptop D = 32 GB. Semua laptop ada dalam daftar.'
    }
  },

  /* 30 — Deret huruf berpola */
  {
    question: 'Perhatikan deret berikut yang diberikan sebagai hafalan:\n\n  P — Q — R — S — T — U — V — W\n  (Posisi: 1 — 2 — 3 — 4 — 5 — 6 — 7 — 8)\n\nHuruf apakah yang berada di posisi ke-6?',
    options: ['T', 'U', 'V', 'W', 'S'],
    answer: 1,
    explanation: {
      how: 'Hitung posisi: P=1, Q=2, R=3, S=4, T=5, U=6.',
      why_correct: 'Posisi ke-6 = U.',
      why_wrong: 'T = posisi 5. V = posisi 7. W = posisi 8. S = posisi 4.'
    }
  },

  /* 31 — Cerita: data workshop */
  {
    question: 'Bacalah teks berikut:\n\n"Workshop diadakan selama 3 hari. Hari pertama diisi materi Kepemimpinan oleh Dr. Hana. Hari kedua diisi materi Komunikasi oleh Prof. Riko dan materi Negosiasi oleh Dr. Siti. Hari ketiga diisi materi Manajemen Waktu oleh Prof. Andi."\n\nSiapakah yang mengisi materi Negosiasi?',
    options: ['Dr. Hana', 'Prof. Riko', 'Dr. Siti', 'Prof. Andi', 'Tidak disebutkan'],
    answer: 2,
    explanation: {
      how: 'Cari kata "Negosiasi" dalam teks: "materi Negosiasi oleh Dr. Siti" — ada di hari kedua.',
      why_correct: 'Dr. Siti mengisi materi Negosiasi.',
      why_wrong: 'Dr. Hana = Kepemimpinan. Prof. Riko = Komunikasi. Prof. Andi = Manajemen Waktu.'
    }
  },

  /* 32 — Pasangan simbol-nilai */
  {
    question: 'Perhatikan tabel nilai simbol berikut:\n\n  ★ = 5    ♦ = 8    ▲ = 3\n  ● = 7    ■ = 2    ✦ = 9\n\nBerapakah hasil dari ★ × ▲?',
    options: ['8', '12', '15', '21', '25'],
    answer: 2,
    explanation: {
      how: 'Cari nilai ★=5 dan ▲=3. Hitung: 5 × 3 = 15.',
      why_correct: '★ × ▲ = 5 × 3 = 15.',
      why_wrong: '8 = nilai ♦. 12 = ■×● atau 2×6 bukan dari daftar ini. 21 = ●×▲ = 7×3. 25 = ★×★.'
    }
  },

  /* 33 — Daftar buku perpustakaan */
  {
    question: 'Perhatikan katalog buku berikut:\n\n  BK-001 : "Negeri 5 Menara"      — A. Fuadi      — 2009\n  BK-002 : "Laskar Pelangi"       — Andrea Hirata — 2005\n  BK-003 : "Bumi Manusia"         — Pramoedya A.T.— 1980\n  BK-004 : "Perahu Kertas"        — Dewi Lestari  — 2009\n  BK-005 : "Pulang"               — Tere Liye     — 2015\n\nBuku "Bumi Manusia" ditulis oleh siapa?',
    options: ['A. Fuadi', 'Andrea Hirata', 'Pramoedya A.T.', 'Dewi Lestari', 'Tere Liye'],
    answer: 2,
    explanation: {
      how: 'Cari baris "Bumi Manusia": BK-003 — Pramoedya A.T. — 1980.',
      why_correct: '"Bumi Manusia" ditulis oleh Pramoedya Ananta Toer (Pramoedya A.T.).',
      why_wrong: 'A. Fuadi = Negeri 5 Menara. Andrea Hirata = Laskar Pelangi. Dewi Lestari = Perahu Kertas. Tere Liye = Pulang.'
    }
  },

  /* 34 — Cerita: persediaan barang */
  {
    question: 'Bacalah teks berikut:\n\n"Apotek Sehat mencatat stok obat pada hari Senin:\n- Paracetamol : 150 strip\n- Amoxicillin  : 80 strip\n- Antasida     : 200 tablet\n- Vitamin C    : 300 tablet\n- Ibuprofen    : 95 strip\n\nPada hari Selasa, terjual 45 strip Paracetamol."\n\nBerapa stok Paracetamol yang tersisa setelah hari Selasa?',
    options: ['95 strip', '100 strip', '105 strip', '110 strip', '150 strip'],
    answer: 2,
    explanation: {
      how: 'Stok awal Paracetamol = 150 strip. Terjual = 45 strip. Sisa = 150 − 45 = 105 strip.',
      why_correct: '150 − 45 = 105 strip.',
      why_wrong: '95 = stok Ibuprofen. 100 = 150−50 (terjual 50, bukan 45). 110 = 150−40 (terjual 40, bukan 45). 150 = stok awal sebelum penjualan.'
    }
  },

  /* 35 — Tabel lengkap: rekap memori */
  {
    question: 'Perhatikan tabel rekap proyek berikut:\n\n  Proyek  | Ketua    | Anggota | Deadline    | Status\n  --------|----------|---------|-------------|----------\n  Alpha   | Rudi     | 4 orang | 30 Jan 2025 | Selesai\n  Beta    | Maya     | 6 orang | 15 Feb 2025 | Berjalan\n  Gamma   | Tono     | 3 orang | 28 Feb 2025 | Belum\n  Delta   | Lina     | 5 orang | 10 Mar 2025 | Berjalan\n  Epsilon | Rudi     | 7 orang | 20 Mar 2025 | Belum\n\nProyek manakah yang diketuai oleh Rudi DAN berstatus "Belum"?',
    options: ['Proyek Alpha', 'Proyek Beta', 'Proyek Gamma', 'Proyek Delta', 'Proyek Epsilon'],
    answer: 4,
    explanation: {
      how: 'Filter dua syarat: Ketua=Rudi DAN Status=Belum. Rudi = Proyek Alpha (Selesai) dan Epsilon (Belum). Yang memenuhi keduanya = Epsilon.',
      why_correct: 'Proyek Epsilon: Ketua=Rudi ✓, Status=Belum ✓.',
      why_wrong: 'Alpha: Rudi tapi status Selesai. Beta: ketua Maya. Gamma: ketua Tono. Delta: ketua Lina.'
    }
  }

];
