"use client";

import { ASSET } from "@/lib/config";

/**
 * Slide 5 — Our Love Story (gambar statis SLIDE-4.jpg full-bleed).
 */
export default function LoveStorySlide() {
  return (
    <section
      className="relative h-svh w-full overflow-hidden bg-[#e9ecdd]"
      aria-label="Our love story"
    >
      <img
        src={ASSET.loveStory}
        alt="Our love story — perjalanan Nabila & Ainil"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
    </section>
  );
}
