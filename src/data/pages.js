// Isi awal halaman yang bisa diubah lewat CMS (Beranda dan Tentang)
import { missions, pillars, roadmap, vision } from "./site";

export const beranda = {
  title: ["Punya cerita?", "Ayo kita filmkan."],
  intro: "Kamu bawa ceritanya. Kami bawa tim filmnya. Penonton bantu danai.",
  steps: [
    { title: "Kirim ceritamu", text: "Cukup satu halaman, tidak perlu naskah." },
    { title: "Dipilih, lalu didanai bareng", text: "Penonton ikut memilih dan mendanai." },
    { title: "Syuting sampai tayang", text: "Kamu ikut prosesnya, dan duduk di barisan depan." },
  ],
  teamTitle: "Kami anak Bintan yang bikin film",
  storyTitle: "Cerita apa yang selama ini kamu simpan?",
};

export const tentang = {
  motto: "Berkarya dengan nilai, bercerita untuk dunia.",
  storyTitle: "“Bang Juan, suka bikin cinematic nggak?”",
  storyText:
    "Pertanyaan Rafly ke Juanda saat training kerja di PT Esco Bintan. Yang satu suka akting dan cerita, yang satu suka kamera. Dari situ ADAB lahir.",
  storyPhoto: "/img/tim/juan-rafly.webp",
  storyPhotoAlt: "Rafly dan Juanda, pendiri ADAB, tersenyum di pantai",
  pillars,
  vision,
  missions,
  roadmap,
  reels: [1, 2, 3, 4, 5, 6].map((n) => ({ photo: `/img/patahpulih/${n}.webp` })),
};
