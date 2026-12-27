import ContactForm from "@/components/ContactForm";
import { getPrograms, getSite } from "@/lib/content";
import { phoneLabel } from "@/lib/format";

export const metadata = { title: "Kontak", description: "Hubungi ADAB Productions lewat WhatsApp, email, atau formulir." };

export default async function Kontak({ searchParams }) {
  const { program } = await searchParams;
  const [site, programs] = await Promise.all([getSite(), getPrograms()]);
  return (
    <div className="bg-seat">
      <div className="wrap grid gap-x-20 gap-y-10 pb-16 pt-8 sm:pb-24 sm:pt-14 lg:grid-cols-[5fr_6fr]">
      <div>
        <h1 className="h-page">Ayo ngobrol</h1>
        <p className="mt-6 max-w-[40ch] text-[19px]">Kami balas lewat WhatsApp dalam 1–2 hari kerja.</p>
        <dl className="mt-9 space-y-5">
          <div><dt className="font-medium">WhatsApp</dt><dd><a href={`https://wa.me/${site.whatsapp}`} className="link decoration-ink inline-block py-1 text-xl">{phoneLabel(site.whatsapp)}</a></dd></div>
          <div><dt className="font-medium">Email</dt><dd><a href={`mailto:${site.email}`} className="link decoration-ink inline-block break-all py-1 text-xl">{site.email}</a></dd></div>
        </dl>
      </div>
      <ContactForm programs={programs.map((p) => p.form || p.title)} initialProgram={typeof program === "string" ? program : ""} />
      </div>
    </div>
  );
}
