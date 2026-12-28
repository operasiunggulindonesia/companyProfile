export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | {
      type: "image";
      src: string;
      alt: string;
      caption?: string;
    };
export interface ArticleContent {
  slug: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  author: string;
  authorRole: string;
  body: ArticleBlock[];
}

export const articlesContent: ArticleContent[] = [
  {
    slug: "leancore-soroti-kesiapan-rantai-pasok-jelang-2027",
    image: "/article/article10.jpeg",
    category: "MEDIA COVERAGE",
    date: "December 2026",
    readTime: "3 min read",
    title:
      "Manufaktur dan Logistik Topang Seperempat Ekonomi Indonesia, Kesiapan Rantai Pasok Jadi Perhatian",
    excerpt:
      "Sektor manufaktur dan transportasi berkontribusi sebesar 25,46% terhadap ekonomi Indonesia pada kuartal III 2026. Di tengah pertumbuhan tersebut, Setijadi dari Supply Chain Indonesia dan Timotius Febry Christian dari LeanCore menyoroti kesiapan rantai pasok menjelang 2027.",
    author: "LeanCore Consulting",
    authorRole: "Corporate News",
    body: [
      {
        type: "paragraph",
        text: "Sektor manufaktur serta transportasi dan pergudangan menjadi salah satu penopang ekonomi Indonesia. Pada kuartal III 2026, kedua sektor tersebut berkontribusi sebesar 25,46% terhadap Produk Domestik Bruto (PDB). Berdasarkan data Badan Pusat Statistik (BPS), industri pengolahan tumbuh 5,87% secara tahunan, sedangkan sektor transportasi dan pergudangan mencatat pertumbuhan sebesar 8,03%.",
      },
      {
        type: "paragraph",
        text: "Melalui pemberitaannya, Supply Chain Indonesia (SCI) menyoroti bahwa pertumbuhan tersebut masih dihadapkan pada tantangan rantai pasok. Indeks Waktu Pengiriman Pemasok tercatat sebesar 49,08 atau berada pada zona kontraksi. Angka ini berbanding dengan indeks pesanan baru sebesar 54,72 dan indeks produksi sebesar 55,04 yang menunjukkan ekspansi.",
      },
      {
        type: "heading",
        text: "Tantangan Rantai Pasok Menjelang 2027",
      },
      {
        type: "paragraph",
        text: "Founder & CEO Supply Chain Indonesia (SCI), Setijadi, mengingatkan bahwa pertumbuhan sektor transportasi dan pergudangan belum sepenuhnya menggambarkan efisiensi logistik barang karena sektor tersebut juga mencakup angkutan penumpang. Oleh karena itu, peningkatan kinerja logistik perlu dilihat dari aspek yang lebih luas, termasuk kelancaran distribusi barang.",
      },
      {
        type: "paragraph",
        text: "Untuk menghadapi tantangan pada 2027, Setijadi mendorong pertukaran data jadwal, diversifikasi pasokan berbasis risiko, pemilihan moda transportasi yang efisien, serta penguatan konektivitas antarmoda dan kepastian layanan pada koridor industri.",
      },
      {
        type: "heading",
        text: "Perspektif LeanCore terhadap Kesiapan Operasional",
      },
      {
        type: "paragraph",
        text: "Founder & Director LeanCore Consulting, Timotius Febry Christian, turut menyoroti ketidaksesuaian antara kapasitas produksi dan kesiapan pasokan. Kondisi tersebut berisiko memicu perubahan jadwal, penambahan jam kerja, penumpukan barang dalam proses (work in progress), hingga antrean produksi apabila utilisasi mesin dipaksakan.",
      },
      {
        type: "paragraph",
        text: "Ia menyarankan perusahaan untuk memperkuat perencanaan penjualan dan operasional secara terintegrasi melalui Sales and Operations Planning (S&OP), pemeliharaan mesin, serta pengendalian kualitas sebelum melakukan ekspansi kapasitas.",
      },
      {
        type: "paragraph",
        text: "Berbagai pandangan tersebut menunjukkan bahwa pertumbuhan industri perlu diimbangi dengan kesiapan rantai pasok dan operasional. Koordinasi antara pemasok, kapasitas produksi, serta sistem distribusi menjadi bagian penting dalam menjaga kelancaran aktivitas industri menjelang 2027.",
      },
      {
        type: "heading",
        text: "Related Media Coverage",
      },
      {
        type: "paragraph",
        text: "Pemberitaan selengkapnya dapat dibaca melalui Supply Chain Indonesia dan Transportasi Media:",
      },
      {
        type: "paragraph",
        text: "Supply Chain Indonesia: https://supplychainindonesia.com/seperempat-ekonomi-ri-ditopang-pabrik-dan-logistik-tapi-ada-alarm-rantai-pasok-jelang-2027/",
      },
      {
        type: "paragraph",
        text: "Transportasi Media: https://transportasimedia.com/detail/22777/seperempat-ekonomi-ri-ditopang-pabrik-dan-logistik-tapi-ada-alarm-rantai-pasok-jelang-2027",
      },
    ],
  },
  {
    slug: "leancore-consulting-universitas-islam-kadiri-uniska-2026",
    image: "/article/article9.jpeg",
    category: "PARTNERSHIP & COLLABORATION",
    date: "December 2026",
    readTime: "4 min read",
    title:
      "LeanCore Consulting Jalin Kemitraan Strategis dengan Universitas Islam Kadiri untuk Pengembangan Kompetensi dan Kolaborasi Industri",
    excerpt:
      "LeanCore Consulting menjalin kemitraan strategis dengan Universitas Islam Kadiri (UNISKA) Kediri melalui kolaborasi pengembangan kompetensi, program magang berbasis proyek, sertifikasi profesional, kegiatan akademik, serta riset industri. Kerja sama ini menjadi langkah untuk memperkuat hubungan antara dunia pendidikan dan industri dalam mempersiapkan sumber daya manusia yang kompeten dan siap menghadapi kebutuhan profesional.",
    author: "LeanCore Consulting",
    authorRole: "Corporate News",
    body: [
      {
        type: "paragraph",
        text: "Kolaborasi antara perguruan tinggi dan dunia industri memiliki peran penting dalam mempersiapkan sumber daya manusia yang kompeten dan mampu menghadapi perkembangan kebutuhan bisnis. Selain memperoleh pengetahuan akademis, mahasiswa juga membutuhkan kesempatan untuk mengembangkan keterampilan praktis, memahami permasalahan industri, serta memperoleh pengalaman yang relevan dengan lingkungan profesional.",
      },
      {
        type: "paragraph",
        text: "Sebagai bagian dari upaya memperkuat hubungan antara dunia pendidikan dan industri, LeanCore Consulting (LCC) menjalin kemitraan strategis dengan Universitas Islam Kadiri (UNISKA) Kediri. Kerja sama ini diarahkan pada pengembangan kompetensi sumber daya manusia, peningkatan kualitas pembelajaran, serta pembukaan peluang kolaborasi antara akademisi dan praktisi industri.",
      },
      {
        type: "image",
        src: "/article/article9.jpeg",
        alt: "Dokumentasi kerja sama antara LeanCore Consulting dan Universitas Islam Kadiri Kediri",
        caption:
          "Dokumentasi kemitraan strategis antara LeanCore Consulting dan Universitas Islam Kadiri (UNISKA) Kediri.",
      },
      {
        type: "heading",
        text: "Membangun Sinergi antara Akademisi dan Praktisi Industri",
      },
      {
        type: "paragraph",
        text: "Kemitraan ini melibatkan ruang kolaborasi dengan Fakultas Teknik dan Fakultas Ekonomi Universitas Islam Kadiri. Kedua pihak memiliki peluang untuk mengembangkan berbagai kegiatan yang menghubungkan pengetahuan akademis dengan penerapan praktis di dunia industri.",
      },
      {
        type: "paragraph",
        text: "LeanCore Consulting merupakan perusahaan yang bergerak dalam bidang konsultasi, pelatihan, sertifikasi profesional, dan pengembangan kinerja organisasi. Dengan kompetensi dalam bidang manajemen, operasional, bisnis, serta logistics and supply chain management, LeanCore Consulting memiliki pengalaman praktis yang dapat mendukung berbagai kegiatan pembelajaran dan pengembangan profesional.",
      },
      {
        type: "paragraph",
        text: "Melalui kerja sama ini, mahasiswa dan tenaga pendidik diharapkan memperoleh kesempatan untuk mengenal lebih dekat praktik profesional, perkembangan industri, serta berbagai pendekatan penyelesaian masalah yang diterapkan dalam lingkungan bisnis.",
      },
      {
        type: "heading",
        text: "Membuka Peluang Program Magang dan Pembelajaran Berbasis Proyek",
      },
      {
        type: "paragraph",
        text: "Salah satu bentuk kolaborasi yang dikembangkan adalah program magang atau Merdeka Belajar Kampus Merdeka (MBKM) dengan durasi yang direncanakan selama tiga hingga enam bulan. Program ini diarahkan untuk memberikan pengalaman belajar langsung melalui keterlibatan mahasiswa dalam aktivitas profesional dan proyek yang relevan.",
      },
      {
        type: "paragraph",
        text: "Selain program magang reguler, kedua pihak juga membuka peluang pengembangan project-based internship, yaitu pendekatan pembelajaran yang melibatkan mahasiswa dalam pengerjaan proyek berdasarkan kebutuhan dan permasalahan nyata di dunia industri.",
      },
      {
        type: "paragraph",
        text: "Melalui pendekatan tersebut, mahasiswa berkesempatan untuk mempelajari proses bisnis, melakukan analisis permasalahan, mengembangkan alternatif solusi, serta memahami bagaimana suatu proyek dijalankan dalam lingkungan organisasi. Studi kasus yang relevan dengan proyek klien LeanCore Consulting juga berpotensi menjadi bagian dari pengalaman pembelajaran mahasiswa.",
      },
      {
        type: "paragraph",
        text: "Program ini diharapkan dapat membantu mahasiswa mengembangkan kemampuan analitis, pemecahan masalah, komunikasi, kerja sama tim, dan keterampilan profesional yang dibutuhkan dalam dunia kerja.",
      },
      {
        type: "heading",
        text: "Pengembangan Sertifikasi dan Kompetensi Profesional",
      },
      {
        type: "paragraph",
        text: "Selain pengembangan pengalaman praktis, kerja sama ini juga membuka peluang penyelenggaraan program sertifikasi profesional bagi mahasiswa, dosen, dan alumni Universitas Islam Kadiri.",
      },
      {
        type: "paragraph",
        text: "Program sertifikasi menjadi salah satu pendekatan untuk memperkuat kompetensi dan memberikan pengakuan terhadap pengetahuan serta keterampilan profesional. Melalui kolaborasi dengan LeanCore Consulting, pengembangan program sertifikasi dapat diarahkan pada bidang-bidang yang relevan dengan kebutuhan industri dan perkembangan profesi.",
      },
      {
        type: "paragraph",
        text: "Pengembangan kompetensi juga dapat dilakukan melalui berbagai kegiatan pembelajaran seperti workshop, training, seminar, dan program peningkatan keterampilan lainnya. Materi pembelajaran dapat mencakup business management, operational excellence, supply chain management, project management, business analysis, serta bidang profesional lainnya.",
      },
      {
        type: "heading",
        text: "Memperkuat Kolaborasi Akademik dan Pengembangan Pengetahuan",
      },
      {
        type: "paragraph",
        text: "Ruang lingkup kerja sama juga mencakup pengembangan kegiatan akademik melalui guest lecture, keterlibatan dosen praktisi, serta workshop yang menghadirkan pengalaman dan perspektif langsung dari dunia industri.",
      },
      {
        type: "paragraph",
        text: "Melalui keterlibatan praktisi LeanCore Consulting dalam kegiatan akademik, mahasiswa dapat memperoleh pemahaman yang lebih luas mengenai penerapan teori dalam praktik bisnis dan operasional. Di sisi lain, kolaborasi ini juga membuka kesempatan bagi tenaga pendidik untuk memperkaya proses pembelajaran melalui pertukaran pengalaman dengan praktisi industri.",
      },
      {
        type: "paragraph",
        text: "Selain kegiatan pembelajaran, kedua pihak juga memiliki peluang untuk mengembangkan riset industri dan kajian terapan. Pengembangan Consulting Lab atau Industry Lab menjadi salah satu gagasan kolaborasi yang dapat menghubungkan kegiatan akademik dengan kebutuhan penyelesaian permasalahan nyata di dunia bisnis dan industri.",
      },
      {
        type: "paragraph",
        text: "Melalui pendekatan tersebut, hasil pembelajaran dan penelitian diharapkan tidak hanya memberikan kontribusi akademis, tetapi juga memiliki relevansi terhadap peningkatan kinerja organisasi dan pengembangan praktik industri.",
      },
      {
        type: "heading",
        text: "Mendorong Kemitraan yang Berkelanjutan",
      },
      {
        type: "paragraph",
        text: "Kemitraan antara LeanCore Consulting dan Universitas Islam Kadiri menjadi langkah untuk membangun hubungan kolaboratif yang memberikan manfaat bagi kedua institusi. Berbagai peluang kegiatan dapat dikembangkan secara bertahap berdasarkan kebutuhan, kapasitas, dan kesepakatan bersama.",
      },
      {
        type: "paragraph",
        text: "Melalui sinergi ini, LeanCore Consulting berupaya memperluas kontribusi dalam pengembangan sumber daya manusia sekaligus membuka ruang keterlibatan dunia industri dalam kegiatan pendidikan. Sementara itu, kolaborasi dengan institusi pendidikan diharapkan dapat memperkuat hubungan antara pengetahuan akademis, pengalaman praktis, dan kebutuhan profesional.",
      },
      {
        type: "heading",
        text: "Bersama Mempersiapkan Sumber Daya Manusia yang Kompeten",
      },
      {
        type: "paragraph",
        text: "Terjalinnya kemitraan dengan Universitas Islam Kadiri merupakan bagian dari komitmen LeanCore Consulting dalam mendukung pengembangan kompetensi dan memperkuat hubungan antara dunia pendidikan dan industri.",
      },
      {
        type: "paragraph",
        text: "Melalui peluang program magang, sertifikasi profesional, workshop, training, kegiatan akademik, serta riset industri, kerja sama ini diharapkan dapat memberikan ruang pembelajaran yang lebih aplikatif dan relevan dengan kebutuhan dunia profesional.",
      },
      {
        type: "paragraph",
        text: "LeanCore Consulting menyambut baik kemitraan ini dan berharap kolaborasi bersama Universitas Islam Kadiri dapat terus berkembang melalui berbagai program yang produktif, inovatif, dan berkelanjutan. Dengan menghubungkan keahlian akademis dan pengalaman industri, kedua pihak berupaya memberikan kontribusi nyata bagi pengembangan sumber daya manusia dan peningkatan daya saing industri di Indonesia.",
      },
      {
        type: "quote",
        text: "Bridging Academic Knowledge and Industry Expertise to Develop Future-Ready Professionals.",
      },
    ],
  },
  {
    slug: "timotius-febry-christian-world-top-5-percent-scholar-2026",
    image: "/article/article8.jpg",
    category: "ACHIEVEMENTS & RECOGNITION",
    date: "December 2026",
    readTime: "4 min read",
    title:
      "Prof. Timotius Febry Christian Raih Pengakuan World Top 5% Scholar 2026",
    excerpt:
      "Prof. Timotius Febry Christian Wahyu Sutrisno meraih pengakuan World Top 5% Scholar 2026 dari ScholarlyIndex dalam bidang Business, Management and Decision Sciences. Pengakuan ini menempatkan profil akademiknya dalam kategori 5% teratas dunia pada bidang keilmuan tersebut berdasarkan ScholarlyIndex 2026 Official Edition.",
    author: "LeanCore Consulting",
    authorRole: "Corporate News",
    body: [
      {
        type: "paragraph",
        text: "Perkembangan ilmu pengetahuan dan penelitian akademik memiliki peran penting dalam mendorong inovasi, pengambilan keputusan, serta peningkatan kualitas praktik profesional di berbagai sektor industri. Kontribusi akademisi melalui publikasi ilmiah dan penelitian menjadi salah satu bagian penting dalam memperluas wawasan serta menghasilkan pengetahuan yang dapat memberikan dampak bagi masyarakat.",
      },
      {
        type: "paragraph",
        text: "Sebuah pencapaian membanggakan diraih oleh Prof. Timotius Febry Christian Wahyu Sutrisno melalui pengakuan internasional sebagai World Top 5% Scholar 2026 dalam bidang Business, Management and Decision Sciences. Pengakuan ini tercantum dalam ScholarlyIndex 2026 Official Edition yang diterbitkan oleh ScholarlyIndex melalui program Top1000 Scholar.",
      },
      {
        type: "image",
        src: "/top5scholar.jpeg",
        alt: "Sertifikat World Top 5% Scholar 2026 Prof. Timotius Febry Christian",
        caption:
          "Sertifikat pengakuan World Top 5% Scholar 2026 dari ScholarlyIndex dalam bidang Business, Management and Decision Sciences.",
      },
      {
        type: "heading",
        text: "Pengakuan dalam Kategori World Top 5% Scholar",
      },
      {
        type: "paragraph",
        text: "Berdasarkan sertifikat resmi yang diterbitkan pada 26 Desember 2026, profil akademik Prof. Timotius tercatat dalam kategori World Top 5% Scholar pada bidang Business, Management and Decision Sciences. Pengakuan tersebut merupakan bagian dari ScholarlyIndex 2026 Official Edition dengan periode pengukuran data hingga 31 Desember 2025.",
      },
      {
        type: "paragraph",
        text: "Dalam sertifikat tersebut, profil akademik beliau tercatat dengan afiliasi Universitas Ciputra. Pengakuan ini mencerminkan rekam jejak akademik yang terdokumentasi melalui sejumlah indikator publikasi dan dampak penelitian.",
      },
      {
        type: "heading",
        text: "Rekam Jejak Publikasi dan Dampak Penelitian",
      },
      {
        type: "paragraph",
        text: "Selain pengakuan dalam kategori World Top 5% Scholar, sertifikat ScholarlyIndex juga mencantumkan sejumlah indikator bibliometrik yang menggambarkan aktivitas publikasi dan dampak penelitian Prof. Timotius.",
      },
      {
        type: "paragraph",
        text: "Berdasarkan data yang tercantum dalam sertifikat, profil akademik beliau memiliki 164 Lifetime Citations, 67 Lifetime Works, Global H-Index sebesar 8, serta Self-Citation Rate sebesar 13,4%. Indikator-indikator tersebut menjadi bagian dari dokumentasi rekam jejak penelitian yang digunakan dalam pemeringkatan ScholarlyIndex.",
      },
      {
        type: "heading",
        text: "Menghubungkan Pengetahuan Akademik dengan Praktik Industri",
      },
      {
        type: "paragraph",
        text: "Bagi Prof. Timotius, pencapaian akademik tidak semata-mata berkaitan dengan peringkat, jumlah publikasi, maupun sitasi. Lebih dari itu, pengembangan ilmu pengetahuan memiliki nilai ketika mampu menghasilkan gagasan yang bermakna, menjembatani dunia akademik dengan kebutuhan industri, serta memberikan kontribusi bagi pengembangan generasi mendatang.",
      },
      {
        type: "paragraph",
        text: "Perspektif tersebut sejalan dengan pentingnya integrasi antara pendekatan akademik dan pengalaman praktis dalam menghadapi berbagai tantangan organisasi dan industri. Pengetahuan yang dikembangkan melalui penelitian dapat menjadi landasan dalam memahami permasalahan, mengevaluasi berbagai pendekatan, serta mendorong lahirnya solusi yang lebih terarah.",
      },
      {
        type: "paragraph",
        text: "Dalam konteks pengembangan profesional dan konsultasi bisnis, keterhubungan antara pengetahuan, pengalaman, dan inovasi menjadi aspek penting untuk mendukung peningkatan kompetensi serta kinerja organisasi secara berkelanjutan.",
      },
      {
        type: "heading",
        text: "Inspirasi untuk Terus Berkarya dan Berkontribusi",
      },
      {
        type: "paragraph",
        text: "Pencapaian ini menjadi salah satu tonggak penting dalam perjalanan akademik dan profesional Prof. Timotius. Pengakuan tersebut sekaligus menjadi motivasi untuk terus mengembangkan pengetahuan, mengeksplorasi berbagai peluang penelitian, serta memperluas kontribusi melalui kolaborasi antara dunia akademik dan industri.",
      },
      {
        type: "paragraph",
        text: "Bagi LeanCore Consulting, pencapaian ini menjadi pengingat akan pentingnya budaya pembelajaran, pengembangan kompetensi, dan inovasi dalam menghadirkan solusi yang relevan bagi kebutuhan organisasi dan industri. Integrasi antara wawasan akademik dan penerapan praktis merupakan salah satu pendekatan yang dapat mendukung terciptanya nilai tambah secara berkelanjutan.",
      },
      {
        type: "paragraph",
        text: "LeanCore Consulting menyampaikan apresiasi atas pencapaian Prof. Timotius Febry Christian Wahyu Sutrisno sebagai World Top 5% Scholar 2026. Semoga pengakuan ini menjadi dorongan untuk terus berkarya, mengembangkan ilmu pengetahuan, dan memberikan kontribusi yang semakin luas bagi masyarakat.",
      },
      {
        type: "quote",
        text: "From Indonesia, contributing to the world through knowledge and research.",
      },
    ],
  },
  {
    slug: "leancore-consulting-national-logistics-community-mou-2026",
    image: "/article/article5.jpg",
    category: "PARTNERSHIP & COLLABORATION",
    date: "December 2026",
    readTime: "4 min read",
    title:
      "LeanCore Consulting Jalin Kemitraan Strategis dengan National Logistics Community (NLC)",
    excerpt:
      "LeanCore Consulting resmi menjalin kemitraan strategis dengan National Logistics Community (NLC) melalui penandatanganan Nota Kesepahaman (MoU). Kerja sama ini bertujuan memperkuat ekosistem logistik dan supply chain di Indonesia melalui pengembangan kompetensi profesional, pertukaran pengetahuan, perluasan jejaring industri, serta penyelenggaraan berbagai program kolaboratif.",
    author: "LeanCore Consulting",
    authorRole: "Corporate News",
    body: [
      {
        type: "paragraph",
        text: "Industri logistik dan supply chain memiliki peran penting dalam mendukung pertumbuhan ekonomi serta konektivitas bisnis di Indonesia. Seiring dengan perkembangan kebutuhan industri, penguatan kompetensi sumber daya manusia, peningkatan kinerja operasional, dan kolaborasi antar-pemangku kepentingan menjadi aspek penting dalam mendorong kemajuan sektor ini.",
      },
      {
        type: "paragraph",
        text: "Sebagai bagian dari upaya tersebut, LeanCore Consulting (LCC) resmi menjalin kemitraan strategis dengan National Logistics Community (NLC) melalui penandatanganan Nota Kesepahaman (Memorandum of Understanding/MoU) tentang Kemitraan Strategis dalam Pengembangan Ekosistem Logistik dan Supply Chain Management.",
      },
      {
        type: "image",
        src: "/NLC.jpg",
        alt: "Foto bersama pada acara National Logistics Community",
        caption:
          "Dokumentasi bersama National Logistics Community (NLC) dalam rangkaian kegiatan 4th Anniversary NLC.",
      },
      {
        type: "heading",
        text: "Membangun Kemitraan Strategis untuk Pengembangan Industri",
      },
      {
        type: "paragraph",
        text: "Kemitraan ini mempertemukan jaringan industri dan komunitas yang dimiliki NLC dengan kompetensi profesional LeanCore Consulting dalam bidang konsultasi, pelatihan, sertifikasi profesional, serta pengembangan kinerja organisasi.",
      },
      {
        type: "paragraph",
        text: "National Logistics Community (NLC) merupakan asosiasi berbadan hukum yang mewadahi para pengusaha logistik dari berbagai wilayah di Indonesia, termasuk pelaku usaha mikro, kecil, dan menengah (UMKM) di bidang pengiriman, transportasi, dan distribusi. NLC memiliki tujuan untuk memperkuat kolaborasi, memberdayakan UMKM logistik, membangun jaringan rekanan lokal, serta mendorong integrasi ekosistem logistik Indonesia.",
      },
      {
        type: "paragraph",
        text: "Sementara itu, LeanCore Consulting yang beroperasi di bawah PT Operasi Unggul Indonesia memiliki kompetensi dalam bidang konsultasi, pelatihan, sertifikasi profesional, dan pengembangan kinerja organisasi, khususnya pada sektor logistik dan supply chain management.",
      },
      {
        type: "paragraph",
        text: "Melalui kemitraan ini, kedua organisasi berkomitmen untuk mengintegrasikan jejaring industri dan keahlian profesional melalui kolaborasi yang setara, saling melengkapi, dan berkelanjutan.",
      },
      {
        type: "heading",
        text: "Memperluas Pengembangan Kompetensi dan Pertukaran Pengetahuan",
      },
      {
        type: "paragraph",
        text: "Salah satu fokus utama kerja sama ini adalah pengembangan kompetensi profesional bagi para pelaku industri logistik dan supply chain. Kedua pihak akan mendorong berbagai program pengembangan kapasitas, seperti pelatihan, workshop, seminar, webinar, sertifikasi profesional, serta kegiatan pembelajaran lainnya.",
      },
      {
        type: "paragraph",
        text: "Dalam kolaborasi ini, LeanCore Consulting berkontribusi melalui pengembangan program pembelajaran dan peningkatan kompetensi yang disesuaikan dengan kebutuhan industri. Sementara itu, NLC berperan dalam memfasilitasi keterlibatan anggota komunitas serta para pemangku kepentingan industri yang relevan.",
      },
      {
        type: "paragraph",
        text: "Kerja sama ini juga membuka kesempatan bagi anggota aktif NLC untuk memperoleh manfaat khusus dalam mengakses program pengembangan kompetensi LeanCore Consulting, termasuk program pelatihan dan sertifikasi profesional tertentu. Besaran manfaat, periode berlaku, dan persyaratan keikutsertaan akan ditetapkan berdasarkan ketentuan program yang disepakati bersama.",
      },
      {
        type: "paragraph",
        text: "Selain itu, kedua pihak mendorong pertukaran pengetahuan dan pengalaman praktis melalui keterlibatan pengurus, anggota, tenaga ahli, serta praktisi sebagai pembicara, narasumber, panelis, maupun tenaga ahli dalam berbagai kegiatan kolaboratif.",
      },
      {
        type: "heading",
        text: "Memperkuat Jejaring Industri dan Peluang Kolaborasi",
      },
      {
        type: "paragraph",
        text: "Tidak hanya berfokus pada pengembangan kompetensi, kemitraan ini juga diarahkan untuk memperkuat jejaring profesional serta membuka peluang kolaborasi antara perusahaan logistik, komunitas bisnis, institusi, dan berbagai pemangku kepentingan lainnya.",
      },
      {
        type: "paragraph",
        text: "Melalui dukungan promosi timbal balik, penyelenggaraan kegiatan industri bersama, serta inisiatif networking profesional, kedua organisasi berupaya meningkatkan visibilitas sekaligus menciptakan peluang yang lebih luas untuk pertukaran pengetahuan dan pengembangan bisnis.",
      },
      {
        type: "paragraph",
        text: "Kolaborasi ini juga mencakup identifikasi kebutuhan industri, tantangan operasional, peluang inovasi, serta pertukaran praktik terbaik yang dapat mendukung peningkatan kinerja organisasi secara berkelanjutan.",
      },
      {
        type: "image",
        src: "/article/article5.jpg",
        alt: "Penandatanganan Nota Kesepahaman antara LeanCore Consulting dan National Logistics Community",
        caption:
          "Penandatanganan Nota Kesepahaman (MoU) antara LeanCore Consulting dan National Logistics Community sebagai bentuk komitmen kemitraan strategis.",
      },
      {
        type: "heading",
        text: "Kemitraan dengan Komitmen Jangka Panjang",
      },
      {
        type: "paragraph",
        text: "Nota Kesepahaman ini berlaku selama lima tahun sejak tanggal penandatanganan dan dapat diperpanjang berdasarkan kesepakatan tertulis kedua belah pihak. Dalam pelaksanaannya, kedua organisasi juga akan melakukan evaluasi secara berkala terhadap realisasi program kolaborasi, pengembangan kompetensi, dukungan promosi timbal balik, serta perluasan jejaring industri.",
      },
      {
        type: "paragraph",
        text: "Kerangka kerja sama jangka panjang ini mencerminkan komitmen bersama LeanCore Consulting dan NLC untuk membangun kemitraan yang berkelanjutan serta memberikan nilai tambah bagi komunitas dan industri logistik secara lebih luas.",
      },
      // {
      //   type: "table",
      //   headers: ["Informasi", "Keterangan"],
      //   rows: [
      //     [
      //       "Nama Kerja Sama",
      //       "Kemitraan Strategis LeanCore Consulting dan NLC",
      //     ],
      //     ["Pihak Pertama", "National Logistics Community (NLC)"],
      //     ["Pihak Kedua", "PT Operasi Unggul Indonesia (LeanCore Consulting)"],
      //     ["Perwakilan NLC", "Dr. Angga Purnama – Ketua Umum NLC"],
      //     [
      //       "Perwakilan LeanCore",
      //       "Timotius Febry Christian Wahyu Sutrisno – Direktur",
      //     ],
      //     ["Tanggal MoU", "10 Desember 2026"],
      //     ["Masa Berlaku", "5 Tahun"],
      //   ],
      // },
      {
        type: "heading",
        text: "Melangkah Bersama untuk Masa Depan Industri Logistik",
      },
      {
        type: "paragraph",
        text: "Terjalinnya kemitraan strategis antara LeanCore Consulting dan National Logistics Community menjadi salah satu langkah dalam memperkuat kompetensi profesional dan kolaborasi di dalam ekosistem logistik dan supply chain Indonesia.",
      },
      {
        type: "paragraph",
        text: "Dengan menggabungkan kekuatan jejaring industri dan keahlian profesional, kedua organisasi berkomitmen untuk menghadirkan program pengembangan yang relevan, memfasilitasi pertukaran pengetahuan, serta mendukung para profesional dan perusahaan logistik dalam menghadapi berbagai tantangan industri yang terus berkembang.",
      },
      {
        type: "paragraph",
        text: "LeanCore Consulting menyambut baik kemitraan ini dan berharap dapat terus berkolaborasi dengan NLC dalam menghadirkan berbagai inisiatif yang berdampak nyata bagi pengembangan sumber daya manusia, peningkatan kinerja organisasi, serta kemajuan industri logistik dan supply chain di Indonesia.",
      },
      {
        type: "quote",
        text: "Kolaborasi yang lebih kuat, kompetensi yang lebih baik, dan ekosistem logistik serta supply chain yang lebih kompetitif.",
      },
    ],
  },
  {
    slug: "leancore-consulting-universitas-trunojoyo-madura-kerja-sama-strategis-2026",
    image: "/article/article6.jpeg",
    category: "PARTNERSHIP & COLLABORATION",
    date: "December 2026",
    readTime: "4 min read",
    title:
      "LeanCore Consulting Jalin Kerja Sama Strategis dengan Universitas Trunojoyo Madura untuk Pengembangan Kompetensi Mahasiswa",
    excerpt:
      "LeanCore Consulting resmi menjalin kerja sama dengan Universitas Trunojoyo Madura (UTM) melalui penandatanganan Memorandum of Understanding (MoU) di kantor LeanCore Consulting. Kolaborasi ini membuka peluang pengembangan kompetensi mahasiswa melalui program magang, workshop, pelatihan profesional, serta berbagai kegiatan kolaboratif untuk memperkuat hubungan antara dunia pendidikan dan industri.",
    author: "LeanCore Consulting",
    authorRole: "Corporate News",
    body: [
      {
        type: "paragraph",
        text: "Kolaborasi antara dunia pendidikan dan industri memiliki peran penting dalam mempersiapkan sumber daya manusia yang kompeten dan siap menghadapi dinamika dunia kerja. Selain memperoleh pengetahuan akademis, mahasiswa juga membutuhkan kesempatan untuk mengembangkan keterampilan praktis, memahami proses bisnis, serta mendapatkan pengalaman langsung dalam lingkungan profesional.",
      },
      {
        type: "paragraph",
        text: "Sebagai bagian dari upaya mendukung pengembangan sumber daya manusia tersebut, LeanCore Consulting (LCC) resmi menjalin kerja sama dengan Universitas Trunojoyo Madura (UTM) melalui penandatanganan Memorandum of Understanding (MoU) yang dilaksanakan di kantor LeanCore Consulting.",
      },
      {
        type: "image",
        src: "/article/article6.jpeg",
        alt: "Penandatanganan MoU antara LeanCore Consulting dan Universitas Trunojoyo Madura",
        caption: "",
      },
      {
        type: "heading",
        text: "Membangun Sinergi antara Dunia Pendidikan dan Industri",
      },
      {
        type: "paragraph",
        text: "Kerja sama ini menjadi langkah awal dalam membangun hubungan kolaboratif antara LeanCore Consulting dan Universitas Trunojoyo Madura, khususnya dalam mendukung pengembangan kompetensi mahasiswa serta memperluas keterhubungan antara pembelajaran akademis dan kebutuhan dunia industri.",
      },
      {
        type: "paragraph",
        text: "Melalui kolaborasi ini, kedua pihak memiliki peluang untuk mengembangkan berbagai kegiatan yang tidak hanya berorientasi pada peningkatan pengetahuan, tetapi juga memberikan pengalaman praktis dan pemahaman mengenai tantangan serta kebutuhan di lingkungan kerja profesional.",
      },
      {
        type: "paragraph",
        text: "LeanCore Consulting merupakan perusahaan yang bergerak dalam bidang konsultasi, pelatihan, sertifikasi profesional, dan pengembangan kinerja organisasi. Dengan pengalaman dan kompetensi di berbagai bidang manajemen dan operasional, LeanCore Consulting memiliki ruang untuk berkontribusi dalam mendukung proses pembelajaran serta pengembangan keterampilan mahasiswa.",
      },
      {
        type: "paragraph",
        text: "Sementara itu, Universitas Trunojoyo Madura sebagai institusi pendidikan tinggi memiliki peran dalam mempersiapkan mahasiswa melalui pendidikan dan pengembangan kapasitas akademis. Sinergi antara kedua pihak diharapkan dapat menciptakan kesempatan pembelajaran yang lebih dekat dengan kebutuhan dan perkembangan dunia industri.",
      },
      {
        type: "heading",
        text: "Membuka Peluang Magang dan Pengalaman Kerja Profesional",
      },
      {
        type: "paragraph",
        text: "Salah satu bentuk kolaborasi yang menjadi perhatian dalam kerja sama ini adalah pengembangan program magang bagi mahasiswa. Program ini memberikan kesempatan bagi mahasiswa untuk mengenal lingkungan kerja profesional, memahami proses bisnis, serta mengembangkan keterampilan melalui keterlibatan dalam aktivitas dan proyek sesuai dengan kebutuhan organisasi.",
      },
      {
        type: "paragraph",
        text: "Sejalan dengan terjalinnya kerja sama tersebut, sejumlah mahasiswa Universitas Trunojoyo Madura juga telah menunjukkan minat dengan mendaftarkan diri untuk mengikuti program magang di LeanCore Consulting. Hal ini menjadi langkah awal yang positif dalam membuka kesempatan bagi mahasiswa untuk memperoleh pengalaman praktis sekaligus mengenal lebih dekat aktivitas profesional di lingkungan perusahaan.",
      },
      {
        type: "paragraph",
        text: "Melalui pengalaman magang, mahasiswa diharapkan dapat mengembangkan kemampuan komunikasi, kerja sama tim, pemecahan masalah, serta keterampilan profesional lainnya. Selain itu, mahasiswa juga dapat menghubungkan pengetahuan yang diperoleh selama perkuliahan dengan penerapannya dalam aktivitas bisnis dan operasional perusahaan.",
      },
      {
        type: "heading",
        text: "Kolaborasi Workshop dan Pengembangan Kompetensi",
      },
      {
        type: "paragraph",
        text: "Selain membuka peluang magang, kerja sama ini juga memberikan ruang untuk penyelenggaraan berbagai kegiatan pengembangan kompetensi, seperti workshop, training, seminar, dan program pembelajaran profesional lainnya.",
      },
      {
        type: "paragraph",
        text: "Kegiatan tersebut dapat dirancang untuk memberikan wawasan dan keterampilan praktis yang relevan dengan kebutuhan mahasiswa maupun perkembangan dunia industri. Beberapa bidang yang berpotensi dikembangkan melalui kolaborasi ini meliputi manajemen bisnis, operational excellence, supply chain management, project management, business analysis, serta kompetensi profesional lainnya.",
      },
      {
        type: "paragraph",
        text: "Melalui keterlibatan praktisi dan tenaga profesional, mahasiswa juga berkesempatan memperoleh perspektif yang lebih luas mengenai penerapan konsep dan teori dalam aktivitas bisnis sehari-hari. Dengan demikian, proses pembelajaran dapat menjadi lebih aplikatif dan memberikan gambaran nyata mengenai kebutuhan kompetensi di dunia kerja.",
      },
      {
        type: "heading",
        text: "Mendorong Kolaborasi Akademik dan Profesional yang Berkelanjutan",
      },
      {
        type: "paragraph",
        text: "Kemitraan antara LeanCore Consulting dan Universitas Trunojoyo Madura diharapkan dapat berkembang melalui berbagai inisiatif yang memberikan manfaat bagi kedua pihak. Tidak hanya terbatas pada program magang dan pelatihan, kerja sama ini juga membuka peluang untuk pengembangan kegiatan akademik-profesional, pertukaran pengetahuan, keterlibatan praktisi dalam kegiatan pembelajaran, serta berbagai bentuk kolaborasi lainnya.",
      },
      {
        type: "paragraph",
        text: "Kolaborasi antara institusi pendidikan dan dunia industri menjadi salah satu pendekatan penting dalam menciptakan sumber daya manusia yang tidak hanya memiliki landasan pengetahuan yang kuat, tetapi juga mampu menerapkan kompetensinya dalam menghadapi tantangan profesional.",
      },
      {
        type: "heading",
        text: "Mempersiapkan Generasi Profesional yang Kompeten",
      },
      {
        type: "paragraph",
        text: "Terjalinnya kerja sama dengan Universitas Trunojoyo Madura menjadi salah satu langkah LeanCore Consulting dalam memperluas kolaborasi dengan institusi pendidikan serta mendukung terciptanya hubungan yang lebih erat antara dunia akademis dan industri.",
      },
      {
        type: "paragraph",
        text: "Melalui kesempatan magang, workshop, training, dan berbagai program pengembangan kompetensi, mahasiswa diharapkan dapat memperoleh pengalaman dan keterampilan yang menjadi bekal dalam menghadapi tantangan dunia kerja yang semakin dinamis.",
      },
      {
        type: "paragraph",
        text: "LeanCore Consulting menyambut baik terjalinnya kerja sama ini dan berharap kemitraan bersama Universitas Trunojoyo Madura dapat terus berkembang menjadi kolaborasi yang produktif, berkelanjutan, serta memberikan kontribusi nyata bagi pengembangan kompetensi mahasiswa dan peningkatan kualitas sumber daya manusia di Indonesia.",
      },
      {
        type: "quote",
        text: "Bridging Education and Industry Through Collaboration, Experience, and Professional Development.",
      },
    ],
  },

  {
    slug: "leancore-consulting-universitas-universal-batam-mou-2026",
    image: "/article/article7.jpg",
    category: "PARTNERSHIP & COLLABORATION",
    date: "December 2026",
    readTime: "3 min read",
    title:
      "LeanCore Consulting Jalin Kemitraan Strategis dengan Universitas Universal Batam",
    excerpt:
      "LeanCore Consulting resmi menjalin kerja sama strategis dengan Universitas Universal (UVers), Batam, melalui penandatanganan Memorandum of Understanding (MoU). Kemitraan ini membuka peluang kolaborasi antara dunia pendidikan dan industri melalui pengembangan kompetensi, workshop, training, seminar, serta berbagai kegiatan berbagi pengetahuan dan pengalaman profesional.",
    author: "LeanCore Consulting",
    authorRole: "Corporate News",
    body: [
      {
        type: "paragraph",
        text: "Kolaborasi antara institusi pendidikan dan dunia industri memiliki peran penting dalam mendukung pengembangan sumber daya manusia yang kompeten dan adaptif terhadap perubahan. Keterhubungan antara pengetahuan akademis dan praktik profesional dapat membuka ruang pembelajaran yang lebih luas serta memberikan wawasan mengenai kebutuhan dan perkembangan dunia kerja.",
      },
      {
        type: "paragraph",
        text: "Sebagai bagian dari upaya memperluas jejaring kolaborasi tersebut, LeanCore Consulting (LCC) resmi menjalin kemitraan strategis dengan Universitas Universal (UVers), Batam, melalui penandatanganan Memorandum of Understanding (MoU). Kerja sama ini menjadi langkah awal dalam membangun hubungan kolaboratif antara kedua institusi untuk mendukung pengembangan kompetensi dan pertukaran pengetahuan.",
      },
      {
        type: "image",
        src: "/article/article7.jpg",
        alt: "Universitas Universal Batam",
        caption: "",
      },
      {
        type: "heading",
        text: "Membangun Sinergi antara Akademisi dan Praktisi Industri",
      },
      {
        type: "paragraph",
        text: "Kemitraan antara LeanCore Consulting dan Universitas Universal menjadi salah satu bentuk upaya untuk memperkuat hubungan antara dunia akademis dan industri. Melalui kerja sama ini, kedua pihak memiliki kesempatan untuk saling berbagi pengetahuan, pengalaman, serta keahlian dalam mendukung pengembangan sumber daya manusia.",
      },
      {
        type: "paragraph",
        text: "LeanCore Consulting merupakan perusahaan yang bergerak dalam bidang konsultasi, pelatihan, sertifikasi profesional, dan pengembangan kinerja organisasi. Dengan kompetensi di bidang manajemen, operasional, bisnis, dan supply chain management, LeanCore Consulting memiliki pengalaman praktis yang dapat menjadi bagian dari berbagai kegiatan kolaboratif bersama institusi pendidikan.",
      },
      {
        type: "paragraph",
        text: "Sementara itu, Universitas Universal sebagai institusi pendidikan tinggi di Batam menjadi mitra dalam membuka ruang kolaborasi yang menghubungkan lingkungan akademis dengan kebutuhan dan perkembangan dunia industri.",
      },
      {
        type: "heading",
        text: "Membuka Peluang Pengembangan Kompetensi dan Pembelajaran Profesional",
      },
      {
        type: "paragraph",
        text: "Salah satu peluang kerja sama yang dapat dikembangkan adalah penyelenggaraan berbagai program peningkatan kompetensi, seperti workshop, training, seminar, webinar, dan kegiatan pembelajaran profesional lainnya.",
      },
      {
        type: "paragraph",
        text: "Berbagai kegiatan tersebut dapat dirancang untuk memberikan wawasan dan keterampilan praktis yang relevan dengan kebutuhan mahasiswa, tenaga pendidik, maupun pemangku kepentingan lainnya. Bidang pengembangan yang berpotensi menjadi bagian dari kolaborasi ini antara lain business management, operational excellence, supply chain management, project management, business analysis, serta pengembangan kompetensi profesional lainnya.",
      },
      {
        type: "paragraph",
        text: "Melalui keterlibatan praktisi dan tenaga ahli dari LeanCore Consulting, kegiatan kolaboratif diharapkan dapat memberikan perspektif yang lebih luas mengenai penerapan konsep manajemen dan bisnis dalam lingkungan profesional. Dengan demikian, pengetahuan akademis dapat diperkaya melalui pengalaman dan praktik yang relevan dengan kebutuhan industri.",
      },
      {
        type: "heading",
        text: "Memperluas Ruang Kolaborasi dan Pertukaran Pengetahuan",
      },
      {
        type: "paragraph",
        text: "Selain pengembangan kompetensi, kemitraan ini juga membuka peluang untuk berbagai bentuk kolaborasi lainnya, termasuk kegiatan akademik-profesional, diskusi industri, pertukaran pengetahuan, serta keterlibatan praktisi dalam kegiatan pembelajaran.",
      },
      {
        type: "paragraph",
        text: "Kolaborasi tersebut diharapkan dapat menjadi sarana untuk mempertemukan perspektif akademisi dan praktisi dalam memahami berbagai tantangan serta perkembangan dunia bisnis dan industri. Melalui interaksi dan pertukaran pengalaman, kedua pihak memiliki kesempatan untuk mengembangkan kegiatan yang relevan dan memberikan manfaat bersama.",
      },
      {
        type: "heading",
        text: "Membangun Kemitraan yang Berkelanjutan",
      },
      {
        type: "paragraph",
        text: "Terjalinnya kerja sama antara LeanCore Consulting dan Universitas Universal menjadi langkah awal dalam membangun hubungan kelembagaan yang saling mendukung. Melalui komunikasi dan koordinasi antara kedua pihak, berbagai peluang kolaborasi dapat terus diidentifikasi dan dikembangkan sesuai dengan kebutuhan serta kapasitas masing-masing institusi.",
      },
      {
        type: "paragraph",
        text: "Kemitraan ini juga menjadi kesempatan untuk memperluas keterlibatan LeanCore Consulting dalam lingkungan akademis sekaligus mendukung institusi pendidikan dalam memperoleh perspektif praktis dari dunia industri. Sinergi tersebut diharapkan dapat menciptakan kegiatan yang tidak hanya memberikan nilai tambah bagi mahasiswa, tetapi juga memperkuat hubungan profesional antara kedua institusi.",
      },
      {
        type: "heading",
        text: "Melangkah Bersama dalam Pengembangan Sumber Daya Manusia",
      },
      {
        type: "paragraph",
        text: "Kerja sama dengan Universitas Universal Batam mencerminkan pentingnya sinergi antara dunia pendidikan dan industri dalam menghadapi kebutuhan kompetensi yang terus berkembang. Melalui berbagai peluang kolaborasi yang dapat dikembangkan, kedua institusi diharapkan mampu menciptakan kegiatan yang mendukung peningkatan pengetahuan, keterampilan, dan kesiapan sumber daya manusia.",
      },
      {
        type: "paragraph",
        text: "LeanCore Consulting menyambut baik terjalinnya kemitraan ini sebagai bagian dari komitmen perusahaan untuk memperluas kolaborasi dengan institusi pendidikan dan berkontribusi dalam pengembangan kompetensi profesional.",
      },
      {
        type: "paragraph",
        text: "Ke depan, LeanCore Consulting berharap kemitraan bersama Universitas Universal dapat terus berkembang melalui berbagai program yang produktif dan berkelanjutan, sekaligus memberikan kontribusi positif bagi dunia pendidikan dan industri.",
      },
      {
        type: "quote",
        text: "Strengthening Education and Industry Collaboration Through Knowledge, Expertise, and Professional Development.",
      },
    ],
  },

  {
    slug: "prof-timotius-febry-christian-nominasi-logisym-awards-2026",
    image: "/article/article4.png",
    category: "ACHIEVEMENTS & RECOGNITION",
    date: "November 2026",
    readTime: "4 min read",
    title:
      "Prof. Dr. Timotius Febry Christian Masuk Nominasi Innovation Leader of the Year LogiSYM Awards Indonesia 2026",
    excerpt:
      "Prof. Dr. Timotius Febry Christian dari LeanCore Consulting masuk dalam daftar nominasi Innovation Leader of the Year pada LogiSYM Awards Indonesia 2026, sebuah ajang penghargaan yang mengapresiasi kontribusi individu dan perusahaan terhadap perkembangan industri logistik dan supply chain di Indonesia.",
    author: "LeanCore Consulting",
    authorRole: "Corporate News",
    body: [
      {
        type: "paragraph",
        text: "Industri logistik dan supply chain terus mengalami perkembangan seiring dengan perubahan kebutuhan bisnis, kemajuan teknologi, serta meningkatnya tuntutan efisiensi operasional. Dalam perkembangannya, inovasi dan kepemimpinan menjadi dua aspek penting yang turut mendorong transformasi industri.",
      },
      {
        type: "paragraph",
        text: "Sebagai bagian dari upaya mengapresiasi kontribusi para pelaku industri, LogiSYM bersama BSC (The Supply Chain Community) menyelenggarakan LogiSYM Awards Indonesia 2026. Ajang ini memberikan pengakuan kepada individu dan perusahaan yang menunjukkan keunggulan serta kontribusi terhadap perkembangan industri logistik dan rantai pasok di Indonesia.",
      },

      {
        type: "heading",
        text: "Mengenal LogiSYM dan LogiSYM Awards Indonesia 2026",
      },
      {
        type: "paragraph",
        text: "LogiSYM merupakan platform yang berfokus pada komunitas supply chain di Asia melalui publikasi, simposium, dan berbagai kegiatan industri. Platform ini menjadi wadah untuk mempertemukan para profesional, pemimpin industri, serta pihak-pihak yang memiliki perhatian terhadap perkembangan manajemen rantai pasok.",
      },
      {
        type: "paragraph",
        text: "Dalam penyelenggaraan LogiSYM Awards Indonesia 2026, LogiSYM bekerja sama dengan BSC (The Supply Chain Community) untuk memberikan apresiasi kepada individu maupun perusahaan yang telah menunjukkan keunggulan dalam industri logistik, transportasi, dan supply chain.",
      },
      {
        type: "paragraph",
        text: "Penghargaan ini mencakup beberapa kelompok kategori, yaitu Corporate Awards, Leadership Awards, dan Women Breaking Barriers. Setiap kategori memiliki fokus penilaian yang berbeda sesuai dengan kontribusi dan bidang yang diapresiasi.",
      },
      {
        type: "paragraph",
        text: "Salah satu kategori dalam kelompok Leadership Awards adalah Innovation Leader of the Year, yang memberikan perhatian pada peran individu dalam memperkenalkan dan mengimplementasikan pendekatan inovatif di bidang logistik dan supply chain management.",
      },
      {
        type: "heading",
        text: "Prof. Dr. Timotius Febry Christian Masuk Nominasi",
      },
      {
        type: "paragraph",
        text: "LeanCore Consulting turut mendapat perhatian dalam ajang tersebut melalui masuknya Prof. Dr. Timotius Febry Christian, S.T., S.E., S.H., M.M., M.T., CSCA, CDS, dalam daftar nominasi kategori Innovation Leader of the Year.",
      },
      {
        type: "image",
        src: "/nominee.jpeg",
        alt: "Daftar nominasi Innovation Leader of the Year LogiSYM Awards Indonesia 2026",
        caption:
          "Daftar nominasi kategori Innovation Leader of the Year pada LogiSYM Awards Indonesia 2026.",
      },
      {
        type: "paragraph",
        text: "Prof. Dr. Timotius Febry Christian menjadi salah satu dari enam kandidat yang tercantum dalam kategori tersebut. Daftar nominasi ini mempertemukan individu dari berbagai perusahaan dan organisasi yang bergerak dalam ekosistem logistik dan supply chain.",
      },
      {
        type: "paragraph",
        text: "Masuknya nama Prof. Dr. Timotius Febry Christian dalam daftar nominasi menjadi bentuk pengakuan atas keterwakilan LeanCore Consulting dalam ajang apresiasi industri tersebut. Status ini merupakan nominasi, bukan pengumuman sebagai penerima penghargaan.",
      },

      {
        type: "heading",
        text: "Mengenal Kategori Innovation Leader of the Year",
      },
      {
        type: "paragraph",
        text: "Innovation Leader of the Year merupakan kategori yang ditujukan untuk individu yang menunjukkan kepemimpinan dalam memperkenalkan dan menerapkan pendekatan inovatif di bidang logistik dan manajemen rantai pasok.",
      },
      {
        type: "paragraph",
        text: "Dalam kriteria penilaiannya, LogiSYM memberikan perhatian pada implementasi inovasi yang telah melampaui tahap gagasan atau eksperimen dan mampu menghasilkan dampak bisnis yang terukur.",
      },
      {
        type: "paragraph",
        text: "Beberapa bidang inovasi yang termasuk dalam cakupan penilaian antara lain:",
      },
      {
        type: "list",
        items: [
          "Artificial Intelligence (AI)",
          "Automation dan Robotics",
          "Data Analytics",
          "Digital Platforms",
          "Internet of Things (IoT)",
          "New Operating Models",
          "Inovasi dalam transportation, warehousing, dan supply chain management",
        ],
      },
      {
        type: "paragraph",
        text: "Selain aspek teknologi, kategori ini juga memperhatikan kemampuan seorang pemimpin dalam menghadapi tantangan implementasi, mengatasi hambatan organisasi, serta mendorong penerapan cara kerja baru secara berkelanjutan.",
      },
      {
        type: "quote",
        text: "Inovasi tidak hanya dilihat dari gagasan atau teknologi yang diperkenalkan, tetapi juga dari keberhasilan implementasi dan hasil nyata yang dihasilkan bagi bisnis.",
      },

      { type: "heading", text: "Bagaimana Proses Penilaian Dilakukan?" },
      {
        type: "paragraph",
        text: "LogiSYM Awards Indonesia 2026 menggunakan panel penilai independen yang terdiri dari para pemimpin industri, akademisi, pembuat kebijakan, dan pakar dari tingkat nasional maupun internasional.",
      },
      {
        type: "paragraph",
        text: "Dalam proses penilaian, setiap kategori memiliki kriteria yang disesuaikan dengan tujuan penghargaan. Khusus untuk Innovation Leader of the Year, perhatian diberikan pada bukti implementasi inovasi dan hasil bisnis yang dapat diukur.",
      },
      {
        type: "paragraph",
        text: "Pendekatan tersebut menunjukkan bahwa penilaian tidak hanya berfokus pada konsep inovasi, tetapi juga mempertimbangkan bagaimana inovasi diterapkan dan memberikan kontribusi terhadap peningkatan kinerja organisasi maupun industri.",
      },

      { type: "heading", text: "Jadwal LogiSYM Awards Indonesia 2026" },
      {
        type: "paragraph",
        text: "Puncak penyelenggaraan LogiSYM Awards Indonesia 2026 dijadwalkan berlangsung pada 27 November 2026 di Nusantara International Convention & Exhibition (NICE), PIK 2.",
      },
      {
        type: "paragraph",
        text: "Pengumuman pemenang akan dilakukan dalam rangkaian acara gala pada hari terakhir penyelenggaraan. Dengan demikian, seluruh kandidat yang masuk dalam daftar nominasi masih berada dalam tahap menunggu hasil akhir penilaian.",
      },
      {
        type: "table",
        headers: ["Informasi", "Keterangan"],
        rows: [
          ["Nama Acara", "LogiSYM Awards Indonesia 2026"],
          ["Penyelenggara", "LogiSYM bersama BSC Community"],
          ["Kategori", "Innovation Leader of the Year"],
          ["Nominee", "Prof. Dr. Timotius Febry Christian"],
          ["Tanggal Penghargaan", "27 November 2026"],
          ["Lokasi", "NICE, PIK 2"],
        ],
      },

      {
        type: "heading",
        text: "Nominasi sebagai Apresiasi dan Momentum ke Depan",
      },
      {
        type: "paragraph",
        text: "Masuknya Prof. Dr. Timotius Febry Christian dalam nominasi Innovation Leader of the Year menjadi bagian dari keterlibatan LeanCore Consulting dalam ekosistem industri logistik dan supply chain. Nominasi ini juga menjadi kesempatan untuk memperkenalkan peran kepemimpinan dan inovasi sebagai aspek penting dalam perkembangan industri.",
      },
      {
        type: "paragraph",
        text: "Di tengah perubahan kebutuhan bisnis dan perkembangan teknologi, industri logistik membutuhkan pendekatan yang mampu menjawab tantangan operasional sekaligus mendukung peningkatan kinerja. Oleh karena itu, inovasi yang dapat diterapkan dan memberikan hasil terukur menjadi salah satu aspek yang terus mendapat perhatian.",
      },
      {
        type: "paragraph",
        text: "LeanCore Consulting memandang nominasi ini sebagai sebuah apresiasi sekaligus momentum untuk terus mengikuti perkembangan inovasi dan transformasi dalam dunia bisnis, logistik, dan supply chain.",
      },

      { type: "heading", text: "Kesimpulan" },
      {
        type: "paragraph",
        text: "Nominasi Prof. Dr. Timotius Febry Christian dalam kategori Innovation Leader of the Year pada LogiSYM Awards Indonesia 2026 menjadi kabar positif bagi LeanCore Consulting. Ajang ini memberikan ruang apresiasi bagi individu yang dinilai memiliki kontribusi dalam mendorong inovasi di industri logistik dan supply chain.",
      },
      {
        type: "paragraph",
        text: "Terlepas dari hasil akhir penghargaan, masuknya nama beliau dalam daftar nominasi merupakan bagian dari momentum untuk terus mendorong perhatian terhadap kepemimpinan, inovasi, dan pengembangan industri.",
      },
      {
        type: "quote",
        text: "Selamat kepada Prof. Dr. Timotius Febry Christian atas nominasi Innovation Leader of the Year pada LogiSYM Awards Indonesia 2026.",
      },
    ],
  },
  {
    slug: "total-quality-management-tqm",
    image: "/article/article1.png",
    category: "QUALITY MANAGEMENT",
    date: "August 2026",
    readTime: "12 min read",
    title:
      "Total Quality Management (TQM): Pengertian, Prinsip, Tujuan, Manfaat, dan Contoh Penerapan",
    excerpt:
      "Total Quality Management (TQM) adalah pendekatan manajemen yang menempatkan kualitas sebagai tanggung jawab seluruh organisasi, bukan hanya bagian Quality Control atau Quality Assurance. TQM bertujuan membangun budaya perbaikan berkelanjutan dengan melibatkan manajemen, karyawan, proses, pemasok, hingga pelanggan.",
    author: "Timotius Febry",
    authorRole: "Quality Management & Operational Excellence Specialist",
    body: [
      {
        type: "paragraph",
        text: "Dalam lingkungan bisnis yang semakin kompetitif, kualitas tidak lagi hanya berkaitan dengan produk yang bebas cacat. Kualitas juga mencakup konsistensi proses, kecepatan pelayanan, ketepatan pengiriman, efisiensi biaya, pengalaman pelanggan, dan kemampuan perusahaan untuk terus melakukan perbaikan.",
      },
      {
        type: "paragraph",
        text: "Karena itu, penerapan Total Quality Management (TQM) menjadi salah satu pendekatan penting bagi perusahaan yang ingin membangun operational excellence dan meningkatkan daya saing secara berkelanjutan.",
      },
      {
        type: "paragraph",
        text: "Penelitian pada perusahaan dan UKM di Indonesia juga menunjukkan bahwa TQM tidak hanya berkaitan dengan kualitas produk, tetapi memiliki hubungan dengan operational performance dan organizational performance. Sutrisno (2019), misalnya, menunjukkan bahwa elemen soft dan hard TQM berpengaruh terhadap operational performance, sementara operational performance berhubungan dengan pencapaian organizational performance.",
      },

      { type: "heading", text: "Apa Itu Total Quality Management (TQM)?" },
      {
        type: "paragraph",
        text: "Total Quality Management (TQM) adalah pendekatan manajemen menyeluruh yang mengintegrasikan kualitas ke dalam seluruh aktivitas organisasi melalui keterlibatan seluruh anggota organisasi, fokus pada pelanggan, pengendalian proses, pengambilan keputusan berbasis data, dan perbaikan berkelanjutan.",
      },
      {
        type: "paragraph",
        text: 'Kata "Total" dalam TQM memiliki arti penting. Kualitas bukan hanya tanggung jawab departemen Quality, tetapi menjadi tanggung jawab:',
      },
      {
        type: "list",
        items: [
          "Top management",
          "Supervisor",
          "Operator",
          "Sales",
          "Procurement",
          "Production",
          "Warehouse",
          "Logistics",
          "Finance",
          "Human Resources",
          "Supplier",
          "hingga pihak lain yang memengaruhi pengalaman pelanggan",
        ],
      },
      {
        type: "paragraph",
        text: "Dengan demikian, TQM bukan sekadar program untuk mengurangi defect. TQM merupakan filosofi manajemen untuk membangun organisasi yang secara konsisten mampu menghasilkan value bagi pelanggan melalui proses yang terkendali dan terus diperbaiki.",
      },
      {
        type: "paragraph",
        text: "Dalam konteks UKM dan perusahaan yang sedang berkembang, penerapan TQM juga dapat dikombinasikan dengan orientasi kewirausahaan. Sutrisno et al. (2019) menunjukkan bahwa TQM dan entrepreneurial orientation dapat dipandang sebagai strategi yang berkaitan dengan pengembangan kinerja bisnis pada konteks MSMEs.",
      },

      { type: "heading", text: "Mengapa TQM Penting bagi Perusahaan?" },
      {
        type: "paragraph",
        text: "Perusahaan sering kali menganggap masalah kualitas hanya terlihat ketika terjadi produk cacat atau komplain pelanggan. Padahal, masalah kualitas dapat muncul jauh sebelum produk sampai kepada pelanggan. Contohnya:",
      },
      {
        type: "quote",
        text: "Supplier terlambat → material terlambat → produksi tertunda → overtime meningkat → delivery terlambat → customer complaint meningkat.",
      },
      {
        type: "paragraph",
        text: "Dalam kasus tersebut, masalah yang terlihat di pelanggan adalah keterlambatan pengiriman. Namun akar masalahnya mungkin berasal dari:",
      },
      {
        type: "list",
        items: [
          "Supplier management",
          "Purchasing process",
          "Inventory planning",
          "Production planning",
          "Koordinasi antar-departemen",
        ],
      },
      {
        type: "paragraph",
        text: "TQM membantu perusahaan melihat kualitas sebagai sistem yang terintegrasi, bukan sebagai aktivitas inspeksi pada akhir proses. Penelitian Sutrisno (2019) pada 136 perusahaan produksi makanan skala UKM di Jawa Timur memperlihatkan pentingnya melihat TQM secara lebih luas melalui aspek soft dan hard TQM serta kaitannya dengan operational performance dan organizational performance.",
      },

      { type: "heading", text: "Prinsip-Prinsip Total Quality Management" },
      {
        type: "paragraph",
        text: "Walaupun terdapat berbagai pendekatan dalam menjelaskan TQM, terdapat beberapa prinsip utama yang menjadi fondasi penerapannya.",
      },

      { type: "heading", text: "1. Customer Focus" },
      {
        type: "paragraph",
        text: "Prinsip pertama TQM adalah customer focus. Kualitas pada akhirnya ditentukan oleh kemampuan perusahaan memenuhi kebutuhan dan ekspektasi pelanggan. Customer focus bukan hanya berarti meningkatkan kepuasan pelanggan, tetapi memahami apa yang benar-benar dianggap bernilai oleh pelanggan. Perusahaan perlu memahami:",
      },
      {
        type: "list",
        items: [
          "Apa kebutuhan pelanggan?",
          "Apa yang dianggap penting?",
          "Apa yang menyebabkan customer complaint?",
          "Apa yang menyebabkan pelanggan berpindah ke kompetitor?",
          "Seberapa konsisten perusahaan memenuhi kebutuhan tersebut?",
        ],
      },
      {
        type: "paragraph",
        text: "Karena itu, voice of customer perlu diterjemahkan menjadi persyaratan proses dan indikator kinerja. Contohnya:",
      },
      {
        type: "quote",
        text: "Customer Requirement → Critical to Quality (CTQ) → Process Requirement → KPI",
      },
      {
        type: "paragraph",
        text: "Dengan pendekatan ini, perusahaan dapat menghubungkan kebutuhan pelanggan dengan aktivitas operasional.",
      },

      { type: "heading", text: "2. Leadership Commitment" },
      {
        type: "paragraph",
        text: "TQM tidak akan berjalan jika hanya menjadi program departemen Quality. Manajemen puncak harus menunjukkan komitmen terhadap kualitas melalui:",
      },
      {
        type: "list",
        items: [
          "Quality objectives",
          "Resource allocation",
          "Performance monitoring",
          "Problem-solving",
          "Employee development",
          "Continuous improvement",
        ],
      },
      {
        type: "paragraph",
        text: "Leadership juga harus memastikan bahwa target kualitas tidak bertentangan dengan target produktivitas, biaya, atau kecepatan.",
      },
      {
        type: "paragraph",
        text: "Penelitian Sutrisno dan Ardyan (2020) menunjukkan bahwa leadership dan continuous improvement merupakan dimensi penting dalam praktik TQM yang berhubungan dengan organizational performance pada perusahaan makanan. Temuan ini memperkuat gagasan bahwa TQM tidak cukup dibangun melalui prosedur teknis. Peran leadership diperlukan untuk memastikan kualitas menjadi bagian dari sistem manajemen organisasi.",
      },

      { type: "heading", text: "3. Employee Involvement" },
      {
        type: "paragraph",
        text: "Karyawan adalah pihak yang paling dekat dengan proses operasional. Karena itu, mereka sering menjadi pihak pertama yang mengetahui:",
      },
      {
        type: "list",
        items: [
          "Adanya process deviation",
          "Bottleneck",
          "Waste",
          "Defect",
          "Customer complaint",
          "Maupun potensi improvement",
        ],
      },
      {
        type: "paragraph",
        text: "Dalam TQM, karyawan tidak hanya diposisikan sebagai pelaksana instruksi, tetapi juga sebagai problem solver dan improvement agent. Implementasinya dapat dilakukan melalui:",
      },
      {
        type: "list",
        items: [
          "Quality Circle",
          "Suggestion system",
          "Kaizen",
          "Cross-functional improvement team",
          "Problem-solving team",
          "Employee empowerment",
        ],
      },
      {
        type: "paragraph",
        text: "Konsep ini menjadi semakin penting dalam pendekatan soft TQM, yang menekankan aspek manusia, leadership, employee involvement, organizational culture, dan customer orientation.",
      },

      { type: "heading", text: "4. Process Approach" },
      {
        type: "paragraph",
        text: "TQM memandang organisasi sebagai kumpulan proses yang saling terhubung. Misalnya dalam perusahaan manufaktur:",
      },
      {
        type: "quote",
        text: "Supplier → Procurement → Warehouse → Production → Quality → Delivery → Customer",
      },
      {
        type: "paragraph",
        text: "Masalah kualitas pada satu proses dapat menghasilkan masalah pada proses berikutnya. Oleh karena itu, perusahaan tidak cukup hanya mengukur output. Perusahaan perlu memahami hubungan:",
      },
      {
        type: "quote",
        text: "Input → Process → Output → Customer Value",
      },
      {
        type: "paragraph",
        text: "Pendekatan ini membantu perusahaan berpindah dari inspection-based quality menuju process-based quality management.",
      },

      { type: "heading", text: "5. Continuous Improvement" },
      {
        type: "paragraph",
        text: "Kualitas tidak dapat dianggap sebagai kondisi yang sudah selesai. Perusahaan harus terus mencari peluang untuk:",
      },
      {
        type: "list",
        items: [
          "Mengurangi defect",
          "Mengurangi waste",
          "Mempercepat proses",
          "Meningkatkan reliability",
          "Mengurangi cost",
          "Meningkatkan customer experience",
        ],
      },
      {
        type: "paragraph",
        text: "Salah satu pendekatan yang banyak digunakan adalah PDCA (Plan-Do-Check-Act).",
      },
      {
        type: "list",
        items: [
          "Plan → Identifikasi masalah dan tentukan rencana perbaikan.",
          "Do → Implementasikan solusi dalam skala yang terkendali.",
          "Check → Evaluasi hasil menggunakan data.",
          "Act → Jika efektif, standarkan dan kembangkan perbaikan tersebut.",
        ],
      },
      {
        type: "paragraph",
        text: "Siklus tersebut kemudian diulang kembali untuk menemukan peluang improvement berikutnya. Continuous improvement bukan sekadar aktivitas tambahan. Dalam penelitian Sutrisno dan Ardyan (2020), continuous improvement menjadi salah satu dimensi TQM yang berperan penting dalam pencapaian organizational performance.",
      },

      { type: "heading", text: "6. Data-Driven Decision Making" },
      {
        type: "paragraph",
        text: "TQM membutuhkan keputusan berdasarkan fakta dan data, bukan hanya intuisi. Perusahaan perlu menggunakan data seperti:",
      },
      {
        type: "list",
        items: [
          "Defect rate",
          "Customer complaint",
          "On-time delivery",
          "Rework",
          "Scrap",
          "Process cycle time",
          "Supplier performance",
          "Cost of poor quality",
          "Customer satisfaction",
        ],
      },
      {
        type: "paragraph",
        text: "Contohnya, jika tingkat defect meningkat dari 2% menjadi 5%, perusahaan perlu mencari tahu apa yang berubah → bukan langsung menyimpulkan bahwa operator melakukan kesalahan. Analisis perlu dilakukan terhadap:",
      },
      {
        type: "list",
        items: [
          "Machine",
          "Method",
          "Material",
          "Man",
          "Measurement",
          "Environment",
        ],
      },
      {
        type: "paragraph",
        text: "Pendekatan berbasis data membantu organisasi menemukan root cause, bukan hanya mengatasi gejala.",
      },

      { type: "heading", text: "Tujuan Total Quality Management" },
      {
        type: "paragraph",
        text: "Secara umum, penerapan TQM bertujuan membangun sistem organisasi yang mampu menghasilkan kualitas secara konsisten. Beberapa tujuan utama TQM antara lain:",
      },
      {
        type: "list",
        items: [
          "Meningkatkan Kepuasan Pelanggan → memastikan produk dan layanan memenuhi atau bahkan melampaui ekspektasi pelanggan",
          "Mengurangi Defect → defect, rework, scrap, return, complaint, dan failure",
          "Meningkatkan Efisiensi Operasional → mengurangi aktivitas yang tidak memberikan value",
          "Meningkatkan Keterlibatan Karyawan → mendorong partisipasi dalam problem solving dan continuous improvement",
          "Membangun Budaya Perbaikan Berkelanjutan → TQM bukan proyek satu kali",
        ],
      },
      {
        type: "quote",
        text: "Today better than yesterday, tomorrow better than today.",
      },

      { type: "heading", text: "Manfaat Penerapan TQM" },
      {
        type: "paragraph",
        text: "Implementasi TQM dapat memberikan manfaat pada beberapa level organisasi:",
      },
      {
        type: "table",
        headers: ["Area", "Potensi Manfaat"],
        rows: [
          ["Customer", "Customer satisfaction meningkat"],
          ["Quality", "Defect dan complaint menurun"],
          ["Cost", "Cost of Poor Quality menurun"],
          ["Productivity", "Produktivitas meningkat"],
          ["Process", "Variasi dan ketidakefisienan berkurang"],
          ["Employee", "Engagement dan ownership meningkat"],
          ["Supplier", "Supplier quality meningkat"],
          ["Management", "Decision making lebih berbasis data"],
          ["Organization", "Continuous improvement menjadi budaya"],
        ],
      },
      {
        type: "paragraph",
        text: "Yang penting untuk dipahami, TQM tidak hanya menghasilkan peningkatan kualitas produk. Jika diterapkan dengan benar, TQM dapat berdampak pada:",
      },
      {
        type: "quote",
        text: "Quality → Cost → Delivery → Productivity → Customer Satisfaction → Business Performance",
      },
      {
        type: "paragraph",
        text: "Hubungan antara TQM dan performance juga terlihat pada penelitian di berbagai konteks bisnis. Dalam konteks startup, misalnya, Utami et al. (2021) meneliti bagaimana aspek soft TQM berkaitan dengan business performance. Hal ini menunjukkan bahwa kualitas tidak hanya dibangun melalui sistem dan prosedur, tetapi juga melalui faktor manusia dan organisasi.",
      },

      { type: "heading", text: "Contoh Penerapan TQM di Perusahaan" },
      {
        type: "paragraph",
        text: "Misalnya sebuah perusahaan manufaktur mengalami peningkatan customer complaint akibat produk yang tidak sesuai spesifikasi. Pendekatan tradisional mungkin hanya melakukan inspeksi tambahan terhadap produk. Namun pendekatan TQM akan melihat masalah secara lebih sistematis.",
      },
      {
        type: "list",
        items: [
          "Tahap 1 → Identify Customer Requirement: mengidentifikasi jenis ketidaksesuaian yang paling memengaruhi pelanggan",
          "Tahap 2 → Measure: mengukur defect rate, defect type, process capability, rework, scrap, dan complaint rate",
          "Tahap 3 → Analyze: root cause analysis menggunakan Pareto Analysis, Fishbone Diagram, 5 Why, Process Mapping",
          "Tahap 4 → Improve: revisi Standard Operating Procedure, redesign process, training operator, preventive maintenance, supplier improvement, atau perubahan inspection point",
          "Tahap 5 → Control: menetapkan standard baru, KPI, control chart, audit, monitoring, dan review berkala",
        ],
      },
      {
        type: "paragraph",
        text: "Dengan demikian, perusahaan tidak hanya memperbaiki produk yang sudah rusak, tetapi memperbaiki sistem yang menyebabkan defect tersebut muncul.",
      },

      { type: "heading", text: "Contoh KPI untuk Mengukur Keberhasilan TQM" },
      {
        type: "paragraph",
        text: "TQM membutuhkan indikator yang jelas agar perusahaan dapat mengetahui apakah kualitas benar-benar membaik. Beberapa KPI yang dapat digunakan antara lain:",
      },
      { type: "heading", text: "1. Defect Rate" },
      {
        type: "quote",
        text: "Defect Rate = Jumlah Produk Defect / Total Produksi × 100%",
      },
      {
        type: "paragraph",
        text: "Semakin rendah defect rate, semakin baik kualitas proses.",
      },
      { type: "heading", text: "2. First Pass Yield (FPY)" },
      {
        type: "quote",
        text: "FPY = Produk yang Lulus Tanpa Rework / Total Produk × 100%",
      },
      {
        type: "paragraph",
        text: "KPI ini menunjukkan kemampuan proses menghasilkan produk yang benar sejak pertama kali.",
      },
      { type: "heading", text: "3. Customer Complaint Rate" },
      {
        type: "quote",
        text: "Complaint Rate = Jumlah Complaint / Total Transaksi atau Delivery × 100%",
      },
      {
        type: "paragraph",
        text: "KPI ini membantu perusahaan melihat kualitas dari perspektif pelanggan.",
      },
      { type: "heading", text: "4. On-Time Delivery" },
      {
        type: "quote",
        text: "OTD = Jumlah Delivery Tepat Waktu / Total Delivery × 100%",
      },
      {
        type: "paragraph",
        text: "Kualitas tidak hanya berkaitan dengan spesifikasi produk. Produk yang benar tetapi terlambat juga dapat dianggap gagal memenuhi kebutuhan pelanggan.",
      },
      { type: "heading", text: "5. Cost of Poor Quality" },
      {
        type: "quote",
        text: "COPQ = Internal Failure Cost + External Failure Cost + Appraisal Cost + Prevention Cost",
      },
      {
        type: "paragraph",
        text: "COPQ membantu perusahaan melihat kualitas dari perspektif finansial.",
      },

      { type: "heading", text: "Soft TQM dan Hard TQM: Apa Bedanya?" },
      {
        type: "paragraph",
        text: "Salah satu cara yang bermanfaat untuk memahami TQM adalah membedakannya menjadi soft TQM dan hard TQM.",
      },
      { type: "heading", text: "Soft TQM" },
      {
        type: "paragraph",
        text: "Berfokus pada aspek manusia dan organisasi, seperti:",
      },
      {
        type: "list",
        items: [
          "Leadership",
          "Employee involvement",
          "Customer focus",
          "Organizational culture",
          "Teamwork",
          "Communication",
          "Continuous improvement",
        ],
      },
      { type: "heading", text: "Hard TQM" },
      {
        type: "paragraph",
        text: "Berfokus pada aspek teknis dan sistem, seperti:",
      },
      {
        type: "list",
        items: [
          "Quality tools",
          "Process management",
          "Measurement",
          "Statistical quality control",
          "Quality information",
          "Standardization",
        ],
      },
      {
        type: "paragraph",
        text: "Keduanya tidak seharusnya dipisahkan. Penelitian Sutrisno (2019) menunjukkan bahwa aspek soft dan hard TQM sama-sama berkaitan dengan operational performance. Namun, penelitian tersebut juga menunjukkan pentingnya organizational culture dalam mencapai sustainable competitive advantage pada UKM produksi makanan.",
      },
      {
        type: "quote",
        text: "Tools tanpa culture sulit bertahan. Culture tanpa system sulit diukur.",
      },
      {
        type: "paragraph",
        text: "Karena itu, penerapan TQM perlu mengintegrasikan keduanya.",
      },

      { type: "heading", text: "TQM dan Organizational Culture" },
      {
        type: "paragraph",
        text: "TQM pada akhirnya bukan hanya persoalan metode, tetapi juga organizational culture. Budaya organisasi yang mendukung TQM ditandai oleh perilaku seperti:",
      },
      {
        type: "list",
        items: [
          "Terbuka terhadap masalah",
          "Menggunakan data dalam pengambilan keputusan",
          "Berani mengungkapkan process deviation",
          "Terbiasa melakukan root cause analysis",
          "Menerima feedback",
          "Melibatkan karyawan dalam improvement",
          "Tidak berhenti pada corrective action",
        ],
      },
      {
        type: "paragraph",
        text: "Penelitian Tanjoyo et al. (2021) menunjukkan adanya hubungan antara TQM, organizational culture, operational performance, dan corporate performance. Studi tersebut juga membedakan kontribusi soft TQM dan hard TQM dalam menjelaskan performance.",
      },
      {
        type: "paragraph",
        text: "Hal ini menunjukkan bahwa implementasi TQM perlu dipandang sebagai organizational transformation, bukan hanya penerapan tools kualitas.",
      },

      { type: "heading", text: "TQM, Lean, dan Six Sigma: Apakah Sama?" },
      {
        type: "paragraph",
        text: "TQM, Lean, dan Six Sigma sering digunakan secara bersamaan, tetapi ketiganya memiliki penekanan yang berbeda.",
      },
      {
        type: "table",
        headers: ["Aspek", "TQM", "Lean", "Six Sigma"],
        rows: [
          [
            "Fokus utama",
            "Quality culture",
            "Waste & flow",
            "Variation & defect",
          ],
          ["Orientasi", "Organisasi", "Process", "Data & process"],
          [
            "Pendekatan",
            "Management philosophy",
            "Operational improvement",
            "Structured problem solving",
          ],
          [
            "Contoh tools",
            "PDCA, Quality Circle",
            "VSM, 5S, Kanban",
            "DMAIC, SPC, DOE",
          ],
          [
            "Pelaku",
            "Seluruh organisasi",
            "Seluruh proses",
            "Improvement team",
          ],
          [
            "Tujuan",
            "Quality & customer value",
            "Flow & efficiency",
            "Process capability",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Namun, perusahaan tidak harus memilih salah satu. Dalam praktik Operational Excellence, ketiganya dapat saling melengkapi:",
      },
      {
        type: "list",
        items: [
          "TQM → membangun budaya dan sistem kualitas",
          "Lean → meningkatkan flow dan mengurangi waste",
          "Six Sigma → mengurangi variasi dan defect",
        ],
      },
      {
        type: "paragraph",
        text: "Ketiganya dapat diarahkan pada tujuan yang sama: meningkatkan customer value dan business performance melalui continuous improvement.",
      },

      { type: "heading", text: "Tantangan Implementasi TQM" },
      {
        type: "paragraph",
        text: "Walaupun konsep TQM terlihat sederhana, implementasinya tidak selalu mudah. Beberapa tantangan yang sering muncul antara lain:",
      },
      {
        type: "heading",
        text: "1. TQM Dianggap Sebagai Tanggung Jawab Departemen Quality",
      },
      {
        type: "paragraph",
        text: "Jika hanya Quality Department yang menjalankan TQM, perubahan organisasi akan sulit terjadi.",
      },
      { type: "heading", text: "2. Fokus Terlalu Besar pada KPI" },
      {
        type: "paragraph",
        text: "KPI memang penting, tetapi target KPI tanpa perubahan proses dapat menyebabkan organisasi hanya mengejar angka.",
      },
      { type: "heading", text: "3. Kurangnya Leadership Commitment" },
      {
        type: "paragraph",
        text: "Tanpa dukungan manajemen, improvement sering berhenti ketika menghadapi konflik dengan target biaya atau produktivitas.",
      },
      { type: "heading", text: "4. Karyawan Tidak Dilibatkan" },
      {
        type: "paragraph",
        text: "Improvement yang dibuat tanpa melibatkan orang yang menjalankan proses berisiko tidak sustainable.",
      },
      { type: "heading", text: "5. Tidak Ada Standardisasi" },
      {
        type: "paragraph",
        text: "Perbaikan yang berhasil harus diterjemahkan menjadi:",
      },
      {
        type: "quote",
        text: "Improvement → Standard → Monitoring → Audit → Continuous Improvement",
      },
      {
        type: "paragraph",
        text: "Jika tidak, masalah yang sama dapat kembali muncul.",
      },

      { type: "heading", text: "Bagaimana Memulai Implementasi TQM?" },
      {
        type: "paragraph",
        text: "Perusahaan yang baru ingin menerapkan TQM tidak perlu langsung membuat program yang kompleks. Pendekatan praktis dapat dimulai dengan tujuh langkah:",
      },
      {
        type: "list",
        items: [
          "Assess Current Condition → identifikasi kondisi kualitas dan proses saat ini",
          "Identify Customer Critical Requirements → tentukan aspek yang paling penting bagi pelanggan",
          "Map Critical Processes → identifikasi proses yang paling memengaruhi customer value",
          "Establish Quality KPI → tentukan indikator untuk mengukur kualitas dan performa proses",
          "Identify Root Causes → gunakan data untuk menemukan akar masalah",
          "Implement Improvement → lakukan improvement melalui PDCA, Kaizen, Lean, Six Sigma, atau metode problem solving yang sesuai",
          "Standardize & Sustain → pastikan improvement menjadi bagian dari standard work dan management system",
        ],
      },

      { type: "heading", text: "Kesimpulan" },
      {
        type: "paragraph",
        text: "Total Quality Management (TQM) bukan sekadar sistem pengendalian kualitas atau aktivitas inspeksi produk. TQM merupakan pendekatan manajemen yang mengintegrasikan customer focus, leadership, employee involvement, process management, data-driven decision making, dan continuous improvement ke dalam seluruh aktivitas organisasi. Penelitian terkait TQM di Indonesia menunjukkan bahwa penerapan TQM memiliki hubungan dengan operational performance, organizational performance, business performance, leadership, continuous improvement, dan organizational culture (Sutrisno, 2019; Sutrisno & Ardyan, 2020; Sutrisno et al., 2019; Tanjoyo et al., 2021; Utami et al., 2021).",
      },
      {
        type: "paragraph",
        text: "Keberhasilan TQM tidak hanya dapat dilihat dari penurunan defect. Dampaknya harus dapat terlihat pada keseluruhan sistem bisnis, mulai dari:",
      },
      {
        type: "quote",
        text: "Customer Satisfaction → Quality → Cost → Delivery → Productivity → Business Performance",
      },
      {
        type: "paragraph",
        text: "Karena itu, perusahaan yang ingin menerapkan TQM perlu menghindari pendekatan yang hanya berfokus pada inspeksi dan corrective action. Fokus harus bergeser menuju pembangunan proses yang stabil, keterlibatan karyawan, pengambilan keputusan berbasis data, serta budaya continuous improvement.",
      },
      {
        type: "paragraph",
        text: 'Pada akhirnya, tujuan TQM bukan sekadar "membuat produk yang berkualitas", tetapi membangun organisasi yang mampu menghasilkan kualitas secara konsisten dan terus menjadi lebih baik.',
      },

      { type: "heading", text: "Ingin Menerapkan TQM di Perusahaan?" },
      {
        type: "paragraph",
        text: "Penerapan TQM membutuhkan lebih dari sekadar pemahaman konsep. Perusahaan perlu menerjemahkan prinsip TQM menjadi quality strategy, process improvement, KPI, problem-solving system, dan continuous improvement culture.",
      },
      {
        type: "paragraph",
        text: "Jika organisasi Anda sedang membangun Total Quality Management, Lean Management, Continuous Improvement, atau Operational Excellence, assessment kondisi saat ini dapat menjadi langkah awal untuk mengetahui gap antara kondisi aktual dengan kondisi yang diharapkan.",
      },
      {
        type: "paragraph",
        text: "Mulailah dari satu pertanyaan sederhana:",
      },
      {
        type: "quote",
        text: "Apakah masalah kualitas di perusahaan Anda benar-benar berasal dari orangnya, atau justru dari sistem dan proses yang mereka jalankan?",
      },

      { type: "heading", text: "Referensi" },
      {
        type: "list",
        items: [
          "Sutrisno, T. F. C. W. (2019). Relationship between total quality management element, operational performance and organizational performance in food production SMEs. Jurnal Aplikasi Manajemen, 17(2), 285–294. https://doi.org/10.21776/ub.jam.2019.017.02.11",
          "Sutrisno, T. F., Effendy, J. A., & Prathivi, M. D. G. (2019). Hybrid strategy study: The role of entrepreneurial orientation and total quality management in MSMEs. Jurnal Manajemen dan Kewirausahaan, 7(2), 124–131. https://doi.org/10.26905/jmdk.v7i2.3057",
          "Sutrisno, T. F., & Ardyan, E. (2020). Achieving organizational performance in food companies: The critical role of leadership and continuous improvement as part of TQM practice. Quality-Access to Success, 21(177), 133–138.",
          "Tanjoyo, C., Harianto, E., & Sutrisno, T. F. C. W. (2021). The role of TQM and organizational culture on operational performance. Jurnal Aplikasi Manajemen, 19(4), 938–948. https://doi.org/10.21776/ub.jam.2021.019.04.20",
          'Utami, C. W., Sutrisno, T. F. C. W., Teofilus, & Ardyan, E. (2021). Can start-up businesses achieve business performance? An overview of the "soft" total quality management concept. Quality-Access to Success, 22(181), 105–109.',
        ],
      },
    ],
  },
  {
    slug: "inventory-management-safety-stock-rop-eoq",
    image: "/article/article2.jpg",
    category: "SUPPLY CHAIN",
    date: "Agustus 2026",
    readTime: "14 min read",
    title:
      "Inventory Management: Cara Menentukan Safety Stock, Reorder Point, dan EOQ",
    excerpt:
      "Inventory management merupakan salah satu aspek penting dalam supply chain management. Persediaan yang terlalu tinggi dapat mengikat modal kerja dan meningkatkan biaya penyimpanan, sedangkan persediaan yang terlalu rendah dapat menyebabkan stockout, keterlambatan pengiriman, hingga kehilangan penjualan.",
    author: "LeanCore Consulting",
    authorRole: "Supply Chain Planning Practice",
    body: [
      {
        type: "paragraph",
        text: "Karena itu, perusahaan perlu memiliki kebijakan inventory yang mampu menjawab tiga pertanyaan utama:",
      },
      {
        type: "list",
        items: [
          "Berapa banyak persediaan yang perlu disimpan?",
          "Kapan perusahaan harus melakukan pemesanan kembali?",
          "Berapa jumlah yang ideal untuk dipesan setiap kali melakukan order?",
        ],
      },
      {
        type: "paragraph",
        text: "Tiga konsep dasar yang dapat digunakan untuk menjawab pertanyaan tersebut adalah Safety Stock, Reorder Point (ROP), dan Economic Order Quantity (EOQ).",
      },

      { type: "heading", text: "Apa Itu Inventory Management?" },
      {
        type: "paragraph",
        text: "Inventory management adalah proses merencanakan, mengendalikan, dan mengoptimalkan persediaan agar perusahaan mampu memenuhi kebutuhan pelanggan dengan tingkat inventory dan biaya yang optimal.",
      },
      {
        type: "paragraph",
        text: "Tujuan inventory management bukan sekadar menjaga agar barang selalu tersedia. Perusahaan perlu menemukan keseimbangan antara:",
      },
      {
        type: "quote",
        text: "Service Level – Inventory Level – Inventory Cost – Cash Flow",
      },
      {
        type: "paragraph",
        text: "Persediaan yang terlalu tinggi dapat menyebabkan:",
      },
      {
        type: "list",
        items: [
          "Meningkatnya biaya penyimpanan",
          "Modal kerja tertahan",
          "Meningkatnya risiko slow-moving inventory",
          "Barang rusak atau obsolete",
          "Kebutuhan ruang gudang yang lebih besar",
        ],
      },
      {
        type: "paragraph",
        text: "Sebaliknya, persediaan yang terlalu rendah dapat menyebabkan:",
      },
      {
        type: "list",
        items: [
          "Stockout",
          "Lost sales",
          "Production stoppage",
          "Emergency purchasing",
          "Biaya transportasi yang lebih tinggi",
          "Menurunnya customer service level",
        ],
      },
      {
        type: "paragraph",
        text: "Karena itu, inventory optimization bukan berarti memiliki inventory sesedikit mungkin, tetapi memiliki inventory pada tingkat yang tepat untuk memenuhi kebutuhan bisnis dan tingkat risiko yang dapat diterima.",
      },

      { type: "heading", text: "1. Apa Itu Safety Stock?" },
      {
        type: "paragraph",
        text: "Safety stock adalah persediaan tambahan yang disiapkan perusahaan untuk menghadapi ketidakpastian permintaan maupun ketidakpastian supply.",
      },
      {
        type: "paragraph",
        text: "Dalam kondisi ideal, perusahaan mungkin mengetahui bahwa demand adalah 100 unit per hari dan supplier selalu mengirimkan barang dalam waktu 5 hari. Namun dalam kondisi nyata, demand dapat meningkat menjadi 120 unit per hari. Pada saat yang sama, supplier yang biasanya membutuhkan 5 hari mungkin membutuhkan 7 atau 8 hari. Situasi tersebut menciptakan risiko stockout.",
      },
      {
        type: "paragraph",
        text: "Safety stock berfungsi sebagai buffer untuk menghadapi:",
      },
      {
        type: "list",
        items: [
          "Demand variability",
          "Lead time variability",
          "Supplier delay",
          "Forecast error",
          "Seasonal demand",
          "Unexpected increase in demand",
        ],
      },
      {
        type: "quote",
        text: "Safety Stock = buffer untuk menghadapi ketidakpastian supply dan demand.",
      },
      { type: "heading", text: "Cara Menghitung Safety Stock" },
      {
        type: "paragraph",
        text: "Salah satu pendekatan yang umum digunakan ketika variabilitas demand menjadi perhatian utama adalah:",
      },
      {
        type: "quote",
        text: "Safety Stock = Z × σd × √LT",
      },
      {
        type: "paragraph",
        text: "Keterangan: SS = Safety Stock, Z = service level factor, σd = standar deviasi demand per periode, LT = lead time.",
      },
      { type: "heading", text: "Contoh Perhitungan" },
      {
        type: "paragraph",
        text: "Sebuah perusahaan memiliki data: rata-rata demand = 100 unit/hari; standar deviasi demand = 20 unit/hari; lead time = 5 hari; target service level = 95%; Z = 1,645.",
      },
      {
        type: "quote",
        text: "SS = 1,645 × 20 × √5",
      },
      {
        type: "paragraph",
        text: "Hasilnya sekitar: Safety Stock = 74 unit. Artinya, perusahaan dapat menyediakan sekitar 74 unit sebagai buffer inventory untuk mengurangi risiko stockout akibat variasi demand.",
      },
      {
        type: "paragraph",
        text: "Catatan: Formula safety stock harus disesuaikan dengan karakteristik demand dan lead time. Jika demand dan lead time sama-sama memiliki variability, pendekatan perhitungannya akan berbeda.",
      },

      { type: "heading", text: "2. Apa Itu Reorder Point (ROP)?" },
      {
        type: "paragraph",
        text: "Reorder Point (ROP) adalah titik persediaan ketika perusahaan harus melakukan pemesanan kembali agar barang baru tiba sebelum inventory mengalami stockout.",
      },
      {
        type: "quote",
        text: 'ROP menjawab pertanyaan: "Kapan perusahaan harus melakukan order?"',
      },
      {
        type: "paragraph",
        text: "Formula dasar ROP adalah:",
      },
      {
        type: "quote",
        text: "ROP = Demand selama Lead Time + Safety Stock, atau ROP = (Average Daily Demand × Lead Time) + Safety Stock",
      },
      { type: "heading", text: "Contoh Perhitungan ROP" },
      {
        type: "paragraph",
        text: "Misalnya: demand = 100 unit/hari; lead time = 5 hari; safety stock = 74 unit.",
      },
      {
        type: "quote",
        text: "ROP = (100 × 5) + 74 = 574 unit",
      },
      {
        type: "paragraph",
        text: "Artinya, ketika inventory turun hingga sekitar 574 unit, perusahaan perlu melakukan replenishment.",
      },
      { type: "heading", text: "Bagaimana ROP Bekerja?" },
      {
        type: "paragraph",
        text: "Misalkan perusahaan memiliki persediaan 1.000 unit. Demand terus terjadi sehingga inventory turun: 1.000 → 800 → 650 → 574. Ketika inventory mencapai 574 unit, perusahaan melakukan order.",
      },
      {
        type: "paragraph",
        text: "Perusahaan tidak perlu menunggu inventory menjadi nol. Justru, ROP dirancang agar perusahaan melakukan replenishment ketika masih tersedia inventory yang cukup untuk memenuhi kebutuhan selama supplier memproses dan mengirimkan pesanan.",
      },

      { type: "heading", text: "3. Apa Itu Economic Order Quantity (EOQ)?" },
      {
        type: "paragraph",
        text: 'Jika ROP menjawab pertanyaan "kapan harus order?", maka Economic Order Quantity (EOQ) menjawab "berapa banyak yang sebaiknya dipesan setiap kali melakukan order?"',
      },
      {
        type: "paragraph",
        text: "EOQ digunakan untuk menentukan jumlah pemesanan yang secara teoritis dapat menyeimbangkan ordering cost dan holding cost.",
      },
      {
        type: "quote",
        text: "EOQ = √(2DS/H)",
      },
      {
        type: "paragraph",
        text: "Keterangan: D = annual demand; S = ordering cost per order; H = holding cost per unit per tahun.",
      },
      { type: "heading", text: "Contoh Perhitungan EOQ" },
      {
        type: "paragraph",
        text: "Misalkan perusahaan memiliki: annual demand = 12.000 unit; ordering cost = Rp100.000/order; holding cost = Rp5.000/unit/tahun.",
      },
      {
        type: "quote",
        text: "EOQ = √[(2 × 12.000 × Rp100.000) / Rp5.000] ≈ 693 unit",
      },
      {
        type: "paragraph",
        text: "Artinya, berdasarkan asumsi model tersebut, jumlah pemesanan yang optimal secara teoritis adalah sekitar 693 unit setiap kali melakukan order.",
      },
      {
        type: "paragraph",
        text: "Namun, EOQ tidak selalu berarti perusahaan harus selalu membeli tepat 693 unit. Dalam kondisi nyata, perusahaan juga perlu mempertimbangkan:",
      },
      {
        type: "list",
        items: [
          "Minimum Order Quantity (MOQ)",
          "Kapasitas supplier",
          "Kapasitas gudang",
          "Pallet configuration",
          "Truck utilization",
          "Quantity discount",
          "Shelf life",
          "Cash flow",
          "Purchasing policy",
        ],
      },
      {
        type: "paragraph",
        text: "Karena itu, EOQ sebaiknya digunakan sebagai decision support, bukan sebagai angka absolut yang diterapkan tanpa mempertimbangkan kondisi operasional.",
      },

      { type: "heading", text: "4. Perbedaan Safety Stock, ROP, dan EOQ" },
      {
        type: "paragraph",
        text: "Ketiga konsep ini sering dianggap sama, padahal memiliki fungsi yang berbeda.",
      },
      {
        type: "table",
        headers: ["Konsep", "Pertanyaan Utama", "Fungsi"],
        rows: [
          [
            "Safety Stock",
            "Berapa buffer yang diperlukan?",
            "Menghadapi ketidakpastian",
          ],
          [
            "Reorder Point",
            "Kapan harus melakukan order?",
            "Menentukan titik replenishment",
          ],
          [
            "EOQ",
            "Berapa jumlah yang harus dipesan?",
            "Menentukan order quantity optimal",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Dengan kata lain: Safety Stock → Buffer, ROP → Timing, EOQ → Quantity. Ketiganya dapat digunakan secara bersama-sama untuk membangun inventory policy yang lebih terstruktur.",
      },

      {
        type: "heading",
        text: "5. Bagaimana Safety Stock, ROP, dan EOQ Bekerja Bersama?",
      },
      {
        type: "paragraph",
        text: "Misalkan perusahaan memiliki: Safety Stock = 74 unit; ROP = 574 unit; EOQ = 693 unit.",
      },
      {
        type: "paragraph",
        text: "Ketika inventory masih tinggi, perusahaan belum perlu melakukan pemesanan. Ketika inventory turun hingga 574 unit, perusahaan melakukan order sejumlah 693 unit. Sementara 74 unit berfungsi sebagai buffer untuk menghadapi ketidakpastian selama proses replenishment.",
      },
      {
        type: "quote",
        text: "Inventory tinggi → Demand terjadi → Inventory turun → Inventory mencapai ROP → Place Order = EOQ → Supplier Lead Time → Replenishment tiba → Inventory kembali meningkat → Siklus berulang",
      },
      {
        type: "paragraph",
        text: "Dengan demikian, perusahaan memiliki mekanisme untuk menentukan kapan harus order dan berapa jumlah yang harus dipesan.",
      },

      { type: "heading", text: "6. Kesalahan Umum dalam Inventory Management" },
      {
        type: "paragraph",
        text: "Menggunakan formula inventory tidak otomatis membuat inventory management menjadi optimal. Dalam praktiknya, terdapat beberapa kesalahan yang cukup sering terjadi.",
      },
      { type: "heading", text: "1. Hanya Menggunakan Average Demand" },
      {
        type: "paragraph",
        text: "Average demand tidak memberikan gambaran mengenai variability. Dua produk dapat memiliki demand rata-rata yang sama tetapi memiliki tingkat fluktuasi yang sangat berbeda. Karena itu, perusahaan perlu melihat Average Demand dan Demand Variability sekaligus.",
      },
      {
        type: "heading",
        text: '2. Menentukan Safety Stock Berdasarkan "Feeling"',
      },
      {
        type: "paragraph",
        text: 'Contoh: "Biasanya kita simpan stok dua minggu." Pertanyaan berikutnya adalah, mengapa dua minggu? Safety stock sebaiknya ditentukan berdasarkan faktor yang dapat diukur, seperti demand variability, lead time, service level, supplier reliability, dan forecast accuracy.',
      },
      { type: "heading", text: "3. Menggunakan Contractual Lead Time" },
      {
        type: "paragraph",
        text: "Supplier mungkin memiliki contractual lead time 5 hari. Namun, ketika data aktual dianalisis, ternyata actual lead time berkisar 4–9 hari. Jika perusahaan hanya menggunakan angka 5 hari, risiko stockout dapat ter-underestimate. Karena itu, inventory planning sebaiknya menggunakan actual lead time performance, bukan hanya angka yang tercantum dalam kontrak.",
      },
      { type: "heading", text: "4. Menganggap EOQ sebagai Angka Absolut" },
      {
        type: "paragraph",
        text: "EOQ merupakan model yang dibangun berdasarkan asumsi tertentu. Dalam kondisi nyata, perusahaan juga harus memperhatikan EOQ bersama MOQ, supplier capacity, storage capacity, cash flow, dan purchasing constraint. Oleh karena itu, hasil EOQ perlu divalidasi sebelum dijadikan kebijakan pembelian.",
      },
      { type: "heading", text: "5. Hanya Melihat Nilai Inventory" },
      {
        type: "paragraph",
        text: "Inventory senilai Rp10 miliar tidak otomatis berarti inventory tersebut terlalu tinggi. Perusahaan juga perlu melihat inventory turnover, days inventory, stockout rate, service level, inventory aging, slow-moving inventory, obsolete inventory, dan forecast accuracy.",
      },

      {
        type: "heading",
        text: "7. KPI yang Perlu Dipantau dalam Inventory Management",
      },
      {
        type: "paragraph",
        text: "Inventory management yang baik membutuhkan pengukuran kinerja secara berkala. Beberapa KPI yang dapat digunakan adalah:",
      },
      { type: "heading", text: "Inventory Turnover" },
      {
        type: "quote",
        text: "Inventory Turnover = COGS / Average Inventory",
      },
      {
        type: "paragraph",
        text: "KPI ini menunjukkan seberapa sering inventory berputar selama periode tertentu. Semakin tinggi turnover tidak selalu berarti semakin baik. Turnover yang terlalu tinggi dapat menunjukkan inventory terlalu rendah dan berpotensi meningkatkan stockout.",
      },
      { type: "heading", text: "Days Inventory" },
      {
        type: "quote",
        text: "Days Inventory = (Average Inventory / COGS) × 365",
      },
      {
        type: "paragraph",
        text: "Indikator ini menunjukkan berapa hari rata-rata modal perusahaan tertahan dalam inventory.",
      },
      { type: "heading", text: "Stockout Rate" },
      {
        type: "paragraph",
        text: "Mengukur frekuensi atau proporsi kejadian ketika barang tidak tersedia ketika dibutuhkan. Stockout yang tinggi dapat menunjukkan adanya masalah pada forecasting, inventory policy, supplier performance, replenishment, atau demand planning.",
      },
      { type: "heading", text: "Inventory Accuracy" },
      {
        type: "paragraph",
        text: "Mengukur kesesuaian antara physical inventory dan system inventory. Inventory policy yang baik akan sulit diterapkan jika data inventory tidak akurat.",
      },
      { type: "heading", text: "Service Level" },
      {
        type: "paragraph",
        text: "Service level menunjukkan kemampuan perusahaan memenuhi kebutuhan pelanggan tanpa mengalami stockout. Karena itu, inventory management sebaiknya tidak hanya mengejar minimum inventory, tetapi juga mempertimbangkan target service level.",
      },

      {
        type: "heading",
        text: "8. Inventory Management Bukan Sekadar Mengurangi Stok",
      },
      {
        type: "paragraph",
        text: 'Salah satu kesalahan paling umum dalam inventory management adalah menganggap "semakin rendah inventory, semakin baik." Padahal tidak selalu demikian.',
      },
      {
        type: "quote",
        text: "Low Inventory → Stockout → Lost Sales → Emergency Order → Higher Cost",
      },
      {
        type: "quote",
        text: "High Inventory → Capital Tied Up → Higher Holding Cost → Slow Moving → Obsolescence",
      },
      {
        type: "paragraph",
        text: "Karena itu, tujuan inventory management bukan meminimalkan inventory tanpa batas. Tujuannya adalah menentukan inventory yang optimal terhadap kebutuhan pelanggan, risiko supply chain, dan biaya perusahaan.",
      },
      {
        type: "quote",
        text: "Inventory Optimization = Demand + Lead Time + Service Level + Cost + Risk",
      },

      {
        type: "heading",
        text: "9. Dari Inventory Management Menuju Inventory Optimization",
      },
      {
        type: "paragraph",
        text: "Perusahaan yang sudah memiliki sistem inventory management dapat melangkah lebih jauh menuju inventory optimization. Pendekatan yang dapat dilakukan antara lain:",
      },
      {
        type: "list",
        items: [
          "Demand Analysis → memahami pola demand, seasonality, trend, dan demand variability",
          "Demand Forecasting → meningkatkan kualitas estimasi future demand",
          "Lead Time Analysis → mengukur actual supplier lead time dan tingkat variability-nya",
          "Inventory Policy → menentukan Safety Stock, Reorder Point, EOQ, MOQ, dan Service Level",
          "Inventory Segmentation → mengelompokkan inventory berdasarkan value, demand pattern, criticality, variability, dan supply risk",
          "Performance Monitoring → memantau inventory KPI secara berkala",
          "Continuous Improvement → melakukan penyesuaian inventory policy ketika terjadi perubahan demand, supplier, lead time, harga, service requirement, atau strategi bisnis",
        ],
      },
      {
        type: "paragraph",
        text: "Dengan demikian, inventory management bukan aktivitas yang dilakukan satu kali. Inventory policy harus terus diperbarui berdasarkan perubahan kondisi supply chain.",
      },

      { type: "heading", text: "10. Checklist Inventory Management" },
      {
        type: "paragraph",
        text: "Untuk melakukan evaluasi awal, perusahaan dapat menggunakan checklist berikut:",
      },
      {
        type: "table",
        headers: ["Area", "Pertanyaan"],
        rows: [
          ["Demand", "Apakah demand memiliki pola yang jelas?"],
          ["Forecast", "Apakah forecast accuracy sudah diukur?"],
          ["Variability", "Apakah demand variability sudah dihitung?"],
          ["Lead Time", "Apakah actual lead time supplier tersedia?"],
          ["Safety Stock", "Apakah safety stock memiliki dasar perhitungan?"],
          ["ROP", "Apakah setiap item memiliki reorder point?"],
          ["EOQ", "Apakah order quantity memiliki dasar perhitungan?"],
          ["MOQ", "Apakah MOQ supplier diperhitungkan?"],
          ["Inventory", "Apakah slow-moving inventory dipantau?"],
          ["Service Level", "Apakah target service level ditentukan?"],
          ["KPI", "Apakah inventory KPI dimonitor secara rutin?"],
          ["Data", "Apakah physical dan system inventory akurat?"],
        ],
      },
      {
        type: "paragraph",
        text: 'Jika sebagian besar jawaban masih "belum", kemungkinan perusahaan memiliki peluang yang cukup besar untuk meningkatkan inventory performance.',
      },

      { type: "heading", text: "Kesimpulan" },
      {
        type: "paragraph",
        text: "Safety Stock, Reorder Point (ROP), dan Economic Order Quantity (EOQ) merupakan tiga konsep fundamental dalam inventory management. Secara sederhana: Safety Stock menentukan berapa banyak buffer yang dibutuhkan, Reorder Point menentukan kapan perusahaan harus melakukan order, dan EOQ menentukan berapa banyak yang ideal untuk dipesan.",
      },
      {
        type: "paragraph",
        text: "Namun, inventory management yang efektif tidak cukup hanya menggunakan formula. Perusahaan perlu mengintegrasikan:",
      },
      {
        type: "quote",
        text: "Demand Forecasting + Inventory Policy + Supplier Performance + Service Level + Inventory Cost + Supply Chain Risk",
      },
      {
        type: "paragraph",
        text: "Dengan pendekatan tersebut, perusahaan tidak hanya berusaha mengurangi inventory, tetapi membangun sistem inventory yang mampu memberikan service level yang tepat dengan biaya dan modal kerja yang optimal.",
      },

      { type: "heading", text: "Ingin Mengoptimalkan Inventory Perusahaan?" },
      {
        type: "paragraph",
        text: "Inventory yang terlalu tinggi dapat mengikat modal kerja, sedangkan inventory yang terlalu rendah dapat meningkatkan risiko stockout dan lost sales.",
      },
      {
        type: "paragraph",
        text: "LeanCore Consulting membantu perusahaan melakukan Inventory Health Check, Inventory Optimization, Demand Forecasting, Safety Stock & Reorder Point Analysis, serta pengembangan Inventory KPI dan Dashboard.",
      },
      {
        type: "paragraph",
        text: "Pendekatan dapat dimulai dari data aktual perusahaan untuk mengidentifikasi:",
      },
      {
        type: "list",
        items: [
          "Slow-moving dan excess inventory",
          "Forecast accuracy",
          "Inventory turnover",
          "Supplier lead time",
          "Safety stock",
          "Reorder point",
          "Inventory policy",
          "Peluang improvement",
        ],
      },
      {
        type: "paragraph",
        text: "Inventory bukan sekadar masalah stok. Inventory adalah masalah cash flow, service level, dan supply chain performance.",
      },
      {
        type: "quote",
        text: "Apakah inventory perusahaan Anda sudah berada pada level yang optimal?",
      },
    ],
  },
  {
    slug: "demand-forecasting-metode-yang-tepat",
    image: "/article/article3.jpg",
    category: "DEMAND PLANNING",
    date: "Agustus 2026",
    readTime: "16 min read",
    title:
      "Demand Forecasting: Cara Forecasting Penjualan dan Menentukan Metode yang Tepat",
    excerpt:
      "Demand forecasting merupakan salah satu proses penting dalam supply chain management. Keputusan mengenai berapa banyak produk yang harus diproduksi, dibeli, disimpan, dan didistribusikan sangat bergantung pada seberapa baik perusahaan memperkirakan permintaan di masa depan.",
    author: "LeanCore Consulting",
    authorRole: "Demand Planning Practice",
    body: [
      {
        type: "paragraph",
        text: "Forecast yang terlalu tinggi dapat menyebabkan overstock, excess inventory, dan modal kerja tertahan. Sebaliknya, forecast yang terlalu rendah dapat menyebabkan stockout, lost sales, kapasitas produksi tidak mencukupi, dan menurunnya customer service level.",
      },
      {
        type: "paragraph",
        text: "Karena itu, demand forecasting bukan sekadar aktivitas memperkirakan angka penjualan. Demand forecasting adalah proses mengubah data historis, pola permintaan, informasi pasar, dan business knowledge menjadi estimasi demand yang dapat digunakan untuk mengambil keputusan.",
      },
      {
        type: "paragraph",
        text: "Artikel ini membahas pengertian demand forecasting, metode yang dapat digunakan, contoh perhitungan, cara mengukur forecast accuracy, serta bagaimana memilih metode forecasting yang tepat untuk bisnis.",
      },

      { type: "heading", text: "Apa Itu Demand Forecasting?" },
      {
        type: "paragraph",
        text: "Demand forecasting adalah proses memperkirakan jumlah permintaan produk atau jasa pada periode mendatang berdasarkan data historis dan informasi yang relevan.",
      },
      {
        type: "paragraph",
        text: "Forecast dapat digunakan untuk berbagai keputusan, seperti:",
      },
      {
        type: "list",
        items: [
          "Purchasing",
          "Inventory planning",
          "Production planning",
          "Warehouse capacity",
          "Manpower planning",
          "Transportation planning",
          "Budgeting",
          "Sales target",
          "Cash flow planning",
        ],
      },
      {
        type: "paragraph",
        text: "Contohnya, jika perusahaan memperkirakan demand bulan depan sebesar 10.000 unit, maka informasi tersebut dapat digunakan oleh berbagai fungsi: Sales menggunakan forecast untuk menyusun target, Purchasing menentukan kebutuhan pembelian, Production menentukan production plan, Warehouse mempersiapkan kapasitas penyimpanan, Logistics mempersiapkan kebutuhan transportasi, dan Finance memperkirakan revenue dan kebutuhan cash flow.",
      },
      {
        type: "quote",
        text: "Forecasting bukan hanya tanggung jawab sales atau planner. Forecast adalah input penting bagi seluruh supply chain.",
      },

      { type: "heading", text: "Mengapa Demand Forecasting Penting?" },
      {
        type: "paragraph",
        text: "Kesalahan forecasting dapat memberikan efek berantai terhadap supply chain.",
      },
      { type: "heading", text: "Jika Forecast Terlalu Tinggi" },
      {
        type: "quote",
        text: "Over Forecast → Production terlalu tinggi → Inventory meningkat → Excess / Slow Moving Inventory → Modal kerja tertahan → Holding Cost meningkat",
      },
      { type: "heading", text: "Jika Forecast Terlalu Rendah" },
      {
        type: "quote",
        text: "Under Forecast → Production / Purchasing terlalu rendah → Inventory tidak mencukupi → Stockout → Lost Sales → Customer Service menurun",
      },
      {
        type: "paragraph",
        text: "Karena itu, perusahaan membutuhkan forecasting yang tidak hanya akurat, tetapi juga relevan dengan keputusan bisnis yang akan dibuat.",
      },

      { type: "heading", text: "Forecasting Bukan Berarti Menebak Masa Depan" },
      {
        type: "paragraph",
        text: "Forecasting sering disalahartikan sebagai usaha untuk mendapatkan angka masa depan yang pasti. Padahal, demand selalu mengandung ketidakpastian. Forecast sebaiknya dipahami sebagai estimasi terbaik berdasarkan informasi yang tersedia pada saat forecast dibuat.",
      },
      {
        type: "paragraph",
        text: "Karena demand dapat berubah akibat faktor eksternal, forecast harus diperbarui secara berkala. Contohnya:",
      },
      {
        type: "list",
        items: [
          "Perubahan harga",
          "Promosi",
          "Perubahan kompetitor",
          "Seasonality",
          "Perubahan ekonomi",
          "Perubahan customer behavior",
          "Product launch",
          "Product discontinuation",
          "Perubahan distribusi",
        ],
      },
      {
        type: "paragraph",
        text: "Karena itu, forecasting yang baik membutuhkan forecast review, bukan sekadar menjalankan rumus.",
      },

      { type: "heading", text: "Jenis-Jenis Demand Forecasting" },
      {
        type: "paragraph",
        text: "Secara umum, forecasting dapat dibedakan berdasarkan pendekatan yang digunakan.",
      },
      { type: "heading", text: "1. Qualitative Forecasting" },
      {
        type: "paragraph",
        text: "Metode qualitative digunakan ketika data historis terbatas atau ketika kondisi masa depan berbeda secara signifikan dari masa lalu. Sumber informasi dapat berasal dari sales team, marketing, customer, expert judgment, management, dan market research.",
      },
      {
        type: "paragraph",
        text: "Metode ini berguna untuk produk baru, pasar baru, perubahan strategi, dan kondisi yang belum pernah terjadi sebelumnya. Kelemahannya adalah hasil forecast dapat dipengaruhi oleh subjektivitas.",
      },
      { type: "heading", text: "2. Quantitative Forecasting" },
      {
        type: "paragraph",
        text: "Quantitative forecasting menggunakan data historis dan model matematis/statistik. Beberapa metode yang umum digunakan antara lain:",
      },
      {
        type: "list",
        items: [
          "Moving Average",
          "Weighted Moving Average",
          "Exponential Smoothing",
          "Trend Analysis",
          "Regression",
          "Seasonal Forecasting",
        ],
      },
      {
        type: "paragraph",
        text: "Metode quantitative sangat berguna ketika perusahaan memiliki historical demand yang cukup.",
      },
      { type: "heading", text: "3. Time Series Forecasting" },
      {
        type: "paragraph",
        text: "Time series forecasting menggunakan pola demand masa lalu untuk memperkirakan demand di masa depan. Pola yang biasanya dianalisis meliputi:",
      },
      {
        type: "list",
        items: [
          "Level → tingkat rata-rata demand",
          "Trend → kecenderungan demand meningkat atau menurun",
          "Seasonality → pola yang berulang pada periode tertentu",
          "Random Variation → fluktuasi yang tidak dapat dijelaskan oleh pola tertentu",
        ],
      },
      {
        type: "paragraph",
        text: "Misalnya, perusahaan FMCG dapat memiliki demand yang meningkat secara konsisten setiap menjelang hari raya. Jika seasonality tersebut tidak diperhitungkan, forecast dapat menjadi bias.",
      },

      {
        type: "heading",
        text: "Metode Demand Forecasting yang Umum Digunakan",
      },
      { type: "heading", text: "1. Naive Forecast" },
      {
        type: "paragraph",
        text: "Metode paling sederhana adalah menggunakan demand periode sebelumnya sebagai forecast periode berikutnya.",
      },
      {
        type: "quote",
        text: "Forecast t+1 = Actual Demand t",
      },
      {
        type: "paragraph",
        text: "Contoh: jika demand bulan April 10.000 unit, maka forecast Mei 10.000 unit. Metode ini sangat sederhana dan dapat digunakan sebagai baseline untuk membandingkan metode forecasting lainnya.",
      },
      { type: "heading", text: "2. Moving Average" },
      {
        type: "paragraph",
        text: "Moving Average menggunakan rata-rata demand dari beberapa periode sebelumnya.",
      },
      {
        type: "quote",
        text: "F(t+1) = (D(t) + D(t-1) + ... + D(t-n+1)) / n",
      },
      {
        type: "table",
        headers: ["Bulan", "Demand"],
        rows: [
          ["Januari", "900"],
          ["Februari", "1.000"],
          ["Maret", "1.100"],
        ],
      },
      {
        type: "paragraph",
        text: "Forecast April menggunakan 3-month Moving Average: (900 + 1.000 + 1.100) / 3 = 1.000 unit. Maka forecast April adalah 1.000 unit.",
      },
      {
        type: "paragraph",
        text: "Moving Average relatif mudah digunakan dan cocok untuk demand yang relatif stabil. Namun, metode ini memiliki kelemahan ketika demand memiliki trend yang kuat.",
      },
      { type: "heading", text: "3. Weighted Moving Average" },
      {
        type: "paragraph",
        text: "Weighted Moving Average memberikan bobot yang berbeda pada periode tertentu. Biasanya data terbaru diberikan bobot lebih besar karena dianggap lebih relevan. Misalnya: Januari = 20%, Februari = 30%, Maret = 50%, dengan demand Januari = 900, Februari = 1.000, Maret = 1.100.",
      },
      {
        type: "quote",
        text: "Forecast April = (900 × 20%) + (1.000 × 30%) + (1.100 × 50%) = 180 + 300 + 550 = 1.030 unit",
      },
      {
        type: "paragraph",
        text: "Weighted Moving Average dapat lebih responsif terhadap perubahan terbaru dibandingkan simple Moving Average.",
      },
      { type: "heading", text: "4. Exponential Smoothing" },
      {
        type: "paragraph",
        text: "Exponential Smoothing memberikan bobot lebih besar kepada data terbaru tanpa harus menentukan bobot secara manual untuk setiap periode. Formula dasarnya:",
      },
      {
        type: "quote",
        text: "F(t+1) = αAt + (1 − α)Ft",
      },
      {
        type: "paragraph",
        text: "Keterangan: F(t+1) = forecast periode berikutnya; At = actual demand periode sekarang; Ft = forecast periode sekarang; α = smoothing constant. Nilai α berada antara 0 dan 1.",
      },
      {
        type: "paragraph",
        text: "Jika α tinggi, forecast lebih responsif terhadap perubahan terbaru. Jika α rendah, forecast lebih stabil dan tidak terlalu sensitif terhadap perubahan jangka pendek. Karena itu, pemilihan parameter α harus diuji berdasarkan performa forecast terhadap historical data.",
      },
      { type: "heading", text: "5. Trend Forecasting" },
      {
        type: "paragraph",
        text: "Jika demand menunjukkan kecenderungan meningkat atau menurun, metode berbasis trend dapat digunakan. Misalnya:",
      },
      {
        type: "table",
        headers: ["Tahun", "Demand"],
        rows: [
          ["2022", "10.000"],
          ["2023", "11.000"],
          ["2024", "12.000"],
          ["2025", "13.000"],
        ],
      },
      {
        type: "paragraph",
        text: "Terdapat indikasi trend peningkatan demand. Dalam kondisi seperti ini, Moving Average sederhana mungkin menghasilkan forecast yang terlambat mengikuti trend. Model trend dapat memberikan estimasi yang lebih sesuai.",
      },
      { type: "heading", text: "6. Regression Forecasting" },
      {
        type: "paragraph",
        text: "Regression dapat digunakan ketika demand dipengaruhi oleh variabel tertentu. Contohnya:",
      },
      {
        type: "quote",
        text: "Demand = f(Harga, Promosi, GDP, Customer, Seasonality)",
      },
      {
        type: "paragraph",
        text: "Misalnya perusahaan ingin mengetahui apakah promosi memengaruhi penjualan. Model sederhana dapat dituliskan:",
      },
      {
        type: "quote",
        text: "Demand = a + b(Promotion)",
      },
      {
        type: "paragraph",
        text: "Dengan regression, perusahaan tidak hanya menggunakan historical demand, tetapi juga dapat memasukkan causal factors. Metode ini lebih kompleks tetapi dapat memberikan insight yang lebih dalam.",
      },

      {
        type: "heading",
        text: "Bagaimana Memilih Metode Forecasting yang Tepat?",
      },
      {
        type: "paragraph",
        text: "Tidak ada satu metode forecasting yang selalu terbaik untuk semua produk. Metode yang tepat tergantung pada pola demand, jumlah data historis, tingkat variability, seasonality, trend, forecast horizon, business context, dan availability of causal variables.",
      },
      {
        type: "table",
        headers: ["Kondisi Demand", "Metode yang Dapat Dipertimbangkan"],
        rows: [
          ["Relatif stabil", "Moving Average"],
          ["Data terbaru lebih relevan", "Weighted Moving Average"],
          ["Perubahan demand cukup cepat", "Exponential Smoothing"],
          ["Memiliki trend", "Trend / Regression"],
          ["Memiliki seasonality", "Seasonal Model"],
          ["Ada faktor penyebab yang jelas", "Regression / Causal Model"],
          ["Data sangat terbatas", "Qualitative Forecast"],
        ],
      },
      {
        type: "paragraph",
        text: "Namun, tabel tersebut hanya merupakan starting point. Metode terbaik seharusnya ditentukan melalui pengujian forecast accuracy, bukan hanya berdasarkan asumsi.",
      },

      { type: "heading", text: "Bagaimana Mengukur Forecast Accuracy?" },
      {
        type: "paragraph",
        text: "Forecast yang terlihat masuk akal belum tentu akurat. Perusahaan perlu mengukur selisih antara actual demand dan forecast. Beberapa ukuran forecast accuracy yang umum digunakan adalah:",
      },
      { type: "heading", text: "1. Forecast Error" },
      {
        type: "quote",
        text: "Error = Actual − Forecast",
      },
      {
        type: "paragraph",
        text: "Contoh: Actual = 1.000, Forecast = 900, maka Error = 1.000 − 900 = 100 unit. Forecast mengalami under-forecast sebesar 100 unit.",
      },
      { type: "heading", text: "2. MAD → Mean Absolute Deviation" },
      {
        type: "quote",
        text: "MAD = Σ|Actual − Forecast| / n",
      },
      {
        type: "paragraph",
        text: "Semakin kecil MAD, semakin kecil rata-rata kesalahan forecast dalam satuan unit. MAD sangat mudah dipahami oleh planner dan operational team.",
      },
      { type: "heading", text: "3. MAPE → Mean Absolute Percentage Error" },
      {
        type: "quote",
        text: "MAPE = (Σ |Actual − Forecast| / Actual) / n × 100%",
      },
      {
        type: "paragraph",
        text: "Contoh: Actual = 1.000, Forecast = 900, maka Absolute Percentage Error = |1.000 − 900| / 1.000 × 100% = 10%. MAPE kemudian dihitung untuk seluruh periode dan dirata-ratakan.",
      },
      {
        type: "paragraph",
        text: "Secara umum, MAPE lebih mudah dikomunikasikan kepada manajemen karena menggunakan persentase. Namun, MAPE memiliki keterbatasan ketika actual demand bernilai nol atau sangat kecil.",
      },
      { type: "heading", text: "4. Forecast Bias" },
      {
        type: "paragraph",
        text: "Forecast accuracy saja belum cukup. Perusahaan juga perlu mengetahui apakah forecast cenderung over forecast atau under forecast.",
      },
      {
        type: "paragraph",
        text: "Misalnya, jika actual selalu lebih tinggi daripada forecast, artinya perusahaan mungkin memiliki kecenderungan under-forecast. Jika kondisi ini terjadi terus-menerus, dampaknya dapat berupa stockout, lost sales, emergency purchasing, dan production shortage.",
      },
      {
        type: "paragraph",
        text: "Karena itu, perusahaan sebaiknya memantau accuracy sekaligus bias.",
      },

      { type: "heading", text: "Contoh Evaluasi Forecast" },
      {
        type: "paragraph",
        text: "Misalkan perusahaan memiliki data:",
      },
      {
        type: "table",
        headers: ["Bulan", "Actual", "Forecast", "Error"],
        rows: [
          ["Jan", "1.000", "900", "100"],
          ["Feb", "1.100", "1.000", "100"],
          ["Mar", "1.200", "1.100", "100"],
          ["Apr", "1.300", "1.200", "100"],
        ],
      },
      {
        type: "paragraph",
        text: "Terlihat bahwa forecast selalu berada di bawah actual. Secara sekilas forecast mungkin terlihat cukup dekat. Namun ada indikasi kuat bahwa forecast memiliki systematic under-forecast bias.",
      },
      {
        type: "paragraph",
        text: "Ini penting karena forecast bias dapat memengaruhi keputusan:",
      },
      {
        type: "quote",
        text: "Forecast → Inventory → Purchasing → Production → Service Level",
      },
      {
        type: "paragraph",
        text: 'Jadi perusahaan tidak cukup hanya bertanya "Berapa persen forecast accuracy kita?", tetapi juga "Apakah forecast kita secara sistematis terlalu tinggi atau terlalu rendah?"',
      },

      {
        type: "heading",
        text: "Forecast Accuracy Bukan Satu-Satunya Ukuran Forecast yang Baik",
      },
      {
        type: "paragraph",
        text: "Forecast yang sangat akurat secara statistik belum tentu paling berguna bagi bisnis. Misalnya Forecast A memiliki MAPE 8% dan Forecast B memiliki MAPE 10%. Secara statistik, Forecast A lebih baik.",
      },
      {
        type: "paragraph",
        text: "Namun jika Forecast A tidak mampu menangkap perubahan demand akibat campaign marketing, sementara Forecast B dapat mengantisipasi campaign tersebut, maka Forecast B mungkin lebih berguna untuk keputusan bisnis.",
      },
      {
        type: "paragraph",
        text: "Karena itu, forecasting perlu menggabungkan statistical forecast dengan business knowledge. Pendekatan ini sering disebut sebagai collaborative forecasting atau bagian dari proses Sales & Operations Planning (S&OP).",
      },

      { type: "heading", text: "Statistical Forecast vs Sales Adjustment" },
      {
        type: "paragraph",
        text: "Dalam praktik perusahaan, forecast sering kali mengalami adjustment dari Sales atau Marketing. Misalnya Statistical Forecast = 10.000 unit, kemudian Sales memberikan informasi bahwa bulan depan ada campaign besar, sehingga forecast disesuaikan menjadi Final Forecast = 12.000 unit.",
      },
      {
        type: "paragraph",
        text: "Proses ini dapat memberikan nilai tambah. Namun, adjustment sebaiknya berbasis data dan dapat ditelusuri. Perusahaan dapat membuat struktur:",
      },
      {
        type: "quote",
        text: "Statistical Forecast → Sales / Marketing Input → Consensus Forecast → Final Forecast",
      },
      {
        type: "paragraph",
        text: "Dengan demikian, perusahaan dapat membedakan apa yang dikatakan model, apa yang ditambahkan oleh business team, dan apa yang akhirnya digunakan sebagai planning number.",
      },

      { type: "heading", text: "Forecasting dan Inventory Management" },
      {
        type: "paragraph",
        text: "Demand forecasting memiliki hubungan yang sangat erat dengan inventory management.",
      },
      {
        type: "quote",
        text: "Under Forecast → Inventory terlalu rendah → Stockout → Lost Sales",
      },
      {
        type: "quote",
        text: "Over Forecast → Inventory terlalu tinggi → Excess Inventory → Capital Tied Up",
      },
      {
        type: "paragraph",
        text: "Karena itu, forecast accuracy merupakan salah satu input penting dalam menentukan inventory policy. Forecast yang lebih baik dapat membantu perusahaan menentukan safety stock, reorder point, purchasing quantity, production plan, dan capacity requirement.",
      },

      { type: "heading", text: "Forecasting dalam Supply Chain" },
      {
        type: "paragraph",
        text: "Forecasting sebenarnya tidak berhenti pada penjualan. Forecast dapat digunakan untuk menghubungkan berbagai proses:",
      },
      {
        type: "quote",
        text: "Demand Forecast → Sales Planning → Production Planning → Material Requirement Planning → Purchasing → Inventory Planning → Warehouse → Distribution",
      },
      {
        type: "paragraph",
        text: "Dengan demikian, forecasting merupakan salah satu input utama dalam supply chain planning. Kesalahan pada forecast dapat menyebar ke seluruh rantai pasok. Fenomena ini sering disebut sebagai Bullwhip Effect, ketika variasi permintaan semakin besar ketika bergerak dari downstream menuju upstream supply chain.",
      },

      { type: "heading", text: "7 Kesalahan Umum dalam Demand Forecasting" },
      {
        type: "heading",
        text: "1. Menggunakan Satu Metode untuk Semua Produk",
      },
      {
        type: "paragraph",
        text: "Tidak semua SKU memiliki demand pattern yang sama. Produk A mungkin stabil, Produk B mungkin seasonal, dan Produk C mungkin intermittent. Karena itu, satu metode untuk seluruh SKU belum tentu optimal.",
      },
      { type: "heading", text: "2. Tidak Memperhatikan Seasonality" },
      {
        type: "paragraph",
        text: "Demand beberapa produk dapat berubah signifikan berdasarkan bulan, hari raya, cuaca, musim, dan periode promosi. Seasonality yang tidak diperhitungkan dapat menyebabkan forecast bias.",
      },
      { type: "heading", text: "3. Hanya Melihat Historical Sales" },
      {
        type: "paragraph",
        text: "Historical data penting, tetapi tidak selalu cukup. Forecast juga perlu mempertimbangkan promotion, price change, competitor, customer project, new product, product discontinuation, dan market condition.",
      },
      { type: "heading", text: "4. Tidak Mengukur Forecast Accuracy" },
      {
        type: "paragraph",
        text: "Tanpa KPI, perusahaan tidak mengetahui apakah metode forecasting benar-benar membaik.",
      },
      { type: "heading", text: "5. Tidak Mengukur Bias" },
      {
        type: "paragraph",
        text: "Forecast dapat terlihat akurat tetapi secara konsisten terlalu tinggi atau terlalu rendah.",
      },
      { type: "heading", text: "6. Sales Adjustment Tanpa Data" },
      {
        type: "paragraph",
        text: "Business knowledge penting, tetapi adjustment yang tidak terukur dapat meningkatkan forecast error.",
      },
      { type: "heading", text: "7. Menganggap Forecast sebagai Angka Pasti" },
      {
        type: "paragraph",
        text: "Forecast selalu mengandung uncertainty. Karena itu, perusahaan perlu memikirkan forecast bersama variability dan risk, bukan hanya satu angka forecast.",
      },

      {
        type: "heading",
        text: "Forecasting yang Baik Membutuhkan Proses, Bukan Sekadar Rumus",
      },
      {
        type: "paragraph",
        text: "Perusahaan dapat membangun forecasting process sederhana sebagai berikut:",
      },
      {
        type: "list",
        items: [
          "Step 1 → Collect Data: kumpulkan historical sales, shipment, order, stockout, promotion, price, dan customer data",
          "Step 2 → Clean Data: identifikasi missing data, outlier, stockout period, abnormal sales, dan data error",
          "Step 3 → Analyze Demand Pattern: identifikasi level, trend, seasonality, variability, dan intermittency",
          "Step 4 → Select Forecasting Method: uji beberapa metode seperti Naive, Moving Average, Weighted Moving Average, Exponential Smoothing, Regression, dan Seasonal Model",
          "Step 5 → Measure Accuracy: gunakan MAD, MAPE, RMSE, dan Bias",
          "Step 6 → Generate Statistical Forecast: model menghasilkan baseline forecast",
          "Step 7 → Add Business Intelligence: Sales, Marketing, Operations, dan Supply Chain memberikan informasi mengenai faktor yang belum tercermin dalam historical data",
          "Step 8 → Consensus Forecast: tim menyepakati forecast yang akan digunakan",
          "Step 9 → Monitor: bandingkan forecast vs actual dan lakukan continuous improvement",
        ],
      },

      { type: "heading", text: "Forecasting dan S&OP" },
      {
        type: "paragraph",
        text: "Pada perusahaan yang lebih matang, forecasting menjadi bagian dari proses Sales & Operations Planning (S&OP). S&OP membantu menyelaraskan:",
      },
      {
        type: "quote",
        text: "Demand ↔ Supply ↔ Inventory ↔ Capacity ↔ Financial Plan",
      },
      {
        type: "paragraph",
        text: "Contohnya, Sales memperkirakan demand 100.000 unit, namun kapasitas produksi hanya 80.000 unit. Maka perusahaan harus mengambil keputusan seperti menambah shift, menggunakan third-party manufacturing, mengubah allocation, menambah inventory sebelumnya, atau memprioritaskan customer tertentu.",
      },
      {
        type: "paragraph",
        text: "Di sinilah forecasting berubah dari sekadar aktivitas statistik menjadi strategic decision support.",
      },

      { type: "heading", text: "Checklist Demand Forecasting" },
      {
        type: "paragraph",
        text: "Gunakan checklist berikut untuk melakukan evaluasi awal:",
      },
      {
        type: "table",
        headers: ["Area", "Pertanyaan"],
        rows: [
          ["Data", "Apakah historical demand tersedia?"],
          [
            "Data Quality",
            "Apakah data sudah dibersihkan dari stockout dan anomaly?",
          ],
          ["Demand Pattern", "Apakah trend dan seasonality sudah dianalisis?"],
          ["Method", "Apakah perusahaan menguji lebih dari satu metode?"],
          ["Accuracy", "Apakah MAPE/MAD diukur?"],
          ["Bias", "Apakah forecast bias dipantau?"],
          [
            "SKU",
            "Apakah metode berbeda digunakan untuk demand pattern berbeda?",
          ],
          [
            "Business Input",
            "Apakah Sales/Marketing memberikan market intelligence?",
          ],
          ["Consensus", "Apakah terdapat proses consensus forecast?"],
          ["Inventory", "Apakah forecast terhubung dengan inventory planning?"],
          ["Review", "Apakah forecast diperbarui secara berkala?"],
        ],
      },
      {
        type: "paragraph",
        text: 'Semakin banyak jawaban "belum", semakin besar peluang perusahaan untuk meningkatkan forecast maturity.',
      },

      { type: "heading", text: "Kesimpulan" },
      {
        type: "paragraph",
        text: "Demand forecasting merupakan salah satu fondasi penting dalam supply chain management. Forecast yang terlalu rendah dapat menyebabkan stockout, lost sales, dan customer service problem. Sedangkan forecast yang terlalu tinggi dapat menyebabkan overstock, excess inventory, dan capital tied up.",
      },
      {
        type: "paragraph",
        text: "Karena itu, perusahaan perlu membangun forecasting process yang menggabungkan:",
      },
      {
        type: "quote",
        text: "Data → Demand Pattern → Statistical Forecast → Business Intelligence → Consensus → Accuracy Measurement → Continuous Improvement",
      },
      {
        type: "paragraph",
        text: "Tidak ada satu metode forecasting yang selalu paling baik. Moving Average dapat cocok untuk demand yang relatif stabil. Weighted Moving Average dapat digunakan ketika data terbaru lebih relevan. Exponential Smoothing dapat digunakan untuk meningkatkan responsiveness terhadap perubahan. Trend dan Regression dapat dipertimbangkan ketika terdapat trend atau causal factors. Sedangkan demand dengan pola seasonal membutuhkan pendekatan yang mampu menangkap seasonality.",
      },
      {
        type: "paragraph",
        text: 'Pada akhirnya, pertanyaan yang lebih tepat bukan "Metode forecasting apa yang paling bagus?", tetapi "Metode forecasting apa yang paling sesuai dengan karakteristik demand, horizon perencanaan, kualitas data, dan keputusan bisnis yang akan dibuat?"',
      },
      {
        type: "paragraph",
        text: "Forecast yang baik bukan forecast yang sekadar menghasilkan angka. Forecast yang baik adalah forecast yang membantu perusahaan membuat keputusan supply chain yang lebih baik.",
      },

      {
        type: "heading",
        text: "Ingin Meningkatkan Forecast Accuracy Perusahaan?",
      },
      {
        type: "paragraph",
        text: "Kesalahan forecasting dapat berdampak langsung pada inventory, purchasing, production, cash flow, dan customer service.",
      },
      {
        type: "paragraph",
        text: "LeanCore Consulting membantu perusahaan melakukan Demand Forecasting Assessment, Forecast Accuracy Analysis, Forecasting Model Development, Inventory Optimization, serta pengembangan Forecasting Dashboard.",
      },
      {
        type: "paragraph",
        text: "Assessment dapat dimulai dengan menganalisis:",
      },
      {
        type: "list",
        items: [
          "Historical demand",
          "Demand pattern",
          "Forecast accuracy",
          "Forecast bias",
          "SKU segmentation",
          "Forecasting method",
          "Inventory impact",
          "Proses consensus forecasting",
        ],
      },
      {
        type: "paragraph",
        text: "Forecasting bukan sekadar memprediksi penjualan. Forecasting adalah dasar untuk membuat keputusan supply chain yang lebih baik.",
      },
      {
        type: "quote",
        text: "Apakah forecast perusahaan Anda sudah cukup akurat untuk menjadi dasar keputusan inventory dan supply chain?",
      },
    ],
  },
];
