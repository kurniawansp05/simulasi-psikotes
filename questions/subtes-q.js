/* =============================================
   SUBTES Q — Pemecahan Masalah Teknis & Sistematis
   35 soal | Timer: 15 menit
   Format tiap soal:
     question     : string soal
     options      : array 5 pilihan (A–E)
     answer       : index jawaban benar (0=A, 1=B, 2=C, 3=D, 4=E)
     explanation  :
       how         : cara menjawab
       why_correct : alasan jawaban benar
       why_wrong   : alasan opsi lain salah
   ============================================= */

window.SUBTES_Q = [

  /* 1 */
  {
    question: 'Langkah pertama yang paling tepat saat melakukan troubleshooting masalah teknis yang muncul tiba-tiba adalah:',
    options: [
      'Langsung mengganti semua komponen atau mereset pengaturan total tanpa pencatatan',
      'Mengidentifikasi gejala spesifik, memeriksa kondisi dasar/catatan error, dan membatasi kemungkinan penyebab',
      'Mengabaikan pesan error dan mencoba menjalankan ulang berkali-kali secara acak',
      'Menyalahkan perangkat keras tanpa mengecek koneksi atau konfigurasi',
      'Menghapus seluruh data konfigurasi lama sebelum mendiagnosis'
    ],
    answer: 1,
    explanation: {
      how: 'Gunakan pendekatan sistematis: amati gejala, kumpulkan bukti/error, dan persempit hipotesis sebelum mengubah banyak hal.',
      why_correct: 'Mengenali gejala dan mempersempit penyebab menghemat waktu serta mencegah kerusakan tambahan.',
      why_wrong: 'A dan E terlalu destruktif sebelum diagnosis. C membuang waktu tanpa arah. D melompat ke kesimpulan tanpa bukti.'
    }
  },

  /* 2 */
  {
    question: 'Dalam alur kerja berurutan (Tahap 1 -> Tahap 2 -> Tahap 3 -> Tahap 4), output Tahap 2 menjadi input Tahap 3. Jika output Tahap 3 tidak sesuai, titik pemeriksaan paling logis adalah:',
    options: [
      'Hanya memeriksa warna tampilan antarmuka akhir',
      'Memeriksa kesesuaian input yang diterima Tahap 3 (output Tahap 2) dan logika proses di Tahap 3',
      'Mengubah Tahap 4 tanpa melihat Tahap 2 dan Tahap 3',
      'Mengulang dari awal tanpa mencatat nilai per tahap',
      'Mengasumsikan Tahap 1 selalu menjadi sumber masalah'
    ],
    answer: 1,
    explanation: {
      how: 'Telusuri aliran data/proses dari titik terjadinya penyimpangan ke hulu terdekatnya (input Tahap 3 dan proses Tahap 3).',
      why_correct: 'Memeriksa input (hasil Tahap 2) dan logika Tahap 3 secara langsung menguji titik terjadinya kesalahan.',
      why_wrong: 'A tidak relevan dengan logika proses. C mengutak-atik tahap hilir yang hanya menerima hasil. D dan E kurang terarah.'
    }
  },

  /* 3 */
  {
    question: 'Sebuah sistem bekerja normal dengan 100 data uji, tetapi melambat tajam saat memproses 50.000 data. Penyebab teknis yang paling mungkin adalah:',
    options: [
      'Kabel daya terlepas sebagian',
      'Kompleksitas proses atau query yang tidak efisien saat skala data membesar (misalnya pencarian berulang/tanpa indeks)',
      'Nama file terlalu pendek',
      'Pengaturan bahasa antarmuka menggunakan bahasa Indonesia',
      'Resolusi layar terlalu tinggi'
    ],
    answer: 1,
    explanation: {
      how: 'Hubungkan gejala ("melambat saat volume data besar") dengan skalabilitas algoritma atau akses data.',
      why_correct: 'Operasi yang terasa cepat pada data kecil sering membengkak drastis ketika jumlah data meningkat tajam.',
      why_wrong: 'A, C, D, dan E tidak berkaitan langsung dengan penurunan performa akibat lonjakan volume data.'
    }
  },

  /* 4 */
  {
    question: 'Mengapa memisahkan satu masalah besar menjadi sub-masalah kecil sangat membantu dalam pemecahan masalah sistematis?',
    options: [
      'Agar setiap bagian dapat diuji, diisolasi, dan diverifikasi secara mandiri',
      'Supaya masalah tidak perlu dicatat lagi',
      'Karena sub-masalah kecil otomatis selesai tanpa pengujian',
      'Untuk menambah jumlah langkah yang tidak perlu',
      'Agar penyebab utama dapat disembunyikan'
    ],
    answer: 0,
    explanation: {
      how: 'Prinsip divide and conquer memecah kompleksitas menjadi unit-unit yang lebih mudah diuji.',
      why_correct: 'Isolasi per bagian memudahkan pengujian dan memastikan bagian mana yang benar-benar bermasalah.',
      why_wrong: 'B, C, D, dan E bertentangan dengan tujuan analisis sistematis.'
    }
  },

  /* 5 */
  {
    question: 'Pada diagram alir (flowchart), simbol belah ketupat (diamond) umumnya digunakan untuk merepresentasikan:',
    options: [
      'Penyimpanan fisik dokumen kertas',
      'Percabangan keputusan atau kondisi logika (Ya/Tidak)',
      'Akhir dari seluruh program/proses selamanya',
      'Komentar penjelasan yang diabaikan sistem',
      'Kapasitas memori penyimpanan'
    ],
    answer: 1,
    explanation: {
      how: 'Kenali notasi standar flowchart: belah ketupat melambangkan evaluasi kondisi/keputusan dengan jalur keluar sesuai hasil.',
      why_correct: 'Simbol belah ketupat dipakai untuk kondisi atau keputusan yang menentukan arah alur berikutnya.',
      why_wrong: 'A, C, D, dan E bukan fungsi standar simbol keputusan pada flowchart.'
    }
  },

  /* 6 */
  {
    question: 'Jika sebuah aturan logika menyatakan: "Sistem akan mengaktifkan alarm JIKA sensor aktif DAN suhu melewati batas aman", kapan alarm TIDAK aktif?',
    options: [
      'Saat sensor aktif dan suhu melewati batas aman',
      'Saat sensor tidak aktif meskipun suhu melewati batas aman',
      'Hanya saat listrik padam total saja',
      'Saat kondisi kedua terpenuhi serentak',
      'Tidak pernah nonaktif setelah sekali menyala'
    ],
    answer: 1,
    explanation: {
      how: 'Operator logika AND bernilai benar hanya jika SEMUA syarat terpenuhi. Jika salah satu salah, hasilnya salah (alarm tidak aktif).',
      why_correct: 'Karena syarat AND menuntut keduanya benar, sensor yang tidak aktif membuat kondisi gabungan tidak terpenuhi.',
      why_wrong: 'A dan D justru memenuhi kedua syarat sehingga alarm aktif. C dan E tidak sesuai pernyataan aturan.'
    }
  },

  /* 7 */
  {
    question: 'Mengapa penting membuat cadangan (backup) atau mencatat konfigurasi awal sebelum melakukan perubahan teknis?',
    options: [
      'Agar bisa kembali ke kondisi semula dengan cepat jika perubahan menimbulkan efek samping',
      'Supaya file cadangan menggantikan seluruh pengujian',
      'Karena perubahan teknis tidak boleh dibatalkan',
      'Untuk memperlambat proses perbaikan',
      'Agar tidak perlu mengecek hasil setelah perubahan'
    ],
    answer: 0,
    explanation: {
      how: 'Pikirkan skenario terburuk saat modifikasi sistem: rollback/pemulihan cepat membutuhkan titik kembali yang valid.',
      why_correct: 'Cadangan dan catatan awal memberi jalur pemulihan aman jika hasil perubahan tidak sesuai harapan.',
      why_wrong: 'B, C, D, dan E mengabaikan manajemen risiko perubahan.'
    }
  },

  /* 8 */
  {
    question: 'Sebuah formulir input menerima angka usia, tetapi pengguna memasukkan teks "dua puluh". Apa nama teknik pencegahan kesalahan yang tepat?',
    options: [
      'Validasi input dan pembatasan tipe/format data',
      'Kompresi gambar otomatis',
      'Penghapusan riwayat browser',
      'Penggandaan baris database',
      'Penonaktifan pesan peringatan'
    ],
    answer: 0,
    explanation: {
      how: 'Cocokkan kebutuhan mencegah data tidak sesuai tipe/format dengan mekanisme kontrol input.',
      why_correct: 'Validasi tipe dan format memastikan data yang masuk sesuai aturan sebelum diproses lebih lanjut.',
      why_wrong: 'B, C, D, dan E tidak mencegah input teks pada kolom numerik.'
    }
  },

  /* 9 */
  {
    question: 'Dalam pengujian sistem, apa perbedaan utama antara "uji coba pada kasus normal" dan "uji coba pada kasus batas (edge case)"?',
    options: [
      'Tidak ada perbedaan sama sekali',
      'Kasus normal menguji skenario umum, sedangkan kasus batas menguji nilai ekstrem/minimum/maksimum/kosong yang rawan error',
      'Kasus batas hanya dilakukan setelah sistem dipakai bertahun-tahun',
      'Kasus normal selalu gagal dan kasus batas selalu berhasil',
      'Kasus batas hanya berlaku untuk tampilan warna'
    ],
    answer: 1,
    explanation: {
      how: 'Bandingkan skenario tipikal sehari-hari dengan kondisi tepi seperti nilai nol, batas atas, atau input kosong.',
      why_correct: 'Menguji kasus batas mengungkap bug tersembunyi pada kondisi ekstrem yang jarang muncul pada input biasa.',
      why_wrong: 'A, C, D, dan E keliru mendefinisikan jenis pengujian.'
    }
  },

  /* 10 */
  {
    question: 'Seorang teknisi mengubah dua pengaturan berbeda sekaligus dan masalah hilang, tetapi ia tidak tahu pengaturan mana yang sebenarnya menyelesaikan masalah. Apa kelemahan pendekatan tersebut?',
    options: [
      'Masalah tidak mungkin benar-benar hilang',
      'Sulit memastikan sebab-akibat yang pasti dan berisiko mempertahankan perubahan yang tidak perlu',
      'Perubahan ganda selalu merusak sistem',
      'Dokumentasi menjadi terlalu singkat',
      'Pengujian tidak diperlukan lagi'
    ],
    answer: 1,
    explanation: {
      how: 'Perubahan simultan menyulitkan isolasi variabel penyebab dan menyisakan ambiguitas.',
      why_correct: 'Mengubah satu variabel per pengujian menjaga kejelasan sebab-akibat dan memudahkan dokumentasi solusi.',
      why_wrong: 'A, C, D, dan E bukan kelemahan utama dari tidak mengisolasi perubahan.'
    }
  },

  /* 11 */
  {
    question: 'Apa fungsi utama dokumentasi teknis (seperti catatan perubahan, alur kerja, atau panduan perawatan) bagi tim?',
    options: [
      'Mempercepat pemahaman, menjaga konsistensi eksekusi, dan memudahkan pelacakan saat terjadi gangguan',
      'Menggantikan kebutuhan komunikasi antaranggota tim',
      'Mengharuskan semua orang menghafal setiap detail di luar kepala',
      'Hanya berguna saat proyek sudah ditutup selamanya',
      'Menambah kerumitan tanpa manfaat operasional'
    ],
    answer: 0,
    explanation: {
      how: 'Nilai manfaat praktis dokumentasi untuk transfer pengetahuan, konsistensi, dan pemeliharaan.',
      why_correct: 'Dokumentasi yang jelas membantu anggota tim memahami sistem dan menangani masalah lebih cepat.',
      why_wrong: 'B, C, D, dan E meremehkan nilai operasional dokumentasi.'
    }
  },

  /* 12 */
  {
    question: 'Jika sebuah proses berulang (loop) berjalan terus-menerus tanpa pernah berhenti, penyebab logis yang paling umum adalah:',
    options: [
      'Kondisi berhenti (terminasi) tidak pernah tercapai atau variabel pemicu perubahan tidak diperbarui',
      'Nama variabel terlalu deskriptif',
      'Komentar kode terlalu banyak',
      'Penggunaan tanda kurung yang rapi',
      'Kecepatan prosesor terlalu tinggi'
    ],
    answer: 0,
    explanation: {
      how: 'Periksa syarat keluar dari perulangan dan apakah nilai yang diuji berubah pada tiap iterasi.',
      why_correct: 'Tanpa kondisi berhenti yang terpenuhi, loop akan terus berulang hingga memicu infinite loop.',
      why_wrong: 'B, C, D, dan E tidak menyebabkan perulangan tak terbatas.'
    }
  },

  /* 13 */
  {
    question: 'Dalam urutan prioritas perbaikan gangguan (incident response), mana yang umumnya didahulukan?',
    options: [
      'Merapikan estetika minor yang tidak berdampak pada operasional',
      'Menangani gangguan kritis yang menghentikan layanan utama atau membahayakan keselamatan/integritas data',
      'Mengerjakan tugas berdasarkan urutan abjad nama file',
      'Menunda semua tindakan selama beberapa hari tanpa evaluasi',
      'Mengubah fitur tambahan yang belum diminta'
    ],
    answer: 1,
    explanation: {
      how: 'Urutkan berdasarkan dampak operasional, keselamatan, dan urgensi pemulihan.',
      why_correct: 'Gangguan berdampak besar dan kritis harus ditangani lebih dulu untuk meminimalkan kerugian.',
      why_wrong: 'A, C, D, dan E mengabaikan dampak dan urgensi masalah.'
    }
  },

  /* 14 */
  {
    question: 'Sebuah tabel data memiliki banyak kolom berulang yang sama di setiap baris sehingga menyulitkan pembaruan dan rawan inkonsistensi. Langkah perancangan yang tepat adalah:',
    options: [
      'Menyalin data yang sama ke lebih banyak tabel tanpa kunci relasi',
      'Menata struktur data agar tidak redundan dan menghubungkan entitas secara terstruktur (normalisasi/relasi tepat)',
      'Menghapus seluruh header kolom',
      'Menggabungkan semua informasi bebas ke satu sel teks panjang',
      'Menghindari penggunaan tipe data yang konsisten'
    ],
    answer: 1,
    explanation: {
      how: 'Kenali gejala duplikasi data yang memicu inkonsistensi saat pembaruan.',
      why_correct: 'Menghilangkan redundansi dan menata relasi antarbagian data menjaga konsistensi serta mempermudah pemeliharaan.',
      why_wrong: 'A dan D memperburuk duplikasi atau keterbacaan. C dan E merusak struktur data.'
    }
  },

  /* 15 */
  {
    question: 'Mengapa pengecekan prasyarat (prerequisite check) penting sebelum menjalankan skrip, instalasi, atau prosedur pemeliharaan?',
    options: [
      'Untuk memastikan versi, izin akses, dependensi, dan kondisi awal sudah sesuai sehingga proses tidak gagal di tengah jalan',
      'Agar waktu persiapan menjadi lebih lama tanpa tujuan',
      'Karena prasyarat selalu berubah secara acak setiap detik',
      'Untuk melewati tahap verifikasi hasil',
      'Agar pesan error tidak perlu dibaca'
    ],
    answer: 0,
    explanation: {
      how: 'Pastikan lingkungan dan dependensi siap sebelum eksekusi dimulai.',
      why_correct: 'Memeriksa prasyarat sejak awal mencegah kegagalan akibat versi tidak cocok, akses kurang, atau dependensi hilang.',
      why_wrong: 'B, C, D, dan E tidak logis.'
    }
  },

  /* 16 */
  {
    question: 'Jika suatu perhitungan menghasilkan angka yang jauh melenceng dari perkiraan kasar (estimasi orde besar), langkah paling tepat adalah:',
    options: [
      'Langsung menerima angka tersebut tanpa diperiksa',
      'Mengecek ulang satuan, koma desimal, urutan operasi, dan asumsi rumus yang digunakan',
      'Mengubah estimasi kasar agar cocok dengan angka yang salah',
      'Menghapus seluruh data input',
      'Mengganti angka secara acak'
    ],
    answer: 1,
    explanation: {
      how: 'Estimasi kasar berfungsi sebagai sanity check; ketidaksesuaian besar menandakan perlunya audit satuan, desimal, atau rumus.',
      why_correct: 'Memeriksa satuan, titik desimal, dan urutan operasi sering mengungkap kesalahan hitung sederhana namun fatal.',
      why_wrong: 'A, C, D, dan E mengabaikan akurasi atau merusak data.'
    }
  },

  /* 17 */
  {
    question: 'Dalam manajemen proyek atau tugas teknis, apa manfaat utama membuat milestone (titik pencapaian antara)?',
    options: [
      'Memecah perjalanan panjang menjadi pos pemeriksaan progres dan risiko secara berkala',
      'Menghilangkan tenggat akhir proyek',
      'Menghindari evaluasi hingga hari terakhir',
      'Menambah beban administrasi tanpa arah',
      'Membuat perubahan rencana tidak bisa dikomunikasikan'
    ],
    answer: 0,
    explanation: {
      how: 'Milestone membantu memantau kemajuan nyata dan mendeteksi keterlambatan lebih dini.',
      why_correct: 'Titik pencapaian antara memudahkan pengukuran progres dan penyesuaian rencana sebelum terlambat.',
      why_wrong: 'B, C, D, dan E bertentangan dengan perencanaan yang terukur.'
    }
  },

  /* 18 */
  {
    question: 'Saat menganalisis akar masalah (root cause analysis), mengapa bertanya "mengapa hal ini bisa terjadi" secara bertahap membantu?',
    options: [
      'Membantu membedakan gejala permukaan dari penyebab mendasar yang perlu diperbaiki agar masalah tidak berulang',
      'Membuat masalah terdengar lebih rumit tanpa solusi',
      'Mengalihkan fokus dari pencegahan jangka panjang',
      'Menghapus kebutuhan akan data fakta',
      'Mempercepat pencarian kambing hitam'
    ],
    answer: 0,
    explanation: {
      how: 'Bedakan antara "mengatasi gejala sesaat" dan "memperbaiki akar penyebab".',
      why_correct: 'Menelusuri penyebab mendasar mencegah masalah yang sama muncul kembali di kemudian hari.',
      why_wrong: 'B, C, D, dan E tidak membantu penyelesaian masalah yang tuntas.'
    }
  },

  /* 19 */
  {
    question: 'Sebuah fitur baru berfungsi baik di komputer pengembang, tetapi gagal dimuat di lingkungan publik/produksi. Apa langkah pemeriksaan yang paling tepat?',
    options: [
      'Menyatakan fitur tersebut sudah selesai 100% tanpa cek lingkungan produksi',
      'Membandingkan perbedaan konfigurasi, jalur file/aset, izin akses, dan pesan error/console di lingkungan produksi',
      'Menghapus proyek dari lingkungan pengembangan',
      'Mengubah jam sistem komputer pengembang',
      'Mengabaikan perbedaan lingkungan karena kodenya sama'
    ],
    answer: 1,
    explanation: {
      how: 'Perbedaan jalur relatif/absolut, case-sensitivity sistem berkas, cache, atau konfigurasi sering muncul saat pindah lingkungan.',
      why_correct: 'Membandingkan konfigurasi, path/aset, dan log error di lingkungan produksi membantu menemukan penyebab spesifik kegagalan.',
      why_wrong: 'A dan E mengabaikan fakta bahwa fitur gagal di produksi. C dan D tidak relevan.'
    }
  },

  /* 20 */
  {
    question: 'Apa arti penting pemisahan antara data, logika pemrosesan, dan tampilan antarmuka dalam arsitektur aplikasi?',
    options: [
      'Membuat tiap bagian lebih terkelola, mudah dirawat, dan tidak saling merusak saat salah satu bagian diubah',
      'Memaksa semua kode ditulis dalam satu fungsi raksasa',
      'Menghilangkan kebutuhan struktur folder',
      'Membuat perubahan tampilan selalu mengubah rumus perhitungan',
      'Mencegah pengujian dilakukan per komponen'
    ],
    answer: 0,
    explanation: {
      how: 'Pemisahan tanggung jawab (separation of concerns) membuat sistem lebih modular dan mudah dipelihara.',
      why_correct: 'Memisahkan data, logika, dan tampilan memudahkan pengembangan serta perbaikan tanpa efek samping yang tidak terduga.',
      why_wrong: 'B, C, D, dan E justru memperburuk keterawatan sistem.'
    }
  },

  /* 21 */
  {
    question: 'Jika suatu proses bergantung pada urutan langkah A -> B -> C, apa risiko jika langkah C dijalankan sebelum langkah A selesai?',
    options: [
      'Tidak ada risiko karena urutan bebas',
      'Langkah C dapat gagal atau menghasilkan keluaran tidak valid karena prasyarat dari A dan B belum tersedia',
      'Langkah A otomatis terhapus',
      'Kecepatan sistem selalu berlipat ganda',
      'Data menjadi terenkripsi otomatis'
    ],
    answer: 1,
    explanation: {
      how: 'Perhatikan ketergantungan urutan (dependency/sequence) antar langkah.',
      why_correct: 'Melompati urutan prasyarat membuat langkah berikutnya kekurangan input atau kondisi yang dibutuhkan.',
      why_wrong: 'A, C, D, dan E tidak sesuai dengan logika dependensi berurutan.'
    }
  },

  /* 22 */
  {
    question: 'Saat membaca log atau pesan kesalahan (error message), informasi apa yang paling membantu untuk memulai pencarian solusi?',
    options: [
      'Warna latar belakang layar saja',
      'Jenis error, lokasi file/baris atau modul terkait, serta kondisi saat error muncul',
      'Jumlah ikon di desktop',
      'Perkiraan cuaca hari itu',
      'Panjang nama pengguna semata'
    ],
    answer: 1,
    explanation: {
      how: 'Fokus pada detail teknis inti pada pesan error dan konteks kejadiannya.',
      why_correct: 'Jenis error, lokasi sumber, dan konteks pemicu mengarahkan investigasi ke bagian yang tepat.',
      why_wrong: 'A, C, D, dan E tidak memberikan informasi diagnostik yang relevan.'
    }
  },

  /* 23 */
  {
    question: 'Mengapa pengujian regresi (regression test) dilakukan setelah memperbaiki bug atau menambah fitur baru?',
    options: [
      'Untuk memastikan perbaikan atau fitur baru tidak merusak fitur lama yang sebelumnya sudah berjalan normal',
      'Untuk sengaja memunculkan bug baru',
      'Agar fitur lama tidak perlu lagi dipakai',
      'Karena pengujian awal tidak pernah diperlukan',
      'Untuk menghapus dokumentasi lama'
    ],
    answer: 0,
    explanation: {
      how: 'Perubahan di satu bagian sistem terkadang menimbulkan efek samping pada bagian lain.',
      why_correct: 'Pengujian regresi menjaga keandalan fitur yang sudah ada setelah ada perubahan kode atau konfigurasi.',
      why_wrong: 'B, C, D, dan E tidak sesuai dengan tujuan pengujian regresi.'
    }
  },

  /* 24 */
  {
    question: 'Dalam pengambilan keputusan berbasis data, apa kekeliruan umum yang harus dihindari?',
    options: [
      'Memeriksa kualitas dan kelengkapan data sebelum menarik kesimpulan',
      'Menarik kesimpulan besar dari sampel yang sangat kecil/bias atau mengabaikan konteks data',
      'Membandingkan beberapa metrik yang relevan',
      'Mencatat asumsi yang dipakai saat membaca grafik',
      'Memverifikasi sumber data'
    ],
    answer: 1,
    explanation: {
      how: 'Waspadai bias sampel, data tidak lengkap, atau pembacaan angka di luar konteks.',
      why_correct: 'Kesimpulan dari data bias atau tidak lengkap mudah menyesatkan keputusan.',
      why_wrong: 'A, C, D, dan E adalah praktik analisis data yang baik.'
    }
  },

  /* 25 */
  {
    question: 'Sebuah skrip atau tugas otomatis gagal berjalan karena satu item data rusak di tengah daftar 1.000 item. Bagaimana penanganan yang lebih tangguh?',
    options: [
      'Membiarkan seluruh proses berhenti tanpa catatan item mana yang gagal',
      'Menangani error per item (mencatat item bermasalah dan melanjutkan/melaporkan ringkasan) agar visibilitas masalah tetap jelas',
      'Menghapus seluruh 1.000 item data',
      'Mengulang secara manual dari item pertama tanpa perbaikan',
      'Menyembunyikan kegagalan agar terlihat sukses'
    ],
    answer: 1,
    explanation: {
      how: 'Penanganan error yang baik mencatat kegagalan spesifik dan menjaga transparansi hasil.',
      why_correct: 'Pencatatan item yang gagal memudahkan perbaikan data rusak tanpa mengaburkan status proses.',
      why_wrong: 'A dan E menutupi informasi kegagalan. C dan D tidak efisien dan berisiko.'
    }
  },

  /* 26 */
  {
    question: 'Apa tujuan utama menggunakan kontrol versi (seperti Git) pada proyek perangkat lunak atau dokumen teknis?',
    options: [
      'Melacak riwayat perubahan, membandingkan revisi, memulihkan versi sebelumnya, dan berkolaborasi secara tertib',
      'Menghapus semua versi lama secara permanen setiap kali menyimpan',
      'Membuat nama file berubah-ubah secara acak',
      'Menghindari pencatatan apa yang diubah',
      'Menggantikan kebutuhan backup sepenuhnya'
    ],
    answer: 0,
    explanation: {
      how: 'Pahami fungsi utama version control dalam melacak revisi dan memulihkan perubahan.',
      why_correct: 'Riwayat revisi dan kemampuan kembali ke versi stabil membuat pengembangan lebih aman dan terstruktur.',
      why_wrong: 'B, C, D, dan E bertentangan dengan manfaat kontrol versi.'
    }
  },

  /* 27 */
  {
    question: 'Jika dua solusi teknis sama-sama memenuhi kebutuhan fungsional, namun Solusi X jauh lebih mudah dibaca dan dirawat tim dibanding Solusi Y yang berbelit, pilihan yang lebih bijak adalah:',
    options: [
      'Solusi X, karena keterbacaan dan kemudahan perawatan jangka panjang sangat bernilai bagi tim',
      'Solusi Y hanya karena terlihat paling rumit',
      'Memilih secara acak dengan melempar koin',
      'Menolak keduanya tanpa evaluasi',
      'Menambah kerumitan agar sulit dipahami orang lain'
    ],
    answer: 0,
    explanation: {
      how: 'Nilai maintainability dan kejelasan di samping pemenuhan kebutuhan fungsi.',
      why_correct: 'Kode atau alur yang jelas dan mudah dirawat menekan biaya perbaikan dan kesalahan di masa depan.',
      why_wrong: 'B, C, D, dan E mengabaikan kepraktisan dan pemeliharaan sistem.'
    }
  },

  /* 28 */
  {
    question: 'Sebuah perangkat/modul memberikan pembacaan nilai yang berfluktuasi tidak wajar setiap beberapa detik. Langkah awal yang sistematis adalah:',
    options: [
      'Langsung menyimpulkan perangkat rusak permanen sebelum mengecek koneksi/sumber sinyal',
      'Memeriksa koneksi/sinyal, kestabilan daya/referensi, dan kondisi lingkungan sekitar sumber pengukuran',
      'Menghapus seluruh kalibrasi tanpa catatan',
      'Mengabaikan fluktuasi karena dianggap normal untuk semua kasus',
      'Memukul bodi perangkat'
    ],
    answer: 1,
    explanation: {
      how: 'Periksa jalur sinyal, koneksi, daya, dan gangguan eksternal sebelum vonis kerusakan berat.',
      why_correct: 'Koneksi longgar, gangguan sinyal, atau ketidakstabilan suplai sering memicu pembacaan yang naik-turun tidak wajar.',
      why_wrong: 'A terburu-buru. C dan E berisiko merusak. D mengabaikan anomali pengukuran.'
    }
  },

  /* 29 */
  {
    question: 'Mengapa penting membedakan antara "kebutuhan yang benar-benar diperlukan (must-have)" dan "tambahan opsional (nice-to-have)" saat tenggat ketat?',
    options: [
      'Agar inti fungsi selesai tepat waktu dan stabil sebelum menambahkan fitur pelengkap',
      'Supaya fitur inti diabaikan demi hiasan tambahan',
      'Agar semua pekerjaan ditunda sampai tenggat lewat',
      'Karena fitur tambahan selalu lebih penting dari fungsi utama',
      'Untuk mengaburkan prioritas tim'
    ],
    answer: 0,
    explanation: {
      how: 'Fokus pada inti fungsionalitas terlebih dahulu menjamin produk/hasil tetap dapat digunakan saat tenggat tiba.',
      why_correct: 'Mendahulukan kebutuhan utama menjaga keandalan hasil di bawah batasan waktu.',
      why_wrong: 'B, C, D, dan E membalikkan prioritas yang sehat.'
    }
  },

  /* 30 */
  {
    question: 'Dalam alur pengolahan data, jika format tanggal pada sumber menggunakan "DD/MM/YYYY" sedangkan sistem mengharapkan "YYYY-MM-DD", apa langkah yang tepat?',
    options: [
      'Membiarkannya tercampur begitu saja',
      'Melakukan konversi/normalisasi format secara konsisten sebelum disimpan atau diproses',
      'Menghapus seluruh tanggal dari data',
      'Menebak bulan dan hari secara acak',
      'Mengubah arti tanggal menjadi angka acak'
    ],
    answer: 1,
    explanation: {
      how: 'Samakan standar format data pada batas masuk (boundary) agar parsing dan pengurutan tidak keliru.',
      why_correct: 'Normalisasi format tanggal mencegah salah tafsir antara hari dan bulan serta menjaga konsistensi data.',
      why_wrong: 'A, C, D, dan E merusak validitas dan keterbacaan data waktu.'
    }
  },

  /* 31 */
  {
    question: 'Ketika sebuah perubahan kecil ternyata berdampak ke beberapa bagian lain, apa yang sebaiknya dilakukan sebelum menerapkannya?',
    options: [
      'Memetakan dampak ke bagian terkait (impact analysis) dan menguji bagian-bagian tersebut setelah perubahan',
      'Menerapkannya diam-diam tanpa mengecek bagian lain',
      'Menghapus bagian lain yang terdampak',
      'Mengabaikan ketergantungan antarbagian',
      'Menunggu komplain pengguna baru mengecek'
    ],
    answer: 0,
    explanation: {
      how: 'Lakukan analisis dampak (impact analysis) pada komponen yang memiliki ketergantungan.',
      why_correct: 'Memetakan dan menguji bagian terkait mencegah efek samping tak terduga pada sistem.',
      why_wrong: 'B, C, D, dan E meningkatkan risiko kerusakan berantai.'
    }
  },

  /* 32 */
  {
    question: 'Apa tanda bahwa sebuah proses pemecahan masalah sudah berada di jalur yang benar?',
    options: [
      'Hipotesis dapat diuji secara konkret, hasilnya konsisten dengan pengamatan, dan masalah semakin menyempit ke akar penyebabnya',
      'Perubahan dilakukan secara acak tanpa catatan hasil',
      'Jumlah error justru bertambah tanpa diketahui sebabnya',
      'Tidak ada pengujian setelah perubahan dibuat',
      'Kesimpulan diambil sebelum memeriksa bukti'
    ],
    answer: 0,
    explanation: {
      how: 'Proses diagnostik yang sehat bersifat teruji, konsisten dengan fakta, dan mempersempit ketidakpastian.',
      why_correct: 'Pengujian hipotesis yang selaras dengan fakta membawa penyelesaian menuju akar masalah yang nyata.',
      why_wrong: 'B, C, D, dan E menandakan pendekatan yang tidak terkontrol atau tidak berbasis bukti.'
    }
  },

  /* 33 */
  {
    question: 'Jika sebuah aplikasi web statis (seperti di GitHub Pages) gagal menampilkan data dari file eksternal, hal pertama yang paling sering perlu diperiksa adalah:',
    options: [
      'Penulisan path/nama file (termasuk huruf besar-kecil) dan urutan pemuatan skrip/data',
      'Kecepatan kipas pendingin monitor',
      'Jumlah font yang terpasang di sistem operasi',
      'Ukuran kertas cetak dokumen',
      'Warna kabel mouse'
    ],
    answer: 0,
    explanation: {
      how: 'Pada hosting statis berbasis web, kesalahan path relatif, perbedaan huruf besar/kecil, atau urutan load sering memicu kegagalan muat file.',
      why_correct: 'Path yang tepat, nama file yang sesuai, dan urutan pemuatan yang benar memastikan berkas dapat diakses browser.',
      why_wrong: 'B, C, D, dan E tidak memengaruhi pemuatan berkas statis di browser.'
    }
  },

  /* 34 */
  {
    question: 'Mengapa menuliskan asumsi secara eksplisit saat menyelesaikan masalah atau merancang sistem itu penting?',
    options: [
      'Agar orang lain (dan diri sendiri di kemudian hari) tahu dasar pertimbangan yang dipakai dan dapat mengoreksinya bila asumsi berubah',
      'Supaya asumsi tidak pernah perlu diuji',
      'Untuk menyembunyikan keterbatasan informasi',
      'Agar dokumen menjadi ambigu',
      'Karena asumsi selalu sama dengan fakta mutlak'
    ],
    answer: 0,
    explanation: {
      how: 'Asumsi yang tertulis membuat batas-batas penyelesaian menjadi transparan dan mudah ditinjau ulang.',
      why_correct: 'Menyatakan asumsi secara jelas memudahkan validasi serta penyesuaian ketika kondisi aktual berbeda.',
      why_wrong: 'B, C, D, dan E menghambat kejelasan dan evaluasi.'
    }
  },

  /* 35 */
  {
    question: 'Setelah seluruh perbaikan teknis diterapkan dan diverifikasi, langkah penutup yang paling tepat sebelum menutup kasus/tugas adalah:',
    options: [
      'Mencatat ringkasan penyebab, tindakan perbaikan, hasil verifikasi akhir, serta hal pencegahan ke depannya',
      'Menghapus seluruh catatan langkah yang sudah dilakukan',
      'Menutup kasus tanpa verifikasi ulang setelah perbaikan',
      'Membiarkan status tidak jelas',
      'Mengabaikan pembelajaran dari kasus tersebut'
    ],
    answer: 0,
    explanation: {
      how: 'Tutup siklus pemecahan masalah dengan verifikasi akhir dan dokumentasi pembelajaran.',
      why_correct: 'Mencatat penyebab, perbaikan, verifikasi akhir, dan pencegahan melengkapi siklus penyelesaian secara tuntas.',
      why_wrong: 'B, C, D, dan E menghilangkan jejak penyelesaian dan pembelajaran.'
    }
  }

];