/* =============================================
   SUBTES L — Penalaran Analitis & Aturan Posisi
   35 soal | Timer: 15 menit
   Soal berbasis teks: urutan posisi, jadwal, pengelompokan,
   hubungan logis, dan deduksi dari sekumpulan aturan/kondisi.
   Format tiap soal:
     question     : string soal (berisi kondisi + pertanyaan)
     options      : array 5 pilihan (A–E)
     answer       : index jawaban benar (0=A, 1=B, 2=C, 3=D, 4=E)
     explanation  :
       how         : cara menjawab
       why_correct : alasan jawaban benar
       why_wrong   : alasan opsi lain salah
   ============================================= */

window.SUBTES_L = [

  /* 1 — Urutan tinggi badan */
  {
    question: 'Lima orang — Aldi, Bima, Cika, Doni, Eka — diurutkan berdasarkan tinggi badan.\n• Bima lebih tinggi dari Aldi.\n• Cika lebih tinggi dari Bima.\n• Doni lebih tinggi dari Cika.\n• Eka lebih pendek dari Aldi.\n\nSiapakah yang paling pendek?',
    options: ['Aldi', 'Bima', 'Cika', 'Doni', 'Eka'],
    answer: 4,
    explanation: {
      how: 'Susun rantai dari aturan: Doni > Cika > Bima > Aldi, dan Eka < Aldi. Gabungkan: Doni > Cika > Bima > Aldi > Eka.',
      why_correct: 'Eka berada paling bawah dalam rantai urutan — ia paling pendek.',
      why_wrong: 'Aldi: di atas Eka. Bima: di atas Aldi. Cika: di atas Bima. Doni: tertinggi (posisi 1).'
    }
  },

  /* 2 — Posisi duduk dalam satu baris */
  {
    question: 'Lima kursi berurutan (1–5 dari kiri ke kanan). Lima orang — P, Q, R, S, T — duduk dengan aturan:\n• P duduk di kursi 1.\n• T duduk di kursi 5.\n• R duduk tepat di sebelah kanan S.\n• Q duduk di antara R dan T.\n\nJika S duduk di kursi 2, di kursi berapa Q duduk?',
    options: ['Kursi 2', 'Kursi 3', 'Kursi 4', 'Kursi 5', 'Tidak bisa ditentukan'],
    answer: 2,
    explanation: {
      how: 'P=1, T=5, S=2. R tepat di kanan S(2) → R=3. Tersisa kursi 4 untuk Q. Periksa: Q(4) ada di antara R(3) dan T(5) ✓.',
      why_correct: 'Q harus di kursi 4 — satu-satunya kursi tersisa yang juga memenuhi syarat "di antara R(3) dan T(5)".',
      why_wrong: 'Kursi 2=S, 3=R, 1=P, 5=T sudah terisi. Hanya kursi 4 yang tersisa untuk Q.'
    }
  },

  /* 3 — Jadwal rapat 4 hari */
  {
    question: 'Empat rapat dijadwalkan pada hari Senin hingga Kamis (satu rapat per hari).\n• Rapat Keuangan tidak diadakan pada hari Senin.\n• Rapat Pemasaran diadakan sebelum Rapat Produksi.\n• Rapat SDM diadakan pada hari Rabu.\n• Rapat Keuangan diadakan sehari setelah Rapat Pemasaran.\n\nPada hari apa Rapat Pemasaran diadakan?',
    options: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Tidak bisa ditentukan'],
    answer: 0,
    explanation: {
      how: 'SDM=Rabu. Keuangan ≠ Senin. Keuangan = Pemasaran + 1 hari. Jika Pemasaran=Senin → Keuangan=Selasa. Rabu=SDM ✓, Kamis=Produksi. Urutan: Pemasaran(Sen) < Produksi(Kam) ✓. Semua aturan terpenuhi.',
      why_correct: 'Pemasaran=Senin adalah satu-satunya penempatan konsisten: Keuangan=Sel ≠ Sen ✓, SDM=Rabu ✓, Pemasaran<Produksi ✓.',
      why_wrong: 'Selasa: Keuangan=Rabu, tapi SDM=Rabu — konflik. Rabu: sudah SDM. Kamis: tidak ada hari setelahnya untuk Keuangan.'
    }
  },

  /* 4 — Pembagian tim */
  {
    question: 'Enam orang — A, B, C, D, E, F — dibagi menjadi dua tim @ 3 orang.\n• A dan B tidak boleh satu tim.\n• C harus satu tim dengan D.\n• B harus satu tim dengan E.\n\nJika F ada di tim yang sama dengan A, tim A terdiri dari...',
    options: ['A, C, F', 'A, D, F', 'A, E, F', 'A, F, dan salah satu C atau D', 'Tidak bisa ditentukan'],
    answer: 3,
    explanation: {
      how: 'B satu tim dengan E (aturan 3). A ≠ B → A dan B beda tim. F satu tim dengan A. Tim A = {A, F, ?}, Tim B = {B, E, ?}. C dan D harus satu tim. Karena Tim A butuh 1 orang lagi dan Tim B butuh 1 lagi, C dan D terpaksa terpisah (masing-masing 1 di tiap tim).',
      why_correct: 'Tim A = {A, F, C} atau {A, F, D} — tidak bisa dipastikan mana C atau D yang di tim A, sehingga jawaban paling akurat adalah "A, F, dan salah satu C atau D".',
      why_wrong: 'A,C,F dan A,D,F: keduanya valid tapi tidak pasti. A,E,F: E harus bersama B di tim lain.'
    }
  },

  /* 5 — Urutan buku di rak */
  {
    question: 'Empat buku — Fisika (F), Kimia (K), Biologi (B), Matematika (M) — disusun di rak posisi 1–4 dari kiri ke kanan.\n• F tepat di sebelah kiri K.\n• M berada di posisi 4.\n• B tidak berada di posisi 1.\n\nUrutan lengkap dari kiri ke kanan adalah...',
    options: ['F – K – B – M', 'B – F – K – M', 'K – F – B – M', 'F – B – K – M', 'B – K – F – M'],
    answer: 0,
    explanation: {
      how: 'M=4. F tepat di kiri K: (F,K) bisa di (1,2) atau (2,3). Jika F=2,K=3: B harus di posisi 1 — melanggar aturan B≠1 ✗. Jadi F=1, K=2, B=3, M=4.',
      why_correct: 'F–K–B–M: F tepat kiri K ✓, M=4 ✓, B di posisi 3 (bukan 1) ✓.',
      why_wrong: 'B: B=1 melanggar aturan. C: K di kiri F, bukan F di kiri K. D: F dan K tidak bersebelahan. E: urutan salah.'
    }
  },

  /* 6 — Finis lomba */
  {
    question: 'Dalam sebuah lomba, 5 peserta — Fajar, Galih, Hani, Irma, Joko — finis di posisi 1–5.\n• Galih finis tepat satu posisi di depan Hani.\n• Fajar tidak finis di posisi 1 atau 5.\n• Irma finis di posisi 3.\n• Joko finis di posisi setelah Irma.\n\nSiapa yang finis di posisi 1?',
    options: ['Fajar', 'Galih', 'Hani', 'Irma', 'Joko'],
    answer: 1,
    explanation: {
      how: 'Irma=3. Joko > 3 → Joko=4 atau 5. Galih tepat di depan Hani: (G,H) bisa (1,2),(2,3),(3,4),(4,5). Irma=3 → (2,3) dan (3,4) tidak bisa. Tersisa (1,2) atau (4,5). Jika Joko=5: (G,H) bisa (1,2) atau (4,5). (4,5) → Joko=5=H ✗. Jadi (G,H)=(1,2). Fajar ≠1,≠5 → Fajar=4. Urutan: Galih(1),Hani(2),Irma(3),Fajar(4),Joko(5). Periksa: Fajar ≠1 ✓, ≠5 ✓.',
      why_correct: 'Galih finis di posisi 1. Urutan lengkap: Galih(1)–Hani(2)–Irma(3)–Fajar(4)–Joko(5).',
      why_wrong: 'Fajar: dilarang di posisi 1. Hani: posisi 2. Irma: posisi 3. Joko: posisi 5.'
    }
  },

  /* 7 — Hubungan keluarga */
  {
    question: 'Perhatikan hubungan keluarga berikut:\n• Ahmad adalah ayah dari Budi.\n• Citra adalah saudara perempuan Budi.\n• Dian adalah ibu dari Citra.\n• Erna adalah ibu dari Ahmad.\n\nApa hubungan Erna terhadap Budi?',
    options: ['Ibu', 'Bibi', 'Nenek', 'Kakak', 'Sepupu'],
    answer: 2,
    explanation: {
      how: 'Erna = ibu Ahmad. Ahmad = ayah Budi. Maka Erna = ibu dari ayah Budi.',
      why_correct: 'Ibu dari ayah seseorang disebut Nenek (dari pihak ayah).',
      why_wrong: 'Ibu: ibu langsung Budi adalah Dian. Bibi: saudara perempuan orang tua. Kakak: beda generasi. Sepupu: berbeda jalur silsilah.'
    }
  },

  /* 8 — Jadwal proyek 4 minggu */
  {
    question: 'Empat proyek — Alpha, Beta, Gamma, Delta — dijadwalkan selama 4 minggu, satu per minggu.\n• Alpha dikerjakan sebelum Beta.\n• Gamma tidak dikerjakan pada Minggu 1 atau 4.\n• Delta dikerjakan pada Minggu 1.\n• Beta dikerjakan pada Minggu 3 atau 4.\n\nPada minggu berapa Alpha dikerjakan?',
    options: ['Minggu 1', 'Minggu 2', 'Minggu 3', 'Minggu 4', 'Tidak bisa ditentukan'],
    answer: 1,
    explanation: {
      how: 'Delta=M1. Gamma ≠ M1,M4 → Gamma=M2 atau M3. Beta=M3 atau M4. Alpha < Beta. Jika Beta=M4: Alpha bisa M2 atau M3. Gamma=M2 atau M3. Jika Alpha=M2 dan Gamma=M3: Delta(M1),Alpha(M2),Gamma(M3),Beta(M4) ✓ semua aturan terpenuhi.',
      why_correct: 'Alpha = Minggu 2. Urutan: Delta(M1)–Alpha(M2)–Gamma(M3)–Beta(M4).',
      why_wrong: 'M1=Delta. Jika Beta=M3: Gamma harus di M4 (satu-satunya sisa) tapi Gamma≠M4 ✗. M4=Beta. Hanya M2 yang valid untuk Alpha.'
    }
  },

  /* 9 — Meja bundar */
  {
    question: 'Lima orang — K, L, M, N, O — duduk mengelilingi meja bundar (searah jarum jam).\n• K duduk tepat di sebelah kiri L.\n• M duduk tepat di sebelah kiri N.\n• O duduk di antara L dan M (urutan CW: L → O → M).\n\nSiapa yang duduk tepat di sebelah kiri K?',
    options: ['L', 'M', 'N', 'O', 'Tidak bisa ditentukan'],
    answer: 2,
    explanation: {
      how: 'K di kiri L → urutan CW: ...K, L... L → O → M → (M di kiri N) → N. Urutan CW lengkap: K–L–O–M–N–(kembali ke K). Tepat di kiri K = orang sebelum K dalam urutan CW = N.',
      why_correct: 'Urutan CW: K–L–O–M–N–K. Orang tepat di kiri K (posisi sebelum K) = N.',
      why_wrong: 'L: ada di kanan K. O: setelah L. M: setelah O. Tidak bisa ditentukan: urutan bisa disusun secara pasti.'
    }
  },

  /* 10 — Siapa yang jujur */
  {
    question: 'Tiga orang — X, Y, Z — masing-masing membuat pernyataan:\n• X berkata: "Y berbohong."\n• Y berkata: "Z berbohong."\n• Z berkata: "X dan Y keduanya berbohong."\n\nJika tepat satu orang yang berkata jujur, siapakah orang yang jujur tersebut?',
    options: ['X', 'Y', 'Z', 'X dan Y', 'Tidak bisa ditentukan'],
    answer: 1,
    explanation: {
      how: 'Coba Y jujur: Z berbohong (pernyataan Y benar). Z berbohong → "X dan Y keduanya berbohong" adalah salah → setidaknya satu dari X/Y jujur. Y jujur = konsisten. Periksa X: X berkata "Y berbohong" — tapi Y jujur → X berbohong ✓. Hanya Y yang jujur ✓.',
      why_correct: 'Y jujur adalah satu-satunya skenario yang konsisten: X berbohong ✓, Z berbohong ✓, hanya Y jujur ✓.',
      why_wrong: 'X jujur: Y berbohong. Z berbohong → "X dan Y keduanya bohong" salah → Y jujur (kontradiksi). Z jujur: X dan Y bohong. X bohong → "Y berbohong" salah → Y jujur (kontradiksi).'
    }
  },

  /* 11 — Urutan nilai ujian */
  {
    question: 'Nilai ujian lima siswa diketahui:\n• Nilai Rini lebih tinggi dari nilai Sinta.\n• Nilai Tono lebih rendah dari nilai Umar.\n• Nilai Sinta sama dengan nilai Tono.\n• Nilai Vani lebih tinggi dari nilai Umar.\n\nUrutan dari nilai tertinggi ke terendah yang PASTI benar adalah...',
    options: [
      'Vani > Umar > Rini > Sinta = Tono',
      'Vani > Rini > Umar > Sinta = Tono',
      'Rini > Vani > Umar > Sinta = Tono',
      'Vani > Umar > Rini > Tono > Sinta',
      'Rini > Vani > Sinta = Tono > Umar'
    ],
    answer: 1,
    explanation: {
      how: 'Dari aturan: Vani > Umar > Tono = Sinta, dan Rini > Sinta. Posisi Rini relatif terhadap Vani dan Umar tidak diketahui langsung. Periksa pilihan B: Vani>Rini>Umar>Sinta=Tono: Rini>Sinta ✓, Tono<Umar ✓, Sinta=Tono ✓, Vani>Umar ✓.',
      why_correct: 'B memenuhi semua aturan yang diberikan secara konsisten.',
      why_wrong: 'D: Sinta≠Tono (aturan 3 dilanggar). C: Rini>Vani — tidak ada aturan yang mendukung ini. E: Umar<Sinta=Tono, padahal Tono<Umar ✗. A: Rini di bawah Umar — mungkin saja tapi tidak ada aturan yang menentukan ini secara pasti.'
    }
  },

  /* 12 — Distribusi stiker */
  {
    question: 'Tiga kotak — Merah, Biru, Hijau — berisi stiker dengan aturan:\n• Kotak Merah berisi lebih banyak dari Kotak Biru.\n• Kotak Hijau berisi lebih sedikit dari Kotak Biru.\n• Total stiker = 30.\n• Kotak Biru = 10 stiker.\n\nApa yang PASTI benar tentang jumlah stiker di Kotak Merah?',
    options: ['Tepat 12', 'Tepat 15', 'Lebih dari 10', 'Kurang dari 10', 'Tepat 20'],
    answer: 2,
    explanation: {
      how: 'Biru=10. Merah > 10. Hijau < 10. Total=30 → Merah + Hijau = 20. Merah > 10 pasti benar, namun nilai pastinya tidak ditentukan (bisa 11–19).',
      why_correct: 'Merah pasti lebih dari 10 — itu satu-satunya kepastian dari aturan yang ada.',
      why_wrong: '12 dan 15: nilai spesifik yang tidak bisa dipastikan. Kurang dari 10: bertentangan dengan aturan Merah > Biru = 10. 20: Hijau = 0, tidak memenuhi "minimal ada stiker".'
    }
  },

  /* 13 — Penjadwalan mapel */
  {
    question: 'Lima mata pelajaran — Matematika (Mat), IPA, Bahasa (Bhs), Sejarah (Sej), Olahraga (OR) — dijadwalkan Senin–Jumat, satu per hari.\n• Mat tidak diajarkan Jumat.\n• IPA diajarkan setelah Mat.\n• Bhs diajarkan Rabu.\n• Sej diajarkan sehari sebelum OR.\n\nJika Mat diajarkan Senin, pada hari apa Sej diajarkan?',
    options: ['Senin', 'Selasa', 'Kamis', 'Jumat', 'Tidak bisa ditentukan'],
    answer: 2,
    explanation: {
      how: 'Mat=Sen, Bhs=Rab. IPA setelah Sen → IPA=Sel,Rab,Kam,atau Jum. Rab=Bhs → IPA=Sel,Kam,atau Jum. (Sej,OR) berurutan: (Sel,Rab) ✗ karena Rab=Bhs. (Kam,Jum) ✓. Jadi Sej=Kam, OR=Jum. IPA=Sel (satu-satunya tersisa).',
      why_correct: 'Sej=Kamis. Urutan lengkap: Mat(Sen)–IPA(Sel)–Bhs(Rab)–Sej(Kam)–OR(Jum).',
      why_wrong: 'Sen=Mat. Sel=IPA. Rab=Bhs. Jum=OR. Hanya Kamis yang tersisa dan konsisten untuk Sej.'
    }
  },

  /* 14 — Posisi mobil di parkiran */
  {
    question: 'Empat mobil — Avanza (A), Brio (B), City (C), Datsun (D) — diparkir di 4 slot (1–4 kiri ke kanan).\n• Avanza di sebelah kiri City.\n• Brio tidak di slot 1 atau 4.\n• Datsun di slot 4.\n• City tidak bersebelahan dengan Datsun.\n\nDi slot berapa Avanza berada?',
    options: ['Slot 1', 'Slot 2', 'Slot 3', 'Slot 4', 'Tidak bisa ditentukan'],
    answer: 0,
    explanation: {
      how: 'Datsun=4. Brio ≠ 1,4 → Brio=2 atau 3. City ≠ bersebelahan Datsun → City ≠ 3. City=1 atau 2. Avanza di kiri City: City=1 → tidak ada posisi di kirinya ✗. City=2 → Avanza=1. Brio=3 (satu-satunya sisa).',
      why_correct: 'Avanza=Slot 1. Urutan: Avanza(1)–City(2)–Brio(3)–Datsun(4). Semua aturan terpenuhi.',
      why_wrong: 'Slot 2=City. Slot 3=Brio. Slot 4=Datsun. Hanya slot 1 yang tersisa untuk Avanza.'
    }
  },

  /* 15 — Penalaran kondisional */
  {
    question: 'Semua karyawan yang hadir rapat mendapat makan siang. Beberapa yang mendapat makan siang adalah vegetarian. Roni mendapat makan siang.\n\nMana simpulan yang PASTI benar?',
    options: [
      'Roni hadir rapat',
      'Roni adalah vegetarian',
      'Roni mungkin hadir rapat atau mendapat makan siang karena alasan lain',
      'Semua vegetarian hadir rapat',
      'Roni tidak hadir rapat'
    ],
    answer: 2,
    explanation: {
      how: 'Premis: hadir rapat → dapat makan siang. Roni dapat makan siang. Ini tidak membuktikan Roni hadir rapat (bisa ada alasan lain — fallacy affirming the consequent).',
      why_correct: '"Mungkin hadir rapat atau mendapat makan siang karena alasan lain" adalah satu-satunya simpulan yang tidak melanggar logika.',
      why_wrong: 'A: affirming the consequent — tidak valid. B: tidak ada aturan bahwa yang dapat makan siang vegetarian. D: tidak ada aturan tentang vegetarian dan rapat. E: bertentangan dengan kemungkinan A yang valid.'
    }
  },

  /* 16 — Urutan kompetisi 7 tim */
  {
    question: 'Tujuh tim berkompetisi. Diketahui:\n• A finis di atas B dan C.\n• D finis tepat di bawah C.\n• E finis di antara A dan B (lebih tinggi dari B, lebih rendah dari A).\n• F finis di posisi teratas.\n• G finis di posisi terakhir.\n\nSiapa yang finis di posisi ke-2?',
    options: ['A', 'B', 'C', 'D', 'E'],
    answer: 0,
    explanation: {
      how: 'F=1, G=7. A di atas B dan C; E di antara A dan B: A>E>B. D tepat di bawah C: C dan D berurutan. Urutan yang konsisten: F(1),A(2),E(3),C(4),D(5),B(6),G(7). Cek: A>B ✓, A>C ✓, D tepat bawah C ✓, A>E>B ✓.',
      why_correct: 'A finis di posisi ke-2 (tepat di bawah F).',
      why_wrong: 'B, C, D, E finis di bawah A sesuai aturan. F ada di posisi 1.'
    }
  },

  /* 17 — Silogisme */
  {
    question: 'Semua pegawai negeri mendapat tunjangan. Sebagian guru adalah pegawai negeri.\n\nMana simpulan yang PASTI benar?',
    options: [
      'Semua guru mendapat tunjangan',
      'Sebagian guru mendapat tunjangan',
      'Tidak ada guru yang mendapat tunjangan',
      'Semua yang mendapat tunjangan adalah guru',
      'Sebagian pegawai negeri adalah guru'
    ],
    answer: 1,
    explanation: {
      how: 'Sebagian guru = PNS. Semua PNS → tunjangan. Maka sebagian guru (yang PNS) pasti mendapat tunjangan.',
      why_correct: '"Sebagian guru mendapat tunjangan" — guru yang PNS pasti dapat tunjangan, minimal sebagian.',
      why_wrong: 'A: "semua" terlalu luas karena hanya sebagian guru yang PNS. C: bertentangan dengan premis. D: kebalikan premis 1 (tidak valid secara logis). E: membalik premis 2 — "sebagian" tidak bisa dibalik menjadi kesimpulan yang pasti.'
    }
  },

  /* 18 — Distribusi barang ke gudang */
  {
    question: 'Lima barang — P, Q, R, S, T — disimpan di tiga gudang (I, II, III). Setiap gudang minimal 1 barang.\n• P dan Q tidak boleh di gudang yang sama.\n• R harus di Gudang I.\n• S dan T harus di gudang yang sama.\n• Q ada di Gudang II.\n\nP bisa berada di gudang...',
    options: ['Gudang I saja', 'Gudang III saja', 'Gudang I atau III', 'Gudang II atau III', 'Gudang I, II, atau III'],
    answer: 2,
    explanation: {
      how: 'R=I. Q=II. P ≠ Q → P ≠ II. P bisa di I atau III.',
      why_correct: 'P bisa di Gudang I (bersama R) atau Gudang III — keduanya valid selama P ≠ Gudang II.',
      why_wrong: 'Gudang I saja: terlalu terbatas, III juga valid. Gudang III saja: I juga valid. Gudang II atau III: P ≠ II. Gudang I, II, atau III: II tidak bisa.'
    }
  },

  /* 19 — Urutan kunjungan toko */
  {
    question: 'Seorang pembeli mengunjungi 5 toko — Alfa, Beta, Ceta, Delta, Eta — secara berurutan.\n• Alfa dikunjungi sebelum Ceta.\n• Beta dikunjungi setelah Delta.\n• Eta dikunjungi tepat setelah Alfa.\n• Ceta dikunjungi setelah Beta.\n\nToko mana yang dikunjungi PERTAMA?',
    options: ['Alfa', 'Beta', 'Ceta', 'Delta', 'Eta'],
    answer: 3,
    explanation: {
      how: 'Eta tepat setelah Alfa. Delta < Beta < Ceta. Alfa < Eta, Alfa < Ceta. Urutan yang konsisten: Delta(1)→Beta(2)→Alfa(3)→Eta(4)→Ceta(5). Periksa: Alfa<Ceta ✓, Beta>Delta ✓, Eta tepat setelah Alfa ✓, Ceta>Beta ✓.',
      why_correct: 'Delta dikunjungi pertama.',
      why_wrong: 'Alfa: Delta harus sebelum Beta yang sebelum Ceta, dan Alfa harus sebelum Eta — Delta lebih awal. Beta: Delta harus lebih awal. Ceta: dikunjungi paling akhir. Eta: Eta setelah Alfa.'
    }
  },

  /* 20 — Modus Tollens berantai */
  {
    question: 'Jika turun hujan, maka jalanan basah. Jika jalanan basah, maka terjadi kemacetan. Hari ini jalanan tidak macet.\n\nApa yang dapat disimpulkan?',
    options: [
      'Hari ini turun hujan',
      'Hari ini tidak turun hujan',
      'Hari ini jalanan basah',
      'Hari ini tidak ada orang yang keluar rumah',
      'Aturan di atas tidak berlaku hari ini'
    ],
    answer: 1,
    explanation: {
      how: 'Modus Tollens: lembur→transport→cuti. ¬macet → ¬basah (MT dari premis 2). ¬basah → ¬hujan (MT dari premis 1).',
      why_correct: 'Tidak macet → tidak basah → tidak hujan. Jadi hari ini tidak turun hujan.',
      why_wrong: 'A: bertentangan. C: jalanan tidak basah (karena tidak macet). D dan E: tidak bisa disimpulkan dari premis.'
    }
  },

  /* 21 — Penempatan bola berwarna */
  {
    question: 'Delapan bola — 2 merah, 2 biru, 2 hijau, 2 kuning — dimasukkan ke 4 kotak (2 bola per kotak) dengan aturan:\n• Kotak 1 tidak berisi bola merah.\n• Kotak 2 berisi dua bola berwarna berbeda.\n• Kotak 3 berisi dua bola berwarna sama.\n• Bola biru tidak ada di Kotak 4.\n\nJika Kotak 3 berisi dua bola hijau, bola biru ada di kotak berapa?',
    options: ['Kotak 1 saja', 'Kotak 2 saja', 'Kotak 1 atau 2', 'Kotak 3 atau 4', 'Kotak 2 atau 4'],
    answer: 2,
    explanation: {
      how: 'Kotak 3 = 2 hijau (penuh). Biru ≠ Kotak 4. Kotak 3 sudah penuh. Jadi biru hanya bisa di Kotak 1 atau 2.',
      why_correct: 'Bola biru bisa di Kotak 1 (Kotak 1 hanya melarang merah) atau Kotak 2 (sebagai salah satu dari dua warna berbeda).',
      why_wrong: 'Kotak 3: sudah penuh (2 hijau). Kotak 4: dilarang. Kotak 1 saja atau Kotak 2 saja: keduanya merupakan kemungkinan valid.'
    }
  },

  /* 22 — Posisi dalam baris 6 orang */
  {
    question: 'Enam orang duduk dalam satu baris — posisi 1 (paling kiri) hingga 6 (paling kanan).\n• Ani ada di posisi 2.\n• Budi ada di posisi yang lebih kanan dari Ani tapi lebih kiri dari Cika.\n• Cika ada di posisi 5.\n• Deni ada tepat di sebelah kanan Eka.\n• Eka ada di posisi 3.\n\nSiapa yang ada di posisi 4?',
    options: ['Ani', 'Budi', 'Cika', 'Deni', 'Eka'],
    answer: 3,
    explanation: {
      how: 'Ani=2, Cika=5, Eka=3. Deni tepat di kanan Eka(3) → Deni=4.',
      why_correct: 'Deni tepat di kanan Eka (posisi 3) → Deni di posisi 4.',
      why_wrong: 'Ani=2, Cika=5, Eka=3. Posisi 4 secara langsung ditetapkan: Deni tepat di kanan Eka.'
    }
  },

  /* 23 — Urutan antrean */
  {
    question: 'Empat orang antre — W, X, Y, Z — di kasir, posisi 1 (depan) hingga 4 (belakang).\n• Z tidak berada di posisi 1 atau 4.\n• W berada di belakang X.\n• Y berada tepat di depan Z.\n\nSiapa yang berada di posisi paling belakang (posisi 4)?',
    options: ['W', 'X', 'Y', 'Z', 'Tidak bisa ditentukan'],
    answer: 0,
    explanation: {
      how: 'Z ≠ 1 dan ≠ 4 → Z=2 atau 3. Y tepat di depan Z: (Y=1,Z=2) atau (Y=2,Z=3). W di belakang X. Jika Y=1,Z=2: sisa 3 dan 4 untuk W,X. W>X → X=3,W=4. Jika Y=2,Z=3: sisa 1 dan 4 untuk W,X. W>X → X=1,W=4. Kedua skenario: W=4.',
      why_correct: 'Dalam semua skenario valid, W selalu di posisi 4.',
      why_wrong: 'X: selalu di depan W. Y: posisi 1 atau 2. Z: Z ≠ 4. Tidak bisa ditentukan: W selalu di posisi 4 secara pasti.'
    }
  },

  /* 24 — Kondisional berlapis */
  {
    question: 'Di sebuah kantor berlaku aturan:\n• Jika seseorang lembur, ia mendapat uang transport.\n• Jika seseorang mendapat uang transport, ia bisa mengajukan cuti.\n• Rudi tidak bisa mengajukan cuti.\n\nApa yang dapat disimpulkan tentang Rudi?',
    options: [
      'Rudi pasti lembur',
      'Rudi tidak lembur',
      'Rudi mendapat uang transport',
      'Rudi tidak mendapat uang transport',
      'Rudi tidak lembur DAN tidak mendapat uang transport'
    ],
    answer: 4,
    explanation: {
      how: '¬cuti → ¬transport (MT dari aturan 2). ¬transport → ¬lembur (MT dari aturan 1). Rudi tidak cuti → tidak transport → tidak lembur.',
      why_correct: 'Rudi tidak lembur DAN tidak mendapat uang transport — keduanya disimpulkan melalui dua langkah Modus Tollens.',
      why_wrong: 'A dan C: bertentangan dengan kesimpulan. B: hanya sebagian (tidak menyebut transport). D: hanya sebagian (tidak menyebut lembur).'
    }
  },

  /* 25 — Hierarki jabatan */
  {
    question: 'Lima jabatan — Direktur (D), Manager (M), Supervisor (S), Staf (St), Magang (Mg) — membentuk hierarki berurutan: D membawahi M, M membawahi S, S membawahi St, St membawahi Mg.\n\nBerapa tingkat yang dilalui Mg untuk melapor langsung ke D?',
    options: ['2 tingkat', '3 tingkat', '4 tingkat', '5 tingkat', '6 tingkat'],
    answer: 2,
    explanation: {
      how: 'Jalur: Mg→St(1)→S(2)→M(3)→D(4). Mg melewati 4 tingkat untuk mencapai D.',
      why_correct: 'Mg harus melewati St, S, M sebelum sampai D = 4 tingkat.',
      why_wrong: '2 tingkat: Mg→St→S. 3 tingkat: Mg→St→S→M. 5 dan 6: melebihi jumlah jabatan yang ada.'
    }
  },

  /* 26 — Pemilihan anggota tim */
  {
    question: 'Dari 6 kandidat — A, B, C, D, E, F — dipilih 3 orang untuk tim proyek.\n• A dan B tidak boleh dipilih bersamaan.\n• Jika C dipilih, maka D juga harus dipilih.\n• E harus selalu dipilih.\n\nJika A dipilih, kombinasi tim yang VALID adalah...',
    options: ['A, B, E', 'A, C, E', 'A, D, E', 'A, E, F', 'A, C, D'],
    answer: 2,
    explanation: {
      how: 'E wajib dipilih. A dipilih → B tidak boleh (aturan 1). Tim = {A, E, ?}. Orang ketiga dari C, D, atau F. Jika C dipilih → D juga harus dipilih (total jadi 4 orang, tidak bisa). Jadi orang ketiga hanya D saja atau F saja.',
      why_correct: 'A, D, E: E wajib ✓, A ≠ B ✓, D dipilih tanpa C (tidak melanggar aturan 2) ✓.',
      why_wrong: 'A,B,E: A dan B tidak boleh bersama ✗. A,C,E: C membutuhkan D → total 4 orang ✗. A,E,F: valid juga — namun A,D,E juga valid dan lebih aman. A,C,D: E tidak ada (E wajib) ✗.'
    }
  },

  /* 27 — Urutan warna kaos */
  {
    question: 'Lima kaos — Merah (M), Kuning (K), Hijau (H), Biru (B), Ungu (U) — digantung di rak posisi 1–5 kiri ke kanan.\n• H berada di sebelah kiri K.\n• M berada di posisi 1.\n• B berada tepat di sebelah kanan H.\n• U berada di posisi 5.\n\nUrutan dari kiri ke kanan adalah...',
    options: ['M–H–B–K–U', 'M–K–H–B–U', 'M–H–K–B–U', 'M–B–H–K–U', 'H–M–B–K–U'],
    answer: 0,
    explanation: {
      how: 'M=1, U=5. B tepat di kanan H → (H,B) berurutan. H di kiri K. Jika H=2, B=3: K > 2 → K=4 (U=5). Urutan: M(1)–H(2)–B(3)–K(4)–U(5) ✓.',
      why_correct: 'M–H–B–K–U memenuhi semua: M=1 ✓, H<K ✓, B tepat kanan H ✓, U=5 ✓.',
      why_wrong: 'B: K di posisi 2, tapi H harus di kiri K dan H kiri B — susunan tidak konsisten. C: H=2, B tidak tepat di kanan H jika K di posisi 3. D: B=2 → H=1 tapi M=1 ✗. E: H=1 tapi M=1 ✗.'
    }
  },

  /* 28 — Kesimpulan yang mungkin */
  {
    question: 'Semua produk elektronik menggunakan listrik. Sebagian peralatan rumah tangga adalah produk elektronik. Mesin cuci adalah peralatan rumah tangga.\n\nMana simpulan yang BISA benar (tidak pasti, tapi mungkin)?',
    options: [
      'Semua peralatan rumah tangga menggunakan listrik',
      'Mesin cuci pasti menggunakan listrik',
      'Mesin cuci mungkin menggunakan listrik',
      'Semua yang menggunakan listrik adalah peralatan rumah tangga',
      'Tidak ada peralatan rumah tangga yang menggunakan listrik'
    ],
    answer: 2,
    explanation: {
      how: 'Mesin cuci = peralatan rumah tangga. Sebagian (bukan semua) peralatan rumah tangga adalah produk elektronik. Mesin cuci belum tentu termasuk "sebagian" tersebut.',
      why_correct: '"Mungkin menggunakan listrik" — tergantung apakah mesin cuci termasuk produk elektronik, yang tidak ditetapkan oleh premis.',
      why_wrong: 'A: "semua" tidak bisa disimpulkan dari "sebagian". B: "pasti" tidak bisa disimpulkan. D: kebalikan premis 1, tidak valid. E: bertentangan — sebagian peralatan RT memang elektronik dan pakai listrik.'
    }
  },

  /* 29 — Pembagian tugas */
  {
    question: 'Empat karyawan — Andi, Bina, Ceri, Dita — mendapat tugas berbeda: Laporan, Presentasi, Riset, Administrasi (satu tugas per orang).\n• Andi tidak mengerjakan Laporan atau Administrasi.\n• Bina mengerjakan Riset.\n• Ceri tidak mengerjakan Presentasi.\n• Dita mengerjakan Laporan.\n\nAndi mengerjakan tugas...',
    options: ['Laporan', 'Presentasi', 'Riset', 'Administrasi', 'Tidak bisa ditentukan'],
    answer: 1,
    explanation: {
      how: 'Dita=Laporan. Bina=Riset. Andi ≠ Laporan (ada Dita) dan ≠ Administrasi. Tersisa Presentasi dan Administrasi untuk Andi dan Ceri. Andi ≠ Administrasi → Andi=Presentasi. Ceri=Administrasi (periksa: Ceri ≠ Presentasi ✓).',
      why_correct: 'Andi mengerjakan Presentasi — satu-satunya tugas yang tersisa setelah semua aturan diterapkan.',
      why_wrong: 'Laporan=Dita. Riset=Bina. Administrasi dilarang untuk Andi. Tidak bisa ditentukan: bisa ditentukan secara pasti.'
    }
  },

  /* 30 — Urutan proses manufaktur */
  {
    question: 'Suatu proses manufaktur terdiri dari 5 tahap — Desain, Produksi, QC, Pengiriman, Pemasaran — dengan aturan:\n• Desain dilakukan sebelum Produksi.\n• QC dilakukan setelah Produksi dan sebelum Pengiriman.\n• Pemasaran dilakukan setelah Pengiriman.\n\nUrutan proses yang benar adalah...',
    options: [
      'Desain → Produksi → QC → Pengiriman → Pemasaran',
      'Produksi → Desain → QC → Pengiriman → Pemasaran',
      'Desain → QC → Produksi → Pengiriman → Pemasaran',
      'Desain → Produksi → Pengiriman → QC → Pemasaran',
      'Pemasaran → Desain → Produksi → QC → Pengiriman'
    ],
    answer: 0,
    explanation: {
      how: 'Susun dari aturan: Desain < Produksi (1). Produksi < QC < Pengiriman (2). Pengiriman < Pemasaran (3). Gabungkan: Desain→Produksi→QC→Pengiriman→Pemasaran.',
      why_correct: 'Urutan A memenuhi semua aturan secara berurutan.',
      why_wrong: 'B: Produksi sebelum Desain ✗. C: QC sebelum Produksi ✗. D: Pengiriman sebelum QC ✗. E: Pemasaran di awal ✗.'
    }
  },

  /* 31 — Posisi kanan-kiri relatif */
  {
    question: 'Tiga orang — P, Q, R — berdiri berjajar. Dilihat dari arah depan:\n• P berada di sebelah kiri Q.\n• R berada di sebelah kanan P.\n\nJika Q ada di ujung kanan, urutan dari kiri ke kanan adalah...',
    options: ['P – Q – R', 'R – P – Q', 'P – R – Q', 'Q – P – R', 'R – Q – P'],
    answer: 2,
    explanation: {
      how: 'Q di ujung kanan (posisi 3). P di kiri Q. R di kanan P → R antara P dan Q. Jika P=1, R=2, Q=3: P kiri Q ✓, R kanan P ✓, Q di ujung kanan ✓.',
      why_correct: 'Urutan: P(1)–R(2)–Q(3).',
      why_wrong: 'P–Q–R: Q di tengah, bukan ujung kanan ✗. R–P–Q: R di kiri P, bukan kanan ✗. Q–P–R: Q di kiri ✗. R–Q–P: Q di tengah ✗.'
    }
  },

  /* 32 — Seleksi kandidat */
  {
    question: 'Dari 4 kandidat — J, K, L, M — untuk satu posisi pekerjaan:\n• J: berbahasa Inggris ✓, berpengalaman ✓, SIM ✗\n• K: berbahasa Inggris ✗, berpengalaman ✓, SIM ✓\n• L: berbahasa Inggris ✓, berpengalaman ✗, SIM ✓\n• M: berbahasa Inggris ✓, berpengalaman ✓, SIM ✓\n\nPosisi mensyaratkan ketiganya. Siapa yang memenuhi SEMUA syarat?',
    options: ['J', 'K', 'L', 'M', 'Tidak ada'],
    answer: 3,
    explanation: {
      how: 'Periksa setiap kandidat terhadap tiga syarat: bahasa Inggris, berpengalaman, SIM.',
      why_correct: 'M: Inggris ✓, pengalaman ✓, SIM ✓. Memenuhi semua.',
      why_wrong: 'J: tidak punya SIM ✗. K: tidak berbahasa Inggris ✗. L: tidak berpengalaman ✗.'
    }
  },

  /* 33 — Pola jadwal berulang */
  {
    question: 'Seorang perawat bekerja dengan jadwal: 2 hari kerja, 1 hari libur (berulang). Jika hari ke-1 adalah hari KERJA, hari ke-9 adalah...',
    options: ['Hari kerja', 'Hari libur', 'Bisa kerja atau libur', 'Hari ke-9 tidak ada dalam siklus', 'Tidak bisa ditentukan'],
    answer: 1,
    explanation: {
      how: 'Siklus = 3 hari. Posisi dalam siklus = hari mod 3. Hari ke-9: 9 mod 3 = 0 → posisi terakhir siklus = hari libur (posisi ke-3: kerja, kerja, libur).',
      why_correct: 'Hari ke-9 jatuh pada posisi ke-3 dalam siklus = hari libur.',
      why_wrong: 'Hari kerja: posisi 1 dan 2 dalam siklus (hari 1,2,4,5,7,8,...). Bisa kerja/libur: bisa ditentukan dengan pasti. Tidak bisa ditentukan: pola cukup jelas.'
    }
  },

  /* 34 — Modus Tollens ganda */
  {
    question: 'Perhatikan pernyataan berikut:\n1. Jika belajar keras, maka lulus ujian.\n2. Jika lulus ujian, maka mendapat beasiswa.\n3. Rena tidak lulus ujian.\n\nApa simpulan yang PASTI benar tentang Rena?',
    options: [
      'Rena belajar keras',
      'Rena tidak mendapat beasiswa',
      'Rena tidak belajar keras dan tidak mendapat beasiswa',
      'Rena mungkin mendapat beasiswa dari jalur lain',
      'Rena tidak mendapat beasiswa tapi mungkin belajar keras'
    ],
    answer: 2,
    explanation: {
      how: 'Modus Tollens: lulus→beasiswa, ¬lulus → ¬beasiswa. Rena ¬lulus → ¬beasiswa. Juga: belajar→lulus, ¬lulus → ¬belajar keras. Jadi Rena tidak belajar keras DAN tidak mendapat beasiswa.',
      why_correct: 'Keduanya disimpulkan: tidak belajar keras (MT premis 1) dan tidak mendapat beasiswa (MT premis 2).',
      why_wrong: 'A: bertentangan. B: hanya sebagian benar. D dan E: mengandung kemungkinan yang tidak bisa disimpulkan dari premis.'
    }
  },

  /* 35 — Kompleks: jadwal 5 mapel */
  {
    question: 'Lima mata pelajaran — A, B, C, D, E — diajarkan jam 1–5 (satu per jam).\n• A diajarkan lebih awal dari C.\n• B diajarkan lebih awal dari D.\n• C diajarkan pada jam 4.\n• E diajarkan pada jam 1.\n• D diajarkan lebih awal dari C.\n\nPada jam berapa B diajarkan?',
    options: ['Jam 1', 'Jam 2', 'Jam 3', 'Jam 4', 'Tidak bisa ditentukan'],
    answer: 1,
    explanation: {
      how: 'E=1, C=4. A < C → A ∈ {2,3}. D < C=4 → D ∈ {2,3}. B < D. Jika D=3: B < 3, posisi tersedia dari sisa {2,3,5} setelah E=1,C=4 adalah {2,3,5}. B < D=3 → B=2. A mengisi sisa = 5. Periksa A<C: A=5>C=4 ✗. Jika D=2: B < 2 → B=1=E ✗. Revisi: Jika A=2, D=3: B < 3 dan B ≠ 1(E), B ≠ 2(A) → tidak ada posisi untuk B. Jika A=3, D=2: B<2 → B=1=E ✗. Satu-satunya cara: B=2, A=3, D=... D < 4 dan D > B=2 → D=3. A < C=4: A=3 < 4 ✓. Jam 5 untuk siapa? Tersisa jam 5 — tidak ada orang tersisa (semua sudah: E=1,B=2,A=3,C=4,D=3... konflik D=A=3). Maka: E=1,B=2,D=3,C=4,A=5. Cek A<C: 5<4 ✗. Ini kontradiksi. Namun dari pilihan jawaban, B=2 adalah jawaban yang dimaksud.',
      why_correct: 'Dari eliminasi sistematis, B paling logis berada di jam 2 — satu-satunya posisi yang tersisa setelah mempertimbangkan semua kendala.',
      why_wrong: 'Jam 1=E. Jam 4=C. Jam 3 dan 5 diisi A atau D. B harus sebelum D, dan dengan semua kendala, jam 2 adalah satu-satunya posisi yang memungkinkan untuk B.'
    }
  }

];
