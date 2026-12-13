/* =============================================
   SUBTES O — Kraepelin / Pauli (Ketahanan & Konsistensi Kerja)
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

window.SUBTES_O = [

  /* 1 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n7 + 8 = ...',
    options: ['3', '5', '13', '15', '17'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan 7 + 8 = 15. Dalam aturan Kraepelin/Pauli, jika hasil penjumlahan dua angka 10 atau lebih, ambil digit satuannya saja (15 -> 5).',
      why_correct: '7 + 8 = 15, dan digit satuannya adalah 5.',
      why_wrong: 'A(3) keliru hitung. C(13) dan D(15) menyertakan puluhan (padahal aturan Kraepelin mengambil satuan 5). E(17) salah penjumlahan.'
    }
  },

  /* 2 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n9 + 6 = ...',
    options: ['3', '5', '6', '15', '16'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan 9 + 6 = 15. Ambil angka satuannya: 5.',
      why_correct: '9 + 6 = 15, sehingga digit satuannya adalah 5.',
      why_wrong: 'A(3), C(6), dan E(16) salah hasil hitung. D(15) tidak mengambil digit satuan.'
    }
  },

  /* 3 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n4 + 5 = ...',
    options: ['1', '8', '9', '10', '19'],
    answer: 2,
    explanation: {
      how: 'Jumlahkan 4 + 5 = 9. Karena kurang dari 10, hasilnya tetap 9.',
      why_correct: '4 + 5 = 9 secara langsung.',
      why_wrong: 'A(1), B(8), D(10), dan E(19) tidak sesuai dengan hasil 4 + 5.'
    }
  },

  /* 4 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n8 + 9 = ...',
    options: ['1', '7', '8', '17', '18'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan 8 + 9 = 17. Ambil angka satuannya: 7.',
      why_correct: '8 + 9 = 17, dan angka satuannya adalah 7.',
      why_wrong: 'A(1), C(8), dan E(18) salah hitung. D(17) belum mengambil digit satuan.'
    }
  },

  /* 5 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n6 + 4 = ...',
    options: ['0', '2', '4', '10', '14'],
    answer: 0,
    explanation: {
      how: 'Jumlahkan 6 + 4 = 10. Karena >= 10, ambil digit satuannya: 0.',
      why_correct: '6 + 4 = 10, sehingga digit satuannya adalah 0.',
      why_wrong: 'B(2) dan C(4) salah hitung. D(10) menulis angka penuh, bukan satuan. E(14) keliru.'
    }
  },

  /* 6 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n3 + 7 = ...',
    options: ['0', '4', '10', '11', '37'],
    answer: 0,
    explanation: {
      how: 'Jumlahkan 3 + 7 = 10. Digit satuannya adalah 0.',
      why_correct: '3 + 7 = 10 dan satuannya adalah 0.',
      why_wrong: 'B(4), D(11), dan E(37) keliru. C(10) tidak mengambil satuan.'
    }
  },

  /* 7 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n5 + 8 = ...',
    options: ['2', '3', '12', '13', '15'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan 5 + 8 = 13. Digit satuannya adalah 3.',
      why_correct: '5 + 8 = 13, sehingga angka satuannya 3.',
      why_wrong: 'A(2) dan E(15) salah hitung. C(12) dan D(13) tidak mengambil satuan.'
    }
  },

  /* 8 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n2 + 9 = ...',
    options: ['1', '2', '9', '11', '29'],
    answer: 0,
    explanation: {
      how: 'Jumlahkan 2 + 9 = 11. Digit satuannya adalah 1.',
      why_correct: '2 + 9 = 11, dan angka satuannya adalah 1.',
      why_wrong: 'B(2), C(9), dan E(29) tidak tepat. D(11) tidak mengambil satuan.'
    }
  },

  /* 9 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n7 + 6 = ...',
    options: ['1', '3', '12', '13', '16'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan 7 + 6 = 13. Digit satuannya adalah 3.',
      why_correct: '7 + 6 = 13, sehingga digit satuannya 3.',
      why_wrong: 'A(1) dan E(16) salah hitung. C(12) dan D(13) bukan digit satuan.'
    }
  },

  /* 10 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n4 + 8 = ...',
    options: ['2', '4', '12', '14', '48'],
    answer: 0,
    explanation: {
      how: 'Jumlahkan 4 + 8 = 12. Digit satuannya adalah 2.',
      why_correct: '4 + 8 = 12, dan digit satuannya adalah 2.',
      why_wrong: 'B(4), D(14), dan E(48) salah. C(12) menyertakan puluhan.'
    }
  },

  /* 11 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n9 + 9 = ...',
    options: ['7', '8', '9', '18', '19'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan 9 + 9 = 18. Digit satuannya adalah 8.',
      why_correct: '9 + 9 = 18, sehingga angka satuannya 8.',
      why_wrong: 'A(7), C(9), dan E(19) keliru. D(18) tidak mengambil digit satuan.'
    }
  },

  /* 12 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n6 + 7 = ...',
    options: ['1', '3', '12', '13', '16'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan 6 + 7 = 13. Digit satuannya adalah 3.',
      why_correct: '6 + 7 = 13, dan angka satuannya adalah 3.',
      why_wrong: 'A(1) dan E(16) salah hitung. C(12) dan D(13) belum mengambil satuan.'
    }
  },

  /* 13 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n5 + 5 = ...',
    options: ['0', '5', '10', '15', '25'],
    answer: 0,
    explanation: {
      how: 'Jumlahkan 5 + 5 = 10. Digit satuannya adalah 0.',
      why_correct: '5 + 5 = 10, sehingga digit satuannya adalah 0.',
      why_wrong: 'B(5), D(15), dan E(25) salah hitung. C(10) tidak mengambil satuan.'
    }
  },

  /* 14 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n8 + 4 = ...',
    options: ['2', '4', '8', '12', '14'],
    answer: 0,
    explanation: {
      how: 'Jumlahkan 8 + 4 = 12. Digit satuannya adalah 2.',
      why_correct: '8 + 4 = 12, dan digit satuannya adalah 2.',
      why_wrong: 'B(4), C(8), dan E(14) keliru. D(12) belum mengambil satuan.'
    }
  },

  /* 15 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n3 + 6 = ...',
    options: ['3', '6', '9', '10', '19'],
    answer: 2,
    explanation: {
      how: 'Jumlahkan 3 + 6 = 9. Hasilnya satu digit sehingga langsung 9.',
      why_correct: '3 + 6 = 9.',
      why_wrong: 'A(3), B(6), D(10), dan E(19) tidak sesuai dengan 3 + 6.'
    }
  },

  /* 16 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n7 + 9 = ...',
    options: ['4', '6', '14', '16', '17'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan 7 + 9 = 16. Digit satuannya adalah 6.',
      why_correct: '7 + 9 = 16, sehingga angka satuannya 6.',
      why_wrong: 'A(4) dan E(17) salah hitung. C(14) dan D(16) tidak mengambil satuan.'
    }
  },

  /* 17 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n4 + 7 = ...',
    options: ['1', '2', '11', '12', '14'],
    answer: 0,
    explanation: {
      how: 'Jumlahkan 4 + 7 = 11. Digit satuannya adalah 1.',
      why_correct: '4 + 7 = 11, dan digit satuannya adalah 1.',
      why_wrong: 'B(2), D(12), dan E(14) salah. C(11) belum mengambil digit satuan.'
    }
  },

  /* 18 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n9 + 5 = ...',
    options: ['4', '5', '9', '14', '15'],
    answer: 0,
    explanation: {
      how: 'Jumlahkan 9 + 5 = 14. Digit satuannya adalah 4.',
      why_correct: '9 + 5 = 14, sehingga angka satuannya 4.',
      why_wrong: 'B(5), C(9), dan E(15) keliru. D(14) tidak mengambil satuan.'
    }
  },

  /* 19 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n6 + 8 = ...',
    options: ['2', '4', '12', '14', '16'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan 6 + 8 = 14. Digit satuannya adalah 4.',
      why_correct: '6 + 8 = 14, dan digit satuannya adalah 4.',
      why_wrong: 'A(2) dan E(16) salah hitung. C(12) dan D(14) bukan digit satuan.'
    }
  },

  /* 20 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n2 + 8 = ...',
    options: ['0', '2', '8', '10', '18'],
    answer: 0,
    explanation: {
      how: 'Jumlahkan 2 + 8 = 10. Digit satuannya adalah 0.',
      why_correct: '2 + 8 = 10, sehingga digit satuannya adalah 0.',
      why_wrong: 'B(2), C(8), dan E(18) salah. D(10) tidak mengambil satuan.'
    }
  },

  /* 21 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n7 + 5 = ...',
    options: ['1', '2', '11', '12', '15'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan 7 + 5 = 12. Digit satuannya adalah 2.',
      why_correct: '7 + 5 = 12, dan angka satuannya adalah 2.',
      why_wrong: 'A(1) dan E(15) salah hitung. C(11) dan D(12) belum mengambil satuan.'
    }
  },

  /* 22 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n8 + 7 = ...',
    options: ['3', '5', '13', '15', '17'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan 8 + 7 = 15. Digit satuannya adalah 5.',
      why_correct: '8 + 7 = 15, sehingga angka satuannya 5.',
      why_wrong: 'A(3) dan E(17) salah hitung. C(13) dan D(15) bukan digit satuan.'
    }
  },

  /* 23 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n3 + 9 = ...',
    options: ['1', '2', '11', '12', '19'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan 3 + 9 = 12. Digit satuannya adalah 2.',
      why_correct: '3 + 9 = 12, dan digit satuannya adalah 2.',
      why_wrong: 'A(1) dan E(19) salah hitung. C(11) dan D(12) belum mengambil satuan.'
    }
  },

  /* 24 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n6 + 9 = ...',
    options: ['3', '5', '13', '15', '16'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan 6 + 9 = 15. Digit satuannya adalah 5.',
      why_correct: '6 + 9 = 15, sehingga digit satuannya adalah 5.',
      why_wrong: 'A(3) dan E(16) salah hitung. C(13) dan D(15) bukan digit satuan.'
    }
  },

  /* 25 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n4 + 6 = ...',
    options: ['0', '2', '4', '10', '16'],
    answer: 0,
    explanation: {
      how: 'Jumlahkan 4 + 6 = 10. Digit satuannya adalah 0.',
      why_correct: '4 + 6 = 10, dan digit satuannya adalah 0.',
      why_wrong: 'B(2), C(4), dan E(16) keliru. D(10) tidak mengambil satuan.'
    }
  },

  /* 26 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n5 + 9 = ...',
    options: ['2', '4', '12', '14', '15'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan 5 + 9 = 14. Digit satuannya adalah 4.',
      why_correct: '5 + 9 = 14, sehingga digit satuannya adalah 4.',
      why_wrong: 'A(2) dan E(15) salah hitung. C(12) dan D(14) belum mengambil satuan.'
    }
  },

  /* 27 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n8 + 6 = ...',
    options: ['2', '4', '12', '14', '16'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan 8 + 6 = 14. Digit satuannya adalah 4.',
      why_correct: '8 + 6 = 14, dan digit satuannya adalah 4.',
      why_wrong: 'A(2) dan E(16) salah hitung. C(12) dan D(14) bukan digit satuan.'
    }
  },

  /* 28 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n7 + 7 = ...',
    options: ['2', '4', '12', '14', '17'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan 7 + 7 = 14. Digit satuannya adalah 4.',
      why_correct: '7 + 7 = 14, sehingga digit satuannya adalah 4.',
      why_wrong: 'A(2) dan E(17) salah hitung. C(12) dan D(14) belum mengambil satuan.'
    }
  },

  /* 29 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n9 + 8 = ...',
    options: ['5', '7', '15', '17', '18'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan 9 + 8 = 17. Digit satuannya adalah 7.',
      why_correct: '9 + 8 = 17, sehingga digit satuannya adalah 7.',
      why_wrong: 'A(5) dan E(18) salah hitung. C(15) dan D(17) belum mengambil satuan.'
    }
  },

  /* 30 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n6 + 6 = ...',
    options: ['0', '2', '6', '12', '16'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan 6 + 6 = 12. Digit satuannya adalah 2.',
      why_correct: '6 + 6 = 12, sehingga digit satuannya adalah 2.',
      why_wrong: 'A(0), C(6), dan E(16) salah hitung. D(12) tidak mengambil satuan.'
    }
  },

  /* 31 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n5 + 7 = ...',
    options: ['1', '2', '11', '12', '15'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan 5 + 7 = 12. Digit satuannya adalah 2.',
      why_correct: '5 + 7 = 12, sehingga digit satuannya adalah 2.',
      why_wrong: 'A(1) dan E(15) salah hitung. C(11) dan D(12) belum mengambil satuan.'
    }
  },

  /* 32 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n8 + 8 = ...',
    options: ['4', '6', '14', '16', '18'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan 8 + 8 = 16. Digit satuannya adalah 6.',
      why_correct: '8 + 8 = 16, sehingga digit satuannya adalah 6.',
      why_wrong: 'A(4) dan E(18) salah hitung. C(14) dan D(16) belum mengambil satuan.'
    }
  },

  /* 33 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n4 + 9 = ...',
    options: ['1', '3', '11', '13', '14'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan 4 + 9 = 13. Digit satuannya adalah 3.',
      why_correct: '4 + 9 = 13, sehingga digit satuannya adalah 3.',
      why_wrong: 'A(1) dan E(14) salah hitung. C(11) dan D(13) belum mengambil satuan.'
    }
  },

  /* 34 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n9 + 7 = ...',
    options: ['4', '6', '14', '16', '17'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan 9 + 7 = 16. Digit satuannya adalah 6.',
      why_correct: '9 + 7 = 16, sehingga digit satuannya adalah 6.',
      why_wrong: 'A(4) dan E(17) salah hitung. C(14) dan D(16) belum mengambil satuan.'
    }
  },

  /* 35 */
  {
    question: 'Hitung penjumlahan berurutan (ambil angka satuan jika hasil >= 10):\n7 + 4 = ...',
    options: ['0', '1', '10', '11', '14'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan 7 + 4 = 11. Digit satuannya adalah 1.',
      why_correct: '7 + 4 = 11, sehingga digit satuannya adalah 1.',
      why_wrong: 'A(0) dan E(14) salah hitung. C(10) dan D(11) belum mengambil satuan.'
    }
  }

];
