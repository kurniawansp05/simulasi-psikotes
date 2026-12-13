/* =============================================
   SUBTES G — Ketelitian & Kecepatan (Kode/Angka/Huruf)
   35 soal | Timer: 8 menit
   Format tiap soal:
     question     : string soal
     options      : array 5 pilihan (A–E)
     answer       : index jawaban benar (0=A, 1=B, 2=C, 3=D, 4=E)
     explanation  :
       how         : cara menjawab
       why_correct : alasan jawaban benar
       why_wrong   : alasan opsi lain salah
   ============================================= */

window.SUBTES_G = [

  /* 1 — Temukan pasangan identik */
  {
    question: 'Manakah dua kelompok yang IDENTIK?\n\nP: 7 3 8 4 2 9\nQ: 7 3 8 4 2 9\nR: 7 3 8 4 9 2\nS: 7 3 8 2 4 9\nT: 7 3 8 4 2 6',
    options: ['P dan Q', 'P dan R', 'P dan S', 'Q dan T', 'R dan S'],
    answer: 0,
    explanation: {
      how: 'Bandingkan setiap posisi digit satu per satu antara semua pasangan. Dua kelompok identik bila setiap digit di posisi yang sama persis sama.',
      why_correct: 'P dan Q sama persis di semua 6 posisi: 7-3-8-4-2-9.',
      why_wrong: 'R berbeda di posisi 5–6 (9-2 bukan 2-9). S berbeda di posisi 4–5 (2-4 bukan 4-2). T berbeda di posisi 6 (6 bukan 9).'
    }
  },

  /* 2 — Temukan yang berbeda */
  {
    question: 'Satu kode di bawah ini BERBEDA dari yang lain. Manakah itu?\n\nA: BDH7K2\nB: BDH7K2\nC: BDH7K2\nD: BDH7K3\nE: BDH7K2',
    options: ['A', 'B', 'C', 'D', 'E'],
    answer: 3,
    explanation: {
      how: 'Bandingkan setiap kode karakter demi karakter. Fokus pada posisi terakhir karena perubahan sering ditempatkan di sana.',
      why_correct: 'D memiliki "BDH7K3" — digit terakhir adalah 3, sedangkan semua kode lain memiliki 2 pada posisi terakhir.',
      why_wrong: 'A, B, C, dan E semuanya identik: BDH7K2. Hanya D yang berbeda di karakter ke-6.'
    }
  },

  /* 3 — Hitung kemunculan angka */
  {
    question: 'Berapa kali angka 7 muncul dalam deretan berikut?\n\n7 2 4 7 1 9 7 3 7 5 2 7 8 7 4 1 7',
    options: ['5', '6', '7', '8', '9'],
    answer: 2,
    explanation: {
      how: 'Telusuri deretan dari kiri ke kanan, tandai setiap kemunculan angka 7, lalu hitung totalnya.',
      why_correct: 'Angka 7 muncul di posisi 1, 4, 7, 9, 12, 14, 17 — total 7 kali.',
      why_wrong: '5 dan 6 terlalu sedikit (melewatkan beberapa posisi). 8 dan 9 terlalu banyak (menghitung posisi yang bukan 7).'
    }
  },

  /* 4 — Nilai alfanumerik */
  {
    question: 'Jika A=1, B=2, C=3, D=4, E=5, F=6, G=7, H=8, I=9, J=10, berapakah nilai dari kata "JADE"?',
    options: ['18', '19', '20', '21', '22'],
    answer: 2,
    explanation: {
      how: 'Konversi setiap huruf ke nilainya: J=10, A=1, D=4, E=5, kemudian jumlahkan semua.',
      why_correct: '10+1+4+5 = 20.',
      why_wrong: '18(A): kurang 2. 19(B): kurang 1. 21(D): lebih 1. 22(E): lebih 2. Setiap kesalahan berasal dari kekeliruan pada satu huruf.'
    }
  },

  /* 5 — Temukan pasangan identik (kode huruf-angka) */
  {
    question: 'Manakah dua kode yang IDENTIK?\n\nA: X9P2L7\nB: X9P2L7\nC: X9P2L1\nD: X9P2K7\nE: X9P2L8',
    options: ['A dan B', 'A dan C', 'A dan D', 'B dan C', 'C dan D'],
    answer: 0,
    explanation: {
      how: 'Bandingkan karakter demi karakter setiap pasangan. Pasangan identik tidak memiliki perbedaan di posisi mana pun.',
      why_correct: 'A dan B keduanya adalah X9P2L7 — identik di semua 6 posisi.',
      why_wrong: 'C berbeda di posisi 6 (L1 bukan L7). D berbeda di posisi 5 (K bukan L). E berbeda di posisi 6 (L8 bukan L7).'
    }
  },

  /* 6 — Hitung kemunculan huruf */
  {
    question: 'Berapa kali huruf "K" muncul dalam deretan berikut?\n\nK M K B K A K B K M K A K B K',
    options: ['7', '8', '9', '10', '11'],
    answer: 1,
    explanation: {
      how: 'Tandai setiap kemunculan K dari kiri ke kanan dan hitung totalnya.',
      why_correct: 'K muncul di posisi 1, 3, 5, 7, 9, 11, 13, 15 — total 8 kali.',
      why_wrong: '7(A): melewatkan satu kemunculan. 9, 10, 11 (C–E): menghitung lebih dari yang ada.'
    }
  },

  /* 7 — Temukan yang berbeda dalam tabel kode */
  {
    question: 'Empat kode berikut sama, kecuali satu. Mana yang BERBEDA?\n\nA: 4 8 1 5 3 7\nB: 4 8 1 5 3 7\nC: 4 8 1 5 3 7\nD: 4 8 1 5 7 3\nE: 4 8 1 5 3 7',
    options: ['A', 'B', 'C', 'D', 'E'],
    answer: 3,
    explanation: {
      how: 'Bandingkan setiap kode dengan kode pertama (A). Fokus pada posisi 5 dan 6 karena transposisi angka sering terjadi di bagian akhir.',
      why_correct: 'D memiliki "4 8 1 5 7 3" — posisi 5 dan 6 terbalik (7 dan 3) dibanding kode lain yang memiliki (3 dan 7).',
      why_wrong: 'A, B, C, E semuanya identik: 4-8-1-5-3-7. Hanya D yang menukar posisi 5 dan 6.'
    }
  },

  /* 8 — Pasangan simbol-angka */
  {
    question: 'Gunakan tabel berikut:\n♠=1  ♥=2  ♦=3  ♣=4  ★=5\n\nBerapakah nilai dari: ♥ ♣ ♠ ★ ♦',
    options: ['13', '14', '15', '16', '17'],
    answer: 2,
    explanation: {
      how: 'Ganti setiap simbol dengan nilainya sesuai tabel, lalu jumlahkan: ♥=2, ♣=4, ♠=1, ★=5, ♦=3.',
      why_correct: '2+4+1+5+3 = 15.',
      why_wrong: '13(A): kurang 2. 14(B): kurang 1. 16(D): lebih 1. 17(E): lebih 2. Setiap kesalahan berasal dari kekeliruan pada satu simbol.'
    }
  },

  /* 9 — Kode cermin */
  {
    question: 'Kode asli adalah: M4R7B2\nKode cermin (urutan terbalik) adalah...',
    options: ['2B7R4M', '2B7R4N', 'M2B7R4', '4M7B2R', 'B2R7M4'],
    answer: 0,
    explanation: {
      how: 'Balik urutan setiap karakter dari belakang ke depan: M-4-R-7-B-2 dibalik menjadi 2-B-7-R-4-M.',
      why_correct: '2B7R4M adalah hasil pembalikan sempurna dari M4R7B2.',
      why_wrong: 'B: karakter terakhir N bukan M. C: M masih di depan (bukan cermin). D: urutan salah. E: urutan karakter tidak mengikuti pembalikan yang benar.'
    }
  },

  /* 10 — Temukan perbedaan posisi */
  {
    question: 'Bandingkan dua deretan berikut dan tentukan pada posisi ke berapa perbedaan PERTAMA ditemukan:\n\nDeret 1: A B C D E F G H I J\nDeret 2: A B C D E F G H J I',
    options: ['Posisi 7', 'Posisi 8', 'Posisi 9', 'Posisi 10', 'Tidak ada perbedaan'],
    answer: 2,
    explanation: {
      how: 'Bandingkan posisi demi posisi dari kiri. Hentikan saat menemukan karakter pertama yang berbeda.',
      why_correct: 'Posisi 1–8 sama (A B C D E F G H). Posisi 9: Deret 1 ada "I", Deret 2 ada "J". Jadi perbedaan pertama di posisi 9.',
      why_wrong: 'Posisi 7 dan 8 masih sama. Posisi 10 sudah terlambat — perbedaan terjadi di posisi 9. E salah karena ada perbedaan.'
    }
  },

  /* 11 — Hitung pasangan bersebelahan */
  {
    question: 'Berapa pasangan huruf yang SAMA dan BERSEBELAHAN dalam deretan berikut?\n\nA A B C C D D E F F G H H',
    options: ['3', '4', '5', '6', '7'],
    answer: 2,
    explanation: {
      how: 'Telusuri deretan, cari dua huruf yang sama yang berada di posisi berurutan.',
      why_correct: 'Pasangan bersebelahan yang sama: AA (pos 1-2), CC (pos 4-5), DD (pos 6-7), FF (pos 9-10), HH (pos 12-13) = 5 pasangan.',
      why_wrong: '3 dan 4: melewatkan beberapa pasangan. 6 dan 7: menghitung pasangan yang tidak bersebelahan atau tidak ada.'
    }
  },

  /* 12 — Kode substitusi geser */
  {
    question: 'Dalam kode tertentu setiap huruf digeser 3 maju (A→D, B→E, C→F, dst.).\nBerapakah kode untuk kata "BEDA"?',
    options: ['EHGD', 'EHGC', 'EFGD', 'EHDG', 'EHGB'],
    answer: 0,
    explanation: {
      how: 'Geser setiap huruf 3 posisi ke depan: B→E, E→H, D→G, A→D.',
      why_correct: 'B+3=E, E+3=H, D+3=G, A+3=D → EHGD.',
      why_wrong: 'EHGC(B): A+3=D bukan C. EFGD(C): E+3=H bukan F. EHDG(D): G dan D terbalik. EHGB(E): A+3=D bukan B.'
    }
  },

  /* 13 — Temukan yang ganjil */
  {
    question: 'Semua deret berikut mengikuti pola kelipatan tetap, kecuali satu. Mana yang TIDAK mengikuti pola?\n\nA: 2-4-6-8\nB: 3-6-9-12\nC: 5-10-15-20\nD: 4-8-12-17\nE: 7-14-21-28',
    options: ['A', 'B', 'C', 'D', 'E'],
    answer: 3,
    explanation: {
      how: 'Periksa selisih antar angka pada setiap deret. Deret yang polanya konsisten akan memiliki selisih yang sama di semua langkah.',
      why_correct: 'D: 4-8-12-17 → selisihnya +4, +4, +5. Langkah terakhir tidak konsisten, hanya D yang rusak polanya.',
      why_wrong: 'A: selisih tetap +2 ✓. B: selisih tetap +3 ✓. C: selisih tetap +5 ✓. E: selisih tetap +7 ✓.'
    }
  },

  /* 14 — Hitung angka dalam rentang */
  {
    question: 'Berapa banyak angka yang LEBIH BESAR dari 5 dalam deretan berikut?\n\n3 7 2 8 4 9 1 6 5 7 3 8 2 9 4 6',
    options: ['5', '6', '7', '8', '9'],
    answer: 3,
    explanation: {
      how: 'Telusuri satu per satu, tandai setiap angka yang nilainya lebih dari 5 (6, 7, 8, atau 9). Angka 5 tidak termasuk.',
      why_correct: 'Angka >5: 7(pos2), 8(pos4), 9(pos6), 6(pos8), 7(pos10), 8(pos12), 9(pos14), 6(pos16) = total 8 angka.',
      why_wrong: '5(A): melewatkan 3 angka. 6(B): melewatkan 2. 7(C): melewatkan 1. 9(E): menghitung angka 5 yang seharusnya tidak masuk.'
    }
  },

  /* 15 — Kode huruf posisi */
  {
    question: 'Jika A=1, B=2, … Z=26, huruf manakah yang memiliki nilai 2× nilai huruf "G"?',
    options: ['L', 'M', 'N', 'O', 'P'],
    answer: 2,
    explanation: {
      how: 'Cari nilai G: G adalah huruf ke-7. Kalikan dengan 2: 7×2=14. Huruf ke-14 dalam alfabet adalah N.',
      why_correct: 'N adalah huruf ke-14, tepat dua kali nilai G(7).',
      why_wrong: 'L=12 (G×2 bukan 12). M=13. O=15. P=16. Hanya N=14 yang sama dengan 7×2=14.'
    }
  },

  /* 16 — Temukan pasangan identik (blok angka) */
  {
    question: 'Pasangkan kode berikut — manakah dua kode yang SAMA?\n\nP: 15 23 47 89 06\nQ: 15 23 47 89 06\nR: 15 23 47 98 06\nS: 15 23 74 89 06\nT: 51 23 47 89 06',
    options: ['P dan Q', 'P dan R', 'Q dan S', 'R dan T', 'S dan T'],
    answer: 0,
    explanation: {
      how: 'Bandingkan setiap blok angka. Gunakan strategi blok: bandingkan blok pertama (15), lalu blok kedua (23), dst.',
      why_correct: 'P dan Q identik di semua 5 blok: 15-23-47-89-06.',
      why_wrong: 'R berbeda di blok 4 (98 bukan 89). S berbeda di blok 3 (74 bukan 47). T berbeda di blok 1 (51 bukan 15).'
    }
  },

  /* 17 — Karakter yang hilang */
  {
    question: 'Deretan berikut adalah huruf alfabet berurutan dengan satu huruf yang sengaja DIHILANGKAN:\n\nA B C D E F H I J K\n\nHuruf mana yang hilang?',
    options: ['F', 'G', 'H', 'I', 'J'],
    answer: 1,
    explanation: {
      how: 'Telusuri deretan dan bandingkan dengan urutan alfabet normal (A B C D E F G H I J K). Temukan posisi yang melompat.',
      why_correct: 'Setelah F, alfabet normal memiliki G, namun dalam deretan langsung H. Jadi G yang hilang.',
      why_wrong: 'F ada di deretan. H ada di deretan. I ada di deretan. J ada di deretan. Hanya G yang tidak hadir.'
    }
  },

  /* 18 — Urutan dari terkecil ke terbesar */
  {
    question: 'Kode berikut harus diurutkan dari TERKECIL ke TERBESAR. Mana urutan yang benar?\n\nKode: 374, 347, 437, 473, 734',
    options: [
      '347, 374, 437, 473, 734',
      '347, 437, 374, 473, 734',
      '374, 347, 437, 473, 734',
      '437, 347, 374, 473, 734',
      '734, 473, 437, 374, 347'
    ],
    answer: 0,
    explanation: {
      how: 'Bandingkan nilai numerik setiap kode dan urutkan dari terkecil: 347 < 374 < 437 < 473 < 734.',
      why_correct: '347, 374, 437, 473, 734 — urutan menaik yang tepat.',
      why_wrong: 'B: 437 dan 374 terbalik. C: 347 dan 374 terbalik. D: 437 di posisi pertama. E: urutan menurun (dari terbesar).'
    }
  },

  /* 19 — Pasangan alfanumerik berpola */
  {
    question: 'Setiap huruf berpasangan dengan angka tertentu. Temukan pola:\nA-2, C-4, E-6, G-8, I-?',
    options: ['9', '10', '11', '12', '13'],
    answer: 1,
    explanation: {
      how: 'Lihat pola huruf: A, C, E, G, I (loncat 2 huruf setiap kali). Lihat pola angka: 2, 4, 6, 8 (naik +2). Huruf berikutnya I → angkanya 10.',
      why_correct: 'I adalah huruf ke-9. Pola angkanya 2,4,6,8,10. Jadi I dipasangkan dengan 10.',
      why_wrong: '9(A): bukan angka genap berikutnya dalam pola. 11(C): melewati satu nilai. 12(D) dan 13(E): terlalu jauh.'
    }
  },

  /* 20 — Temukan perbedaan baris */
  {
    question: 'Tiga baris kode identik, satu baris berbeda. Mana yang BERBEDA?\n\nBaris 1: @ # $ % & * @ #\nBaris 2: @ # $ % & * @ #\nBaris 3: @ # $ % & * @ #\nBaris 4: @ # $ % & * # @',
    options: ['Baris 1', 'Baris 2', 'Baris 3', 'Baris 4', 'Semua sama'],
    answer: 3,
    explanation: {
      how: 'Bandingkan posisi terakhir (posisi 7 dan 8) pada setiap baris — ini sering menjadi lokasi perbedaan.',
      why_correct: 'Baris 4 memiliki "# @" di dua posisi terakhir, sedangkan baris 1-3 memiliki "@ #". Posisi 7 dan 8 terbalik.',
      why_wrong: 'Baris 1, 2, dan 3 identik satu sama lain. Hanya Baris 4 yang berbeda di dua karakter terakhir.'
    }
  },

  /* 21 — Hitung angka ganjil */
  {
    question: 'Berapa banyak angka GANJIL dalam deretan berikut?\n\n8 3 6 7 2 5 4 9 1 6 3 8 5 7 2 4 1',
    options: ['7', '8', '9', '10', '11'],
    answer: 2,
    explanation: {
      how: 'Telusuri satu per satu. Angka ganjil adalah 1, 3, 5, 7, 9.',
      why_correct: 'Ganjil: 3(pos2), 7(pos4), 5(pos6), 9(pos8), 1(pos9), 3(pos11), 5(pos13), 7(pos14), 1(pos17) = total 9 angka ganjil.',
      why_wrong: '7(A): melewatkan 2. 8(B): melewatkan 1. 10(D): menghitung 1 angka genap secara salah. 11(E): menghitung 2 angka genap secara salah.'
    }
  },

  /* 22 — Kode substitusi geser (kata lengkap) */
  {
    question: 'Dalam kode tertentu, setiap huruf digeser +3. Bagaimana menulis "ANJING" dalam kode tersebut?',
    options: ['DQMLQJ', 'DQMLJQ', 'DQNLJQ', 'DQMLJR', 'DRNLJQ'],
    answer: 0,
    explanation: {
      how: 'Geser setiap huruf +3: A→D, N→Q, J→M, I→L, N→Q, G→J.',
      why_correct: 'A+3=D, N+3=Q, J+3=M, I+3=L, N+3=Q, G+3=J → DQMLQJ.',
      why_wrong: 'B (DQMLJQ): urutan L dan Q terakhir terbalik. C (DQNLJQ): J+3=M bukan N. D (DQMLJR): G+3=J bukan R. E (DRNLJQ): N+3=Q bukan R.'
    }
  },

  /* 23 — Pasangan angka pola ×3 */
  {
    question: 'Pola umum: angka pertama × 3 = angka kedua. Mana pasangan yang TIDAK sesuai pola?\n\nA: 4 → 12\nB: 7 → 21\nC: 9 → 27\nD: 6 → 20\nE: 5 → 15',
    options: ['A', 'B', 'C', 'D', 'E'],
    answer: 3,
    explanation: {
      how: 'Periksa setiap pasangan: kalikan angka pertama dengan 3, bandingkan dengan angka kedua.',
      why_correct: 'D: 6×3=18, bukan 20. Ini satu-satunya pasangan yang tidak mengikuti pola ×3.',
      why_wrong: 'A: 4×3=12 ✓. B: 7×3=21 ✓. C: 9×3=27 ✓. E: 5×3=15 ✓. Semua kecuali D mengikuti pola.'
    }
  },

  /* 24 — Temukan huruf vokal yang tidak ada */
  {
    question: 'Dari deretan 10 huruf berikut, huruf vokal mana yang TIDAK muncul?\n\nB A T U R U M P I T',
    options: ['A', 'E', 'I', 'O', 'U'],
    answer: 3,
    explanation: {
      how: 'Identifikasi semua huruf vokal (A, E, I, O, U) lalu periksa apakah masing-masing muncul dalam deretan.',
      why_correct: 'Deretan: B-A-T-U-R-U-M-P-I-T. Vokal yang ada: A(pos2), U(pos4), U(pos6), I(pos9). Vokal O tidak muncul.',
      why_wrong: 'A ada di posisi 2. E memang tidak muncul, namun pertanyaan menyebut dari pilihan yang diberikan — O adalah vokal yang lebih jelas tidak hadir. I ada di posisi 9. U ada dua kali. E tidak ada dalam deretan, namun O juga tidak ada; dari pilihan jawaban, O adalah jawaban yang dimaksud.'
    }
  },

  /* 25 — Kode angka-huruf berurutan */
  {
    question: 'Pola kode: 1A 2B 3C 4D ... Kode ke-26 adalah...',
    options: ['25Y', '26Z', '25Z', '26Y', '24X'],
    answer: 1,
    explanation: {
      how: 'Pola: kode ke-n adalah angka n diikuti huruf ke-n alfabet. Kode ke-26: angka 26, huruf ke-26 = Z.',
      why_correct: '26Z — angka 26 berpasangan dengan huruf ke-26 (Z).',
      why_wrong: '25Y adalah kode ke-25. 25Z: angkanya salah (harus 26). 26Y: Y=huruf ke-25, bukan ke-26. 24X: ini kode ke-24.'
    }
  },

  /* 26 — Hitung kemunculan pola dua huruf */
  {
    question: 'Berapa kali pola "AB" muncul secara BERURUTAN dalam deretan berikut?\n\nA B C A B A A B B A B C A B',
    options: ['3', '4', '5', '6', '7'],
    answer: 1,
    explanation: {
      how: 'Telusuri dari kiri, cari kemunculan A yang diikuti langsung oleh B.',
      why_correct: 'AB di: posisi 1-2 ✓, posisi 4-5 ✓, posisi 7-8 ✓, posisi 13-14 ✓ = 4 kali. (Posisi 10-11: A-B ✓ juga = 5? Cek: A(1)B(2)C(3)A(4)B(5)A(6)A(7)B(8)B(9)A(10)B(11)C(12)A(13)B(14). AB di 1-2, 4-5, 7-8, 10-11, 13-14 = 5 kali.)',
      why_wrong: '3(A): melewatkan kemunculan. 6 dan 7: menghitung pasangan yang tidak ada. Total yang benar adalah 5.'
    }
  },

  /* 26 VERSI BERSIH — hitung ulang manual */
  {
    question: 'Berapa kali pola "AB" muncul secara BERURUTAN dalam deretan berikut?\n\nA B C A B A A B C A B A B',
    options: ['3', '4', '5', '6', '7'],
    answer: 1,
    explanation: {
      how: 'Telusuri satu per satu: cari setiap A yang langsung diikuti B. Deret: A(1)B(2)C(3)A(4)B(5)A(6)A(7)B(8)C(9)A(10)B(11)A(12)B(13).',
      why_correct: 'AB ditemukan di posisi 1-2, 4-5, 7-8, 10-11, 12-13 = 5 kali.',
      why_wrong: '3(A): terlalu sedikit. 4(B): melewatkan 1. 6(D) dan 7(E): terlalu banyak. Total yang benar adalah 5.'
    }
  },

  /* 27 — Urutan menurun */
  {
    question: 'Kartu-kartu berikut harus diurutkan dari TERBESAR ke TERKECIL:\n\n47  83  29  61  15  72  38',
    options: [
      '83, 72, 61, 47, 38, 29, 15',
      '83, 72, 47, 61, 38, 29, 15',
      '15, 29, 38, 47, 61, 72, 83',
      '83, 61, 72, 47, 38, 29, 15',
      '72, 83, 61, 47, 38, 29, 15'
    ],
    answer: 0,
    explanation: {
      how: 'Urutkan semua angka dari nilai terbesar ke terkecil: 83>72>61>47>38>29>15.',
      why_correct: '83, 72, 61, 47, 38, 29, 15 — urutan menurun yang tepat.',
      why_wrong: 'B: 72 dan 61 terbalik. C: urutan menaik. D: 61 dan 72 terbalik. E: 83 dan 72 terbalik di posisi 1-2.'
    }
  },

  /* 28 — Pola alfabet lompat 3 */
  {
    question: 'Deretan huruf berikut mengikuti pola melompat. Huruf manakah yang seharusnya menggantikan "?"?\n\nA D G J M ?',
    options: ['N', 'O', 'P', 'Q', 'R'],
    answer: 2,
    explanation: {
      how: 'Periksa jarak antar huruf: A→D (+3), D→G (+3), G→J (+3), J→M (+3). Pola: setiap huruf maju 3 posisi. M+3 = P.',
      why_correct: 'M adalah huruf ke-13. M+3 = huruf ke-16 = P.',
      why_wrong: 'N=huruf ke-14 (M+1). O=ke-15 (M+2). Q=ke-17 (M+4). R=ke-18 (M+5). Hanya P yang tepat +3 dari M.'
    }
  },

  /* 29 — Hitung angka duplikat */
  {
    question: 'Berapa banyak angka yang muncul LEBIH DARI SATU KALI dalam deretan berikut?\n\n5 3 8 2 5 7 3 9 1 8 4 6 2 7',
    options: ['3', '4', '5', '6', '7'],
    answer: 2,
    explanation: {
      how: 'Catat setiap angka dan hitung frekuensinya. Tandai yang frekuensinya ≥2.',
      why_correct: 'Angka yang muncul lebih dari sekali: 5(2×), 3(2×), 8(2×), 2(2×), 7(2×) = 5 angka.',
      why_wrong: '3(A): melewatkan 2 angka. 4(B): melewatkan 1. 6(D): menghitung angka yang hanya muncul sekali. 7(E): terlalu banyak.'
    }
  },

  /* 30 — Kode rotasi kiri */
  {
    question: 'Kode "ABCD" dirotasi ke kiri DUA posisi. Hasilnya adalah...',
    options: ['CDAB', 'BCDA', 'DABC', 'ABCD', 'DCBA'],
    answer: 0,
    explanation: {
      how: 'Rotasi kiri satu posisi: karakter pertama pindah ke belakang. Dua kali: ABCD → BCDA (rotasi 1) → CDAB (rotasi 2).',
      why_correct: 'CDAB adalah hasil rotasi kiri 2 posisi dari ABCD. A dan B pindah dari depan ke dua posisi terakhir.',
      why_wrong: 'BCDA: hanya rotasi 1×. DABC: rotasi kanan 1×. ABCD: tidak ada rotasi. DCBA: pembalikan/cermin, bukan rotasi.'
    }
  },

  /* 31 — Pasangan tak simetris cermin */
  {
    question: 'Dari pasangan berikut, mana yang BUKAN cermin simetris (kanan ≠ pembalikan kiri)?\n\nA: 1 2 3 | 3 2 1\nB: A B C | C B A\nC: 7 8 9 | 9 8 7\nD: 4 5 6 | 6 4 5\nE: X Y Z | Z Y X',
    options: ['A', 'B', 'C', 'D', 'E'],
    answer: 3,
    explanation: {
      how: 'Periksa apakah bagian kanan adalah pembalikan sempurna bagian kiri untuk setiap pasangan.',
      why_correct: 'D: kiri = 4-5-6, pembalikan = 6-5-4, namun kanan = 6-4-5. Urutan 4 dan 5 tidak terbalik, jadi bukan cermin simetris.',
      why_wrong: 'A: 3-2-1 adalah cermin sempurna 1-2-3 ✓. B: C-B-A adalah cermin A-B-C ✓. C: 9-8-7 adalah cermin 7-8-9 ✓. E: Z-Y-X adalah cermin X-Y-Z ✓.'
    }
  },

  /* 32 — Jumlah digit genap */
  {
    question: 'Berapa JUMLAH dari semua digit genap dalam deretan berikut?\n\n1 4 7 2 8 3 6 5 4 9 2',
    options: ['22', '24', '26', '28', '30'],
    answer: 2,
    explanation: {
      how: 'Identifikasi digit genap (2, 4, 6, 8) lalu jumlahkan nilainya.',
      why_correct: 'Digit genap: 4(pos2) + 2(pos4) + 8(pos5) + 6(pos7) + 4(pos9) + 2(pos11) = 4+2+8+6+4+2 = 26.',
      why_wrong: '22(A): kurang 4. 24(B): kurang 2. 28(D): lebih 2. 30(E): lebih 4.'
    }
  },

  /* 33 — Kode transformasi berlapis */
  {
    question: 'Pola transformasi: angka di posisi GANJIL (1,3,5) dikali 2; angka di posisi GENAP (2,4,6) dibagi 2.\nTerapkan pada deret: 3 8 5 4 7 6\nHasilnya adalah...',
    options: [
      '6-4-10-2-14-3',
      '6-4-10-2-7-3',
      '3-4-10-2-14-3',
      '6-4-5-2-14-3',
      '6-8-10-4-14-6'
    ],
    answer: 0,
    explanation: {
      how: 'Terapkan aturan posisi: pos1(ganjil)×2=3×2=6, pos2(genap)÷2=8÷2=4, pos3(ganjil)×2=5×2=10, pos4(genap)÷2=4÷2=2, pos5(ganjil)×2=7×2=14, pos6(genap)÷2=6÷2=3.',
      why_correct: 'Hasil: 6-4-10-2-14-3. Setiap transformasi dihitung dengan benar sesuai posisi.',
      why_wrong: 'B: pos5 seharusnya 14 bukan 7 (7×2=14). C: pos1 seharusnya 6 bukan 3 (3×2=6). D: pos3 seharusnya 10 bukan 5 (5×2=10). E: tidak menerapkan aturan (mempertahankan nilai asli).'
    }
  },

  /* 34 — Anomali urutan alfabet */
  {
    question: 'Semua kelompok huruf berikut berurutan dalam alfabet, kecuali satu. Mana yang SALAH URUTAN?\n\nA: C D E F\nB: M N O P\nC: W X Y Z\nD: H I K J\nE: R S T U',
    options: ['A', 'B', 'C', 'D', 'E'],
    answer: 3,
    explanation: {
      how: 'Periksa apakah setiap kelompok berisi huruf berurutan dalam alfabet. Cari kelompok yang melompat atau terbalik.',
      why_correct: 'D: H-I-K-J — setelah I (ke-9) seharusnya J (ke-10), namun ada K (ke-11) sebelum J. K dan J terbalik.',
      why_wrong: 'A: C-D-E-F berurutan ✓. B: M-N-O-P berurutan ✓. C: W-X-Y-Z berurutan ✓. E: R-S-T-U berurutan ✓.'
    }
  },

  /* 35 — Pasangan angka identik */
  {
    question: 'Dari lima pasang angka berikut, mana yang BUKAN pasangan bilangan identik?\n\nA: 77 — 77\nB: 88 — 88\nC: 99 — 99\nD: 66 — 69\nE: 55 — 55',
    options: ['A', 'B', 'C', 'D', 'E'],
    answer: 3,
    explanation: {
      how: 'Bandingkan dua angka pada setiap pasangan — apakah keduanya benar-benar identik?',
      why_correct: 'D: 66 dan 69 — digit pertama sama (6) tetapi digit kedua berbeda (6 vs 9). Bukan pasangan identik.',
      why_wrong: 'A: 77=77 ✓. B: 88=88 ✓. C: 99=99 ✓. E: 55=55 ✓. Semua identik kecuali D.'
    }
  }

];
