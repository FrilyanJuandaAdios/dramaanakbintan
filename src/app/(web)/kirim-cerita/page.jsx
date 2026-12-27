import StoryForm from "@/components/StoryForm";
import { getBeranda, getSite } from "@/lib/content";

export const metadata = { title: "Kirim cerita", description: "Punya cerita? Kirim ke ADAB, kita filmkan bareng. Tidak perlu naskah atau pengalaman." };

export default async function KirimCerita({ searchParams }) {
  const { cerita } = await searchParams;
  const [{ steps }, site] = await Promise.all([getBeranda(), getSite()]);
  return (
    <div className="bg-ink text-white">
      <div className="wrap grid gap-x-20 gap-y-10 pb-16 pt-10 sm:pb-24 sm:pt-16 lg:grid-cols-[5fr_6fr]">
        <div>
          <h1 className="h-page">Kirim ceritamu</h1>
          <p className="mt-6 max-w-[34ch] text-[19px]">Tidak perlu naskah. Gratis, dan ceritamu tetap milikmu sampai kita sepakat bikin filmnya.</p>
          <ol className="mt-12 hidden space-y-4 lg:block">
            {steps.map((s, i) => (
              <li key={i} className="flex items-baseline gap-5 text-xl font-bold"><span aria-hidden className="w-6 text-[2rem] font-black leading-none">{i + 1}</span>{s.title}</li>
            ))}
          </ol>
        </div>
        <StoryForm whatsapp={site.whatsapp} initial={typeof cerita === "string" ? cerita.slice(0, 1500) : ""} />
      </div>
    </div>
  );
}
