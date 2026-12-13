/* =============================================
   SUBTES P — Situational Judgment / Ketepatan Keputusan Kerja
   35 soal | Timer: 12 menit
   Format tiap soal:
     question     : string soal
     options      : array 5 pilihan (A–E)
     answer       : index jawaban benar (0=A, 1=B, 2=C, 3=D, 4=E)
     explanation  :
       how         : cara menjawab
       why_correct : alasan jawaban benar
       why_wrong   : alasan opsi lain salah
   ============================================= */

window.SUBTES_P = [

  /* 1 */
  {
    question: 'Menjelang batas waktu pengiriman laporan, Anda menemukan ketidaksesuaian kecil pada salah satu angka rekap. Tindakan yang paling tepat adalah:',
    options: [
      'Mengirim laporan apa adanya agar tidak terlambat dan memperbaikinya nanti saja',
      'Menunda pengiriman tanpa kabar sampai semua angka diperiksa ulang sendirian',
      'Segera memverifikasi sumber data, memperbaiki angka yang keliru, dan menginformasikan pembaruan ke atasan',
      'Menyerahkan perbaikan sepenuhnya kepada rekan kerja lain karena Anda sedang sibuk',
      'Menghapus bagian rekap yang meragukan agar laporan tetap terlihat rapi'
    ],
    answer: 2,
    explanation: {
      how: 'Utamakan akurasi data, kepatuhan waktu, dan komunikasi transparan dengan atasan.',
      why_correct: 'Verifikasi cepat, perbaikan akurat, serta kabar ke atasan menjaga integritas kerja tanpa mengabaikan tenggat.',
      why_wrong: 'A mengorbankan akurasi data. B berisiko melanggar tenggat tanpa koordinasi. D melempar tanggung jawab. E menghilangkan informasi penting.'
    }
  },

  /* 2 */
  {
    question: 'Rekan satu tim terlihat kewalahan menangani antrean tugas rutin sementara pekerjaan Anda sudah selesai lebih awal. Sikap terbaik Anda adalah:',
    options: [
      'Membantu mengerjakan bagian tugas yang paling sesuai dengan prosedur dan kapasitas Anda',
      'Mengabaikannya karena masing-masing sudah memiliki pembagian kerja sendiri',
      'Mengambil alih seluruh pekerjaannya tanpa memberi tahu agar terlihat paling cekatan',
      'Melaporkannya ke atasan bahwa rekan tersebut lambat bekerja',
      'Pulang lebih awal karena tugas utama Anda sudah tuntas'
    ],
    answer: 0,
    explanation: {
      how: 'Nilai kerja sama tim yang suportif namun tetap menghormati peran dan prosedur.',
      why_correct: 'Membantu sesuai kapasitas dan prosedur mempercepat target tim secara sehat.',
      why_wrong: 'B kurang kolaboratif. C bisa memicu miskomunikasi atau melangkahi batas wewenang. D tidak solutif. E mengabaikan semangat tim.'
    }
  },

  /* 3 */
  {
    question: 'Saat menjalankan prosedur standar, Anda melihat ada langkah yang terasa memakan waktu tetapi berdampak pada keselamatan kerja. Apa yang Anda lakukan?',
    options: [
      'Melewatkan langkah tersebut agar target kuantitas lebih cepat tercapai',
      'Tetap menjalankan seluruh langkah keselamatan dan mengusulkan evaluasi perbaikan prosedur secara resmi',
      'Mengubah langkah prosedur sendiri tanpa mencatat atau menyampaikannya ke tim',
      'Menyuruh orang lain mengikuti cara pintas yang Anda buat',
      'Menghentikan seluruh pekerjaan secara sepihak tanpa laporan'
    ],
    answer: 1,
    explanation: {
      how: 'Keselamatan dan kepatuhan SOP tidak boleh dikorbankan demi kecepatan sesaat; perbaikan dilakukan lewat jalur resmi.',
      why_correct: 'Menjaga keselamatan sambil mengajukan usulan perbaikan SOP menggabungkan disiplin dan inisiatif konstruktif.',
      why_wrong: 'A membahayakan keselamatan. C dan D melanggar standar kerja tanpa persetujuan. E tidak proporsional tanpa koordinasi.'
    }
  },

  /* 4 */
  {
    question: 'Dua tugas memiliki prioritas yang sama-sama mendesak di waktu yang bersamaan. Langkah pertama yang sebaiknya Anda ambil adalah:',
    options: [
      'Mengerjakan tugas secara acak sambil berharap keduanya selesai',
      'Mengerjakan tugas yang paling mudah dulu dan melupakan tugas lainnya',
      'Memetakan dampak dan tenggat tiap tugas lalu mengonfirmasi urutan prioritas kepada atasan jika perlu',
      'Menolak salah satu tugas secara langsung karena merasa terbebani',
      'Menyalin hasil pekerjaan lama agar cepat selesai'
    ],
    answer: 2,
    explanation: {
      how: 'Gunakan manajemen prioritas berbasis dampak dan tenggat, didukung klarifikasi jika prioritas bentrok.',
      why_correct: 'Evaluasi dampak, tenggat, dan konfirmasi prioritas membantu mengatur beban kerja secara rasional.',
      why_wrong: 'A tidak terstruktur. B mengabaikan urgensi/dampak. D kurang komunikatif. E tidak jujur dan berisiko salah konteks.'
    }
  },

  /* 5 */
  {
    question: 'Anda menerima instruksi kerja yang kurang jelas detailnya. Bagaimana respons yang paling tepat?',
    options: [
      'Menebak maksud instruksi dan langsung mengeksekusi agar terlihat mandiri',
      'Mendiamkan instruksi tersebut sampai ditagih',
      'Mengajukan pertanyaan singkat dan terfokus untuk mengklarifikasi target, batasan, dan ekspektasi hasil',
      'Mengeluh kepada rekan lain bahwa instruksi tidak jelas',
      'Membatalkan pekerjaan karena informasinya belum lengkap'
    ],
    answer: 2,
    explanation: {
      how: 'Klarifikasi proaktif mencegah kesalahan pengerjaan sejak awal.',
      why_correct: 'Bertanya secara spesifik memastikan pemahaman yang sama sebelum bekerja.',
      why_wrong: 'A berisiko salah arah dan buang waktu. B dan E menghambat progres. D tidak menyelesaikan akar masalah.'
    }
  },

  /* 6 */
  {
    question: 'Ketika terjadi kesalahan akibat kelalaian Anda sendiri yang berdampak pada hasil kerja tim, sikap yang tepat adalah:',
    options: [
      'Menyembunyikan kesalahan agar tidak mendapat teguran',
      'Menyalahkan kendala teknis atau pihak lain',
      'Mengakui kesalahan secara jujur, segera melakukan perbaikan yang memungkinkan, dan mencatat pencegahannya',
      'Membela diri panjang lebar tanpa menawarkan solusi',
      'Menunggu orang lain menemukan kesalahan tersebut'
    ],
    answer: 2,
    explanation: {
      how: 'Akuntabilitas pribadi, kejujuran, dan perbaikan cepat adalah kunci penyelesaian masalah.',
      why_correct: 'Mengakui kesalahan dan berfokus pada perbaikan serta pencegahan membangun kepercayaan tim.',
      why_wrong: 'A dan E memperburuk dampak kesalahan. B dan D menghindari tanggung jawab.'
    }
  },

  /* 7 */
  {
    question: 'Dalam diskusi tim, muncul perbedaan pendapat yang cukup tajam mengenai metode pelaksanaan proyek. Apa peran terbaik Anda?',
    options: [
      'Memaksakan pendapat sendiri agar diskusi cepat berakhir',
      'Memihak salah satu kubu secara emosional tanpa melihat data',
      'Mendengarkan argumen tiap pihak, membandingkan kelebihan/risiko berdasarkan tujuan proyek, dan mencari titik temu',
      'Diam dan tidak berkontribusi karena bukan urusan pribadi',
      'Memotong pembicaraan rekan yang berbeda pandangan'
    ],
    answer: 2,
    explanation: {
      how: 'Cari keputusan berbasis data, tujuan bersama, dan komunikasi yang saling menghargai.',
      why_correct: 'Menilai opsi secara objektif dan mencari titik temu menjaga produktivitas tim.',
      why_wrong: 'A, B, dan E memicu konflik dan bias. D melepaskan tanggung jawab kolaborasi.'
    }
  },

  /* 8 */
  {
    question: 'Sistem atau perangkat kerja tiba-tiba melambat/bermasalah saat jam operasional sibuk. Langkah yang paling tepat adalah:',
    options: [
      'Terus menekan tombol berulang kali dengan keras agar merespons',
      'Melakukan pengecekan dasar yang aman, mencatat gejala error, dan melaporkannya ke bagian terkait sesuai prosedur',
      'Mengutak-atik konfigurasi di luar kewenangan tanpa panduan',
      'Mengabaikan gejala error dan membiarkannya memburuk',
      'Menyalahkan bagian teknis di grup tanpa detail masalah'
    ],
    answer: 1,
    explanation: {
      how: 'Utamakan keamanan perangkat, pencatatan gejala yang jelas, dan eskalasi sesuai prosedur.',
      why_correct: 'Pengecekan aman plus pencatatan gejala membantu penanganan masalah lebih cepat dan tepat sasaran.',
      why_wrong: 'A dan C berisiko merusak perangkat/sistem. D mengabaikan risiko. E kurang informatif.'
    }
  },

  /* 9 */
  {
    question: 'Atasan memberikan umpan balik kritis terhadap hasil kerja Anda yang masih kurang rapi. Bagaimana Anda menyikapinya?',
    options: [
      'Menganggapnya sebagai serangan pribadi dan bersikap defensif',
      'Menerima masukan dengan terbuka, mencatat poin perbaikan, dan menerapkannya pada revisi maupun tugas berikutnya',
      'Membenarkan semua kekurangan agar tidak perlu mengubah apa pun',
      'Menurunkan semangat kerja karena merasa hasil usaha tidak dihargai',
      'Mengabaikan catatan tersebut karena tugas sudah dinilai selesai'
    ],
    answer: 1,
    explanation: {
      how: 'Pisahkan kritik terhadap hasil kerja dari nilai diri, lalu ubah menjadi perbaikan konkret.',
      why_correct: 'Sikap terbuka dan tindak lanjut perbaikan menunjukkan kematangan profesional dan kemauan berkembang.',
      why_wrong: 'A, C, D, dan E menghambat peningkatan kualitas kerja.'
    }
  },

  /* 10 */
  {
    question: 'Anda melihat rekan kerja berulang kali mengabaikan aturan jam istirahat atau keselamatan sehingga tampak kelelahan. Tindakan yang paling bijak adalah:',
    options: [
      'Mengingatkannya secara pribadi dengan nada baik atau menyarankannya melapor ke pengawas bila kondisi tidak kondusif',
      'Menertawakannya karena dianggap terlalu memaksakan diri',
      'Ikut mengabaikan aturan agar terlihat kompak',
      'Menyebarkan isu ke seluruh divisi',
      'Membiarkannya hingga terjadi insiden'
    ],
    answer: 0,
    explanation: {
      how: 'Perhatikan keselamatan dan keseimbangan kerja secara konstruktif dan proporsional.',
      why_correct: 'Mengingatkan secara santun atau melibatkan pengawas bila perlu membantu mencegah kelelahan dan risiko kerja.',
      why_wrong: 'B dan E tidak peduli keselamatan. C menormalisasi pelanggaran aturan. D tidak konstruktif.'
    }
  },

  /* 11 */
  {
    question: 'Sebuah kebijakan baru diterapkan di unit kerja dan awalnya terasa kurang familiar bagi sebagian anggota tim. Apa yang sebaiknya Anda lakukan?',
    options: [
      'Menolak menerapkannya sebelum semua orang setuju',
      'Mempelajari aturan mainnya terlebih dahulu, menerapkannya secara konsisten, dan membantu rekan yang kesulitan memahami',
      'Menunggu orang lain mencoba lebih dulu dalam waktu lama',
      'Mencari celah agar tetap memakai cara lama secara diam-diam',
      'Mengkritik kebijakan baru tersebut di depan umum tanpa usulan'
    ],
    answer: 1,
    explanation: {
      how: 'Adaptasi yang baik dimulai dari memahami aturan, konsisten menjalankan, dan saling mendukung.',
      why_correct: 'Memahami, menerapkan, dan saling membantu mempercepat transisi tim terhadap kebijakan baru.',
      why_wrong: 'A, C, dan D menghambat penyesuaian. E bersifat keluhan tanpa solusi.'
    }
  },

  /* 12 */
  {
    question: 'Ketika target harian sudah tercapai lebih cepat dari perkiraan, apa pilihan aktivitas paling produktif?',
    options: [
      'Memeriksa ulang kualitas hasil kerja, merapikan dokumentasi, atau membantu tugas tim yang tertinggal',
      'Berhenti bekerja total dan bermain ponsel sepanjang sisa waktu',
      'Menghabiskan waktu dengan mengobrol hingga mengganggu rekan lain',
      'Menunda pelaporan capaian sampai esok hari tanpa alasan jelas',
      'Mengacak kembali data yang sudah benar'
    ],
    answer: 0,
    explanation: {
      how: 'Manfaatkan waktu luang terukur untuk quality control, dokumentasi, atau dukungan tim.',
      why_correct: 'Pengecekan kualitas, dokumentasi, dan bantuan ke tim meningkatkan keandalan hasil kerja.',
      why_wrong: 'B dan C menurunkan produktivitas. D menunda transparansi progres. E merusak hasil kerja.'
    }
  },

  /* 13 */
  {
    question: 'Anda menemukan informasi atau dokumen penting yang sifatnya rahasia/internal. Sikap yang paling tepat adalah:',
    options: [
      'Membagikannya ke media sosial atau grup luar untuk pamer wawasan',
      'Menyimpannya dan menggunakannya hanya sesuai wewenang serta aturan kerahasiaan yang berlaku',
      'Membiarkannya tergeletak di meja umum agar mudah diambil siapa saja',
      'Menyalinnya untuk kepentingan pribadi di luar aturan',
      'Menghapusnya tanpa izin karena merasa tidak perlu'
    ],
    answer: 1,
    explanation: {
      how: 'Jaga kerahasiaan data dan patuhi batas akses serta aturan keamanan informasi.',
      why_correct: 'Mengelola informasi sesuai wewenang dan aturan kerahasiaan melindungi organisasi dan pihak terkait.',
      why_wrong: 'A, C, dan D melanggar keamanan dan etika informasi. E berisiko menghilangkan arsip penting.'
    }
  },

  /* 14 */
  {
    question: 'Jadwal kerja mendadak berubah karena kebutuhan operasional mendesak. Bagaimana reaksi Anda?',
    options: [
      'Menyesuaikan rencana pribadi yang memungkinkan, mengonfirmasi detail jadwal baru, dan tetap menjalankan tugas dengan baik',
      'Marah dan menolak bekerja sama sekali',
      'Datang terlambat tanpa pemberitahuan karena merasa kesal',
      'Mengabaikan perubahan jadwal dan memakai jadwal lama',
      'Menyalahkan rekan kerja atas perubahan mendadak tersebut'
    ],
    answer: 0,
    explanation: {
      how: 'Fleksibilitas dan komunikasi yang jelas membantu menghadapi perubahan operasional.',
      why_correct: 'Konfirmasi jadwal baru dan penyesuaian yang terukur menjaga kelancaran operasional.',
      why_wrong: 'B, C, D, dan E mengganggu koordinasi dan keandalan kerja.'
    }
  },

  /* 15 */
  {
    question: 'Seorang rekan meminta Anda menandatangani atau menyetujui daftar cek pekerjaan yang sebenarnya belum selesai diperiksa. Keputusan Anda adalah:',
    options: [
      'Menyetujuinya saja demi menjaga pertemanan',
      'Menolak dengan sopan dan meminta pemeriksaan/penyelesaian dilakukan terlebih dahulu sebelum disetujui',
      'Menyetujuinya dengan syarat ia mentraktir makan siang',
      'Membiarkannya tanpa memberi jawaban jelas',
      'Menandatangani lalu menyalahkannya jika ada masalah kelak'
    ],
    answer: 1,
    explanation: {
      how: 'Integritas dan validitas verifikasi harus diutamakan di atas kenyamanan sesaat.',
      why_correct: 'Menolak secara sopan sampai pemeriksaan tuntas menjaga akurasi dan tanggung jawab profesional.',
      why_wrong: 'A, C, dan E mengorbankan integritas dan menimbulkan risiko tanggung jawab. D tidak tegas.'
    }
  },

  /* 16 */
  {
    question: 'Anda diminta mempelajari alat atau sistem baru dalam waktu singkat. Strategi paling efektif adalah:',
    options: [
      'Membagi materi ke bagian inti, mempraktikkan langsung pada kasus sederhana, dan mencatat kendala untuk ditanyakan',
      'Membaca manual secara acak tanpa mencoba mempraktikkannya',
      'Menyerah sejak awal karena merasa belum berpengalaman',
      'Mengandalkan orang lain terus-menerus tanpa mencoba memahami sendiri',
      'Mengubah pengaturan lanjutan sebelum memahami fungsi dasar'
    ],
    answer: 0,
    explanation: {
      how: 'Gabungkan pemahaman bertahap, praktik terarah, dan pencatatan pertanyaan.',
      why_correct: 'Belajar bertahap dan praktik langsung mempercepat penguasaan sistem baru secara aman.',
      why_wrong: 'B kurang aplikatif. C dan D menghambat kemandirian. E berisiko menimbulkan kesalahan konfigurasi.'
    }
  },

  /* 17 */
  {
    question: 'Dalam sebuah proyek kelompok, salah satu anggota jarang memberi kabar progres bagiannya. Langkah yang paling tepat adalah:',
    options: [
      'Menghubunginya secara langsung dan baik-baik untuk menanyakan progres serta kendala yang dihadapi',
      'Mendiamkannya sampai hari pengumpulan proyek',
      'Mengerjakan seluruh bagiannya sambil menjelek-jelekkannya di belakang',
      'Membubarkan kelompok secara sepihak',
      'Menunggu ketua tim menyelesaikannya tanpa ikut berkoordinasi'
    ],
    answer: 0,
    explanation: {
      how: 'Komunikasi langsung yang konstruktif membantu mendeteksi hambatan lebih awal.',
      why_correct: 'Menanyakan progres dan kendala secara terbuka membuka peluang solusi sebelum terlambat.',
      why_wrong: 'B membuat risiko menumpuk di akhir. C memicu konflik. D dan E kurang solutif.'
    }
  },

  /* 18 */
  {
    question: 'Anda melihat prosedur kerja saat ini sering menimbulkan kesalahan berulang pada bagian tertentu. Apa langkah terbaik?',
    options: [
      'Mengumpulkan bukti/contoh kesalahan berulang dan mengusulkan perbaikan alur atau checklist kepada penanggung jawab',
      'Membiarkannya karena sudah berjalan lama seperti itu',
      'Menyalahkan ketelitian semua orang tanpa memperbaiki sistem kerjanya',
      'Menghindari bagian pekerjaan tersebut',
      'Menyimpan temuan itu sendiri tanpa dibagikan'
    ],
    answer: 0,
    explanation: {
      how: 'Pendekatan berbasis bukti dan perbaikan proses membantu mencegah kesalahan berulang.',
      why_correct: 'Mengidentifikasi pola masalah dan mengusulkan perbaikan nyata meningkatkan kualitas kerja jangka panjang.',
      why_wrong: 'B pasif. C tidak menyentuh akar proses. D dan E tidak membantu perbaikan tim.'
    }
  },

  /* 19 */
  {
    question: 'Ketika beban kerja sedang tinggi dan tekanan waktu meningkat, cara menjaga ketenangan dan ketelitian adalah:',
    options: [
      'Bekerja terburu-buru tanpa mengecek ulang hasil',
      'Menarik napas sejenak, menyusun daftar urutan kerja singkat, dan fokus satu langkah demi satu langkah',
      'Panik dan berpindah-pindah tugas setiap beberapa menit',
      'Mengeluh terus-menerus kepada sekitar',
      'Mengabaikan detail kecil yang sebenarnya penting'
    ],
    answer: 1,
    explanation: {
      how: 'Pengaturan ritme, urutan kerja, dan fokus per langkah mengurangi kesalahan akibat tekanan.',
      why_correct: 'Menata urutan tugas dan tetap fokus menjaga ketepatan meski waktu terbatas.',
      why_wrong: 'A dan E meningkatkan risiko salah hitung/salah input. C memecah fokus. D menambah ketegangan.'
    }
  },

  /* 20 */
  {
    question: 'Anda mendapat tugas yang belum pernah Anda kerjakan sebelumnya, namun tenggatnya cukup ketat. Sikap yang tepat adalah:',
    options: [
      'Menyusun rencana langkah awal, memastikan pemahaman tujuan, dan meminta arahan titik kritis sejak awal',
      'Menunda memulai karena merasa belum ahli',
      'Mengerjakan asal jadi hanya untuk menggugurkan kewajiban',
      'Menolak tugas tanpa mencoba memetakan kebutuhannya',
      'Menyuruh rekan lain mengerjakan seluruhnya'
    ],
    answer: 0,
    explanation: {
      how: 'Tunjukkan inisiatif, pemetaan langkah, dan klarifikasi awal agar tugas tetap berjalan tepat arah.',
      why_correct: 'Merencanakan langkah dan mengonfirmasi poin penting sejak awal meminimalkan kesalahan pada tugas baru.',
      why_wrong: 'B membuang waktu berharga. C menurunkan kualitas. D dan E kurang proaktif.'
    }
  },

  /* 21 */
  {
    question: 'Seorang pelanggan atau pengguna layanan menyampaikan komplain dengan nada tinggi karena kecewa. Respons terbaik Anda adalah:',
    options: [
      'Membalas dengan nada tinggi karena merasa tidak bersalah',
      'Mendengarkan dengan tenang, meminta maaf atas ketidaknyamanan yang dialami, dan menjelaskan langkah penanganan yang jelas',
      'Menutup komunikasi secara tiba-tiba',
      'Menyalahkan aturan/sistem tanpa menawarkan solusi',
      'Mengalihkan ke pihak lain tanpa memberi tahu informasi dasar masalahnya'
    ],
    answer: 1,
    explanation: {
      how: 'Tenang, berempati pada ketidaknyamanan, dan berikan kejelasan tindak lanjut.',
      why_correct: 'Sikap tenang dan solusi yang jelas membantu meredakan ketegangan serta menyelesaikan masalah.',
      why_wrong: 'A dan C memperkeruh keadaan. D dan E membuat pengguna merasa tidak terbantu.'
    }
  },

  /* 22 */
  {
    question: 'Dalam pencatatan data harian, Anda menemukan satu baris data yang kosong dan tidak ada di sumber utama. Apa yang sebaiknya dilakukan?',
    options: [
      'Mengisi angka perkiraan sendiri agar tabel terlihat penuh',
      'Menandai status data belum tersedia/kosong sesuai aturan pencatatan dan menelusuri sumber resminya',
      'Menghapus seluruh baris lain yang berdekatan',
      'Mengabaikannya tanpa catatan apa pun',
      'Menyalin data dari hari sebelumnya tanpa verifikasi'
    ],
    answer: 1,
    explanation: {
      how: 'Jangan memalsukan atau mengarang data; catat status apa adanya dan telusuri sumber resminya.',
      why_correct: 'Pencatatan jujur dan penelusuran sumber menjaga keandalan basis data.',
      why_wrong: 'A dan E memasukkan data tidak valid. C merusak data lain. D menghilangkan jejak informasi.'
    }
  },

  /* 23 */
  {
    question: 'Rekan kerja mengajak Anda melakukan jalan pintas yang berpotensi melanggar audit/pemeriksaan internal. Keputusan Anda adalah:',
    options: [
      'Menolaknya dengan tegas namun sopan dan tetap bekerja sesuai aturan yang berlaku',
      'Mengikutinya karena sering dilakukan orang lain',
      'Mengikutinya asalkan tidak ada yang melihat saat itu',
      'Ikut melakukannya lalu melaporkannya belakangan saja',
      'Mendiamkan saja tanpa sikap jelas'
    ],
    answer: 0,
    explanation: {
      how: 'Kepatuhan terhadap aturan dan audit melindungi diri sendiri maupun organisasi dari risiko pelanggaran.',
      why_correct: 'Menolak pelanggaran aturan secara sopan mempertahankan integritas dan kepatuhan prosedur.',
      why_wrong: 'B, C, dan D menempatkan Anda dan tim pada risiko pelanggaran aturan. E tidak tegas.'
    }
  },

  /* 24 */
  {
    question: 'Anda memiliki dua usulan cara kerja: Cara A sedikit lebih lama tetapi sangat minim risiko salah; Cara B lebih cepat tetapi rawan kesalahan. Kapan Cara A lebih tepat?',
    options: [
      'Saat akurasi dan keselamatan/kualitas hasil sangat krusial',
      'Saat akurasi tidak dipedulikan sama sekali',
      'Saat aturan melarang ketelitian',
      'Saat ingin mengulur waktu tanpa alasan',
      'Selalu, bahkan saat risiko kesalahan sangat kecil dan waktu sangat mendesak'
    ],
    answer: 0,
    explanation: {
      how: 'Timbang trade-off antara kecepatan dan risiko kesalahan sesuai tingkat kekritisan tugas.',
      why_correct: 'Pada pekerjaan dengan dampak kesalahan tinggi, ketepatan dan keamanan lebih utama daripada sekadar cepat.',
      why_wrong: 'B, C, dan D tidak rasional. E mengabaikan konteks kebutuhan kecepatan saat risiko rendah.'
    }
  },

  /* 25 */
  {
    question: 'Saat briefing pagi, disampaikan target mingguan yang cukup menantang. Sikap yang paling konstruktif adalah:',
    options: [
      'Memecah target mingguan menjadi target harian yang terukur dan memantau progres secara berkala',
      'Menganggap target tidak mungkin tercapai sejak awal',
      'Menunggu mendekati akhir minggu baru mulai bekerja keras',
      'Hanya mengejar bagian mudah dan mengabaikan sisanya',
      'Mengeluh di rapat tanpa memberi masukan'
    ],
    answer: 0,
    explanation: {
      how: 'Target besar lebih mudah dicapai bila dipecah menjadi langkah harian dan dipantau rutin.',
      why_correct: 'Pemecahan target dan pemantauan berkala menjaga ritme kerja tetap stabil hingga tenggat.',
      why_wrong: 'B menurunkan motivasi. C menumpuk beban di akhir. D membuat target tidak tuntas menyeluruh. E tidak solutif.'
    }
  },

  /* 26 */
  {
    question: 'Anda keliru mengirimkan file versi lama kepada rekan tim. Tindakan pertama yang paling tepat adalah:',
    options: [
      'Segera mengirimkan file versi terbaru yang benar, memberi tahu bahwa versi sebelumnya keliru, dan memastikan mereka memakai versi terbaru',
      'Berpura-pura tidak tahu sampai ada yang bertanya',
      'Menyalahkan format file yang membingungkan',
      'Menghapus pesan lama tanpa memberi tahu apa pun',
      'Menunggu minggu depan baru memperbaikinya'
    ],
    answer: 0,
    explanation: {
      how: 'Segera ralat kesalahan komunikasi/file agar rekan tidak bekerja memakai data usang.',
      why_correct: 'Ralat cepat dan konfirmasi versi terbaru mencegah kesalahan lanjutan pada pekerjaan tim.',
      why_wrong: 'A pada opsi lain? (Pastikan indeks 0 benar). B, D, dan E membiarkan risiko penggunaan versi lama.'
    }
  },

  /* 27 */
  {
    question: 'Ketika rekan kerja memberikan ide yang menurut Anda kurang praktis, cara merespons yang baik adalah:',
    options: [
      'Menyatakan langsung bahwa idenya tidak masuk akal',
      'Mengapresiasi maksud idenya, menyampaikan kendala praktisnya secara objektif, dan menawarkan alternatif yang lebih realistis',
      'Mengabaikannya begitu saja seolah tidak terdengar',
      'Menertawakannya di depan tim',
      'Menerimanya di depan umum tetapi tidak menjalankannya sama sekali'
    ],
    answer: 1,
    explanation: {
      how: 'Berikan masukan yang sopan, berbasis fakta/kendala praktis, dan disertai alternatif.',
      why_correct: 'Menilai kepraktisan secara objektif sambil menawarkan alternatif menjaga iklim diskusi tetap sehat.',
      why_wrong: 'A, C, dan D merusak komunikasi tim. E tidak jujur dan membingungkan.'
    }
  },

  /* 28 */
  {
    question: 'Anda melihat area kerja bersama berantakan dan terdapat barang yang menghalangi jalur akses. Tindakan yang tepat adalah:',
    options: [
      'Merapikan atau memindahkan barang penghalang ke tempat semestinya dan mengingatkan kebersihan/kerapian area bersama',
      'Melewatinya saja karena bukan Anda yang meletakkan',
      'Menendang atau melempar barang tersebut ke sudut ruangan',
      'Membiarkannya hingga menghambat orang lain',
      'Memotretnya untuk bahan sindiran tanpa membantu merapikan'
    ],
    answer: 0,
    explanation: {
      how: 'Kepedulian terhadap kerapian dan kelancaran akses kerja mendukung keselamatan dan efisiensi bersama.',
      why_correct: 'Merapikan hambatan dan menjaga area kerja tetap tertib membantu semua orang bekerja lebih aman.',
      why_wrong: 'B dan D membiarkan hambatan. C tidak aman dan tidak rapi. E tidak membantu menyelesaikan masalah.'
    }
  },

  /* 29 */
  {
    question: 'Selama mengerjakan tugas detail, Anda mulai merasa lelah dan konsentrasi menurun. Langkah terbaik adalah:',
    options: [
      'Beristirahat singkat sejenak (misalnya minum air/meregangkan mata) lalu memeriksa ulang bagian yang baru dikerjakan',
      'Memaksakan terus mengetik/menghitung meski mata sudah kabur dan sering salah',
      'Meninggalkan pekerjaan tanpa catatan progres sama sekali',
      'Membuka banyak hiburan panjang yang membuat lupa waktu',
      'Menyuruh orang lain menebak kelanjutannya'
    ],
    answer: 0,
    explanation: {
      how: 'Jeda singkat terukur membantu memulihkan fokus dan mencegah kesalahan ketelitian.',
      why_correct: 'Istirahat singkat lalu re-check membantu menjaga akurasi pekerjaan detail.',
      why_wrong: 'B meningkatkan kesalahan. C menyulitkan kelanjutan kerja. D mengurangi ketepatan waktu. E tidak realistis.'
    }
  },

  /* 30 */
  {
    question: 'Sebuah laporan rutin harus diserahkan setiap Jumat sore. Kebiasaan kerja yang paling dapat diandalkan adalah:',
    options: [
      'Mengumpulkan dan menyusun data secara bertahap sejak awal minggu sehingga Jumat siang sudah siap diperiksa dan dikirim',
      'Baru mulai mengumpulkan data Jumat pukul 15.30',
      'Mengirimkan draf kosong tepat waktu lalu menyusul entah kapan',
      'Selalu meminta perpanjangan waktu setiap minggu',
      'Mengandalkan ingatan tanpa mencatat data harian'
    ],
    answer: 0,
    explanation: {
      how: 'Cicilan bertahap dan buffer pemeriksaan sebelum tenggat mengurangi risiko keterlambatan dan kesalahan.',
      why_correct: 'Menyusun bertahap dan menyiapkan waktu cek sebelum batas akhir membuat pengiriman tepat waktu dan berkualitas.',
      why_wrong: 'B memicu ketergesa-gesaan. C dan D menurunkan keandalan. E rawan lupa detail.'
    }
  },

  /* 31 */
  {
    question: 'Anda mengetahui ada kesalahpahaman antara dua rekan kerja yang mulai memengaruhi koordinasi tugas. Langkah yang paling tepat adalah:',
    options: [
      'Ikut memanaskan suasana dengan menceritakan versi masing-masing ke pihak lain',
      'Mendorong komunikasi langsung yang tenang di antara keduanya atau melaporkannya ke atasan jika diperlukan agar koordinasi kembali lancar',
      'Menjauhi keduanya dan membiarkan koordinasi macet',
      'Memihak salah satu secara terbuka tanpa klarifikasi',
      'Membuat keputusan sepihak yang mengabaikan peran keduanya'
    ],
    answer: 1,
    explanation: {
      how: 'Dorong penyelesaian yang jernih dan fokus pada kelancaran koordinasi kerja.',
      why_correct: 'Mendorong klarifikasi yang sehat menjaga kerja sama tim tetap berjalan.',
      why_wrong: 'A memperburuk konflik. C dan E menghambat koordinasi. D menambah bias.'
    }
  },

  /* 32 */
  {
    question: 'Ketika suatu metode kerja terbukti berhasil dan menghemat waktu, sikap yang paling baik adalah:',
    options: [
      'Menyimpannya sendiri agar terlihat paling unggul',
      'Mendokumentasikan dan membagikannya kepada tim agar standar kerja bersama ikut meningkat',
      'Menggunakannya hanya sesekali tanpa pola yang jelas',
      'Menolaknya karena berbeda dari kebiasaan lama',
      'Menggunakannya tanpa memperhatikan aturan kualitas'
    ],
    answer: 1,
    explanation: {
      how: 'Berbagi praktik baik yang sudah teruji meningkatkan kinerja tim secara keseluruhan.',
      why_correct: 'Mendokumentasikan dan membagikan cara kerja efektif memberi manfaat berkelanjutan bagi tim.',
      why_wrong: 'A menghambat kemajuan kolektif. C dan E mengurangi konsistensi/kualitas. D menolak peningkatan.'
    }
  },

  /* 33 */
  {
    question: 'Anda menerima pesan tugas di luar jam kerja yang tidak bersifat darurat. Respons yang paling tepat adalah:',
    options: [
      'Menanggapinya secara wajar dan mengeksekusinya pada jam kerja berikutnya sesuai prioritas (kecuali memang ada kesepakatan siaga/darurat)',
      'Marah-marah kepada pengirim pesan',
      'Menghapus pesan dan pura-pura tidak pernah menerimanya',
      'Langsung panik dan mengubah semua rencana tanpa mengecek tingkat urgensinya',
      'Membagikan isi pesan ke forum umum'
    ],
    answer: 0,
    explanation: {
      how: 'Bedakan antara hal darurat/siaga dengan tugas rutin non-darurat, serta jaga etika komunikasi.',
      why_correct: 'Menangani tugas non-darurat pada jam kerja berikutnya menjaga keseimbangan dan keteraturan kerja.',
      why_wrong: 'B tidak etis. C mengabaikan informasi kerja. D tidak proporsional. E melanggar etika komunikasi.'
    }
  },

  /* 34 */
  {
    question: 'Saat memeriksa ulang hasil kerja sebelum dikumpulkan, Anda menemukan kesalahan kecil pada format penamaan file. Tindakan terbaik adalah:',
    options: [
      'Memperbaikinya segera sesuai aturan penamaan sebelum dikirim',
      'Menganggap format nama file tidak penting dan membiarkannya',
      'Mengirimkannya dulu lalu baru memikirkan namanya besok',
      'Mengubah nama file dengan singkatan aneh yang sulit dipahami orang lain',
      'Meminta orang lain yang mengganti nama file tersebut'
    ],
    answer: 0,
    explanation: {
      how: 'Detail kecil seperti penamaan file memudahkan pengarsipan dan pencarian dokumen.',
      why_correct: 'Perbaikan cepat sebelum pengiriman menunjukkan ketelitian dan kerapian kerja.',
      why_wrong: 'B dan D menyulitkan pengelolaan file. C berisiko lupa. E tidak perlu bila Anda bisa memperbaikinya langsung.'
    }
  },

  /* 35 */
  {
    question: 'Apa prinsip utama saat mengambil keputusan kerja dalam situasi yang menuntut ketepatan?',
    options: [
      'Mengikuti perasaan sesaat tanpa memeriksa fakta',
      'Mengutamakan fakta/data, aturan yang berlaku, dampak jangka panjang, dan tanggung jawab atas hasil',
      'Memilih opsi yang paling mudah meski berisiko tinggi',
      'Menunda keputusan tanpa batas waktu',
      'Meniru keputusan orang lain tanpa memahami konteksnya'
    ],
    answer: 1,
    explanation: {
      how: 'Keputusan kerja yang matang bertumpu pada fakta, aturan, pertimbangan dampak, dan tanggung jawab.',
      why_correct: 'Memadukan data, kepatuhan aturan, analisis dampak, dan akuntabilitas menghasilkan keputusan yang dapat dipertanggungjawabkan.',
      why_wrong: 'A, C, D, dan E mengabaikan objektivitas, risiko, atau tanggung jawab.'
    }
  }

];