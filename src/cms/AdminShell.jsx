import Image from "next/image";
import Link from "next/link";
import { logout } from "@/app/admin/actions";
import { storeKind } from "@/lib/store";
import { collections, pages } from "./schema";

const nav = [
  ...Object.entries(collections).map(([k, s]) => ({ href: `/admin/${k}`, name: s.label, key: k })),
  ...Object.entries(pages).map(([k, s]) => ({ href: `/admin/halaman/${k}`, name: s.label, key: k })),
];

export default function AdminShell({ active, children }) {
  return (
    <>
      <header className="bg-ink text-white">
        <div className="mx-auto max-w-[900px] px-5 sm:px-6">
          <div className="flex items-center justify-between gap-4 pt-4">
            <Image src="/img/logo-putih.webp" alt="ADAB Productions" width={900} height={203} priority sizes="150px" className="h-[30px] w-auto" />
            <div className="flex items-center gap-5">
              <Link href="/" target="_blank" className="py-2.5 hover:underline">Lihat website</Link>
              <form action={logout}><button className="py-2.5 hover:underline">Keluar</button></form>
            </div>
          </div>
          <nav aria-label="Bagian website" className="no-bar -mx-5 mt-2 flex justify-between gap-3 overflow-x-auto text-[15px] sm:justify-start sm:gap-6 sm:text-[17px] px-5 sm:mx-0 sm:px-0">
            {nav.map((n) => (
              <Link key={n.key} href={n.href} aria-current={n.key === active ? "page" : undefined}
                className="shrink-0 border-b-4 border-transparent py-3 font-bold text-[#c8c8c8] hover:text-white aria-[current]:border-seat aria-[current]:text-white">
                {n.name}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      {storeKind === "readonly" && (
        <p className="bg-seat px-5 py-4 text-center font-bold">Database belum disambungkan, jadi perubahan belum bisa disimpan.</p>
      )}
      {storeKind === "file" && (
        <p className="bg-mist px-5 py-3 text-center text-[15px]">Mode coba: perubahan hanya tersimpan di laptop ini.</p>
      )}
      <main className="mx-auto max-w-[900px] px-5 pb-24 pt-10 sm:px-6 sm:pt-14">{children}</main>
    </>
  );
}
