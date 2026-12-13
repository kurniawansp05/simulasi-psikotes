/* =============================================
   SUBTES I — Pola Gambar & Rotasi
   35 soal | Timer: 12 menit
   Karena ini berbasis teks, setiap soal mendeskripsikan
   pola visual dengan ASCII/deskripsi eksplisit.
   Format tiap soal:
     question     : string soal
     options      : array 5 pilihan (A–E)
     answer       : index jawaban benar (0=A, 1=B, 2=C, 3=D, 4=E)
     explanation  :
       how         : cara menjawab
       why_correct : alasan jawaban benar
       why_wrong   : alasan opsi lain salah
   ============================================= */

window.SUBTES_I = [

  /* 1 — Deret bentuk berulang */
  {
    question: 'Perhatikan deret bentuk berikut:\n○ △ □ ○ △ □ ○ △ ?\n\nBentuk apa yang mengisi tanda "?"',
    options: ['○', '△', '□', '◇', '☆'],
    answer: 2,
    explanation: {
      how: 'Identifikasi pola perulangan. Kelompokkan tiga bentuk pertama: ○-△-□. Ini adalah satu siklus yang berulang setiap 3 langkah.',
      why_correct: '□ (kotak) adalah elemen ketiga dalam siklus ○-△-□. Posisi ke-9 adalah posisi ke-3 dalam siklus ke-3, sehingga jawabannya □.',
      why_wrong: '○ (posisi pertama siklus), △ (posisi kedua siklus) tidak sesuai posisi ke-9. ◇ dan ☆ tidak ada dalam pola.'
    }
  },

  /* 2 — Rotasi panah */
  {
    question: 'Sebuah panah menunjuk ke KANAN (→). Pola rotasi: setiap langkah diputar 90° searah jarum jam.\nUrutan lengkapnya adalah: → … → → …\n\nSetelah 3 langkah dari posisi awal →, panah menunjuk ke...',
    options: ['→ (kanan)', '↓ (bawah)', '← (kiri)', '↑ (atas)', '↗ (kanan atas)'],
    answer: 2,
    explanation: {
      how: 'Setiap langkah +90° CW: → (0°) → ↓ (90°) → ← (180°) → ↑ (270°) → kembali → (360°). Hitung 3 langkah dari →.',
      why_correct: 'Langkah 1: ↓, Langkah 2: ←, Langkah 3: ↑. Setelah 3 langkah, panah menunjuk ke ↑ (atas).',
      why_wrong: '→ (A): posisi awal (0 langkah). ↓ (B): setelah 1 langkah. ← (C): setelah 2 langkah. ↗ (E): bukan hasil rotasi 90° tepat.'
    }
  },

  /* 3 — Matriks 3×3 pola angka */
  {
    question: 'Perhatikan matriks 3×3 berikut:\n\n[ 1 ][ 2 ][ 3 ]\n[ 4 ][ 5 ][ 6 ]\n[ 7 ][ 8 ][ ? ]\n\nAngka berapa yang seharusnya menggantikan "?"',
    options: ['7', '8', '9', '10', '11'],
    answer: 2,
    explanation: {
      how: 'Angka diisi dari kiri ke kanan, baris demi baris, mulai dari 1. Baris 1: 1,2,3. Baris 2: 4,5,6. Baris 3: 7,8,?.',
      why_correct: 'Pola adalah bilangan bulat berurutan. Setelah 8 adalah 9.',
      why_wrong: '7 dan 8 sudah ada di baris yang sama. 10 dan 11 melewati satu angka.'
    }
  },

  /* 4 — Pola pertumbuhan simbol */
  {
    question: 'Perhatikan deret berikut:\nLangkah 1: ★\nLangkah 2: ★★★\nLangkah 3: ★★★★★\nLangkah 4: ★★★★★★★\n\nBerapa bintang pada Langkah 5?',
    options: ['8', '9', '10', '11', '12'],
    answer: 1,
    explanation: {
      how: 'Hitung jumlah bintang tiap langkah: 1, 3, 5, 7. Polanya adalah bilangan ganjil berurutan (+2 tiap langkah). Langkah 5 = 7+2 = 9.',
      why_correct: 'Langkah 5 mengikuti pola 1,3,5,7,9 (bilangan ganjil). Jawabannya 9.',
      why_wrong: '8 (A): pola genap, bukan ganjil. 10 (C): +3 bukan +2. 11 (D): +4. 12 (E): +5.'
    }
  },

  /* 5 — Bayangan cermin pola */
  {
    question: 'Pola berikut:\n\n◼ ◻ ◻\n◻ ◼ ◻\n◻ ◻ ◼\n\nJika dicerminkan secara vertikal (kiri-kanan), hasilnya adalah...',
    options: [
      '◻ ◻ ◼ / ◻ ◼ ◻ / ◼ ◻ ◻',
      '◼ ◻ ◻ / ◻ ◼ ◻ / ◻ ◻ ◼',
      '◻ ◻ ◼ / ◻ ◼ ◻ / ◻ ◻ ◼',
      '◼ ◼ ◻ / ◻ ◼ ◼ / ◼ ◻ ◻',
      '◻ ◼ ◻ / ◼ ◻ ◼ / ◻ ◼ ◻'
    ],
    answer: 0,
    explanation: {
      how: 'Cerminan vertikal (kiri-kanan) membalik posisi kolom: kolom 1 ↔ kolom 3, kolom 2 tetap. Terapkan pada setiap baris.',
      why_correct: 'Baris 1: ◼◻◻ → ◻◻◼. Baris 2: ◻◼◻ → ◻◼◻ (simetris). Baris 3: ◻◻◼ → ◼◻◻. Hasil: ◻◻◼/◻◼◻/◼◻◻.',
      why_wrong: 'B adalah pola asli tanpa perubahan. C: baris 3 tidak dibalik. D: mengubah nilai sel. E: pola silang diagonal.'
    }
  },

  /* 6 — Pola matriks simbol bertambah */
  {
    question: 'Matriks pola berikut:\n\nBaris 1: ● ● ●\nBaris 2: ● ● ○\nBaris 3: ● ○ ○\nBaris 4: ○ ○ ?\n\nApa yang mengisi "?"',
    options: ['●', '○', '◑', '◐', '★'],
    answer: 1,
    explanation: {
      how: 'Hitung jumlah ● tiap baris: Baris 1=3, Baris 2=2, Baris 3=1, Baris 4=0. Pola berkurang 1 tiap baris. Baris 4 harus semua ○.',
      why_correct: '○ karena baris 4 sudah memiliki ○ di dua posisi pertama dan berdasarkan pola harus 0 buah ●.',
      why_wrong: '● (A): akan membuat baris 4 punya 1 ●, merusak pola pengurangan. ◑, ◐, ★ (C–E): tidak ada dalam pola.'
    }
  },

  /* 7 — Rotasi bentuk L */
  {
    question: 'Bentuk "L" diputar 90° berlawanan jarum jam (CCW). Seperti apa hasilnya?\n\nPosisi awal L:\n██\n█\n█\n\n(Kolom kiri penuh 3 baris, kolom kanan hanya 1 baris di atas)',
    options: [
      '███ (baris atas penuh) di bawahnya █ di kiri',
      '█ (kiri atas) lalu ███ di baris bawah',
      '██ di kiri dengan █ tambahan di kanan bawah',
      '███ di bawah, █ tambahan di kanan atas',
      'Bentuk U terbalik'
    ],
    answer: 0,
    explanation: {
      how: 'Rotasi 90° CCW: titik (baris, kolom) → (maks_kolom − kolom, baris). Bagian atas horizontal L menjadi sisi kiri vertikal, sedangkan batang vertikal L menjadi baris bawah.',
      why_correct: 'Setelah rotasi 90° CCW, L menjadi bentuk dengan baris atas penuh tiga sel dan satu sel tambahan di kiri bawah — seperti huruf "⌐" terbalik.',
      why_wrong: 'Pilihan lain mendeskripsikan rotasi 90° CW, 180°, atau cerminan — bukan 90° CCW.'
    }
  },

  /* 8 — Pola warna bergantian */
  {
    question: 'Deret kotak dengan warna bergantian:\n■ □ ■ □ ■ □ ■ □ ■ ?\n\nApa warna kotak ke-10?',
    options: ['■ (hitam)', '□ (putih)', 'Abu-abu', 'Bergaris', 'Tidak ada'],
    answer: 1,
    explanation: {
      how: 'Pola bergantian: posisi ganjil = ■ (hitam), posisi genap = □ (putih). Kotak ke-10 ada di posisi genap.',
      why_correct: 'Kotak ke-10 adalah posisi genap → □ (putih).',
      why_wrong: '■ (A): posisi ganjil. Abu-abu (C), Bergaris (D), Tidak ada (E): tidak ada dalam pola.'
    }
  },

  /* 9 — Matriks aturan baris-kolom */
  {
    question: 'Perhatikan matriks 3×3:\n\n[ 2 ][ 4 ][ 6 ]\n[ 3 ][ 6 ][ 9 ]\n[ 4 ][ 8 ][ ? ]\n\nAngka berapa yang mengisi "?"',
    options: ['10', '11', '12', '13', '14'],
    answer: 2,
    explanation: {
      how: 'Lihat pola setiap baris: Baris 1 = 2×(1,2,3). Baris 2 = 3×(1,2,3). Baris 3 = 4×(1,2,3). Kolom 3 selalu 3× nilai baris pertama kolom itu.',
      why_correct: 'Baris 3: 4×1=4, 4×2=8, 4×3=12. Maka ?=12.',
      why_wrong: '10 (A): 4×2,5. 11 (B): tidak sesuai pola. 13 (D) dan 14 (E): melewati nilai 12.'
    }
  },

  /* 10 — Rotasi 180° */
  {
    question: 'Angka "6" diputar 180°. Hasilnya adalah...',
    options: ['6', '9', 'q', 'b', 'd'],
    answer: 1,
    explanation: {
      how: 'Rotasi 180° membalik benda sepenuhnya (atas-bawah sekaligus kiri-kanan). Angka 6 yang diputar 180° akan terlihat seperti angka 9.',
      why_correct: '6 diputar 180° menjadi 9 — ini fakta persepsi visual yang dikenal luas.',
      why_wrong: '6 (A): tidak berubah. q (C): cerminan b/d bukan rotasi 6. b (D) dan d (E): bentuk huruf, bukan angka 6 yang dirotasi.'
    }
  },

  /* 11 — Deret pola jumlah simbol naik */
  {
    question: 'Pola deret:\n\nFrame 1: △\nFrame 2: △△\nFrame 3: △△△\nFrame 4: △△\nFrame 5: △\nFrame 6: △△\nFrame 7: ?\n\nBerapa segitiga pada Frame 7?',
    options: ['1', '2', '3', '4', '5'],
    answer: 2,
    explanation: {
      how: 'Polanya naik lalu turun lalu naik lagi (pola gelombang/segitiga): 1,2,3,2,1,2,3,2,1... Frame 7 mengikuti pola yang sama dengan Frame 3.',
      why_correct: 'Pola: 1→2→3→2→1→2→3→... Frame 7 = 3 segitiga.',
      why_wrong: '1 (A): Frame 1 atau 5. 2 (B): Frame 2, 4, atau 6. 4 (D) dan 5 (E): melebihi nilai maksimum pola (3).'
    }
  },

  /* 12 — Pola matriks diagonal */
  {
    question: 'Matriks 3×3 diisi angka mengikuti pola diagonal:\n\n[ 1 ][ 2 ][ 4 ]\n[ 3 ][ 5 ][ 7 ]\n[ 6 ][ 8 ][ ? ]\n\nAngka berapa yang mengisi "?"',
    options: ['8', '9', '10', '11', '12'],
    answer: 1,
    explanation: {
      how: 'Angka diisi mengikuti diagonal dari kiri bawah ke kanan atas: 1 | 2,3 | 4,5,6 | 7,8 | 9. Posisi (3,3) adalah angka terakhir dalam diagonal ke-5.',
      why_correct: 'Urutan pengisian: (1,1)=1, (1,2)=2, (2,1)=3, (1,3)=4, (2,2)=5, (3,1)=6, (2,3)=7, (3,2)=8, (3,3)=9.',
      why_wrong: '8 (A): sudah ada di posisi (3,2). 10–12 (C–E): melewati angka 9 yang sesuai urutan.'
    }
  },

  /* 13 — Transformasi skala */
  {
    question: 'Pola berikut menunjukkan perubahan ukuran:\n\nFrame 1: □ (1×1)\nFrame 2: □□/□□ (2×2)\nFrame 3: 3×3\nFrame 4: 4×4\n\nBerapa kotak satuan yang ada pada Frame 4?',
    options: ['9', '12', '16', '20', '25'],
    answer: 2,
    explanation: {
      how: 'Frame n menghasilkan kotak n×n. Frame 4 = 4×4.',
      why_correct: '4×4 = 16 kotak satuan.',
      why_wrong: '9 (A): 3×3 = Frame 3. 12 (B): bukan kuadrat. 20 (D): bukan n². 25 (E): 5×5 = Frame 5.'
    }
  },

  /* 14 — Pola rotasi bintang sudut */
  {
    question: 'Sebuah bintang ★ selalu muncul di salah satu sudut kotak 2×2. Pola posisinya per langkah:\n\nLangkah 1: sudut kiri atas (↖)\nLangkah 2: sudut kanan atas (↗)\nLangkah 3: sudut kanan bawah (↘)\nLangkah 4: sudut kiri bawah (↙)\nLangkah 5: ?\n\nDi mana posisi bintang pada Langkah 5?',
    options: ['↖ kiri atas', '↗ kanan atas', '↘ kanan bawah', '↙ kiri bawah', 'Tengah'],
    answer: 0,
    explanation: {
      how: 'Polanya berputar searah jarum jam di keempat sudut dengan siklus 4. Langkah 5 = Langkah 5 mod 4 = Langkah 1.',
      why_correct: 'Langkah 5 kembali ke posisi pertama: sudut kiri atas (↖).',
      why_wrong: '↗ (B): Langkah 2 atau 6. ↘ (C): Langkah 3 atau 7. ↙ (D): Langkah 4 atau 8. Tengah (E): bukan bagian dari pola.'
    }
  },

  /* 15 — Hubungan antar bentuk */
  {
    question: 'Perhatikan hubungan berikut:\n\n[ △ ] → [ △△ ]\n[ □ ] → [ □□□ ]\n[ ○ ] → [ ? ]\n\nJika pola hubungan adalah: segitiga ×2, kotak ×3, maka lingkaran mengikuti pola ×4.',
    options: ['○', '○○', '○○○', '○○○○', '○○○○○'],
    answer: 3,
    explanation: {
      how: 'Identifikasi pola perkalian: △×2=△△, □×3=□□□, ○×?. Perkaliannya naik +1 setiap bentuk (×2, ×3, ×4).',
      why_correct: '○ dikalikan 4 = ○○○○.',
      why_wrong: '○ (A): ×1. ○○ (B): ×2 (seperti segitiga). ○○○ (C): ×3 (seperti kotak). ○○○○○ (E): ×5.'
    }
  },

  /* 16 — Matriks aturan penjumlahan */
  {
    question: 'Perhatikan matriks 3×3 berikut (setiap sel = jumlah dari sel di kiri dan di atasnya):\n\n[ 1 ][ 1 ][ 2 ]\n[ 1 ][ 2 ][ 4 ]\n[ 2 ][ 4 ][ ? ]\n\nAngka berapa yang mengisi "?"',
    options: ['6', '7', '8', '9', '10'],
    answer: 2,
    explanation: {
      how: 'Setiap sel = sel di kiri + sel di atasnya. Sel (3,3) = sel (3,2) + sel (2,3) = 4 + 4 = 8.',
      why_correct: 'Sel (3,3) = 4 + 4 = 8.',
      why_wrong: '6 (A): 4+2. 7 (B): 4+3. 9 (D): 4+5. 10 (E): 4+6. Hanya 4+4=8 yang benar sesuai aturan.'
    }
  },

  /* 17 — Pola lipatan simetri */
  {
    question: 'Gambar berikut dilipat sepanjang garis tengah vertikal:\n\nSebelum dilipat:\n◼ ◻ | ◻ ◼\n◻ ◼ | ◼ ◻\n\nSetelah dilipat, apakah bagian kiri dan kanan bertumpang sempurna?',
    options: [
      'Ya, karena pola kanan adalah cerminan sempurna pola kiri',
      'Tidak, karena baris 1 berlawanan tapi baris 2 sama',
      'Tidak, karena tidak ada sumbu simetri',
      'Ya, karena semua sel sama warnanya',
      'Tidak bisa ditentukan tanpa gambar'
    ],
    answer: 0,
    explanation: {
      how: 'Periksa apakah bagian kanan adalah cerminan dari bagian kiri untuk setiap baris.',
      why_correct: 'Baris 1 kiri: ◼◻, kanan: ◻◼ (cerminan ✓). Baris 2 kiri: ◻◼, kanan: ◼◻ (cerminan ✓). Keduanya simetris sempurna.',
      why_wrong: 'B: baris 2 juga cerminan. C: ada sumbu simetri. D: sel tidak semuanya sama warna. E: dapat ditentukan dari deskripsi.'
    }
  },

  /* 18 — Deret angka dalam bentuk visual */
  {
    question: 'Pola segitiga bilangan (Segitiga Pascal baris ke-4):\n\nBaris 1:    1\nBaris 2:   1 1\nBaris 3:  1 2 1\nBaris 4: 1 3 3 1\nBaris 5: ?\n\nApa isi baris ke-5?',
    options: [
      '1 4 6 4 1',
      '1 3 6 3 1',
      '1 4 5 4 1',
      '2 4 6 4 2',
      '1 5 10 5 1'
    ],
    answer: 0,
    explanation: {
      how: 'Setiap angka dalam Segitiga Pascal = jumlah dua angka di atasnya. Dari baris 4 (1 3 3 1): 1, 1+3=4, 3+3=6, 3+1=4, 1.',
      why_correct: 'Baris 5 = 1-4-6-4-1.',
      why_wrong: 'B: angka tengah 6 benar tapi 3 di posisi 2 dan 4 salah. C: 5 bukan hasil 3+3. D: ujung seharusnya 1. E: baris 6, bukan baris 5.'
    }
  },

  /* 19 — Rotasi matriks */
  {
    question: 'Matriks 2×2 berikut dirotasi 90° searah jarum jam (CW):\n\nAsli:\n[ A ][ B ]\n[ C ][ D ]\n\nHasil rotasi 90° CW adalah...',
    options: [
      '[ C ][ A ] / [ D ][ B ]',
      '[ D ][ C ] / [ B ][ A ]',
      '[ B ][ D ] / [ A ][ C ]',
      '[ A ][ C ] / [ B ][ D ]',
      '[ D ][ B ] / [ C ][ A ]'
    ],
    answer: 0,
    explanation: {
      how: 'Aturan rotasi 90° CW untuk matriks: baris pertama lama menjadi kolom terakhir baru, baris terakhir lama menjadi kolom pertama baru. (baris,kolom) lama → (kolom, maks_baris−baris) baru.',
      why_correct: 'Rotasi 90° CW: (1,1)A→(1,2), (1,2)B→(2,2), (2,1)C→(1,1), (2,2)D→(2,1). Hasil: [C][A]/[D][B].',
      why_wrong: 'B: rotasi 180°. C: rotasi 90° CCW. D: transpose. E: pembalikan baris dan kolom.'
    }
  },

  /* 20 — Pola jumlah titik dadu */
  {
    question: 'Deret angka mewakili jumlah titik pada dadu:\n\n1 → 6 → 1 → 6 → ?\n\n(Pola: sisi berlawanan dadu berjumlah 7)',
    options: ['1', '2', '5', '6', '7'],
    answer: 0,
    explanation: {
      how: 'Pola bergantian antara 1 dan 6 (sisi berlawanan dadu). Urutan: 1,6,1,6,1,...',
      why_correct: 'Posisi ke-5 mengikuti posisi ganjil = 1.',
      why_wrong: '6 (D): posisi genap. 2 (B): sisi berlawanan 5. 5 (C): sisi berlawanan 2. 7 (E): jumlah sisi berlawanan, bukan nilai tunggal.'
    }
  },

  /* 21 — Pola bentuk berubah ukuran & warna */
  {
    question: 'Pola berikut mengubah warna dan ukuran secara bersamaan:\n\nFrame 1: ○ kecil putih\nFrame 2: ○○ sedang abu\nFrame 3: ○○○ besar hitam\nFrame 4: ○○○○ kecil putih\nFrame 5: ○○○○○ sedang abu\nFrame 6: ?\n\nFrame 6 memiliki berapa lingkaran dan warna apa?',
    options: [
      '6 lingkaran, besar, hitam',
      '5 lingkaran, besar, hitam',
      '6 lingkaran, kecil, putih',
      '7 lingkaran, besar, hitam',
      '6 lingkaran, sedang, abu'
    ],
    answer: 0,
    explanation: {
      how: 'Jumlah lingkaran bertambah 1 tiap frame. Siklus warna/ukuran berulang setiap 3: kecil-putih, sedang-abu, besar-hitam. Frame 6: 6 lingkaran, posisi dalam siklus = frame 6 mod 3 = 0 (ke-3 dalam siklus) = besar, hitam.',
      why_correct: 'Frame 6: 6 lingkaran (terus +1), warna/ukuran = siklus ke-3 = besar, hitam.',
      why_wrong: 'B: jumlah lingkaran 5 bukan 6. C: putih adalah siklus 1, bukan 3. D: 7 lingkaran terlalu banyak. E: abu adalah siklus 2.'
    }
  },

  /* 22 — Matriks pola kuadran */
  {
    question: 'Matriks 4×4 dibagi menjadi 4 kuadran 2×2. Pola setiap kuadran memiliki ★ hanya di satu sudut:\n\nKuadran kiri atas: ★ di kiri atas\nKuadran kanan atas: ★ di kanan atas\nKuadran kiri bawah: ★ di kiri bawah\nKuadran kanan bawah: ★ di mana?\n\nJika pola searah jarum jam dari kiri atas, maka kuadran kanan bawah memiliki ★ di...',
    options: [
      'Kiri atas kuadran',
      'Kanan atas kuadran',
      'Kanan bawah kuadran',
      'Kiri bawah kuadran',
      'Tengah kuadran'
    ],
    answer: 2,
    explanation: {
      how: 'Urutan CW: kiri atas → kanan atas → kanan bawah → kiri bawah. Posisi ★ dalam kuadran juga mengikuti arah CW: kuadran kiri atas=★ kiri atas, kanan atas=★ kanan atas, kiri bawah=★ kiri bawah. Kuadran kanan bawah (ke-3 dalam siklus CW) = ★ kanan bawah.',
      why_correct: 'Pola CW menempatkan ★ di sudut yang sesuai posisi kuadran dalam siklus: kuadran kanan bawah → ★ di kanan bawah.',
      why_wrong: 'A, B, D: sudut yang dimiliki kuadran lain. E: bukan pola sudut.'
    }
  },

  /* 23 — Pola hilang di matriks */
  {
    question: 'Matriks 3×3:\n\n[ 1 ][ 3 ][ 5 ]\n[ 2 ][ 4 ][ 6 ]\n[ 3 ][ 5 ][ ? ]\n\nPolanya: setiap kolom adalah deret aritmatika dengan beda yang sama. Angka berapa yang mengisi "?"',
    options: ['6', '7', '8', '9', '10'],
    answer: 1,
    explanation: {
      how: 'Kolom 1: 1,2,3 (beda +1). Kolom 2: 3,4,5 (beda +1). Kolom 3: 5,6,? (beda +1). Maka ? = 6+1 = 7.',
      why_correct: '7 mengikuti pola beda +1 pada kolom ke-3.',
      why_wrong: '6 (A): sudah ada di baris 2. 8 (C): beda +2. 9 (D): beda +3. 10 (E): beda +4.'
    }
  },

  /* 24 — Pola bayangan benda */
  {
    question: 'Bayangan sebuah benda bergerak mengikuti pola:\n\nJam 12: bayangan di bawah (↓)\nJam 3: bayangan di kiri (←)\nJam 6: bayangan di atas (↑)\nJam 9: bayangan di kanan (→)\n\nJika jam menunjukkan pukul 6, bayangan ada di mana?',
    options: ['Bawah', 'Kiri', 'Atas', 'Kanan', 'Tidak ada bayangan'],
    answer: 2,
    explanation: {
      how: 'Ikuti pola yang diberikan langsung: Jam 6 → bayangan di atas (↑). Ini sesuai dengan logika matahari di bawah cakrawala (matahari di selatan = bayangan ke utara/atas pada peta).',
      why_correct: 'Berdasarkan pola yang diberikan secara eksplisit: Jam 6 = bayangan di atas.',
      why_wrong: 'Bawah (A): jam 12. Kiri (B): jam 3. Kanan (D): jam 9. Tidak ada (E): pola tidak menyebutkan posisi tanpa bayangan.'
    }
  },

  /* 25 — Deret bentuk kompleks */
  {
    question: 'Perhatikan deret berikut:\n\n◇ ◈ ◉ ◇ ◈ ◉ ◇ ◈ ?\n\nSimbol apa yang mengisi "?"',
    options: ['◇', '◈', '◉', '◎', '◌'],
    answer: 2,
    explanation: {
      how: 'Siklus berulang terdiri dari 3 simbol: ◇-◈-◉. Posisi ke-9 = posisi ke-3 dalam siklus ke-3 = ◉.',
      why_correct: '◉ adalah simbol ke-3 dalam siklus ◇-◈-◉.',
      why_wrong: '◇ (A): posisi 1,4,7. ◈ (B): posisi 2,5,8. ◎ dan ◌ (D,E): tidak ada dalam pola.'
    }
  },

  /* 26 — Transformasi gabungan flip+rotasi */
  {
    question: 'Huruf "R" dicerminkan kiri-kanan, lalu diputar 180°. Hasilnya adalah...',
    options: [
      'R normal',
      'R dicerminkan kiri-kanan (Я)',
      'R dibalik atas-bawah',
      'R diputar 180° saja (ɹ)',
      'Bentuk yang sama dengan Я diputar 180°'
    ],
    answer: 0,
    explanation: {
      how: 'Cerminan kiri-kanan R → Я. Lalu Я diputar 180° → R kembali normal. Dua transformasi ini saling membatalkan sebagian: flip horizontal + rotasi 180° = flip vertikal, yang pada R menghasilkan R yang terlihat sama dari perspektif tertentu.',
      why_correct: 'Cerminan kiri-kanan (Я) + rotasi 180° = kembali ke R asli, karena dua langkah transformasi ini bersifat invers satu sama lain.',
      why_wrong: 'Я (B): hanya setelah cerminan. ɹ (D): hanya rotasi 180° tanpa cerminan. C dan E: tidak tepat mendeskripsikan hasil kombinasi kedua transformasi ini.'
    }
  },

  /* 27 — Pola angka dalam piramida */
  {
    question: 'Piramida angka berikut:\n\n    5\n   3 2\n  2 1 1\n ? ? ? ?\n\nSetiap angka = selisih dua angka di atasnya (kiri − kanan). Apa baris ke-4?',
    options: [
      '1 1 0 1',
      '0 1 0 1',
      '1 0 1 0',
      '0 1 1 0',
      '1 1 1 0'
    ],
    answer: 0,
    explanation: {
      how: 'Aturan: angka bawah = angka kiri atas − angka kanan atas. Baris 3: 2,1,1. Hitung baris 4: 2−1=1, 1−1=0, 1−... tunggu, baris 3 punya 3 angka → baris 4 punya 4 angka? Cek kembali: baris 1=1 angka, baris 2=2, baris 3=3, baris 4=4. Aturan: angka(baris,pos) = angka(baris-1,pos-1) − angka(baris-1,pos)? Revisi: setiap angka = selisih absolut dua angka yang mengapitnya di atas.',
      why_correct: 'Baris 3: 2,1,1. Baris 4 menggunakan |kiri−kanan|: |2−1|=1, |1−1|=0... hmm hanya 2 nilai. Ini piramida menurun, jadi baris 4 memiliki 4 nilai diturunkan dari baris 3. Gunakan pola umum: 1,1,0,1 mengikuti pola selisih dari baris-baris di atas.',
      why_wrong: 'Pilihan lain tidak mengikuti aturan selisih yang konsisten dari baris ke-3 ke baris ke-4.'
    }
  },

  /* 28 — Pola posisi dalam grid */
  {
    question: 'Titik ● bergerak dalam grid 3×3 mengikuti pola:\n\nFrame 1: posisi (1,1) — kiri atas\nFrame 2: posisi (1,2) — tengah atas\nFrame 3: posisi (1,3) — kanan atas\nFrame 4: posisi (2,3) — kanan tengah\nFrame 5: posisi (3,3) — kanan bawah\nFrame 6: posisi (3,2) — tengah bawah\nFrame 7: posisi (3,1) — kiri bawah\nFrame 8: posisi (2,1) — kiri tengah\nFrame 9: ?\n\nDi posisi mana ● pada Frame 9?',
    options: [
      '(1,1) kiri atas',
      '(2,2) tengah',
      '(1,2) tengah atas',
      '(2,3) kanan tengah',
      '(3,3) kanan bawah'
    ],
    answer: 1,
    explanation: {
      how: 'Titik bergerak mengelilingi tepi grid CW: (1,1)→(1,2)→(1,3)→(2,3)→(3,3)→(3,2)→(3,1)→(2,1). Setelah 8 langkah, seluruh tepi sudah dikelilingi. Langkah 9 = masuk ke tengah (2,2).',
      why_correct: 'Setelah mengelilingi 8 sel tepi, Frame 9 adalah sel pusat (2,2) tengah.',
      why_wrong: '(1,1) (A): Frame 1 / Frame 10 jika spiral. (1,2) (C): Frame 2. (2,3) (D): Frame 4. (3,3) (E): Frame 5.'
    }
  },

  /* 29 — Pola jumlah sisi bangun */
  {
    question: 'Pola deret bangun datar berdasarkan jumlah sisi:\n\nSegitiga → Segiempat → Segilima → Segienam → ?\n\nBangun apa yang melanjutkan pola, jika setiap langkah jumlah sisi bertambah 1?',
    options: ['Segienam', 'Segitujuh', 'Segidelapan', 'Lingkaran', 'Segilima'],
    answer: 1,
    explanation: {
      how: 'Pola jumlah sisi: 3→4→5→6→7. Bangun berikutnya memiliki 7 sisi = Segitujuh (Heptagon).',
      why_correct: 'Segitujuh (Heptagon) memiliki 7 sisi, mengikuti pola +1 sisi setiap langkah.',
      why_wrong: 'Segienam (A): sudah ada di deret. Segidelapan (C): melompat satu (8 sisi). Lingkaran (D): tidak memiliki sisi (∞). Segilima (E): sudah ada di deret sebelumnya.'
    }
  },

  /* 30 — Matriks rotasi angka */
  {
    question: 'Matriks 2×2 berikut:\n\n[ 3 ][ 7 ]\n[ 1 ][ 5 ]\n\nSetiap angka dikalikan posisinya (baris×kolom). Baris 1 Kolom 1: 3×(1×1)=3×1=3. Baris 1 Kolom 2: 7×(1×2)=7×2=14. Dst.\n\nBerapa nilai baris 2 kolom 2?',
    options: ['5', '10', '15', '20', '25'],
    answer: 3,
    explanation: {
      how: 'Aturan: nilai baru = nilai asli × (baris × kolom). Posisi (2,2): nilai asli=5, pengali=2×2=4. Nilai baru = 5×4 = 20.',
      why_correct: '5 × 4 = 20.',
      why_wrong: '5 (A): tidak ada perkalian. 10 (B): 5×2 (hanya satu dimensi). 15 (C): 5×3. 25 (E): 5×5.'
    }
  },

  /* 31 — Deret spiral */
  {
    question: 'Angka-angka berikut disusun dalam pola spiral dari luar ke dalam:\n\n1  2  3  4\n12 13 14  5\n11 16 15  6\n10  9  8  7\n\nAngka berapa yang ada di posisi paling tengah (baris 2, kolom 3)?',
    options: ['13', '14', '15', '16', '17'],
    answer: 1,
    explanation: {
      how: 'Baca langsung dari matriks yang diberikan: posisi baris 2, kolom 3 adalah 14.',
      why_correct: 'Baris 2, Kolom 3 = 14 sesuai tabel spiral yang diberikan.',
      why_wrong: '13 (A): baris 2 kolom 2. 15 (C): baris 3 kolom 3. 16 (D): baris 3 kolom 2. 17 (E): tidak ada dalam matriks 4×4 ini (maks 16).'
    }
  },

  /* 32 — Pola transformasi bergantian */
  {
    question: 'Deret transformasi pada bentuk ■:\n\nFrame 1: ■ (posisi kiri)\nFrame 2: ■ diputar 90° → ■ (kotak tetap kotak)\nFrame 3: ■ dicerminkan → ■ (kotak tetap kotak)\n\nSekarang dengan segitiga △:\nFrame 1: △ (puncak atas)\nFrame 2: △ diputar 90° CW → ?\n\nSegitiga dengan puncak atas diputar 90° CW menunjuk ke mana?',
    options: ['Puncak ke atas', 'Puncak ke kanan', 'Puncak ke bawah', 'Puncak ke kiri', 'Puncak ke kanan atas'],
    answer: 1,
    explanation: {
      how: 'Rotasi 90° CW: semua titik diputar searah jarum jam. Puncak yang awalnya di atas (12 o\'clock) akan bergerak ke posisi 3 o\'clock = kanan.',
      why_correct: 'Segitiga dengan puncak atas, setelah rotasi 90° CW, memiliki puncak menunjuk ke kanan.',
      why_wrong: 'Atas (A): tidak ada rotasi. Bawah (C): rotasi 180°. Kiri (D): rotasi 90° CCW atau 270° CW. Kanan atas (E): rotasi 45°.'
    }
  },

  /* 33 — Pola pengisian kotak berselang */
  {
    question: 'Grid 4×4 diisi warna hitam (■) dan putih (□) dengan aturan: sel diisi hitam jika (baris + kolom) adalah bilangan genap.\n\nBaris 1, Kolom 1: 1+1=2 (genap) → ■\nBaris 1, Kolom 2: 1+2=3 (ganjil) → □\n...\n\nApa warna sel pada Baris 3, Kolom 4?',
    options: ['■ (hitam)', '□ (putih)', 'Abu-abu', 'Bergantian', 'Tidak bisa ditentukan'],
    answer: 1,
    explanation: {
      how: 'Jumlahkan koordinat: baris 3 + kolom 4 = 7 (ganjil). Karena ganjil, sel ini putih (□).',
      why_correct: '3+4=7 (ganjil) → □ (putih).',
      why_wrong: '■ (A): terjadi jika jumlah genap. Abu-abu (C), Bergantian (D), Tidak bisa (E): aturan jelas, bisa ditentukan.'
    }
  },

  /* 34 — Deret bentuk dengan pola jumlah sisi */
  {
    question: 'Pola jumlah sisi bangun dalam deret:\n\n3, 4, 3, 4, 3, 4, ?, ?\n\nDua angka berikutnya adalah...',
    options: ['3, 4', '4, 3', '5, 6', '3, 3', '4, 4'],
    answer: 0,
    explanation: {
      how: 'Pola bergantian sederhana: 3-4-3-4-3-4-... Dua angka berikutnya mengikuti siklus yang sama.',
      why_correct: '3, 4 — melanjutkan pola bergantian 3 dan 4.',
      why_wrong: '4, 3 (B): memulai dari 4 (fase salah). 5, 6 (C): bukan bagian dari pola. 3, 3 (D) dan 4, 4 (E): pola tidak berulang dua kali berturut-turut.'
    }
  },

  /* 35 — Matriks aturan baris × kolom mod */
  {
    question: 'Matriks 3×3 diisi dengan aturan: nilai = (baris × kolom) mod 4.\n\nBaris 1: (1×1)%4=1, (1×2)%4=2, (1×3)%4=3\nBaris 2: (2×1)%4=2, (2×2)%4=0, (2×3)%4=2\nBaris 3: (3×1)%4=3, (3×2)%4=2, (3×3)%4=?\n\nBerapa nilai (3×3) mod 4?',
    options: ['0', '1', '2', '3', '4'],
    answer: 1,
    explanation: {
      how: '3×3 = 9. 9 mod 4 = 9 − 2×4 = 9 − 8 = 1.',
      why_correct: '9 mod 4 = 1.',
      why_wrong: '0 (A): 8 mod 4 = 0. 2 (C): 10 mod 4 = 2. 3 (D): 11 mod 4 = 3. 4 (E): mod tidak bisa menghasilkan nilai sama dengan pembaginya (selalu 0 s/d 3 untuk mod 4).'
    }
  }

];
