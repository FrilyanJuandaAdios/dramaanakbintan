import { draftMode } from "next/headers";
import Header from "./Header";
import Footer from "./Footer";

// Bingkai semua halaman website. Halaman /admin punya bingkai sendiri.
export default async function Shell({ children }) {
  const preview = (await draftMode()).isEnabled;
  return (
    <>
      <a href="#isi" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:p-3">
        Langsung ke isi
      </a>
      {preview && (
        <p className="bg-ink px-5 py-3 text-center text-white">
          Pratinjau: film yang disembunyikan ikut terlihat, hanya olehmu.{" "}
          {/* Bukan next/link: jangan sampai terbuka sendiri oleh prefetch */}
          <a href="/admin/pratinjau?tutup=1" className="link">Tutup pratinjau</a>
        </p>
      )}
      <Header />
      <main id="isi">{children}</main>
      <Footer />
    </>
  );
}
