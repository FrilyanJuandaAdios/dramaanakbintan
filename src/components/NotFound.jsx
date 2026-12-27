import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap section">
      <h1 className="h-page">Adegan ini tidak ada</h1>
      <p className="mt-6 text-[19px]">Halamannya mungkin sudah pindah.</p>
      <Link href="/film" className="btn btn-seat mt-7">Lihat semua film</Link>
    </section>
  );
}
