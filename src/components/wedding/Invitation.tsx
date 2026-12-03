"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ASSET } from "@/lib/config";
import CoverSlide from "./CoverSlide";
import VideoSlide from "./VideoSlide";
import SaveTheDateSlide from "./SaveTheDateSlide";
import LoveStorySlide from "./LoveStorySlide";
import GallerySlide from "./GallerySlide";
import GiftSlide from "./GiftSlide";
import RsvpSlide from "./RsvpSlide";
import MusicToggle from "./MusicToggle";

/**
 * Urutan slide:
 *  1. Cover (SLIDE-1.mp4) — fixed overlay, hilang permanen setelah dibuka
 *  2. SLIDE-2.mp4 — musik auto-play mulai di sini
 *  3. SLIDE-3.mp4 — video panjang (mempelai), discroll natural
 *  4. SLIDE-5.mp4 — save the date + countdown
 *  5. SLIDE-4.jpg — our love story
 *  6. Galeri
 *  7. Amplop digital
 *  8. RSVP
 *  9. SLIDE-9.mp4 — penutup
 */
export default function Invitation() {
  const searchParams = useSearchParams();
  const code = (searchParams.get("to") ?? searchParams.get("nama") ?? "").trim();

  const [opened, setOpened] = useState(false);
  // Nama tamu hasil lookup (null = belum/belum perlu lookup)
  const [resolvedName, setResolvedName] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Nama default: literal dari URL ?to=..., atau "Tamu Undangan"
  const literalName = code
    ? decodeURIComponent(code).replace(/\+/g, " ")
    : "Tamu Undangan";
  const guestName = resolvedName ?? literalName;

  // Resolusi nama tamu: /?to=<kode> → cek ke database.
  // Kalau kode tidak terdaftar → tetap pakai literal dari URL.
  useEffect(() => {
    if (!code) return;
    let alive = true;
    fetch(`/api/guests/lookup?code=${encodeURIComponent(code.toLowerCase())}`)
      .then((r) => r.json())
      .then((data: { name?: string | null }) => {
        if (alive) setResolvedName(data?.name ?? literalName);
      })
      .catch(() => {
        if (alive) setResolvedName(literalName);
      });
    return () => {
      alive = false;
    };
  }, [code, literalName]);

  // Kunci scroll selama cover terbuka
  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  const startMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.65;
    audio.loop = true;
    audio
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  };

  const handleOpen = () => {
    setOpened(true);
    window.scrollTo(0, 0);
    startMusic();
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="min-h-svh w-full bg-[#1c2d23]">
      {/* Musik latar — mulai saat tombol Buka Undangan diklik */}
      <audio ref={audioRef} src={ASSET.music} loop preload="auto" />

      {!opened && <CoverSlide guestName={guestName} onOpen={handleOpen} />}

      {opened && (
        <main className="relative mx-auto w-full max-w-[480px] shadow-[0_0_80px_rgba(0,0,0,0.55)]">
          {/* Slide 2 — pembuka, QS. Ar-Rum: 21 */}
          <VideoSlide src={ASSET.opening} />

          {/* Slide 3 — video panjang kartu mempelai (discroll ke bawah) */}
          <VideoSlide src={ASSET.couple} fill={false} />

          {/* Slide 4 — save the date + countdown */}
          <SaveTheDateSlide />

          {/* Slide 5 — our love story */}
          <LoveStorySlide />

          {/* Slide 6 — galeri */}
          <GallerySlide />

          {/* Slide 7 — amplop digital */}
          <GiftSlide />

          {/* Slide 8 — RSVP */}
          <RsvpSlide guestName={guestName} />

          {/* Slide 9 — penutup */}
          <VideoSlide src={ASSET.closing} />
        </main>
      )}

      {opened && <MusicToggle playing={playing} onToggle={toggleMusic} />}
    </div>
  );
}
