/* =============================================
   SUBTES B — Aritmatika & Soal Cerita
   35 soal | Timer: 13 menit
   Format tiap soal:
     question     : string soal
     options      : array 5 pilihan (A–E)
     answer       : index jawaban benar (0=A, 1=B, 2=C, 3=D, 4=E)
     explanation  :
       how         : cara menjawab
       why_correct : alasan jawaban benar
       why_wrong   : alasan opsi lain salah
   ============================================= */

window.SUBTES_B = [

  /* 1 */
  {
    question: 'Berapakah hasil dari 125 × 8?',
    options: ['900', '950', '1.000', '1.050', '1.100'],
    answer: 2,
    explanation: {
      how: 'Gunakan sifat distributif: 125 × 8 = 125 × 8. Cara cepat: 125 × 8 = 1000 (karena 125 × 8 = 1000, ingat 8 × 125 = 8 × 100 + 8 × 25 = 800 + 200 = 1000).',
      why_correct: '1.000 adalah hasil perkalian langsung 125 × 8 = 1.000.',
      why_wrong: 'A(900)=125×7,2. B(950)=125×7,6. D(1.050)=125×8,4. E(1.100)=125×8,8. Semua bukan bilangan bulat yang benar.'
    }
  },

  /* 2 */
  {
    question: 'Sebuah toko menjual 240 pensil dengan harga Rp750 per pensil. Berapa total pendapatan toko tersebut?',
    options: ['Rp162.000', 'Rp172.000', 'Rp180.000', 'Rp192.000', 'Rp200.000'],
    answer: 2,
    explanation: {
      how: 'Total pendapatan = jumlah barang × harga satuan = 240 × 750. Hitung: 240 × 750 = 240 × 700 + 240 × 50 = 168.000 + 12.000 = 180.000.',
      why_correct: 'Rp180.000 = 240 × 750, hasil perkalian yang benar.',
      why_wrong: 'A(162.000)=240×675. B(172.000): bukan hasil 240×750. D(192.000)=240×800. E(200.000)=240×833.'
    }
  },

  /* 3 */
  {
    question: 'Jika 3/4 dari suatu bilangan adalah 54, berapakah bilangan tersebut?',
    options: ['60', '64', '70', '72', '76'],
    answer: 3,
    explanation: {
      how: 'Misalkan bilangan = x. Maka 3/4 × x = 54 → x = 54 × (4/3) = 54 × 4 ÷ 3 = 216 ÷ 3 = 72.',
      why_correct: '72 × 3/4 = 54. Terbukti benar.',
      why_wrong: 'A(60): 60×3/4=45≠54. B(64): 64×3/4=48≠54. C(70): 70×3/4=52,5≠54. E(76): 76×3/4=57≠54.'
    }
  },

  /* 4 */
  {
    question: 'Seorang pekerja dibayar Rp85.000 per hari. Jika ia bekerja 26 hari dalam sebulan, berapa gajinya bulan itu?',
    options: ['Rp2.100.000', 'Rp2.150.000', 'Rp2.200.000', 'Rp2.210.000', 'Rp2.250.000'],
    answer: 3,
    explanation: {
      how: 'Gaji = 85.000 × 26. Hitung: 85.000 × 26 = 85.000 × 20 + 85.000 × 6 = 1.700.000 + 510.000 = 2.210.000.',
      why_correct: 'Rp2.210.000 = 85.000 × 26, hasil perkalian yang tepat.',
      why_wrong: 'A(2.100.000)=85.000×24,7. B(2.150.000)=85.000×25,3. C(2.200.000)=85.000×25,9. E(2.250.000)=85.000×26,5.'
    }
  },

  /* 5 */
  {
    question: 'Sebuah mobil menempuh jarak 360 km dalam 4,5 jam. Berapa kecepatan rata-rata mobil tersebut?',
    options: ['70 km/jam', '75 km/jam', '78 km/jam', '80 km/jam', '85 km/jam'],
    answer: 3,
    explanation: {
      how: 'Kecepatan rata-rata = jarak ÷ waktu = 360 ÷ 4,5. Konversi: 360 ÷ 4,5 = 3600 ÷ 45 = 80.',
      why_correct: '80 km/jam = 360 ÷ 4,5. Cek: 80 × 4,5 = 360 ✓.',
      why_wrong: 'A(70): 70×4,5=315≠360. B(75): 75×4,5=337,5≠360. C(78): 78×4,5=351≠360. E(85): 85×4,5=382,5≠360.'
    }
  },

  /* 6 */
  {
    question: 'Harga sebuah buku setelah diskon 20% adalah Rp56.000. Berapa harga asli buku tersebut?',
    options: ['Rp62.000', 'Rp67.200', 'Rp68.000', 'Rp70.000', 'Rp72.000'],
    answer: 3,
    explanation: {
      how: 'Harga setelah diskon = harga asli × (1 − 0,20) = harga asli × 0,80. Maka harga asli = 56.000 ÷ 0,80 = 70.000.',
      why_correct: 'Rp70.000 × 0,80 = Rp56.000 ✓.',
      why_wrong: 'A(62.000): 62.000×0,80=49.600. B(67.200): 67.200×0,80=53.760. C(68.000): 68.000×0,80=54.400. E(72.000): 72.000×0,80=57.600.'
    }
  },

  /* 7 */
  {
    question: 'Rata-rata nilai ulangan 8 siswa adalah 75. Jika satu siswa baru bergabung dengan nilai 83, berapa rata-rata nilai sekarang?',
    options: ['75', '75,5', '76', '76,5', '77'],
    answer: 2,
    explanation: {
      how: 'Total nilai 8 siswa = 8 × 75 = 600. Total dengan siswa baru = 600 + 83 = 683. Rata-rata baru = 683 ÷ 9 = 75,89 ≈ 76.',
      why_correct: '683 ÷ 9 = 75,888... yang dibulatkan ke pilihan terdekat adalah 76.',
      why_wrong: 'A(75): rata-rata lama. B(75,5): 75,5×9=679,5≠683. D(76,5): 76,5×9=688,5≠683. E(77): 77×9=693≠683.'
    }
  },

  /* 8 */
  {
    question: 'Sebuah tangki berisi 2.400 liter air. Setiap jam, 150 liter air dialirkan keluar. Setelah berapa jam tangki akan kosong?',
    options: ['12 jam', '14 jam', '16 jam', '18 jam', '20 jam'],
    answer: 2,
    explanation: {
      how: 'Waktu = volume ÷ laju aliran = 2.400 ÷ 150 = 16.',
      why_correct: '16 jam × 150 liter/jam = 2.400 liter ✓.',
      why_wrong: 'A(12): 12×150=1.800≠2.400. B(14): 14×150=2.100≠2.400. D(18): 18×150=2.700≠2.400. E(20): 20×150=3.000≠2.400.'
    }
  },

  /* 9 */
  {
    question: 'Pak Budi memiliki sebidang tanah seluas 1.200 m². Ia menjual 2/5 bagian tanahnya. Berapa m² tanah yang masih dimiliki Pak Budi?',
    options: ['480 m²', '600 m²', '680 m²', '720 m²', '750 m²'],
    answer: 3,
    explanation: {
      how: 'Tanah yang terjual = 2/5 × 1.200 = 480 m². Sisa tanah = 1.200 − 480 = 720 m².',
      why_correct: '720 m² = 1.200 − 480. Juga bisa: 3/5 × 1.200 = 720 ✓.',
      why_wrong: 'A(480): ini bagian yang dijual, bukan sisa. B(600): setengah dari 1.200. C(680): tidak sesuai perhitungan. E(750): 5/8 dari 1.200.'
    }
  },

  /* 10 */
  {
    question: 'Jika 5 mesin dapat menyelesaikan pekerjaan dalam 12 hari, berapa hari yang diperlukan 10 mesin untuk menyelesaikan pekerjaan yang sama?',
    options: ['4 hari', '5 hari', '6 hari', '8 hari', '10 hari'],
    answer: 2,
    explanation: {
      how: 'Ini berbanding terbalik: mesin × hari = konstan. 5 × 12 = 60. Dengan 10 mesin: hari = 60 ÷ 10 = 6.',
      why_correct: '6 hari × 10 mesin = 60 = 5 mesin × 12 hari ✓.',
      why_wrong: 'A(4): 10×4=40≠60. B(5): 10×5=50≠60. D(8): 10×8=80≠60. E(10): jumlah mesin sama dengan hari, tidak ada dasar logisnya.'
    }
  },

  /* 11 */
  {
    question: 'Sebuah toko memberikan diskon 15% lalu diskon tambahan 10%. Berapa persen diskon total sebenarnya?',
    options: ['23,5%', '24,5%', '25%', '25,5%', '26%'],
    answer: 0,
    explanation: {
      how: 'Diskon bertingkat tidak dijumlah langsung. Harga setelah diskon 15% = 85% dari harga asli. Setelah diskon 10% lagi = 85% × 90% = 76,5% dari harga asli. Diskon total = 100% − 76,5% = 23,5%.',
      why_correct: '23,5% karena 1 − (0,85 × 0,90) = 1 − 0,765 = 0,235 = 23,5%.',
      why_wrong: 'B(24,5%), C(25%), D(25,5%), E(26%): semua lebih dari 23,5%. Menjumlah 15%+10%=25% (C) adalah kesalahan umum karena mengabaikan efek bertingkat.'
    }
  },

  /* 12 */
  {
    question: 'Seorang pedagang membeli barang seharga Rp400.000 dan menjualnya dengan keuntungan 25%. Berapa harga jual barang tersebut?',
    options: ['Rp450.000', 'Rp475.000', 'Rp480.000', 'Rp500.000', 'Rp525.000'],
    answer: 3,
    explanation: {
      how: 'Harga jual = harga beli + keuntungan = 400.000 + (25% × 400.000) = 400.000 + 100.000 = 500.000.',
      why_correct: 'Rp500.000 = 400.000 × 1,25. Keuntungan = 100.000 = 25% × 400.000 ✓.',
      why_wrong: 'A(450.000): untung 12,5%. B(475.000): untung 18,75%. C(480.000): untung 20%. E(525.000): untung 31,25%.'
    }
  },

  /* 13 */
  {
    question: 'Jarak antara kota A dan kota B adalah 450 km. Sebuah bus berangkat dari kota A pukul 07.00 dengan kecepatan 90 km/jam. Pukul berapa bus tiba di kota B?',
    options: ['11.00', '11.30', '12.00', '12.30', '13.00'],
    answer: 2,
    explanation: {
      how: 'Waktu tempuh = jarak ÷ kecepatan = 450 ÷ 90 = 5 jam. Tiba = 07.00 + 5 jam = 12.00.',
      why_correct: 'Pukul 12.00 = 07.00 + 5 jam. 90 km/jam × 5 jam = 450 km ✓.',
      why_wrong: 'A(11.00): 4 jam perjalanan, 90×4=360≠450. B(11.30): 4,5 jam, 90×4,5=405≠450. D(12.30): 5,5 jam, 90×5,5=495≠450. E(13.00): 6 jam, 90×6=540≠450.'
    }
  },

  /* 14 */
  {
    question: 'Sebuah kolam renang dapat diisi penuh oleh pipa A dalam 6 jam dan pipa B dalam 12 jam. Jika kedua pipa dibuka bersamaan, berapa jam kolam akan penuh?',
    options: ['3 jam', '4 jam', '4,5 jam', '5 jam', '6 jam'],
    answer: 1,
    explanation: {
      how: 'Kapasitas per jam: pipa A = 1/6, pipa B = 1/12. Bersama = 1/6 + 1/12 = 2/12 + 1/12 = 3/12 = 1/4. Waktu = 1 ÷ (1/4) = 4 jam.',
      why_correct: '4 jam: (1/6 + 1/12) × 4 = (3/12) × 4 = 12/12 = 1 (penuh) ✓.',
      why_wrong: 'A(3): 3×(1/6+1/12)=3×1/4=3/4<1. C(4,5): 4,5×1/4=1,125>1. D(5): 5×1/4=1,25>1. E(6): sama dengan pipa A saja, mengabaikan pipa B.'
    }
  },

  /* 15 */
  {
    question: 'Sebuah proyek dapat diselesaikan oleh 15 orang dalam 24 hari. Jika pekerjaan harus selesai dalam 18 hari, berapa orang yang dibutuhkan?',
    options: ['18 orang', '20 orang', '22 orang', '25 orang', '30 orang'],
    answer: 1,
    explanation: {
      how: 'Orang × hari = konstan. 15 × 24 = 360. Orang yang dibutuhkan = 360 ÷ 18 = 20.',
      why_correct: '20 orang × 18 hari = 360 = 15 orang × 24 hari ✓.',
      why_wrong: 'A(18): 18×18=324≠360. C(22): 22×18=396≠360. D(25): 25×18=450≠360. E(30): 30×18=540≠360.'
    }
  },

  /* 16 */
  {
    question: 'Jika x + y = 10 dan x − y = 4, berapakah nilai xy?',
    options: ['16', '18', '20', '21', '24'],
    answer: 3,
    explanation: {
      how: 'Jumlahkan kedua persamaan: 2x = 14 → x = 7. Substitusi: 7 + y = 10 → y = 3. xy = 7 × 3 = 21.',
      why_correct: 'xy = 21. Cek: x+y=7+3=10 ✓, x−y=7−3=4 ✓.',
      why_wrong: 'A(16): xy jika x=4,y=4 tapi 4−4=0≠4. B(18): misalnya x=6,y=3 tapi 6+3=9≠10. C(20): x=5,y=4 tapi 5−4=1≠4. E(24): x=8,y=3 tapi 8+3=11≠10.'
    }
  },

  /* 17 */
  {
    question: 'Sebuah kapal berlayar dari pelabuhan A ke pelabuhan B dengan kecepatan 25 knot. Jika jarak A ke B adalah 300 mil laut, berapa lama perjalanan tersebut?',
    options: ['10 jam', '11 jam', '12 jam', '13 jam', '15 jam'],
    answer: 2,
    explanation: {
      how: 'Waktu = jarak ÷ kecepatan = 300 ÷ 25 = 12 jam.',
      why_correct: '12 jam × 25 knot = 300 mil laut ✓.',
      why_wrong: 'A(10): 10×25=250≠300. B(11): 11×25=275≠300. D(13): 13×25=325≠300. E(15): 15×25=375≠300.'
    }
  },

  /* 18 */
  {
    question: 'Bu Ani memiliki Rp1.200.000. Ia menghabiskan 35% untuk belanja kebutuhan pokok dan 20% untuk membayar tagihan. Sisa uang Bu Ani adalah...',
    options: ['Rp480.000', 'Rp540.000', 'Rp560.000', 'Rp580.000', 'Rp600.000'],
    answer: 1,
    explanation: {
      how: 'Persentase yang dihabiskan = 35% + 20% = 55%. Sisa = 100% − 55% = 45%. Sisa uang = 45% × 1.200.000 = 0,45 × 1.200.000 = 540.000.',
      why_correct: 'Rp540.000 = 1.200.000 × 0,45. Cek: 420.000 (35%) + 240.000 (20%) = 660.000 dihabiskan. Sisa = 1.200.000 − 660.000 = 540.000 ✓.',
      why_wrong: 'A(480.000)=40% dari 1.200.000. C(560.000): tidak sesuai 45%. E(600.000)=50% dari 1.200.000.'
    }
  },

  /* 19 */
  {
    question: 'Keliling sebuah persegi panjang adalah 56 cm. Jika panjangnya 16 cm, berapa luas persegi panjang tersebut?',
    options: ['168 cm²', '176 cm²', '192 cm²', '196 cm²', '200 cm²'],
    answer: 2,
    explanation: {
      how: 'Keliling = 2(p + l). 56 = 2(16 + l) → 28 = 16 + l → l = 12 cm. Luas = p × l = 16 × 12 = 192 cm².',
      why_correct: '192 cm² = 16 × 12. Cek keliling: 2(16+12)=2×28=56 ✓.',
      why_wrong: 'A(168): 16×10,5. B(176): 16×11. D(196): 16×12,25. E(200): 16×12,5.'
    }
  },

  /* 20 */
  {
    question: 'Sebuah barang dibeli dengan harga Rp600.000 dan dijual merugi 15%. Berapa harga jual barang tersebut?',
    options: ['Rp480.000', 'Rp490.000', 'Rp500.000', 'Rp510.000', 'Rp540.000'],
    answer: 3,
    explanation: {
      how: 'Harga jual = harga beli − rugi = 600.000 − (15% × 600.000) = 600.000 − 90.000 = 510.000.',
      why_correct: 'Rp510.000 = 600.000 × (1 − 0,15) = 600.000 × 0,85 ✓.',
      why_wrong: 'A(480.000)=600.000×0,80 (rugi 20%). B(490.000)=600.000×0,817. C(500.000)=600.000×0,833. E(540.000)=600.000×0,90 (rugi 10%).'
    }
  },

  /* 21 */
  {
    question: 'Lima tahun lalu, umur Andi 3 kali umur Budi. Sekarang jumlah umur mereka 50 tahun. Berapa umur Andi sekarang?',
    options: ['30 tahun', '32 tahun', '35 tahun', '38 tahun', '40 tahun'],
    answer: 2,
    explanation: {
      how: 'Misalkan umur Budi sekarang = b. Andi sekarang = 50 − b. Lima tahun lalu: Andi = (50−b)−5 = 45−b, Budi = b−5. Persamaan: 45−b = 3(b−5) → 45−b = 3b−15 → 60 = 4b → b = 15. Andi = 50−15 = 35.',
      why_correct: 'Andi = 35, Budi = 15. Cek: 5 tahun lalu Andi=30, Budi=10. 30 = 3×10 ✓. Jumlah sekarang = 35+15=50 ✓.',
      why_wrong: 'A(30): 30+Budi=50→Budi=20; 5 tahun lalu: 25 vs 15, 25≠3×15. B(32): 32+18=50; 5 tahun lalu: 27 vs 13, 27≠3×13. D(38): 38+12=50; 5 tahun lalu: 33 vs 7, 33≠3×7. E(40): 40+10=50; 5 tahun lalu: 35 vs 5, 35=3×5+20 ✗.'
    }
  },

  /* 22 */
  {
    question: 'Seorang siswa mengerjakan 60% dari soal ujian dan mendapat 90% jawaban benar. Jika total soal 50, berapa soal yang dijawab benar?',
    options: ['24', '26', '27', '28', '30'],
    answer: 2,
    explanation: {
      how: 'Soal yang dikerjakan = 60% × 50 = 30 soal. Soal benar = 90% × 30 = 27 soal.',
      why_correct: '27 = 0,90 × 30 = 0,90 × (0,60 × 50) ✓.',
      why_wrong: 'A(24): 90% dari 26,7 ≈ 24, tapi ini bukan langkah yang benar. B(26): 86,7% dari 30. D(28): 93,3% dari 30. E(30): semua soal yang dikerjakan benar (100%).'
    }
  },

  /* 23 */
  {
    question: 'Sebuah kereta berangkat dari Kota X pukul 08.30 dengan kecepatan 100 km/jam. Kereta lain berangkat dari Kota Y (yang berjarak 500 km dari X) pada pukul 09.00 menuju X dengan kecepatan 150 km/jam. Pada pukul berapa kedua kereta berpapasan?',
    options: ['10.30', '10.48', '11.00', '11.12', '11.30'],
    answer: 1,
    explanation: {
      how: 'Saat kereta B berangkat (09.00), kereta A sudah berjalan 30 menit = 0,5 jam, menempuh 100×0,5=50 km. Sisa jarak = 500−50 = 450 km. Kecepatan gabungan = 100+150 = 250 km/jam. Waktu bertemu = 450÷250 = 1,8 jam = 1 jam 48 menit. Bertemu pukul 09.00 + 1 jam 48 menit = 10.48.',
      why_correct: '10.48 = 09.00 + 1 jam 48 menit. Cek: A menempuh (1,5+0,5)×100=200 km dari X; B menempuh 1,8×150=270 km dari Y. 200+270=470 km... Koreksi: dari 08.30, A berjalan 2 jam 18 menit = 2,3 jam → 230 km. B berjalan 1,8 jam → 270 km. 230+270=500 ✓.',
      why_wrong: 'A(10.30): terlalu cepat, hanya 1,5 jam setelah B berangkat. C(11.00): 2 jam setelah B, B menempuh 300 km, A menempuh 250+50=300... 300+300=600≠500. D(11.12) dan E(11.30): terlalu lambat.'
    }
  },

  /* 24 */
  {
    question: 'Modal usaha Rp5.000.000 menghasilkan keuntungan Rp300.000 dalam 6 bulan. Berapa persen keuntungan per tahun?',
    options: ['6%', '10%', '12%', '15%', '18%'],
    answer: 2,
    explanation: {
      how: 'Keuntungan 6 bulan = Rp300.000. Keuntungan per tahun (12 bulan) = 300.000 × 2 = 600.000. Persen per tahun = (600.000 ÷ 5.000.000) × 100 = 12%.',
      why_correct: '12% per tahun karena keuntungan tahunan 600.000 ÷ modal 5.000.000 = 0,12 = 12% ✓.',
      why_wrong: 'A(6%): 6%×5jt=300.000 — ini keuntungan per 6 bulan, bukan per tahun. B(10%): 10%×5jt=500.000≠600.000. D(15%): 15%×5jt=750.000≠600.000. E(18%): 18%×5jt=900.000≠600.000.'
    }
  },

  /* 25 */
  {
    question: 'Sebuah bak air berbentuk balok berukuran panjang 2 m, lebar 1,5 m, dan tinggi 1 m. Jika bak terisi 3/4 penuh, berapa liter air yang ada di bak? (1 m³ = 1.000 liter)',
    options: ['2.000 liter', '2.100 liter', '2.250 liter', '2.500 liter', '3.000 liter'],
    answer: 2,
    explanation: {
      how: 'Volume bak = p×l×t = 2×1,5×1 = 3 m³. Volume air = 3/4 × 3 = 2,25 m³. Dalam liter = 2,25 × 1.000 = 2.250 liter.',
      why_correct: '2.250 liter = 2,25 m³ × 1.000. Cek: 3/4 × 3 m³ = 2,25 m³ ✓.',
      why_wrong: 'A(2.000): 2 m³ = 2/3 bak. B(2.100): 2,1 m³. D(2.500): 2,5 m³ > 3/4 × 3. E(3.000): bak penuh.'
    }
  },

  /* 26 */
  {
    question: 'Jika harga 3 kg apel dan 2 kg jeruk adalah Rp68.000, sedangkan harga 2 kg apel dan 3 kg jeruk adalah Rp57.000, berapa harga 1 kg apel?',
    options: ['Rp12.000', 'Rp14.000', 'Rp16.000', 'Rp18.000', 'Rp20.000'],
    answer: 3,
    explanation: {
      how: 'Misalkan apel = a, jeruk = j. Persamaan: 3a+2j=68.000 ... (1), 2a+3j=57.000 ... (2). Kalikan (1)×3: 9a+6j=204.000. Kalikan (2)×2: 4a+6j=114.000. Kurangi: 5a=90.000 → a=18.000.',
      why_correct: 'a=18.000. Substitusi ke (1): 3×18.000+2j=68.000 → 54.000+2j=68.000 → j=7.000. Cek (2): 2×18.000+3×7.000=36.000+21.000=57.000 ✓.',
      why_wrong: 'A(12.000): 3×12.000+2j=68.000 → j=11.000; cek (2): 2×12.000+3×11.000=24.000+33.000=57.000. Ini kebetulan cocok di persamaan (2), artinya (a=12.000, j=11.000) JUGA solusi persamaan (2) — tetapi tidak cocok di persamaan (1): 3×12.000+2×11.000=36.000+22.000=58.000≠68.000 ✗. B(14.000): 3×14.000+2j=68.000→j=13.000; cek(2): 28.000+39.000=67.000≠57.000 ✗. C(16.000): 48.000+2j=68.000→j=10.000; cek(2): 32.000+30.000=62.000≠57.000 ✗. E(20.000): 60.000+2j=68.000→j=4.000; cek(2): 40.000+12.000=52.000≠57.000 ✗.'
    }
  },

  /* 27 */
  {
    question: 'Sebuah tali dipotong menjadi 3 bagian dengan perbandingan 2 : 3 : 5. Jika bagian terpanjang 40 cm, berapa panjang tali semula?',
    options: ['64 cm', '72 cm', '80 cm', '88 cm', '96 cm'],
    answer: 2,
    explanation: {
      how: 'Bagian terpanjang memiliki rasio 5. Jika bagian terpanjang = 40 cm, maka satu bagian = 40 ÷ 5 = 8 cm. Panjang total = (2+3+5) × 8 = 10 × 8 = 80 cm.',
      why_correct: '80 cm = 10 bagian × 8 cm. Cek: 2×8=16, 3×8=24, 5×8=40. Total=16+24+40=80 ✓.',
      why_wrong: 'A(64): 64÷10=6,4; bagian terpanjang=32≠40. B(72): 72÷10=7,2; terpanjang=36≠40. D(88): 88÷10=8,8; terpanjang=44≠40. E(96): 96÷10=9,6; terpanjang=48≠40.'
    }
  },

  /* 28 */
  {
    question: 'Suhu pagi hari adalah 18°C. Suhu siang hari 14°C lebih tinggi dari pagi. Suhu malam hari 9°C lebih rendah dari siang. Berapa suhu malam hari?',
    options: ['19°C', '21°C', '23°C', '25°C', '27°C'],
    answer: 2,
    explanation: {
      how: 'Suhu siang = 18 + 14 = 32°C. Suhu malam = 32 − 9 = 23°C.',
      why_correct: '23°C = 32 − 9 = (18+14) − 9 ✓.',
      why_wrong: 'A(19): 18+14−13=19, mengurangi 13 bukan 9. B(21): 18+14−11=21. D(25): 18+14−7=25. E(27): 18+14−5=27.'
    }
  },

  /* 29 */
  {
    question: 'Pak Hasan menginvestasikan Rp10.000.000 dengan bunga sederhana 8% per tahun. Berapa total uang Pak Hasan setelah 3 tahun?',
    options: ['Rp12.000.000', 'Rp12.400.000', 'Rp12.600.000', 'Rp12.800.000', 'Rp13.000.000'],
    answer: 1,
    explanation: {
      how: 'Bunga sederhana = Pokok × suku bunga × waktu = 10.000.000 × 8% × 3 = 10.000.000 × 0,24 = 2.400.000. Total = 10.000.000 + 2.400.000 = 12.400.000.',
      why_correct: 'Rp12.400.000 = pokok + bunga = 10.000.000 + 2.400.000 ✓.',
      why_wrong: 'A(12.000.000): bunga hanya 2 tahun (8%×2=16%). C(12.600.000): 8%×3,25 tahun. D(12.800.000): 8%×3,5 tahun. E(13.000.000): bunga 30%, bukan 24%.'
    }
  },

  /* 30 */
  {
    question: 'Dalam sebuah kelas, perbandingan siswa laki-laki dan perempuan adalah 3 : 5. Jika jumlah siswa perempuan 20 orang, berapa total siswa di kelas tersebut?',
    options: ['28 orang', '30 orang', '32 orang', '36 orang', '40 orang'],
    answer: 2,
    explanation: {
      how: 'Perempuan = 5 bagian = 20 orang → 1 bagian = 4 orang. Laki-laki = 3 bagian = 12 orang. Total = 12 + 20 = 32 orang.',
      why_correct: '32 orang = 12 (L) + 20 (P). Cek: 12:20 = 3:5 ✓.',
      why_wrong: 'A(28): L=8, tapi 8:20=2:5≠3:5. B(30): L=10, 10:20=1:2≠3:5. D(36): L=16, 16:20=4:5≠3:5. E(40): L=20, 20:20=1:1≠3:5.'
    }
  },

  /* 31 */
  {
    question: 'Sebuah pesawat terbang menempuh jarak 2.700 km dalam 3 jam. Berapa jarak yang dapat ditempuh dalam 7 jam dengan kecepatan yang sama?',
    options: ['5.400 km', '5.600 km', '6.000 km', '6.300 km', '6.600 km'],
    answer: 3,
    explanation: {
      how: 'Kecepatan = 2.700 ÷ 3 = 900 km/jam. Jarak dalam 7 jam = 900 × 7 = 6.300 km.',
      why_correct: '6.300 km = 900 × 7 ✓.',
      why_wrong: 'A(5.400): 900×6. B(5.600): tidak kelipatan 900. C(6.000): 900×6,67. E(6.600): 900×7,33.'
    }
  },

  /* 32 */
  {
    question: 'Seorang penjahit dapat menjahit 1 baju dalam 2,5 jam. Jika ia bekerja 8 jam sehari, berapa baju yang dapat diselesaikan dalam 5 hari kerja?',
    options: ['14', '15', '16', '17', '18'],
    answer: 2,
    explanation: {
      how: 'Baju per hari = 8 ÷ 2,5 = 3,2 baju. Dalam 5 hari = 3,2 × 5 = 16 baju.',
      why_correct: '16 baju = (8÷2,5) × 5 = 3,2 × 5 = 16 ✓.',
      why_wrong: 'A(14): 14÷5=2,8 baju/hari, 2,8×2,5=7 jam bukan 8. B(15): 15÷5=3 baju/hari, 3×2,5=7,5 jam. D(17): 17÷5=3,4, 3,4×2,5=8,5>8. E(18): 18÷5=3,6, 3,6×2,5=9>8.'
    }
  },

  /* 33 */
  {
    question: 'Harga sepatu naik 20% menjadi Rp360.000. Berapa harga sepatu sebelum naik?',
    options: ['Rp280.000', 'Rp290.000', 'Rp300.000', 'Rp310.000', 'Rp320.000'],
    answer: 2,
    explanation: {
      how: 'Harga baru = harga lama × 1,20. Maka harga lama = 360.000 ÷ 1,20 = 300.000.',
      why_correct: 'Rp300.000 × 1,20 = Rp360.000 ✓.',
      why_wrong: 'A(280.000): 280.000×1,20=336.000≠360.000. B(290.000): 290.000×1,20=348.000≠360.000. D(310.000): 310.000×1,20=372.000≠360.000. E(320.000): 320.000×1,20=384.000≠360.000.'
    }
  },

  /* 34 */
  {
    question: 'Dua orang berjalan saling mendekat dari dua titik yang berjarak 420 m. Orang pertama berjalan 60 m/menit dan orang kedua 80 m/menit. Setelah berapa menit mereka bertemu?',
    options: ['2 menit', '3 menit', '4 menit', '5 menit', '6 menit'],
    answer: 1,
    explanation: {
      how: 'Karena berjalan saling mendekat, kecepatan gabungan = 60 + 80 = 140 m/menit. Waktu bertemu = jarak ÷ kecepatan gabungan = 420 ÷ 140 = 3 menit.',
      why_correct: '3 menit × 140 m/menit = 420 m ✓. Orang pertama menempuh 60×3=180 m, orang kedua 80×3=240 m. 180+240=420 ✓.',
      why_wrong: 'A(2): 140×2=280≠420. C(4): 140×4=560>420. D(5): 140×5=700>420. E(6): 140×6=840>420.'
    }
  },

  /* 35 */
  {
    question: 'Pak Rudi meminjam uang Rp8.000.000 dengan bunga sederhana 9% per tahun. Jika ia melunasi pinjaman setelah 2 tahun, berapa total uang yang harus dibayar?',
    options: ['Rp8.720.000', 'Rp9.000.000', 'Rp9.440.000', 'Rp9.600.000', 'Rp9.800.000'],
    answer: 2,
    explanation: {
      how: 'Bunga = Pokok × suku bunga × waktu = 8.000.000 × 9% × 2 = 8.000.000 × 0,18 = 1.440.000. Total = 8.000.000 + 1.440.000 = 9.440.000.',
      why_correct: 'Rp9.440.000 = 8.000.000 + 1.440.000. Bunga 2 tahun = 9% × 2 × 8.000.000 = 1.440.000 ✓.',
      why_wrong: 'A(8.720.000): bunga hanya 9% untuk 1 tahun = 720.000. B(9.000.000): bunga 1.000.000 = 12,5% per tahun bukan 9%. D(9.600.000): bunga 1.600.000 = 10% per tahun bukan 9%. E(9.800.000): bunga 1.800.000 = 11,25% per tahun bukan 9%.'
    }
  }

];
