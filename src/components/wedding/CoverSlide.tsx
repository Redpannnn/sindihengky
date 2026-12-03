"use client";

import { MailOpen } from "lucide-react";
import { ASSET } from "@/lib/config";
import { useCoverRect } from "./useCoverRect";

type CoverSlideProps = {
  guestName: string;
  onOpen: () => void;
};

/**
 * Slide 1 — Cover undangan.
 * Video full-screen + nama tamu (menempel presisi di bawah teks
 * "Kepada Yth. Bapak/Ibu/Saudara/i" milik video, tanpa kotak putih)
 * + tombol Buka Undangan di bawah nama mempelai, di atas "Kepada Yth.".
 * Setelah dibuka, komponen ini di-unmount (slide 1 tidak muncul lagi).
 */
export default function CoverSlide({ guestName, onOpen }: CoverSlideProps) {
  // Video cover 1080x1920 (9:16). Mode auto: cover di HP (portrait),
  // contain di desktop (landscape) supaya semua teks video tetap terlihat.
  const { ref, rect } = useCoverRect(1080, 1920, "auto");

  // Nama tamu: 74.9% tinggi video — tepat di bawah teks "Saudara/i" (74.4%)
  const nameTop = 0.749 * rect.dispH - rect.offY;

  // Tombol: di video, nama mempelai "Nabila & Ainil" selesai ~47% tinggi,
  // teks "Kepada Yth." mulai ~69.5%. Tombol ditaruh di 51% —
  // tepat di bawah nama mempelai, di atas "Kepada Yth.".
  const buttonTop = 0.51 * rect.dispH - rect.offY;
  // Tombol: di video, nama mempelai "Sindi & Hengky" selesai ~50% tinggi,
  // teks "Kepada Yth." mulai ~69.5%. Tombol ditaruh di 56% —
  // di bawah nama mempelai, di atas "Kepada Yth.".
  const buttonTop = 0.56 * rect.dispH - rect.offY;

  return (
    <div
      ref={ref}
      className="fixed inset-0 z-[80] overflow-hidden bg-[#e9ecdd]"
      role="dialog"
      aria-label="Cover undangan"
    >
      <video
        src={ASSET.cover}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2"
        style={{ width: rect.dispW, height: rect.dispH }}
      />

      {/* Nama tamu — tulisan polos tanpa kotak, posisi mengikuti koordinat video */}
      <div
        className="absolute inset-x-0 z-10 px-8 text-center transition-[top] duration-200"
        style={{ top: nameTop }}
      >
        <span className="block break-words font-script text-3xl leading-snug text-[#2f4a38] [text-shadow:0_1px_8px_rgba(255,255,255,0.65)] md:text-4xl">
          {guestName}
        </span>
      </div>

      {/* Tombol buka undangan — di bawah nama mempelai, di atas "Kepada Yth." */}
      <div
        className="absolute inset-x-0 z-10 flex justify-center transition-[top] duration-200"
        style={{ top: buttonTop }}
      >
        <button
          onClick={onOpen}
          className="animate-soft-pulse flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#2f4a38] px-4 py-1.5 text-[11px] font-medium tracking-wide text-white shadow-lg transition-transform hover:scale-105 active:scale-95 sm:text-xs"
        >
          <MailOpen className="h-3 w-3" aria-hidden />
          Buka Undangan
        </button>
      </div>
    </div>
  );
}
