// Daftar isian CMS. Menambah isian baru cukup menambah satu baris di sini:
// formulir dan pemeriksaannya mengikuti.
const didanai = (d) => d.status === "didanai";
const tayang = (d) => d.status === "tayang";

export const STATUS = { didanai: "Sedang didanai", tayang: "Sudah tayang", pengembangan: "Segera" };

const film = {
  label: "Film",
  one: "film",
  title: "title",
  image: "still",
  newOnTop: true,
  blank: { status: "pengembangan", published: false, focus: 50, campaign: { demo: false, tiers: [], budget: [] } },
  sections: [
    {
      title: "Film",
      fields: [
        { name: "title", label: "Judul", type: "text", required: true, max: 80 },
        { name: "status", label: "Status", type: "choice", options: STATUS },
        { name: "published", label: "Tampilkan di website", type: "toggle", help: "Matikan kalau isinya belum siap." },
        { name: "still", label: "Gambar utama", type: "image", help: "Gambar mendatar, tanpa tulisan.", needed: (d) => d.status !== "pengembangan" },
        { name: "focus", label: "Potongan gambar di layar beranda", type: "focus", image: "still", when: tayang },
        { name: "videoId", label: "Link YouTube", type: "youtube", when: tayang },
        { name: "stage", label: "Sekarang sampai tahap apa?", type: "text", placeholder: "Pra-produksi", when: (d) => !tayang(d) },
        { name: "genre", label: "Genre", type: "text", placeholder: "Drama, Keluarga" },
        { name: "award", label: "Penghargaan", type: "text", when: tayang },
        { name: "summary", label: "Satu kalimat tentang film ini", type: "text", max: 220, help: "Muncul di Google dan saat link dibagikan." },
        { name: "synopsis", label: "Sinopsis", type: "paragraphs" },
      ],
    },
    {
      title: "Pendanaan",
      when: didanai,
      fields: [
        {
          name: "campaign", type: "group", fields: [
            { name: "target", label: "Target dana", type: "money", needed: () => true },
            { name: "endsAt", label: "Hari terakhir", type: "date", needed: () => true },
            { name: "demo", label: "Ini masih angka contoh", type: "toggle", help: "Menampilkan tulisan “angka contoh” di website." },
            {
              name: "tiers", label: "Paket dukungan", type: "list", add: "Tambah paket", title: "name", needed: () => true,
              guard: (t) => t.backers > 0 && `Paket ini sudah punya ${t.backers} pendukung. Dananya ikut hilang dari total. Tetap hapus?`,
              fields: [
                { name: "id", type: "id", from: "name" },
                { name: "name", label: "Nama paket", type: "text", required: true, max: 40 },
                { name: "price", label: "Harga", type: "money", required: true },
                { name: "perk", label: "Yang didapat pendukung", type: "textarea", required: true, max: 400 },
                { name: "limit", label: "Jumlah tersedia", type: "number", help: "Kosongkan kalau tidak dibatasi." },
                { name: "backers", label: "Pendukung saat ini", type: "number", help: "Diisi manual sampai pembayaran online aktif." },
              ],
            },
            {
              name: "budget", label: "Dananya untuk apa", type: "list", add: "Tambah biaya", title: "label",
              fields: [
                { name: "label", label: "Keperluan", type: "text", required: true },
                { name: "amount", label: "Biaya", type: "money", required: true },
              ],
            },
          ],
        },
      ],
    },
    {
      title: "Halaman pendanaan, lebih lengkap",
      note: "Semua opsional. Yang kosong tidak muncul.",
      when: didanai,
      fields: [
        { name: "logo", label: "Logo judul", type: "image", help: "PNG transparan berwarna terang. Kalau kosong, judul ditulis biasa." },
        { name: "year", label: "Tahun tayang", type: "text", max: 10 },
        { name: "contentNote", label: "Peringatan isi", type: "text", max: 300 },
        {
          name: "why", type: "group", fields: [
            { name: "paragraphs", label: "Kenapa cerita ini penting", type: "paragraphs" },
          ],
        },
        {
          name: "characters", label: "Tokoh", type: "list", add: "Tambah tokoh", title: "name",
          fields: [
            { name: "name", label: "Nama tokoh", type: "text", required: true },
            { name: "intro", label: "Siapa dia?", type: "textarea" },
          ],
        },
        {
          name: "schedule", label: "Jadwal", type: "list", add: "Tambah jadwal", title: "stage",
          fields: [
            { name: "stage", label: "Tahap", type: "text", required: true },
            { name: "start", label: "Mulai", type: "date", required: true },
            { name: "end", label: "Selesai", type: "date", required: true },
            { name: "activity", label: "Kegiatan", type: "textarea" },
          ],
        },
        { name: "scheduleNote", label: "Catatan jadwal", type: "textarea" },
        {
          name: "team", label: "Pembuat utama", type: "list", add: "Tambah orang", title: "name",
          fields: [
            { name: "name", label: "Nama", type: "text", required: true },
            { name: "role", label: "Peran", type: "text" },
            { name: "photo", label: "Foto", type: "image", required: true },
          ],
        },
        {
          name: "crew", label: "Semua kru", type: "list", add: "Tambah bagian", title: "role",
          fields: [
            { name: "role", label: "Bagian", type: "text", required: true },
            { name: "names", label: "Nama, satu per baris", type: "lines" },
          ],
        },
        {
          name: "sponsorship", type: "group", fields: [
            { name: "proposalUrl", label: "Link proposal sponsor", type: "url" },
            { name: "benefits", label: "Yang didapat sponsor, satu per baris", type: "lines" },
          ],
        },
      ],
    },
  ],
};

