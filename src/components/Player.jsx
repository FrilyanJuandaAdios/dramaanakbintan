"use client";
import { useState } from "react";
import Image from "next/image";

// YouTube baru dimuat setelah tombol putar ditekan, supaya halaman tetap ringan
export default function Player({ film }) {
  const [play, setPlay] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden bg-black sm:rounded-[10px]">
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${film.videoId}?autoplay=1&rel=0`}
          title={film.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <>
          <Image src={film.still} alt="" fill priority sizes="(min-width: 1200px) 1150px, 100vw" className="object-cover" />
          {film.videoId && (
            <button type="button" onClick={() => setPlay(true)} aria-label={`Putar film ${film.title}`} className="group absolute inset-0 flex items-end justify-end p-4 sm:p-7">
              <span className="btn btn-seat gap-3 group-hover:bg-[#ff7070]">
                <svg width="16" height="18" viewBox="0 0 16 18" aria-hidden><path d="M1 1l14 8-14 8z" fill="currentColor" /></svg>
                Putar film
              </span>
            </button>
          )}
        </>
      )}
    </div>
  );
}
