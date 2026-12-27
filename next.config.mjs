/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false, // lencana mode dev menutupi tombol Simpan di /admin
  images: { formats: ["image/avif", "image/webp"] },
  // Alamat lama tetap jalan supaya tautan yang sudah tersebar tidak mati
  async redirects() {
    return [
      { source: "/about", destination: "/tentang", permanent: false },
      { source: "/projectpage", destination: "/film", permanent: false },
      { source: "/layla", destination: "/film/layla", permanent: false },
      { source: "/programpage", destination: "/program", permanent: false },
      { source: "/contact", destination: "/kontak", permanent: false },
    ];
  },
};

export default nextConfig;
