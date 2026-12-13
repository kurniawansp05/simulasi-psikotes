/* =============================================
   SUBTES J — Aljabar & Perbandingan Kuantitatif
   35 soal | Timer: 14 menit
   Format tiap soal:
     question     : string soal
     options      : array 5 pilihan (A–E)
     answer       : index jawaban benar (0=A, 1=B, 2=C, 3=D, 4=E)
     explanation  :
       how         : cara menjawab
       why_correct : alasan jawaban benar
       why_wrong   : alasan opsi lain salah
   ============================================= */

window.SUBTES_J = [

  /* 1 — Persamaan linear satu variabel */
  {
    question: 'Jika 3x + 7 = 22, maka nilai x adalah...',
    options: ['3', '4', '5', '6', '7'],
    answer: 2,
    explanation: {
      how: 'Isolasi x: kurangkan 7 dari kedua sisi → 3x = 15. Bagi kedua sisi dengan 3 → x = 5.',
      why_correct: '3(5) + 7 = 15 + 7 = 22 ✓.',
      why_wrong: 'x=3: 9+7=16≠22. x=4: 12+7=19≠22. x=6: 18+7=25≠22. x=7: 21+7=28≠22.'
    }
  },

  /* 2 — Persamaan linear dengan pecahan */
  {
    question: 'Jika x/4 + 3 = 7, maka nilai x adalah...',
    options: ['8', '10', '12', '16', '20'],
    answer: 3,
    explanation: {
      how: 'Kurangkan 3: x/4 = 4. Kalikan kedua sisi dengan 4: x = 16.',
      why_correct: '16/4 + 3 = 4 + 3 = 7 ✓.',
      why_wrong: 'x=8: 2+3=5≠7. x=10: 2,5+3=5,5≠7. x=12: 3+3=6≠7. x=20: 5+3=8≠7.'
    }
  },

  /* 3 — Persamaan kuadrat sederhana */
  {
    question: 'Nilai x yang memenuhi x² − 9 = 0 adalah...',
    options: ['x = 3 saja', 'x = −3 saja', 'x = 3 atau x = −3', 'x = 9 atau x = −9', 'x = 0'],
    answer: 2,
    explanation: {
      how: 'x² = 9. Ambil akar kedua sisi: x = ±√9 = ±3. Persamaan kuadrat memiliki dua akar.',
      why_correct: 'x=3: 9−9=0 ✓. x=−3: 9−9=0 ✓. Keduanya memenuhi.',
      why_wrong: 'A dan B hanya satu akar (tidak lengkap). D: √9=3 bukan 9. E: 0²−9=−9≠0.'
    }
  },

  /* 4 — Sistem persamaan linear 2 variabel — eliminasi */
  {
    question: 'Diketahui:\n2x + y = 10\nx − y = 2\n\nNilai x + y adalah...',
    options: ['5', '6', '7', '8', '9'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan kedua persamaan: 3x = 12 → x = 4. Substitusi ke persamaan 2: 4 − y = 2 → y = 2. Jadi x + y = 6.',
      why_correct: 'x=4, y=2 → x+y=6. Cek: 2(4)+2=10 ✓; 4−2=2 ✓.',
      why_wrong: '5: hanya nilai salah satu variabel. 7,8,9: tidak memenuhi kedua persamaan secara bersamaan.'
    }
  },

  /* 5 — Pertidaksamaan linear */
  {
    question: 'Nilai x yang memenuhi 2x − 5 > 7 adalah...',
    options: ['x > 1', 'x > 6', 'x < 6', 'x > −1', 'x ≥ 6'],
    answer: 1,
    explanation: {
      how: 'Tambahkan 5: 2x > 12. Bagi 2: x > 6.',
      why_correct: 'x > 6. Misal x=7: 2(7)−5=9>7 ✓.',
      why_wrong: 'x>1: terlalu lebar. x<6: arah tanda terbalik. x>−1: terlalu lebar. x≥6: harus ketat (>) karena pertidaksamaan aslinya ketat (>), sehingga x=6 tidak memenuhi karena 2(6)−5=7 tidak >7.'
    }
  },

  /* 6 — Pemfaktoran trinomial */
  {
    question: 'Faktor dari x² + 5x + 6 adalah...',
    options: ['(x+1)(x+6)', '(x+2)(x+3)', '(x−2)(x−3)', '(x+2)(x−3)', '(x−1)(x−6)'],
    answer: 1,
    explanation: {
      how: 'Cari dua bilangan yang jumlahnya 5 dan hasilkalinya 6: 2+3=5 dan 2×3=6.',
      why_correct: '(x+2)(x+3) = x²+5x+6 ✓.',
      why_wrong: 'A: (x+1)(x+6)=x²+7x+6 (jumlah 7 bukan 5). C: negatif, menghasilkan −5x. D: (x+2)(x−3)=x²−x−6. E: (x−1)(x−6)=x²−7x+6.'
    }
  },

  /* 7 — Rasio dan proporsi */
  {
    question: 'Perbandingan umur Ali dan Budi adalah 3 : 5. Jika jumlah umur mereka 48 tahun, berapa umur Ali?',
    options: ['15 tahun', '18 tahun', '20 tahun', '24 tahun', '30 tahun'],
    answer: 1,
    explanation: {
      how: 'Total bagian = 3+5 = 8. Umur Ali = (3/8) × 48.',
      why_correct: '(3/8) × 48 = 18 tahun.',
      why_wrong: '15: (3/8)×40. 20: bukan hasil perbandingan 3:5 dari 48. 24: (4/8)×48 (rasio 4:4). 30: (5/8)×48 = umur Budi bukan Ali.'
    }
  },

  /* 8 — Fungsi linear */
  {
    question: 'Jika f(x) = 2x + 3, maka f(7) adalah...',
    options: ['14', '15', '16', '17', '18'],
    answer: 3,
    explanation: {
      how: 'Substitusi x=7: f(7) = 2(7) + 3 = 14 + 3.',
      why_correct: 'f(7) = 17.',
      why_wrong: '14: lupa menambah 3. 15: 2(6)+3=15. 16: 2(6,5)+3. 18: 2(7,5)+3.'
    }
  },

  /* 9 — Perbandingan kuantitatif: pangkat */
  {
    question: 'Kolom A: 3⁴\nKolom B: 4³\n\nManakah yang lebih besar?',
    options: ['Kolom A lebih besar', 'Kolom B lebih besar', 'Keduanya sama', 'Tidak bisa ditentukan', 'Keduanya sama dengan 64'],
    answer: 0,
    explanation: {
      how: 'Hitung: 3⁴ = 3×3×3×3 = 81. 4³ = 4×4×4 = 64.',
      why_correct: '81 > 64, jadi Kolom A (3⁴=81) lebih besar.',
      why_wrong: 'B: 64 < 81. C: 81 ≠ 64. D: nilai konkret dapat dihitung. E: Kolom A = 81, bukan 64.'
    }
  },

  /* 10 — Nilai mutlak */
  {
    question: 'Jika |2x − 4| = 10, maka nilai-nilai x yang mungkin adalah...',
    options: ['x = 7 saja', 'x = −3 saja', 'x = 7 atau x = −3', 'x = 3 atau x = −7', 'x = 7 atau x = 3'],
    answer: 2,
    explanation: {
      how: 'Dua kasus: (1) 2x−4=10 → x=7. (2) 2x−4=−10 → 2x=−6 → x=−3.',
      why_correct: 'x=7: |14−4|=10 ✓. x=−3: |−6−4|=|−10|=10 ✓.',
      why_wrong: 'A dan B: hanya satu solusi. D: 2x−4=10→x=7, bukan 3. E: |2(3)−4|=2≠10.'
    }
  },

  /* 11 — Persamaan rasional (kalikan silang) */
  {
    question: 'Jika (x + 2)/3 = (x − 1)/2, maka x adalah...',
    options: ['5', '6', '7', '8', '9'],
    answer: 2,
    explanation: {
      how: 'Kalikan silang: 2(x+2) = 3(x−1). Buka kurung: 2x+4 = 3x−3. Susun: 7 = x.',
      why_correct: 'x=7: (7+2)/3=9/3=3. (7−1)/2=6/2=3. Kedua sisi sama ✓.',
      why_wrong: 'x=5: 7/3≠4/2. x=6: 8/3≠5/2. x=8: 10/3≠7/2. x=9: 11/3≠8/2.'
    }
  },

  /* 12 — Penyederhanaan pecahan aljabar */
  {
    question: 'Sederhanakan: (3x² + 6x) / (3x)',
    options: ['x + 2', 'x + 3', '3x + 2', 'x² + 2', '3x + 6'],
    answer: 0,
    explanation: {
      how: 'Faktorkan pembilang: 3x(x+2). Bagi dengan penyebut 3x: (3x·(x+2)) / 3x = x+2.',
      why_correct: '(3x²+6x)/3x = x+2.',
      why_wrong: 'x+3: konstanta salah. 3x+2: tidak membagi dengan 3x. x²+2: tidak membagi suku 6x. 3x+6: hanya memfaktorkan 3, bukan 3x.'
    }
  },

  /* 13 — Perbandingan kuantitatif: AM-GM */
  {
    question: 'Diketahui x > 0.\nKolom A: x + 1/x\nKolom B: 2\n\nManakah yang benar untuk semua x > 0?',
    options: [
      'Kolom A selalu lebih besar dari Kolom B',
      'Kolom B selalu lebih besar dari Kolom A',
      'Kolom A ≥ Kolom B, dengan kesamaan tepat saat x = 1',
      'Kolom A < Kolom B untuk x > 1',
      'Tidak bisa ditentukan'
    ],
    answer: 2,
    explanation: {
      how: 'Gunakan AM-GM: (x + 1/x)/2 ≥ √(x · 1/x) = 1 → x + 1/x ≥ 2. Kesamaan saat x = 1/x → x = 1.',
      why_correct: 'Kolom A ≥ 2 = Kolom B untuk semua x>0, dengan kesamaan persis saat x=1.',
      why_wrong: 'A: "selalu lebih besar" salah karena saat x=1 nilainya sama. B: salah arah. D: saat x=2, x+1/x=2,5>2. E: dapat ditentukan dengan AM-GM.'
    }
  },

  /* 14 — Barisan aritmatika */
  {
    question: 'Suku pertama suatu barisan aritmatika adalah 5 dan bedanya 4. Suku ke-10 adalah...',
    options: ['37', '39', '41', '43', '45'],
    answer: 2,
    explanation: {
      how: 'Rumus: aₙ = a₁ + (n−1)d = 5 + (10−1)×4 = 5 + 36.',
      why_correct: 'a₁₀ = 5 + 36 = 41.',
      why_wrong: '37: 5+9×(3,6). 39: 5+34. 43: 5+38. 45: 5+10×4=45 (pakai n, bukan n−1).'
    }
  },

  /* 15 — Barisan geometri */
  {
    question: 'Suku pertama suatu barisan geometri adalah 2 dan rasionya 3. Suku ke-5 adalah...',
    options: ['54', '81', '162', '243', '486'],
    answer: 2,
    explanation: {
      how: 'Rumus: aₙ = a₁ × r^(n−1) = 2 × 3^(5−1) = 2 × 3⁴ = 2 × 81.',
      why_correct: '2 × 81 = 162.',
      why_wrong: '54: 2×27 = suku ke-4. 81: 3⁴ saja (lupa ×2). 243: 3⁵. 486: 2×3⁵ = suku ke-6.'
    }
  },

  /* 16 — Sistem persamaan: eliminasi */
  {
    question: 'Diketahui:\n3x + 2y = 16\n5x − 2y = 8\n\nNilai x adalah...',
    options: ['2', '3', '4', '5', '6'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan kedua persamaan (koefisien y saling menghilangkan): 8x = 24 → x = 3.',
      why_correct: 'x=3. Cek persamaan 1: 9+2y=16 → y=3,5. Cek persamaan 2: 15−7=8 ✓.',
      why_wrong: 'x=2: 8(2)=16≠24. x=4: 8(4)=32≠24. x=5: 8(5)=40≠24. x=6: 8(6)=48≠24.'
    }
  },

  /* 17 — Fungsi kuadrat: nilai maksimum */
  {
    question: 'Fungsi f(x) = −x² + 4x + 5. Nilai maksimum f(x) adalah...',
    options: ['5', '7', '9', '11', '13'],
    answer: 2,
    explanation: {
      how: 'Nilai maksimum terjadi di x = −b/(2a) = −4/(2×(−1)) = 2. Hitung f(2) = −4+8+5.',
      why_correct: 'f(2) = −4 + 8 + 5 = 9.',
      why_wrong: '5: f(0)=5 (bukan puncak). 7: f(1)=−1+4+5=8. 11: tidak ada titik pada parabola ini. 13: tidak ada titik.'
    }
  },

  /* 18 — Proporsi terbalik */
  {
    question: '5 pekerja menyelesaikan pekerjaan dalam 12 hari. Berapa hari yang dibutuhkan 4 pekerja untuk pekerjaan yang sama?',
    options: ['10', '12', '15', '16', '20'],
    answer: 2,
    explanation: {
      how: 'Total hari-orang = 5 × 12 = 60. Dengan 4 pekerja: 60 / 4 = 15 hari.',
      why_correct: '4 × 15 = 60 hari-orang ✓.',
      why_wrong: '10: 4×10=40≠60. 12: jumlah hari tidak berubah (abaikan pengurangan pekerja). 16: 4×16=64≠60. 20: 4×20=80≠60.'
    }
  },

  /* 19 — Eksponen */
  {
    question: 'Jika 2^x = 32, maka x adalah...',
    options: ['4', '5', '6', '7', '8'],
    answer: 1,
    explanation: {
      how: 'Nyatakan 32 sebagai pangkat 2: 32 = 2⁵. Jadi 2^x = 2⁵ → x = 5.',
      why_correct: '2⁵ = 32 ✓.',
      why_wrong: '2⁴=16. 2⁶=64. 2⁷=128. 2⁸=256. Hanya 2⁵=32.'
    }
  },

  /* 20 — Perbandingan kuantitatif: (a+b)² vs a²+b² */
  {
    question: 'Kolom A: (2 + 3)²\nKolom B: 2² + 3²\n\nManakah yang lebih besar?',
    options: ['Kolom A lebih besar', 'Kolom B lebih besar', 'Keduanya sama', 'Tidak bisa ditentukan', 'Keduanya sama dengan 25'],
    answer: 0,
    explanation: {
      how: 'Kolom A: (2+3)² = 5² = 25. Kolom B: 4+9 = 13.',
      why_correct: '25 > 13, Kolom A lebih besar. Selisihnya = 2ab = 2×2×3 = 12.',
      why_wrong: 'B: 13 < 25. C: 25 ≠ 13. D: dapat dihitung. E: Kolom B = 13, bukan 25.'
    }
  },

  /* 21 — Substitusi aljabar */
  {
    question: 'Jika a = 2 dan b = −3, maka nilai 3a² − 2b + 5 adalah...',
    options: ['19', '21', '23', '25', '27'],
    answer: 2,
    explanation: {
      how: 'Substitusi a=2, b=−3: 3(2²) − 2(−3) + 5 = 3(4) + 6 + 5 = 12 + 6 + 5.',
      why_correct: '12 + 6 + 5 = 23.',
      why_wrong: '19: 3(4)−6+5=11 (tanda −2b salah, harusnya +6). 21: kalkulasi keliru. 25: 3(4)+6+7=25 (konstanta beda). 27: 3(4)+6+9=27 (konstanta beda).'
    }
  },

  /* 22 — Pertidaksamaan kuadrat */
  {
    question: 'Nilai x yang memenuhi x² − 4 < 0 adalah...',
    options: ['x < −2 atau x > 2', 'x > 2', 'x < 2', '−2 < x < 2', 'x = 2 atau x = −2'],
    answer: 3,
    explanation: {
      how: 'x² < 4 → |x| < 2 → −2 < x < 2.',
      why_correct: 'Untuk semua x di antara −2 dan 2, nilai x² < 4 sehingga x²−4 < 0 ✓.',
      why_wrong: 'A: ini solusi x²>4 (tanda terbalik). B dan C: hanya satu sisi. E: hanya titik batas, bukan interval.'
    }
  },

  /* 23 — Perbandingan senilai beruntun */
  {
    question: 'Jika a : b = 2 : 3 dan b : c = 4 : 5, maka a : b : c adalah...',
    options: ['2:3:5', '8:12:15', '4:6:5', '2:4:5', '8:6:5'],
    answer: 1,
    explanation: {
      how: 'Samakan nilai b: a:b=2:3 dikali 4 → 8:12. b:c=4:5 dikali 3 → 12:15. Jadi a:b:c=8:12:15.',
      why_correct: 'a:b:c = 8:12:15. Verifikasi: a/b=8/12=2/3 ✓, b/c=12/15=4/5 ✓.',
      why_wrong: '2:3:5: c tidak memenuhi rasio b:c=4:5. 4:6:5: b/c=6/5≠4/5. 2:4:5: a/b=1/2≠2/3. 8:6:5: a/b=4/3≠2/3.'
    }
  },

  /* 24 — Fungsi komposisi */
  {
    question: 'Jika f(x) = x + 2 dan g(x) = 3x, maka f(g(4)) adalah...',
    options: ['14', '16', '18', '20', '22'],
    answer: 0,
    explanation: {
      how: 'Hitung dari dalam: g(4) = 3×4 = 12. Lalu f(12) = 12+2 = 14.',
      why_correct: 'f(g(4)) = f(12) = 14.',
      why_wrong: '16: salah hitung. 18: g(f(4)) = g(6) = 18 (urutan terbalik). 20 dan 22: keliru.'
    }
  },

  /* 25 — Persamaan akar kuadrat */
  {
    question: 'Jika √(x + 1) = 4, maka x adalah...',
    options: ['14', '15', '16', '17', '18'],
    answer: 1,
    explanation: {
      how: 'Kuadratkan kedua sisi: x+1 = 16. Jadi x = 15.',
      why_correct: '√(15+1) = √16 = 4 ✓.',
      why_wrong: '14: √15≠4. 16: √17≠4. 17: √18≠4. 18: √19≠4.'
    }
  },

  /* 26 — Perbandingan kuantitatif dengan syarat variabel */
  {
    question: 'Diketahui p dan q adalah bilangan bulat positif dengan p > q.\nKolom A: p − q\nKolom B: p + q\n\nManakah yang benar?',
    options: [
      'Kolom A selalu lebih besar',
      'Kolom B selalu lebih besar',
      'Keduanya selalu sama',
      'Tidak bisa ditentukan',
      'Kolom A lebih besar hanya jika p > 2q'
    ],
    answer: 1,
    explanation: {
      how: 'Selisih Kolom B − Kolom A = (p+q) − (p−q) = 2q. Karena q bilangan bulat positif, 2q > 0.',
      why_correct: 'Kolom B − Kolom A = 2q > 0, sehingga Kolom B selalu lebih besar.',
      why_wrong: 'A: p−q < p+q selalu. C: selisih = 2q ≠ 0. D: bisa ditentukan karena q>0. E: kondisi tidak diperlukan.'
    }
  },

  /* 27 — Aljabar luas dan perimeter */
  {
    question: 'Panjang sebuah persegi panjang adalah 3 kali lebarnya. Jika kelilingnya 48 cm, berapakah luasnya?',
    options: ['96 cm²', '100 cm²', '108 cm²', '112 cm²', '120 cm²'],
    answer: 2,
    explanation: {
      how: 'Misalkan lebar = w, panjang = 3w. Keliling = 2(3w+w) = 8w = 48 → w=6, panjang=18. Luas = 18×6.',
      why_correct: 'Luas = 108 cm².',
      why_wrong: '96: 16×6. 100: 20×5. 112: salah dimensi. 120: salah (panjang bukan 20).'
    }
  },

  /* 28 — Sistem tiga persamaan sederhana */
  {
    question: 'Diketahui x+y+z=15, x+y=9, dan y+z=10. Nilai y adalah...',
    options: ['2', '3', '4', '5', '6'],
    answer: 2,
    explanation: {
      how: 'Dari persamaan 1 dan 2: z = 15−9 = 6. Substitusi ke persamaan 3: y+6 = 10 → y = 4.',
      why_correct: 'y=4. Verifikasi: z=6, x=9−4=5. Cek: 5+4+6=15 ✓.',
      why_wrong: 'y=2: y+z=8≠10. y=3: y+z=9≠10. y=5: y+z=11≠10. y=6: y+z=12≠10.'
    }
  },

  /* 29 — Persentase aljabar berganda */
  {
    question: 'Harga suatu barang dinaikkan 20%, lalu diturunkan 20% dari harga barunya. Harga akhir dibandingkan harga awal adalah...',
    options: [
      'Sama dengan harga awal',
      'Lebih tinggi 4% dari harga awal',
      'Lebih rendah 4% dari harga awal',
      'Lebih tinggi 2% dari harga awal',
      'Lebih rendah 2% dari harga awal'
    ],
    answer: 2,
    explanation: {
      how: 'Misalkan harga awal = P. Naik 20%: P×1,2. Turun 20%: P×1,2×0,8 = P×0,96.',
      why_correct: '0,96P = 96% harga awal → turun 4% dari harga awal.',
      why_wrong: 'A: 1,2×0,8=0,96≠1. B: harga akhir lebih rendah, bukan lebih tinggi. D dan E: selisihnya 4%, bukan 2%.'
    }
  },

  /* 30 — Perbandingan kuantitatif eksponen pecahan */
  {
    question: 'Kolom A: (0,5)²\nKolom B: (0,5)³\n\nManakah yang lebih besar?',
    options: ['Kolom A lebih besar', 'Kolom B lebih besar', 'Keduanya sama', 'Tidak bisa ditentukan', 'Keduanya sama dengan 0,25'],
    answer: 0,
    explanation: {
      how: 'Kolom A: 0,5² = 0,25. Kolom B: 0,5³ = 0,125. Untuk 0 < x < 1, pangkat lebih tinggi menghasilkan nilai lebih kecil.',
      why_correct: '0,25 > 0,125, jadi Kolom A lebih besar.',
      why_wrong: 'B: 0,125 < 0,25. C: 0,25 ≠ 0,125. D: nilai dapat dihitung. E: Kolom B = 0,125 bukan 0,25.'
    }
  },

  /* 31 — Identitas aljabar: x²+y² */
  {
    question: 'Jika x + y = 7 dan x × y = 12, maka x² + y² adalah...',
    options: ['23', '25', '27', '29', '31'],
    answer: 1,
    explanation: {
      how: 'Gunakan identitas: (x+y)² = x²+2xy+y² → x²+y² = (x+y)² − 2xy = 49 − 24.',
      why_correct: 'x²+y² = 49 − 24 = 25.',
      why_wrong: '23: 49−26. 27: 49−22. 29: 49−20. 31: 49−18. Hanya 2xy=24 yang benar.'
    }
  },

  /* 32 — Perbandingan dua pecahan */
  {
    question: 'Bandingkan a/b = 3/4 dengan c/d = 5/6. Manakah yang lebih besar?',
    options: [
      'a/b lebih besar',
      'c/d lebih besar',
      'Keduanya sama',
      'Tidak bisa ditentukan',
      'Bergantung pada nilai a, b, c, d secara individual'
    ],
    answer: 1,
    explanation: {
      how: 'Samakan penyebut: 3/4 = 18/24, dan 5/6 = 20/24. Karena 20 > 18, maka 5/6 > 3/4.',
      why_correct: '5/6 ≈ 0,833 > 3/4 = 0,75, jadi c/d lebih besar.',
      why_wrong: 'A: 0,75 < 0,833. C: 0,75 ≠ 0,833. D: nilai eksak diberikan. E: nilai rasio sudah ditentukan langsung.'
    }
  },

  /* 33 — Diskriminan persamaan kuadrat */
  {
    question: 'Persamaan x² − 6x + 9 = 0 memiliki...',
    options: [
      'Dua akar berbeda',
      'Satu akar kembar (akar ganda)',
      'Tidak memiliki akar real',
      'Dua akar irasional',
      'Akar-akar yang jumlahnya 9'
    ],
    answer: 1,
    explanation: {
      how: 'Hitung diskriminan: D = b²−4ac = 36−36 = 0. D=0 → akar kembar.',
      why_correct: 'D=0 → satu akar kembar. Faktoran: (x−3)²=0 → x=3.',
      why_wrong: 'A: D>0 untuk dua akar berbeda. C: D<0 untuk tidak ada akar real. D: x=3 adalah akar rasional. E: jumlah akar = −b/a = 6, bukan 9 (9 = c/a = hasil kali akar).'
    }
  },

  /* 34 — Perbandingan beruntun dengan nilai konkret */
  {
    question: 'Diketahui x : y = 1 : 2 dan y : z = 3 : 4. Jika x = 3, berapa nilai z?',
    options: ['6', '7', '8', '9', '10'],
    answer: 2,
    explanation: {
      how: 'x:y=1:2 dan x=3 → y=6. y:z=3:4 dan y=6 → z = (6/3)×4 = 8.',
      why_correct: 'z=8. Verifikasi: x:y=3:6=1:2 ✓, y:z=6:8=3:4 ✓.',
      why_wrong: '6: z=y, rasio b:c=1:1≠3:4. 7: 6:7≠3:4. 9: 6:9=2:3≠3:4. 10: 6:10=3:5≠3:4.'
    }
  },

  /* 35 — Aplikasi sistem persamaan (soal cerita) */
  {
    question: 'Harga 2 buku dan 1 pensil adalah Rp25.000. Harga 1 buku dan 2 pensil adalah Rp20.000. Berapa harga 1 buku?',
    options: ['Rp8.000', 'Rp10.000', 'Rp12.000', 'Rp15.000', 'Rp18.000'],
    answer: 1,
    explanation: {
      how: 'Misalkan buku = b, pensil = p. Sistem: 2b+p=25000 …(1) dan b+2p=20000 …(2). Kalikan (1) dengan 2: 4b+2p=50000. Kurangkan (2): 3b=30000 → b=10000.',
      why_correct: 'b=10.000. Verifikasi: p dari (1): 20000+p=25000 → p=5000. Cek (2): 10000+10000=20000 ✓.',
      why_wrong: 'Rp8.000: 16+5=21≠25. Rp12.000: 24+1p=25→p=1000, cek(2): 12+2=14≠20. Rp15.000: 30+1p=25 (negatif). Rp18.000: 36+1p=25 (negatif).'
    }
  }

];
