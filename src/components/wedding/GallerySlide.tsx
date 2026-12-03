"use client";

import { useState } from "react";
import { ASSET, GALLERY_PHOTOS } from "@/lib/config";

/**
 * Slide 6 — Galeri foto.
 * Wallpaper bg-mempelai.png + preview besar + preview kecil 1 baris.
 * Klik preview kecil → foto tampil di preview besar (dengan fade).
 */
export default function GallerySlide() {
  const [active, setActive] = useState(0);

  return (
    <section
      className="relative min-h-svh w-full overflow-hidden"
      aria-label="Galeri foto"
    >
      <img
        src={ASSET.wallpaper}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-white/20" aria-hidden />

      <div className="relative z-10 flex min-h-svh flex-col items-center justify-center px-5 py-14">
        <h2 className="font-script text-4xl text-[#2f4a38] md:text-5xl">
          Our Gallery
        </h2>
        <p className="mt-1 font-elegant text-sm italic text-[#5b7263]">
          Momen bahagia yang ingin kami abadikan
        </p>

        {/* Preview besar */}
        <div className="mt-7 aspect-[3/4] w-[76%] max-w-[340px] overflow-hidden rounded-2xl border-[3px] border-white bg-[#dfe6d8] shadow-[0_18px_45px_rgba(47,74,56,0.3)]">
          <img
            key={active}
            src={GALLERY_PHOTOS[active]}
            alt={`Foto prewedding ${active + 1}`}
            className="animate-fade-in h-full w-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Preview kecil — satu baris */}
        <div className="mt-5 flex w-[88%] max-w-[400px] gap-2">
          {GALLERY_PHOTOS.map((photo, i) => (
            <button
              key={photo}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Lihat foto ${i + 1}`}
              aria-pressed={i === active}
              className={`aspect-[3/4] min-w-0 flex-1 overflow-hidden rounded-lg transition-all duration-300 ${
                i === active
                  ? "scale-105 opacity-100 ring-2 ring-[#c9a24b] ring-offset-1"
                  : "opacity-65 hover:opacity-100"
              }`}
            >
              <img
                src={photo}
                alt={`Thumbnail foto ${i + 1}`}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
