// Detail yang tidak wajib dibaca: tertutup dulu, dibuka kalau perlu. Tanpa JavaScript.
export default function Fold({ title, children }) {
  return (
    <details className="group border-t border-[#c9c9c9] last:border-b">
      <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
        <h2 className="text-[clamp(1.375rem,2.4vw,1.75rem)] font-black leading-tight tracking-[-0.02em]">{title}</h2>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden className="shrink-0">
          <path d="M3 10h14" />
          <path d="M10 3v14" className="group-open:hidden" />
        </svg>
      </summary>
      <div className="pb-12 pt-3">{children}</div>
    </details>
  );
}
