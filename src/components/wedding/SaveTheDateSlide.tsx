"use client";

import { COUNTDOWN_BOX, ASSET, WEDDING } from "@/lib/config";
import { useCoverRect } from "./useCoverRect";
import { useCountdown } from "./useCountdown";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Slide 4 — Save The Date.
 * Section full width ngikutin rasio asli video (1080/1920):
 * video tampil penuh tepi ke tepi tanpa space kiri-kanan,
 * seluruh frame terlihat utuh, di-scroll natural seperti slide 3.
 */
export default function SaveTheDateSlide() {
  const { ref, rect } = useCoverRect(
    COUNTDOWN_BOX.videoW,
    COUNTDOWN_BOX.videoH,
    "contain"
  );
  const t = useCountdown(WEDDING.dateISO);
  const values = [String(t.d), pad(t.h), pad(t.m), pad(t.s)];

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden bg-[#e9ecdd]"
      style={{ aspectRatio: "1080 / 1920" }}
      aria-label="Save the date"
    >
      <video
        src={ASSET.saveTheDate}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2"
        style={{ width: rect.dispW, height: rect.dispH }}
      />

      {/* Angka countdown — di dalam kotak video */}
      <div aria-live="polite" aria-label={`Countdown menuju ${WEDDING.dateLabel}`}>
        {COUNTDOWN_BOX.centersX.map((cx, i) => {
          const left = (cx / 100) * rect.dispW - rect.offX;
          const top = (COUNTDOWN_BOX.numY / 100) * rect.dispH - rect.offY;
          return (
            <span
              key={i}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2 font-elegant font-bold tabular-nums text-[#2f4a38]"
              style={{
                left,
                top,
                fontSize: `${Math.round(58 * rect.scale)}px`,
                lineHeight: 1,
              }}
            >
              {values[i]}
            </span>
          );
        })}
      </div>
    </section>
  );
}
