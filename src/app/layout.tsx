import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Great_Vibes, Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-greatvibes",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Wedding of Sindi & Hengky",
  description:
    "Undangan pernikahan Sindi & Hengky — Minggu, 20 Desember 2026, Dusun 04, RT 019/RW 007, Desa sumberrejo",
  keywords: ["undangan", "pernikahan", "Sindi", "Hengky", "wedding invitation"],
  authors: [{ name: "Sindi & Hengky" }],
  openGraph: {
    title: "The Wedding of Sindi & Hengky",
    description:
      "Undangan pernikahan Sindi & Hengky — Minggu, 20 Desember 2026, Dusun 04, RT 019/RW 007, Desa sumberrejo",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#2f4a38",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${cormorant.variable} ${greatVibes.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
