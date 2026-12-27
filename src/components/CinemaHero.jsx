"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const DELAY = 4500;
// Posisi layar putih di dalam bioskop.webp (1983x793), dilebihkan sedikit supaya tepinya tertutup
const SCREEN = { left: "27.72%", top: "8.3%", width: "44.52%", height: "45.8%" };

const Icon = ({ d }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);

export default function CinemaHero({ films }) {
  const n = films.length;
  const root = useRef(null);
  const track = useRef(null);
  const [index, setIndex] = useState(0);
  const [reach, setReach] = useState(1); // slide terjauh yang gambarnya sudah boleh dimuat
  const [playing, setPlaying] = useState(true);
  const [hold, setHold] = useState(false);
  const [visible, setVisible] = useState(true);
  const film = films[index];

  // Slide pertama digandakan di ujung supaya putarannya menyambung
  const slides = [...films, films[0]];

  const go = useCallback((to, smooth = true) => {
    const el = track.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReach((r) => Math.max(r, to));
    el.scrollTo({ left: to * el.clientWidth, behavior: smooth && !calm ? "smooth" : "instant" });
  }, []);

  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = () => {
    if (index === 0) go(n, false);
    requestAnimationFrame(() => go(index === 0 ? n - 1 : index - 1));
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || hold || !visible) return;
    const t = setInterval(() => !document.hidden && next(), DELAY);
    return () => clearInterval(t);
  }, [playing, hold, visible, next]);

  const onScroll = () => {
    const el = track.current;
    const pos = el.scrollLeft / el.clientWidth;
    if (pos >= n - 0.01) el.scrollTo({ left: 0, behavior: "instant" });
    const i = Math.round(pos);
    setIndex(i % n);
    setReach((r) => Math.max(r, i + 1));
  };

  const control = "grid h-11 w-11 place-items-center rounded-md hover:bg-[#333]";

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label="Film ADAB di layar bioskop"
      className="-mx-5 overflow-hidden bg-black text-white sm:mx-0 sm:rounded-[10px]"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)}
      onPointerLeave={() => setHold(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setHold(true)}
      onBlur={() => setHold(false)}
    >
      {/* Di HP gambarnya diperbesar dari tengah supaya layarnya tetap besar */}
      <div className="relative left-1/2 aspect-[1983/793] w-[196%] -translate-x-1/2 sm:w-[150%] lg:w-full">
        <Image src="/img/hero/bioskop.webp" alt="" fill priority sizes="(min-width: 1024px) 1150px, 196vw" />
        <div
          ref={track}
          onScroll={onScroll}
          style={SCREEN}
          className="no-bar absolute flex snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain bg-black"
        >
          {slides.map((f, i) => (
            <Link
              key={i}
              href={`/film/${f.slug}`}
              tabIndex={-1}
              aria-hidden={i !== index}
              aria-label={f.title}
              draggable={false}
              className="relative h-full w-full shrink-0 snap-start snap-always"
            >
              {(i <= reach || i === n) && (
                <Image
                  src={f.still}
                  alt=""
                  fill
                  priority={i === 0}
                  loading={i === 0 ? undefined : "eager"}
                  fetchPriority={i === 0 ? "high" : "low"}
                  sizes="(min-width: 1024px) 520px, (min-width: 640px) 67vw, 88vw"
                  className="object-cover"
                  style={{ objectPosition: `50% ${f.focus}%` }}
                />
              )}
            </Link>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 px-5 pb-4 pt-1 sm:px-7 sm:pb-5">
        <Link href={`/film/${film.slug}`} className="group min-w-0 py-1">
          <span className="block text-lg font-bold leading-snug decoration-seat decoration-2 underline-offset-4 group-hover:underline sm:text-xl">{film.title}</span>
        </Link>
        <div className="flex shrink-0">
          <button type="button" onClick={prev} aria-label="Film sebelumnya" className={control}><Icon d="M12.5 4 6.5 10l6 6" /></button>
          <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Jeda pergantian film" : "Putar pergantian film"} className={control}>
            <Icon d={playing ? "M7 4.5v11M13 4.5v11" : "M6.5 4.5v11l9-5.5z"} />
          </button>
          <button type="button" onClick={next} aria-label="Film berikutnya" className={control}><Icon d="m7.5 4 6 6-6 6" /></button>
        </div>
      </div>
    </section>
  );
}
