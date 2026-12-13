/* =============================================
   SUBTES A — Deret Angka & Pola Bilangan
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

window.SUBTES_A = [

  /* 1 */
  {
    question: 'Temukan bilangan berikutnya:\n2, 4, 6, 8, 10, ...',
    options: ['11', '12', '13', '14', '15'],
    answer: 1,
    explanation: {
      how: 'Lihat selisih antar bilangan: 4−2=2, 6−4=2, 8−6=2, 10−8=2. Polanya adalah deret aritmatika dengan beda +2. Maka bilangan berikutnya = 10 + 2 = 12.',
      why_correct: '12 adalah hasil 10 + 2, sesuai pola beda tetap +2 pada setiap langkah.',
      why_wrong: 'A(11): beda 1, bukan 2. C(13): beda 3. D(14): beda 4. E(15): beda 5. Semua menyimpang dari beda tetap +2.'
    }
  },

  /* 2 */
  {
    question: 'Temukan bilangan berikutnya:\n3, 6, 12, 24, 48, ...',
    options: ['72', '84', '96', '100', '108'],
    answer: 2,
    explanation: {
      how: 'Periksa rasio: 6÷3=2, 12÷6=2, 24÷12=2, 48÷24=2. Ini deret geometri dengan rasio 2. Bilangan berikutnya = 48 × 2 = 96.',
      why_correct: '96 = 48 × 2, tepat mengikuti rasio tetap ×2.',
      why_wrong: 'A(72)=48×1,5. B(84)=48×1,75. D(100) dan E(108) tidak memiliki rasio 2 terhadap 48.'
    }
  },

  /* 3 */
  {
    question: 'Temukan bilangan berikutnya:\n1, 4, 9, 16, 25, ...',
    options: ['30', '34', '36', '38', '40'],
    answer: 2,
    explanation: {
      how: 'Kenali bahwa 1=1², 4=2², 9=3², 16=4², 25=5². Ini deret bilangan kuadrat. Bilangan ke-6 = 6² = 36.',
      why_correct: '36 = 6², melanjutkan pola n² dengan n=6.',
      why_wrong: 'A(30), B(34), D(38), E(40) bukan hasil 6². Tidak mengikuti pola kuadrat.'
    }
  },

  /* 4 */
  {
    question: 'Temukan bilangan berikutnya:\n2, 3, 5, 8, 13, 21, ...',
    options: ['29', '32', '34', '36', '38'],
    answer: 2,
    explanation: {
      how: 'Periksa: 2+3=5, 3+5=8, 5+8=13, 8+13=21. Ini deret Fibonacci — setiap suku adalah jumlah dua suku sebelumnya. Berikutnya = 13 + 21 = 34.',
      why_correct: '34 = 13 + 21, mengikuti rumus Fibonacci F(n) = F(n−1) + F(n−2).',
      why_wrong: 'A(29), B(32), D(36), E(38) tidak sama dengan 13+21=34.'
    }
  },

  /* 5 */
  {
    question: 'Temukan bilangan berikutnya:\n100, 95, 90, 85, 80, ...',
    options: ['70', '72', '74', '75', '78'],
    answer: 3,
    explanation: {
      how: 'Selisih: 95−100=−5, 90−95=−5, 85−90=−5, 80−85=−5. Deret aritmatika turun dengan beda −5. Berikutnya = 80 − 5 = 75.',
      why_correct: '75 = 80 − 5, sesuai beda tetap −5.',
      why_wrong: 'A(70)=80−10. B(72)=80−8. C(74)=80−6. E(78)=80−2. Tidak ada yang beda −5.'
    }
  },

  /* 6 */
  {
    question: 'Temukan bilangan berikutnya:\n1, 1, 2, 6, 24, 120, ...',
    options: ['240', '360', '480', '600', '720'],
    answer: 4,
    explanation: {
      how: 'Lihat rasio: 1÷1=1, 2÷1=2, 6÷2=3, 24÷6=4, 120÷24=5. Setiap suku dikali dengan bilangan bulat berikutnya (faktorial). Berikutnya = 120 × 6 = 720 = 6!.',
      why_correct: '720 = 6! = 120 × 6, mengikuti pola faktorial n!.',
      why_wrong: 'A(240)=120×2. B(360)=120×3. C(480)=120×4. D(600)=120×5. Pengali yang benar adalah 6.'
    }
  },

  /* 7 */
  {
    question: 'Temukan bilangan berikutnya:\n5, 10, 20, 40, 80, ...',
    options: ['120', '140', '160', '180', '200'],
    answer: 2,
    explanation: {
      how: 'Rasio: 10÷5=2, 20÷10=2, 40÷20=2, 80÷40=2. Deret geometri rasio 2. Berikutnya = 80 × 2 = 160.',
      why_correct: '160 = 80 × 2, sesuai rasio tetap ×2.',
      why_wrong: 'A(120)=80×1,5. B(140)=80×1,75. D(180) dan E(200) melampaui rasio 2.'
    }
  },

  /* 8 */
  {
    question: 'Temukan bilangan yang hilang:\n3, 7, __, 19, 27, 37',
    options: ['11', '12', '13', '14', '15'],
    answer: 2,
    explanation: {
      how: 'Cari selisih: 7−3=4, ?−7=?, 19−?=?, 27−19=8, 37−27=10. Selisihnya naik 2: 4, 6, 8, 10. Jadi selisih ke-3 = 6, bilangan hilang = 7 + 6 = 13.',
      why_correct: '13 → 13−7=6 dan 19−13=6. Selisih membentuk deret 4,6,6,8,10 — sesuai pola kenaikan beda.',
      why_wrong: 'A(11): 11−7=4 bukan 6. B(12): 12−7=5. D(14): 14−7=7. E(15): 15−7=8.'
    }
  },

  /* 9 */
  {
    question: 'Temukan bilangan berikutnya:\n2, 5, 11, 23, 47, ...',
    options: ['89', '93', '94', '95', '96'],
    answer: 3,
    explanation: {
      how: 'Periksa: 2×2+1=5, 5×2+1=11, 11×2+1=23, 23×2+1=47. Rumusnya: suku berikutnya = suku sebelumnya × 2 + 1. Berikutnya = 47 × 2 + 1 = 95.',
      why_correct: '95 = 47 × 2 + 1, tepat mengikuti rumus a(n) = 2·a(n−1) + 1.',
      why_wrong: 'A(89): 47×2−5. B(93): 47×2−1. C(94): 47×2+0. E(96): 47×2+2.'
    }
  },

  /* 10 */
  {
    question: 'Temukan bilangan berikutnya:\n81, 27, 9, 3, 1, ...',
    options: ['0', '1/3', '1/2', '2/3', '3'],
    answer: 1,
    explanation: {
      how: 'Rasio: 27÷81=1/3, 9÷27=1/3, 3÷9=1/3, 1÷3=1/3. Deret geometri rasio 1/3. Berikutnya = 1 × 1/3 = 1/3.',
      why_correct: '1/3 adalah hasil 1 ÷ 3, mengikuti rasio tetap ×(1/3).',
      why_wrong: 'A(0): tidak mengikuti rasio. C(1/2), D(2/3): bukan rasio 1/3. E(3): arah naik, berlawanan dengan pola turun.'
    }
  },

  /* 11 */
  {
    question: 'Temukan bilangan berikutnya:\n1, 3, 6, 10, 15, 21, ...',
    options: ['25', '26', '27', '28', '30'],
    answer: 3,
    explanation: {
      how: 'Ini bilangan segitiga. Selisih: 3−1=2, 6−3=3, 10−6=4, 15−10=5, 21−15=6. Selisih bertambah 1 tiap langkah. Berikutnya = 21 + 7 = 28.',
      why_correct: '28 = 21 + 7, melanjutkan pola beda yang naik 1: 2,3,4,5,6,7.',
      why_wrong: 'A(25)=21+4. B(26)=21+5. C(27)=21+6. E(30)=21+9. Hanya +7 yang benar.'
    }
  },

  /* 12 */
  {
    question: 'Temukan bilangan berikutnya:\n4, 9, 16, 25, 36, 49, ...',
    options: ['56', '60', '62', '64', '70'],
    answer: 3,
    explanation: {
      how: 'Ini deret n² mulai dari n=2: 2²=4, 3²=9, 4²=16, 5²=25, 6²=36, 7²=49. Berikutnya = 8² = 64.',
      why_correct: '64 = 8², melanjutkan deret kuadrat (2²,3²,4²,5²,6²,7²,8²).',
      why_wrong: 'A(56), B(60), C(62): bukan bilangan kuadrat sempurna. E(70): melewati 8²=64.'
    }
  },

  /* 13 */
  {
    question: 'Temukan bilangan yang hilang:\n7, 14, __, 56, 112',
    options: ['21', '28', '35', '42', '48'],
    answer: 1,
    explanation: {
      how: 'Rasio: 14÷7=2, 56÷?=2 → ?=28, lalu 112÷56=2. Deret geometri rasio 2. Bilangan hilang = 14 × 2 = 28.',
      why_correct: '28 = 14 × 2, dan 56 = 28 × 2. Rasio tetap 2 di seluruh deret.',
      why_wrong: 'A(21)=14×1,5. C(35)=14×2,5. D(42)=14×3. E(48)=14×3,4. Semua bukan rasio 2.'
    }
  },

  /* 14 */
  {
    question: 'Temukan bilangan berikutnya:\n1, 2, 4, 7, 11, 16, 22, ...',
    options: ['27', '28', '29', '30', '31'],
    answer: 2,
    explanation: {
      how: 'Selisih: 1,2,3,4,5,6. Pola beda naik +1 tiap langkah. Selisih berikutnya = 7. Berikutnya = 22 + 7 = 29.',
      why_correct: '29 = 22 + 7, karena beda ke-7 = 7, melanjutkan pola beda 1,2,3,4,5,6,7.',
      why_wrong: 'A(27)=22+5. B(28)=22+6. D(30)=22+8. E(31)=22+9.'
    }
  },

  /* 15 */
  {
    question: 'Temukan bilangan berikutnya:\n50, 45, 41, 38, 36, ...',
    options: ['33', '34', '35', '36', '37'],
    answer: 2,
    explanation: {
      how: 'Selisih: 45−50=−5, 41−45=−4, 38−41=−3, 36−38=−2. Beda berkurang 1 tiap langkah (−5,−4,−3,−2). Beda berikutnya = −1. Berikutnya = 36 − 1 = 35.',
      why_correct: '35 = 36 − 1, mengikuti pola pengurangan yang berkurang 1: −5,−4,−3,−2,−1.',
      why_wrong: 'A(33)=36−3. B(34)=36−2. D(36)=36−0. E(37)=36+1. Semua tidak sesuai beda −1.'
    }
  },

  /* 16 */
  {
    question: 'Temukan bilangan berikutnya:\n2, 6, 18, 54, 162, ...',
    options: ['324', '378', '432', '486', '540'],
    answer: 3,
    explanation: {
      how: 'Rasio: 6÷2=3, 18÷6=3, 54÷18=3, 162÷54=3. Deret geometri rasio 3. Berikutnya = 162 × 3 = 486.',
      why_correct: '486 = 162 × 3, sesuai rasio tetap ×3.',
      why_wrong: 'A(324)=162×2. B(378)=162×2,33. C(432)=162×2,67. E(540)=162×3,33.'
    }
  },

  /* 17 */
  {
    question: 'Temukan bilangan berikutnya:\n1, 8, 27, 64, 125, ...',
    options: ['196', '200', '210', '216', '225'],
    answer: 3,
    explanation: {
      how: 'Ini deret bilangan kubik: 1=1³, 8=2³, 27=3³, 64=4³, 125=5³. Berikutnya = 6³ = 216.',
      why_correct: '216 = 6³ = 6×6×6, melanjutkan deret n³.',
      why_wrong: 'A(196)=14². B(200) tidak berbentuk n³. C(210) bukan kubus. E(225)=15².'
    }
  },

  /* 18 */
  {
    question: 'Temukan bilangan yang hilang:\n2, 4, 8, __, 32, 64',
    options: ['12', '14', '16', '18', '20'],
    answer: 2,
    explanation: {
      how: 'Rasio: 4÷2=2, 8÷4=2, ?÷8=2 → ?=16, 32÷16=2, 64÷32=2. Deret geometri rasio 2.',
      why_correct: '16 = 8 × 2, dan 32 = 16 × 2. Rasio 2 konsisten.',
      why_wrong: 'A(12): 32÷12≠2. B(14): 32÷14≠2. D(18): 32÷18≠2. E(20): 32÷20≠2.'
    }
  },

  /* 19 */
  {
    question: 'Temukan bilangan berikutnya:\n3, 6, 11, 18, 27, 38, ...',
    options: ['49', '51', '52', '53', '55'],
    answer: 1,
    explanation: {
      how: 'Selisih: 3,5,7,9,11. Beda adalah bilangan ganjil berurutan, naik +2 tiap langkah. Beda berikutnya = 13. Berikutnya = 38 + 13 = 51.',
      why_correct: '51 = 38 + 13. Pola beda: 3,5,7,9,11,13 (ganjil berurutan).',
      why_wrong: 'A(49)=38+11. C(52)=38+14. D(53)=38+15. E(55)=38+17.'
    }
  },

  /* 20 */
  {
    question: 'Temukan bilangan berikutnya:\n10, 9, 11, 8, 12, 7, ...',
    options: ['5', '6', '8', '13', '14'],
    answer: 3,
    explanation: {
      how: 'Pisahkan dua deret terselip: Deret 1 (posisi ganjil): 10, 11, 12, … (naik +1). Deret 2 (posisi genap): 9, 8, 7, … (turun −1). Bilangan ke-7 ada di posisi ganjil → 12 + 1 = 13.',
      why_correct: '13 melanjutkan deret posisi ganjil (10, 11, 12, 13) yang naik +1.',
      why_wrong: 'A(5) dan B(6) mengikuti deret turun (posisi genap). C(8) sudah muncul. E(14) melompat +2.'
    }
  },

  /* 21 */
  {
    question: 'Temukan bilangan berikutnya:\n1, 2, 3, 5, 8, 13, 21, 34, ...',
    options: ['45', '50', '55', '58', '60'],
    answer: 2,
    explanation: {
      how: 'Ini deret Fibonacci: setiap suku = jumlah dua suku sebelumnya. 21+34 = 55.',
      why_correct: '55 = 21 + 34, sesuai definisi Fibonacci.',
      why_wrong: 'A(45): 21+24. B(50): 16+34. D(58): 24+34. E(60): 26+34. Semua salah pasangan.'
    }
  },

  /* 22 */
  {
    question: 'Temukan bilangan yang hilang:\n5, 10, 20, __, 80, 160',
    options: ['30', '35', '40', '45', '50'],
    answer: 2,
    explanation: {
      how: 'Rasio: 10÷5=2, 20÷10=2, ?÷20=2 → ?=40, 80÷40=2, 160÷80=2.',
      why_correct: '40 = 20 × 2, dan 80 = 40 × 2. Rasio tetap 2.',
      why_wrong: 'A(30)=20×1,5. B(35)=20×1,75. D(45)=20×2,25. E(50)=20×2,5.'
    }
  },

  /* 23 */
  {
    question: 'Temukan bilangan berikutnya:\n0, 1, 3, 6, 10, 15, 21, ...',
    options: ['25', '26', '27', '28', '29'],
    answer: 3,
    explanation: {
      how: 'Bilangan segitiga: T(n) = n(n+1)/2. Selisih: 1,2,3,4,5,6 → beda berikutnya = 7. Berikutnya = 21 + 7 = 28.',
      why_correct: '28 = T(7) = 7×8/2 = 28. Juga 21 + 7 = 28.',
      why_wrong: 'A(25)=21+4. B(26)=21+5. C(27)=21+6. E(29)=21+8.'
    }
  },

  /* 24 */
  {
    question: 'Temukan bilangan berikutnya:\n256, 128, 64, 32, 16, ...',
    options: ['4', '6', '8', '10', '12'],
    answer: 2,
    explanation: {
      how: 'Rasio: 128÷256=1/2, 64÷128=1/2, 32÷64=1/2, 16÷32=1/2. Deret geometri rasio 1/2. Berikutnya = 16 × 1/2 = 8.',
      why_correct: '8 = 16 ÷ 2, sesuai rasio 1/2.',
      why_wrong: 'A(4)=16÷4. B(6)=16÷2,67. D(10): tidak habis dibagi 2 dari 16. E(12)=16÷1,33.'
    }
  },

  /* 25 */
  {
    question: 'Temukan bilangan berikutnya:\n1, 4, 13, 40, 121, ...',
    options: ['243', '316', '352', '364', '366'],
    answer: 3,
    explanation: {
      how: 'Periksa: 4=1×3+1, 13=4×3+1, 40=13×3+1, 121=40×3+1. Rumus: a(n) = 3·a(n−1) + 1. Berikutnya = 121×3+1 = 364.',
      why_correct: '364 = 121 × 3 + 1, tepat mengikuti rumus rekursif ×3+1.',
      why_wrong: 'A(243)=3⁵ bukan pola ini. B(316)=121×2,6+1. C(352)=121×3−11. E(366)=121×3+3.'
    }
  },

  /* 26 */
  {
    question: 'Temukan bilangan berikutnya:\n2, 3, 5, 7, 11, 13, 17, ...',
    options: ['18', '19', '20', '21', '23'],
    answer: 1,
    explanation: {
      how: 'Ini deret bilangan prima: 2,3,5,7,11,13,17. Bilangan prima berikutnya setelah 17 adalah 19.',
      why_correct: '19 adalah bilangan prima (tidak habis dibagi selain 1 dan dirinya sendiri).',
      why_wrong: 'A(18)=2×9. C(20)=4×5. D(21)=3×7. E(23) prima tapi melompati 19.'
    }
  },

  /* 27 */
  {
    question: 'Temukan bilangan berikutnya:\n6, 11, 21, 36, 56, 81, ...',
    options: ['101', '106', '111', '116', '121'],
    answer: 2,
    explanation: {
      how: 'Selisih: 5, 10, 15, 20, 25. Beda adalah kelipatan 5, naik +5 tiap langkah. Beda berikutnya = 30. Berikutnya = 81 + 30 = 111.',
      why_correct: '111 = 81 + 30, karena beda: 5,10,15,20,25,30.',
      why_wrong: 'A(101)=81+20. B(106)=81+25. D(116)=81+35. E(121)=81+40.'
    }
  },

  /* 28 */
  {
    question: 'Temukan bilangan berikutnya:\n4, 8, 24, 96, 480, ...',
    options: ['960', '1440', '2400', '2880', '3200'],
    answer: 3,
    explanation: {
      how: 'Periksa rasio: 8÷4=2, 24÷8=3, 96÷24=4, 480÷96=5. Pengali bertambah 1 tiap langkah: ×2,×3,×4,×5. Berikutnya ×6 = 480 × 6 = 2880.',
      why_correct: '2880 = 480 × 6, sesuai pola pengali ×2,×3,×4,×5,×6.',
      why_wrong: 'A(960)=480×2. B(1440)=480×3. C(2400)=480×5. E(3200)=480×6,67.'
    }
  },

  /* 29 */
  {
    question: 'Temukan bilangan berikutnya:\n1, 5, 14, 30, 55, ...',
    options: ['77', '84', '88', '91', '95'],
    answer: 3,
    explanation: {
      how: 'Ini jumlah n² (kuadrat piramida). Selisih antar suku: 4,9,16,25 — semuanya kuadrat berurutan. Beda berikutnya = 36. Berikutnya = 55 + 36 = 91.',
      why_correct: '91 = 55 + 36. Pola beda: 4=2², 9=3², 16=4², 25=5², 36=6².',
      why_wrong: 'A(77)=55+22. B(84)=55+29. C(88)=55+33. E(95)=55+40.'
    }
  },

  /* 30 */
  {
    question: 'Temukan bilangan yang hilang:\n1, 2, 6, 24, __, 720',
    options: ['48', '60', '100', '120', '180'],
    answer: 3,
    explanation: {
      how: 'Rasio: 2÷1=2, 6÷2=3, 24÷6=4, ?÷24=5 → ?=120, 720÷120=6. Ini deret faktorial dengan pengali meningkat.',
      why_correct: '120 = 24 × 5, dan 720 = 120 × 6. Deret: 1!,2!,3!,4!,5!,6!.',
      why_wrong: 'A(48)=24×2. B(60)=24×2,5. C(100)=24×4,17. E(180)=24×7,5.'
    }
  },

  /* 31 */
  {
    question: 'Temukan bilangan berikutnya:\n15, 13, 10, 6, 1, ...',
    options: ['−4', '−5', '−6', '−7', '−8'],
    answer: 1,
    explanation: {
      how: 'Selisih: 13−15=−2, 10−13=−3, 6−10=−4, 1−6=−5. Beda turun semakin besar: −2,−3,−4,−5. Beda berikutnya = −6. Berikutnya = 1 − 6 = −5.',
      why_correct: '−5 = 1 − 6, mengikuti pola beda −2,−3,−4,−5,−6.',
      why_wrong: 'A(−4)=1−5 (beda −5, bukan −6). C(−6)=1−7. D(−7)=1−8. E(−8)=1−9.'
    }
  },

  /* 32 */
  {
    question: 'Temukan bilangan berikutnya:\n1, 3, 7, 15, 31, 63, ...',
    options: ['95', '111', '125', '127', '131'],
    answer: 3,
    explanation: {
      how: 'Lihat: 3=1×2+1, 7=3×2+1, 15=7×2+1, 31=15×2+1, 63=31×2+1. Rumus: a(n)=2·a(n−1)+1. Berikutnya = 63×2+1 = 127. Juga: 2¹−1,2²−1,2³−1,…,2⁷−1=127.',
      why_correct: '127 = 2⁷ − 1 = 63×2+1, tepat mengikuti pola.',
      why_wrong: 'A(95): 63×1,5+1,5. B(111): bukan 2⁷−1. C(125)=5³. E(131): melampaui 127.'
    }
  },

  /* 33 */
  {
    question: 'Temukan bilangan berikutnya:\n3, 7, 13, 21, 31, 43, ...',
    options: ['53', '55', '57', '59', '61'],
    answer: 2,
    explanation: {
      how: 'Selisih: 4,6,8,10,12. Beda naik +2 tiap langkah (beda dari beda = tetap 2). Beda berikutnya = 14. Berikutnya = 43 + 14 = 57.',
      why_correct: '57 = 43 + 14. Pola beda: 4,6,8,10,12,14.',
      why_wrong: 'A(53)=43+10. B(55)=43+12. D(59)=43+16. E(61)=43+18.'
    }
  },

  /* 34 */
  {
    question: 'Temukan bilangan berikutnya:\n0, 2, 8, 18, 32, 50, ...',
    options: ['68', '70', '72', '74', '76'],
    answer: 2,
    explanation: {
      how: 'Rumus: a(n) = 2n² − 2n (untuk n=1,2,3,…) atau a(n) = 2(n−1)². Lebih mudah: selisih adalah 2,6,10,14,18 — beda naik +4. Beda berikutnya = 22. Berikutnya = 50 + 22 = 72.',
      why_correct: '72 = 50 + 22. Pola beda: 2,6,10,14,18,22 (naik +4). Juga 2×6²−2×6=60... cek ulang: 2(n²−n) untuk n=7: 2(49−7)=2×42=84? Verifikasi ulang: a(1)=0=2(1−1)=0✓, a(2)=2=2(4−2)=4? Pakai selisih: +2,+6,+10,+14,+18,+22. 50+22=72✓.',
      why_wrong: 'A(68)=50+18. B(70)=50+20. D(74)=50+24. E(76)=50+26.'
    }
  },

  /* 35 */
  {
    question: 'Temukan bilangan berikutnya:\n1, 2, 2, 4, 3, 6, 4, 8, 5, ...',
    options: ['6', '7', '9', '10', '12'],
    answer: 3,
    explanation: {
      how: 'Pisahkan dua deret terselip: Deret 1 (posisi ganjil): 1, 2, 3, 4, 5 → naik +1. Deret 2 (posisi genap): 2, 4, 6, 8 → naik +2. Bilangan ke-10 ada di posisi genap: 8 + 2 = 10.',
      why_correct: '10 melanjutkan deret posisi genap (2,4,6,8,10) yang naik +2.',
      why_wrong: 'A(6) adalah bilangan ke-11 (posisi ganjil, 5+1=6). B(7): tidak termasuk deret manapun. C(9): melampaui +1 dari posisi genap. E(12): posisi genap berikutnya setelah 10.'
    }
  }

];
