"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menu = [
  { name: "Film", path: "/film" },
  { name: "Tentang", path: "/tentang" },
  { name: "Program", path: "/program" },
  { name: "Kontak", path: "/kontak" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [open]);

  const active = (path) => (pathname.startsWith(path) ? "page" : undefined);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="wrap flex h-[68px] items-center justify-between">
        <Link href="/" aria-label="ADAB Productions, ke beranda" className="py-2">
          <Image src="/img/logo-merah.webp" alt="" width={900} height={211} priority sizes="180px" className="h-[38px] w-auto" />
        </Link>

        <nav aria-label="Menu utama" className="hidden items-center gap-7 md:flex">
          {menu.map((m) => (
            <Link
              key={m.path}
              href={m.path}
              aria-current={active(m.path)}
              className="py-2 font-medium decoration-seat decoration-[3px] underline-offset-8 hover:underline aria-[current]:underline"
            >
              {m.name}
            </Link>
          ))}
          <Link href="/kirim-cerita" className="btn btn-seat min-h-[44px] px-5 py-2">
            Kirim cerita
          </Link>
        </nav>

        <button
          type="button"
          className="-mr-3 min-h-[44px] px-3 font-bold md:hidden"
          aria-expanded={open}
          aria-controls="menu-hp"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Tutup" : "Menu"}
        </button>
      </div>

      {open && (
        <nav
          id="menu-hp"
          aria-label="Menu utama"
          className="wrap fixed inset-x-0 bottom-0 top-[68px] flex flex-col overflow-y-auto bg-white pb-8 pt-4 md:hidden"
        >
          {[{ name: "Beranda", path: "/" }, ...menu].map((m) => (
            <Link
              key={m.path}
              href={m.path}
              onClick={() => setOpen(false)}
              className="py-2.5 text-[2.25rem] font-black leading-tight tracking-[-0.025em]"
            >
              {m.name}
            </Link>
          ))}
          <Link href="/kirim-cerita" onClick={() => setOpen(false)} className="btn btn-seat mt-auto">
            Kirim cerita
          </Link>
        </nav>
      )}
    </header>
  );
}