const program = {
  label: "Program",
  one: "program",
  title: "title",
  image: "photo",
  blank: {},
  sections: [
    {
      title: "Program",
      fields: [
        { name: "title", label: "Nama program", type: "text", required: true, max: 80 },
        { name: "photo", label: "Foto", type: "image", required: true },
        { name: "short", label: "Satu kalimat singkat", type: "text", max: 140 },
        { name: "text", label: "Penjelasan", type: "textarea" },
        { name: "does", label: "Yang dilakukan peserta, satu per baris", type: "lines" },
        { name: "gets", label: "Yang didapat peserta, satu per baris", type: "lines" },
        { name: "audience", label: "Untuk siapa?", type: "textarea" },
        { name: "form", label: "Nama di pilihan formulir kontak", type: "text", help: "Kalau kosong, dipakai nama program." },
      ],
    },
  ],
};

const tim = {
  label: "Tim",
  one: "anggota tim",
  title: "name",
  image: "photo",
  blank: {},
  sections: [
    {
      title: "Anggota tim",
      fields: [
        { name: "name", label: "Nama", type: "text", required: true, max: 80 },
        { name: "role", label: "Peran", type: "text" },
        { name: "photo", label: "Foto", type: "image", required: true, help: "Foto tegak paling pas." },
      ],
    },
  ],
};

const beranda = {
  label: "Beranda",
  sections: [
    {
      title: "Pembuka",
      fields: [
        { name: "title", label: "Judul besar, satu baris per baris", type: "lines", required: true },
        { name: "intro", label: "Kalimat di sebelahnya", type: "textarea" },
      ],
    },
    {
      title: "Langkah",
      fields: [
        {
          name: "steps", label: "Dari cerita jadi film", type: "list", add: "Tambah langkah", title: "title",
          fields: [
            { name: "title", label: "Langkah", type: "text", required: true },
            { name: "text", label: "Penjelasan", type: "text" },
          ],
        },
      ],
    },
    {
      title: "Bagian bawah",
      fields: [
        { name: "teamTitle", label: "Judul bagian tim", type: "text", required: true },
        { name: "storyTitle", label: "Ajakan kirim cerita", type: "text", required: true },
      ],
    },
  ],
};

const tentang = {
  label: "Tentang",
  sections: [
    {
      title: "Cerita ADAB",
      fields: [
        { name: "motto", label: "Motto", type: "text" },
        { name: "storyTitle", label: "Judul cerita", type: "text", required: true },
        { name: "storyText", label: "Cerita", type: "textarea" },
        { name: "storyPhoto", label: "Foto", type: "image", required: true },
      ],
    },
    {
      title: "Pilar, visi, dan rencana",
      fields: [
        {
          name: "pillars", label: "Pilar", type: "list", add: "Tambah pilar", title: "title",
          fields: [
            { name: "title", label: "Nama pilar", type: "text", required: true },
            { name: "text", label: "Penjelasan", type: "textarea" },
          ],
        },
        { name: "vision", label: "Visi", type: "textarea" },
        { name: "missions", label: "Misi, satu per baris", type: "lines" },
        {
          name: "roadmap", label: "Rencana", type: "list", add: "Tambah tahun", title: "year",
          fields: [
            { name: "year", label: "Tahun", type: "text", required: true },
            { name: "title", label: "Tema", type: "text" },
            { name: "items", label: "Rencana, satu per baris", type: "lines" },
          ],
        },
      ],
    },
    {
      title: "Patah Pulih",
      fields: [
        {
          name: "reels", label: "Gambar reels", type: "list", add: "Tambah gambar",
          fields: [{ name: "photo", label: "Gambar tegak", type: "image", required: true }],
        },
      ],
    },
  ],
};

const kontak = {
  label: "Kontak",
  sections: [
    {
      title: "Kontak dan media sosial",
      fields: [
        { name: "whatsapp", label: "Nomor WhatsApp", type: "phone", required: true },
        { name: "email", label: "Email", type: "email", required: true },
        { name: "instagram", label: "Instagram ADAB", type: "url", required: true },
        { name: "patahPulih", label: "Instagram Patah Pulih", type: "url", required: true },
        { name: "youtube", label: "YouTube", type: "url", required: true },
      ],
    },
  ],
};

export const collections = { film, program, tim };
export const pages = { beranda, tentang, kontak };
export const schemaOf = (type, id) => (type === "halaman" ? pages[id] : collections[type]);
