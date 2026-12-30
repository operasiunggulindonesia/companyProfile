export interface PublicationContent {
  slug: string;
  type: "BOOK" | "JOURNAL" | "RESEARCH" | "ARTICLE" | "REPORT";
  image: string;
  title: string;
  subtitle?: string;
  authors: string[];
  publisher: string;
  year: string;
  isbn?: string;
  pages?: string;
  fieldofscience?: string;
  category: string;
  description: string;
  purchaseLink?: string;
}

export const publicationsContent: PublicationContent[] = [
  {
    slug: "digital-business-law",
    type: "BOOK",
    image: "/publication/book/LawDig.png",
    title:
      "Digital Business Law: Strategi Hukum, Risiko, dan Tata Kelola untuk Bisnis Digital",
    subtitle: "HUKUM DAN TATA KELOLA DIGITAL",
    authors: [
      "Anak Agung Ayu Puty Andrina, S.M., M.M., CBOA., CPOD.",
      "	Dr. Timotius Febry Christian Wahyu Sutrisno, SE., ST., M.M., M.T., CSCA., CDS.",
      "Alexander Hiro, S.Si., M.M.",
    ],
    publisher: "Penerbit Deepublish",
    pages: "xiv, 418 Halaman",
    year: "2026",
    isbn: "978-634-01-4159-7",
    category: "	Buku Referensi",
    fieldofscience: "Bisnis",
    description:
      "Penelitian bisnis sering kali membutuhkan analisis hubungan yang kompleks antara berbagai konstruk, indikator, dan variabel. Buku ini memperkenalkan Covariance-Based Structural Equation Modeling (CB-SEM) sebagai pendekatan untuk menguji model teoritis secara sistematis dengan bantuan perangkat lunak AMOS. \n \n Pembahasan disusun secara bertahap, mulai dari dasar statistik multivariat, instalasi dan persiapan data, pengembangan measurement model dan structural model, hingga estimasi, evaluasi goodness of fit, validitas, reliabilitas, serta pengujian hipotesis. Contoh penerapan mencakup analisis jalur, mediasi, moderasi, dan analisis multi-kelompok. \n \n Selain membahas cara membaca dan menginterpretasikan keluaran AMOS, buku ini menjelaskan penanganan masalah umum dalam SEM serta penyusunan laporan penelitian. Pembaca juga diajak mengenali perkembangan metode SEM dan alternatif perangkat lunak analisis. Pendekatan tersebut menjadikan buku ini referensi praktis untuk menghubungkan teori, data, dan kesimpulan penelitian secara bertanggung jawab.",
    purchaseLink:
      "https://deepublishstore.com/produk/digital-business-law-strategi-hukum-risiko-dan-tata-kelola-untuk-bisnis-digital/",
  },
  {
    slug: "lean-management",
    type: "BOOK",
    image: "/publication/book/Lean.png",
    title:
      "Lean Management: Konsep, Filosofi, dan Implementasi Operational Excellence",
    subtitle: "MANAJEMEN OPERASI",
    authors: [
      "Anak Agung Ayu Puty Andrina, S.M., M.M., CBOA., CPOD.",
      "	Dr. Timotius Febry Christian Wahyu Sutrisno, SE., ST., M.M., M.T., CSCA., CDS.",
      "Alexander Hiro, S.Si., M.M.",
    ],
    publisher: "Penerbit Deepublish",
    year: "2026",
    isbn: "978-634-01-4161-0",
    category: "Buku Referensi",
    fieldofscience: "Manajemen",
    pages: "xiv, 449 hlm",
    description:
      "Lean Management merupakan filosofi dan sistem manajemen yang berorientasi pada penciptaan nilai bagi pelanggan melalui pengurangan pemborosan, pengelolaan aliran kerja, dan perbaikan berkelanjutan. Buku ini mengajak pembaca memahami Lean melampaui sekadar penggunaan alat perbaikan proses. \n \n Pembahasan dalam 10 bab mencakup sejarah dan prinsip Lean Thinking, identifikasi waste, value stream mapping, sistem flow dan pull, standardisasi, pemecahan masalah, serta berbagai Lean tools. Materi juga menekankan peran kepemimpinan, pengembangan kapabilitas manusia, budaya Kaizen, dan pengukuran kinerja sebagai fondasi keberhasilan transformasi Lean. \n \n Buku ini menghubungkan prinsip Lean dengan praktik manufaktur, logistik, jasa, dan proses digital melalui ilustrasi kasus, kerangka implementasi, dan panduan perbaikan. Pembaca dibekali perspektif untuk merancang sistem operational excellence yang terintegrasi, membangun pembelajaran organisasi, serta mempertahankan hasil perbaikan secara berkelanjutan.",
    purchaseLink:
      "https://deepublishstore.com/produk/buku-lean-management-konsep-filosofi-dan-implementasi-operational-excellence/",
  },
  {
    slug: "sistem-informasi-manajemen-bisnis-digital",
    type: "BOOK",
    image: "/publication/book/MIS.png",
    title: "Sistem Informasi Management pada Bisnis Digital",
    subtitle: "TEKNOLOGI DAN STRATEGI BISNIS",
    authors: [
      "	Dr. Timotius Febry Christian Wahyu Sutrisno, SE., ST., M.M., M.T., CSCA., CDS.",
      "Alexander Hiro, S.Si., M.M.",
      "Yopy Junianto, S.E., M.S.A., CAP.",
      "Anak Agung Ayu Puty Andrina, S.M., M.M., CBOA., CPOD.",
      "Sasannaditya Surya Wang, S.T., M.B.A.",
    ],
    publisher: "Penerbit Deepublish",
    year: "2026",
    isbn: "978-634-01-2270-1",
    category: "Buku Referensi",
    fieldofscience: "	Manajemen",
    pages: "XIV, 351 hlm",
    description:
      "Transformasi digital menempatkan sistem informasi sebagai bagian integral dari strategi dan operasi organisasi. Buku ini membahas bagaimana teknologi, data, manusia, dan proses bisnis dapat dikelola secara terpadu untuk menciptakan nilai, meningkatkan efisiensi, dan mendukung keunggulan kompetitif. \n \n Pembahasan mencakup e-bisnis, kolaborasi, strategi organisasi, etika, infrastruktur teknologi, basis data, business intelligence, serta inovasi seperti komputasi awan, kecerdasan buatan, dan analitik data. Konsep tersebut dihubungkan dengan pengelolaan rantai pasok, hubungan pelanggan, perdagangan elektronik, dan manajemen pengetahuan. \n \n Buku ini juga menjelaskan peran sistem informasi dalam pengambilan keputusan dan pengelolaan fungsi penjualan, pembelian, sumber daya manusia, produksi, dan keuangan. Melalui pembahasan konseptual dan konteks penerapan bisnis, pembaca memperoleh perspektif menyeluruh mengenai bagaimana sistem informasi dapat dirancang dan dimanfaatkan untuk mendukung kinerja organisasi.",
    purchaseLink:
      "https://deepublishstore.com/produk/buku-sistem-informasi-management-pada-bisnis-digital/",
  },
  {
    slug: "cb-sem-amos",
    type: "BOOK",
    image: "/publication/book/AMos.png",
    title: "Buku CB-SEM dengan AMOS Teori dan Aplikasi",
    subtitle: "METODOLOGI PENELITIAN",
    authors: [
      "	Dr. Timotius Febry Christian Wahyu Sutrisno, SE., ST., MM., MT., CSCA., CDS.",
      "Alexander Hiro Wibisono, S.Si., M.M.",
      "Anak Agung Ayu Puty Andrina, S.M., M.M., CBOA., CPOD.",
    ],
    publisher: "Penerbit Deepublish",
    year: "2025",
    isbn: "978-634-01-1275-7",
    category: "Buku Referensi",
    fieldofscience: "Ilmu Komputer",
    pages: "xiv, 220 hlm",
    description:
      "Penelitian bisnis sering kali membutuhkan analisis hubungan yang kompleks antara berbagai konstruk, indikator, dan variabel. Buku ini memperkenalkan Covariance-Based Structural Equation Modeling (CB-SEM) sebagai pendekatan untuk menguji model teoritis secara sistematis dengan bantuan perangkat lunak AMOS. \n \n Pembahasan disusun secara bertahap, mulai dari dasar statistik multivariat, instalasi dan persiapan data, pengembangan measurement model dan structural model, hingga estimasi, evaluasi goodness of fit, validitas, reliabilitas, serta pengujian hipotesis. Contoh penerapan mencakup analisis jalur, mediasi, moderasi, dan analisis multi-kelompok. \n \n Selain membahas cara membaca dan menginterpretasikan keluaran AMOS, buku ini menjelaskan penanganan masalah umum dalam SEM serta penyusunan laporan penelitian. Pembaca juga diajak mengenali perkembangan metode SEM dan alternatif perangkat lunak analisis. Pendekatan tersebut menjadikan buku ini referensi praktis untuk menghubungkan teori, data, dan kesimpulan penelitian secara bertanggung jawab.",
    purchaseLink:
      "https://deepublishstore.com/produk/buku-cb-sem-dengan-amos-teori-dan-aplikasi/",
  },
  {
    slug: "jasp-riset-bisnis",
    type: "BOOK",
    image: "/publication/book/JASP.png",
    title:
      "Buku JASP Untuk Riset Bisnis Panduan Praktis Analisis Statistik Kuantitatif",
    subtitle: "ANALISIS DATA KUANTITATIF",
    authors: [
      "	Dr. Timotius Febry Christian Wahyu Sutrisno, S.E., S.T., M.M., M.T., CSCA., CDS.",
      "Alexander Hiro Wibisono, S.Si., M.M.",
      "Anak Agung Ayu Puty Andrina, S.M., M.M., CBOA., CPOD",
      "Dr. Gracia Ongkowijoyo, S.E., M.Sc., CSBSP., CIPE., CLS.",
    ],
    publisher: "Penerbit Deepublish",
    year: "2025",
    isbn: "978-634-01-1460-7",
    category: "	Buku Referensi",
    fieldofscience: "Ekonomi",
    pages: "xiv, 230 hlm",
    description:
      "Kemampuan mengolah dan menginterpretasikan data merupakan bagian penting dari riset bisnis modern. Buku ini memperkenalkan JASP (Jeffreys’s Amazing Statistics Program), perangkat lunak statistik yang membantu pembaca melakukan analisis kuantitatif melalui antarmuka yang intuitif. \n \n Materi mencakup pengenalan JASP, persiapan dataset, statistik deskriptif dan inferensial, serta berbagai teknik analisis univariat, bivariat, dan multivariat. Penjelasan dilengkapidengan contoh riset bisnis yang mengangkat strategi hibrida, kapasitas adaptif, dan inovasi produk, sehingga pembaca dapat memahami penerapan statistik dalam persoalan manajemen. \n \n Buku ini juga membahas visualisasi data, interpretasi keluaran statistik, dan penyampaian hasil kepada pemangku kepentingan. Dengan menghubungkan konsep statistik dan praktik penelitian, buku ini membantu pembaca memilih metode analisis yang relevan serta menyusun kesimpulan berbasis bukti untuk mendukung keputusan bisnis.",
    purchaseLink:
      "https://deepublishstore.com/produk/buku-jasp-untuk-riset-bisnis-panduan-praktis-analisis-statistik-kuantitatif/",
  },
];
