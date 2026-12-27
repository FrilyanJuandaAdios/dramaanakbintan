// Isi awal film. Dipakai sekali untuk mengisi CMS, setelah itu perubahan dilakukan di /admin.
//
// status: "didanai" | "tayang" | "pengembangan"
import * as layla from "./layla";

export const films = [
  {
    slug: "layla",
    title: "Layla",
    subtitle: "Dosa dan Luka",
    status: "didanai",
    genre: "Drama, Thriller",
    duration: "25–30 menit",
    stage: "Persiapan syuting",
    year: "2027",
    summary: layla.hook,
    still: "/img/film/layla.webp",
    stillAlt: "Lukisan sosok perempuan dari helai cahaya biru kehijauan",
    logo: "/img/film/layla-logo.webp",
    contentNote: "Film ini mengangkat tema kekerasan seksual dan bunuh diri.",
    synopsis: layla.synopsis,
    characters: layla.characters,
    why: { paragraphs: [...layla.whyItMatters.paragraphs, layla.whyItMatters.closing] },
    og: "/img/og-layla.jpg",
    team: [layla.director, ...layla.producers],
    schedule: layla.schedule,
    scheduleNote: layla.scheduleNote,
    crew: layla.crew.filter((c) => c.role),
    sponsorship: layla.sponsorship,
    campaign: {
      // true = angka contoh untuk pratinjau desain. Ubah ke false hanya setelah
      // target, tanggal, dan jumlah pendukung di bawah ini diisi angka asli.
      demo: true,
      target: 25000000,
      endsAt: "2027-01-31",
      tiers: [
        {
          id: "teman",
          name: "Teman",
          price: 50000,
          perk: "Namamu muncul di credit film, dan kamu nonton lebih dulu sebelum orang lain.",
          backers: 25,
        },
        {
          id: "pendukung",
          name: "Pendukung",
          price: 100000,
          perk: "Semua di paket Teman, ditambah video di balik layar dan hak ikut memilih poster.",
          backers: 30,
        },
        {
          id: "sahabat",
          name: "Sahabat",
          price: 250000,
          perk: "Semua di paket Pendukung, ditambah undangan nonton bareng dan ngobrol langsung dengan tim.",
          backers: 8,
        },
        {
          id: "karakter",
          name: "Karakter",
          price: 500000,
          perk: "Semua di paket Sahabat, dan namamu dipakai sebagai nama karakter.",
          backers: 2,
          limit: 5,
        },
        {
          id: "partner",
          name: "Partner",
          price: 1500000,
          perk: "Produk usahamu muncul di film, ditambah video pendek untuk promosi.",
          backers: 1,
          limit: 2,
        },
      ],
      // Pos biaya diambil dari anggaran di LaylaProposal.pdf
      budget: [
        { label: "Sewa kamera, lensa, lampu, dan audio", amount: 13515000 },
        { label: "Makan dan minum kru, 8 hari syuting", amount: 8720000 },
        { label: "Sewa tiga lokasi", amount: 1500000 },
        { label: "Transportasi", amount: 800000 },
        { label: "Cadangan", amount: 465000 },
      ],
    },
  },
  {
    slug: "menata-kala",
    title: "Menata Kala",
    status: "tayang",
    genre: "Drama, Romansa",
    summary: "Mencintai kadang berarti memperkenalkan diri kepada orang yang sama, setiap hari.",
    synopsis: [
      "Ketika ingatan perlahan menghapus wajah yang pernah paling akrab, seorang suami memilih tetap tinggal. Bukan untuk memaksa kenangan kembali, melainkan untuk menciptakan alasan baru agar cinta bisa lahir sekali lagi.",
    ],
    still: "/img/film/menata-kala.webp",
    focus: 0, // titik potong atas-bawah di layar beranda (0 atas, 100 bawah)
    videoId: "x90CVLVj1rw",
  },
  {
    slug: "hari-raya-tanpa-emak",
    title: "Hari Raya Tanpa Emak",
    status: "tayang",
    genre: "Drama, Keluarga",
    summary: "Lebaran pertama Amira tanpa sang ibu.",
    synopsis: [
      "Dua hari menjelang Lebaran, Amira harus menghadapi hari raya pertamanya tanpa sang ibu. Di tengah kerinduan yang tak terucap, sang ayah diam-diam berjuang sepanjang malam demi menyelesaikan satu hal kecil yang sangat berarti bagi putrinya.",
    ],
    still: "/img/film/hari-raya-tanpa-emak.webp",
    focus: 25, // titik potong atas-bawah di layar beranda (0 atas, 100 bawah)
    videoId: "WLUv0ypDfvo",
  },
  {
    slug: "ketika-kita-tidak-lagi-sendiri",
    title: "Ketika Kita Tidak Lagi Sendiri",
    status: "tayang",
    genre: "Drama, Keluarga",
    summary: "Ayah pulang setelah sepuluh tahun pergi.",
    synopsis: [
      "Di tengah duka kehilangan seorang ibu, tiga bersaudara harus menghadapi kepulangan ayah yang telah sepuluh tahun meninggalkan mereka. Luka lama kembali terbuka, amarah yang terpendam akhirnya bersuara.",
      "Irham, sang anak sulung yang selama ini menjadi tulang punggung keluarga, dipaksa memilih: terus menyimpan dendam atau belajar memaafkan.",
    ],
    still: "/img/film/ketika-kita-tidak-lagi-sendiri.webp",
    focus: 0, // titik potong atas-bawah di layar beranda (0 atas, 100 bawah)
    videoId: "-q_wSLbXhIE",
  },
  {
    slug: "saudade",
    title: "Saudade",
    status: "tayang",
    genre: "Film pendek",
    award: "ASEAN-Japan Centre 2025, Jepang",
    summary: "ASEAN-Japan Centre 2025, Jepang.",
    synopsis: [],
    still: "/img/film/saudade.webp",
  },
  {
    slug: "baju-kurung",
    title: "Baju Kurung",
    status: "tayang",
    genre: "Drama, Keluarga",
    award: "Juara 1 Bintan Pemuda Festival 2024",
    summary: "Nizam pergi merantau, Azmi yang menanggung rumah.",
    synopsis: [
      "Nizam meninggalkan keluarganya untuk mencari pekerjaan di kota. Meskipun ibu dan adiknya hidup dalam keterbatasan, Nizam bersikeras pergi untuk mengubah nasib keluarganya. Saat Azmi, adiknya, mencoba meneruskan tanggung jawab itu, sebuah kecelakaan tragis terjadi.",
    ],
    still: "/img/film/baju-kurung.webp",
    focus: 40, // titik potong atas-bawah di layar beranda (0 atas, 100 bawah)
    videoId: "qX2PZhwS8Mk",
  },
  {
    slug: "kasut-untuk-mak-ngah",
    title: "Kasut Untuk Mak Ngah",
    status: "tayang",
    genre: "Drama, Keluarga",
    summary: "Kasih sayang yang tidak pernah mendapat balasan.",
    synopsis: [
      "Seorang anak yatim piatu berusaha keras membahagiakan rumah barunya, meskipun harapan tampak jauh. Akankah ketulusannya akhirnya menyentuh hati mereka?",
    ],
    still: "/img/film/kasut-untuk-mak-ngah.webp",
    focus: 0, // titik potong atas-bawah di layar beranda (0 atas, 100 bawah)
    videoId: "uUGi6uewrDc",
  },
  {
    slug: "dibalik-luka-lama",
    title: "Dibalik Luka Lama",
    status: "tayang",
    genre: "Drama, Keluarga",
    summary: "Memaafkan, atau terus terjebak di masa lalu.",
    synopsis: [
      "Dalam suasana Lebaran yang seharusnya penuh kebahagiaan, Izwan justru dihadapkan pada amarah dan luka lama. Akankah ia terus terjebak dalam masa lalu, atau memilih memaafkan dan melangkah ke depan?",
    ],
    still: "/img/film/dibalik-luka-lama.webp",
    videoId: "z6WdME5yjyY",
  },
  {
    slug: "bapak-aku-pelaut",
    title: "Bapak Aku Pelaut",
    status: "tayang",
    genre: "Keluarga",
    award: "Peserta BI Digital Content Competition 2024",
    summary: "Pulang bawa uang warna-warni dari seluruh dunia.",
    synopsis: ["Bapak pulang membawa uang warna-warni dari seluruh dunia."],
    still: "/img/film/bapak-aku-pelaut.webp",
    focus: 40, // titik potong atas-bawah di layar beranda (0 atas, 100 bawah)
    videoId: "EjzFkVyJ91Q",
  },
  {
    slug: "sssstt",
    title: "Sssstt...",
    status: "tayang",
    genre: "Horor",
    summary: "Lembur sendirian, tapi ada yang berbisik.",
    synopsis: [
      "Aris sedang lembur di kamar remang-remangnya sambil mendengarkan radio tua. Malam yang tenang berubah mencekam ketika laptopnya tiba-tiba lenyap, lalu muncul lagi, bersinar di dalam lemari. Saat ia mendekat, seorang perempuan misterius berbisik pelan.",
    ],
    still: "/img/film/sssstt.webp",
    focus: 75, // titik potong atas-bawah di layar beranda (0 atas, 100 bawah)
    videoId: "6sbGrUXYSFA",
  },
  {
    slug: "konde-mak-cik",
    title: "Konde Mak Cik",
    status: "tayang",
    genre: "Horor",
    summary: "Ajakan mampir yang ramah, di rumah yang terlalu sepi.",
    synopsis: [
      "Di sebuah rumah tua yang sunyi, seorang Mak Cik dengan telaten membuat konde dari rambut. Suasana berubah ketika seorang anak perempuan berambut panjang melintas dan mampir ke rumahnya.",
    ],
    still: "/img/film/konde-mak-cik.webp",
    videoId: "MQ4SAhfDCNA",
  },
  {
    slug: "seuntai-rindu-di-ujung-waktu",
    title: "Seuntai Rindu di Ujung Waktu",
    status: "pengembangan",
    genre: "Drama",
    stage: "Pra-produksi",
    summary: "Ketika detik terakhir tiba, yang tersisa adalah rindu yang tidak tahu ke mana harus pergi.",
  },
  {
    slug: "cangkir-terakhir",
    title: "Cangkir Terakhir",
    status: "pengembangan",
    genre: "Romansa",
    stage: "Pengembangan cerita",
    summary: "Di ujung percakapan terakhir, selalu ada hal yang tidak pernah terucap.",
  },
];
