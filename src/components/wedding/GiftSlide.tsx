"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Copy, EyeOff, Gift, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ASSET, GIFTS } from "@/lib/config";

/**
 * Slide 7 — Amplop Digital (gift).
 * Covercard capsule putih transparan (opacity 80%) memanjang ke atas-bawah,
 * berisi tombol hadiah yang bisa hide/unhide daftar rekening.
 */
export default function GiftSlide() {
  const [show, setShow] = useState(false);

  const copyAccount = async (account: string, bank: string) => {
    try {
      await navigator.clipboard.writeText(account);
      toast.success(`Nomor ${bank} disalin`, { description: account });
    } catch {
      toast.error("Gagal menyalin nomor", { description: account });
    }
  };

  return (
    <section
      className="relative flex min-h-svh w-full items-center justify-center overflow-hidden px-5 py-14"
      aria-label="Amplop digital"
    >
      <img
        src={ASSET.wallpaper}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-white/10" aria-hidden />

      {/* Covercard capsule */}
      <div className="relative z-10 w-full max-w-[380px] rounded-[3rem] border border-white/70 bg-white/80 px-7 py-12 text-center shadow-[0_20px_60px_rgba(47,74,56,0.28)] backdrop-blur-md">
        <h2 className="font-script text-4xl text-[#2f4a38]">Amplop Digital</h2>

        <p className="mt-4 font-elegant text-[15px] leading-relaxed text-[#4a6252]">
          Doa restu anda merupakan karunia yang sangat berarti bagi kami, dan
          jika memberi adalah tanda kasih, anda dapat memberikan kado secara
          online.
        </p>

        <Button
          onClick={() => setShow((v) => !v)}
          aria-expanded={show}
          className="mt-7 gap-2 rounded-full bg-[#2f4a38] px-7 py-2.5 hover:bg-[#26402f]"
        >
          {show ? (
            <EyeOff className="h-4 w-4" aria-hidden />
          ) : (
            <Gift className="h-4 w-4" aria-hidden />
          )}
          {show ? "Tutup Hadiah" : "Klik Hadiah"}
        </Button>

        {show && (
          <div className="animate-fade-in mt-6 space-y-4">
            {GIFTS.map((gift) => (
              <div
                key={gift.bank}
                className="rounded-2xl border border-[#2f4a38]/15 bg-white/90 p-4 text-left shadow-sm"
              >
                <p className="flex items-center gap-2 font-semibold text-[#2f4a38]">
                  <Wallet className="h-4 w-4" aria-hidden />
                  {gift.bank}
                </p>
                <p className="mt-0.5 text-xs text-[#6b7f70]">
                  a.n. {gift.holder}
                </p>
                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <p className="font-mono text-sm tracking-wider text-[#33493b]">
                    {gift.account}
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => copyAccount(gift.account, gift.bank)}
                    className="h-8 gap-1.5 rounded-full border-[#2f4a38]/30 px-3 text-xs text-[#2f4a38] hover:bg-[#2f4a38] hover:text-white"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden />
                    Salin
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
