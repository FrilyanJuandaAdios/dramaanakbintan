import Image from "next/image";
import Link from "next/link";
import { getSite } from "@/lib/content";

const cols = (site) => [
  [
    { name: "Film", href: "/film" },
    { name: "Kirim cerita", href: "/kirim-cerita" },
    { name: "Program", href: "/program" },
    { name: "Tentang ADAB", href: "/tentang" },
    { name: "Kontak", href: "/kontak" },
  ],
  [
    { name: "YouTube", href: site.youtube },
    { name: "Instagram ADAB", href: site.instagram },
    { name: "Instagram Patah Pulih", href: site.patahPulih },
    { name: "WhatsApp", href: `https://wa.me/${site.whatsapp}` },
    { name: site.email, href: `mailto:${site.email}` },
  ],
];

export default async function Footer() {
  const site = await getSite();
  return (
    <footer className="bg-ink text-white">
      <div className="wrap grid gap-12 py-14 sm:py-20 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image src="/img/logo-putih.webp" alt="ADAB Productions" width={900} height={203} sizes="240px" className="h-auto w-[220px]" />
          <p className="mt-6 max-w-[30ch] text-[#b8b8b8]">Bintan, Kepulauan Riau, Indonesia</p>
        </div>
        {cols(site).map((links, i) => (
          <ul key={i}>
            {links.map((l) => (
              <li key={l.name}>
                <Link href={l.href} className="inline-block break-words py-2 hover:underline hover:decoration-seat hover:decoration-2 hover:underline-offset-4">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <p className="wrap pb-28 text-[15px] text-[#b8b8b8] sm:pb-10">© {new Date().getFullYear()} Drama Anak Bintan</p>
    </footer>
  );
}
