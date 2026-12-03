/**
 * Konfigurasi utama website undangan pernikahan
 * The Wedding of Nabila & Ainil
 */

const CDN = "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/SindiHengkyMedia";

export const ASSET = {
  /** Video cover (slide 1) */
  cover: `${CDN}/SLIDE1.mp4`,
  /** Video pembuka (slide 2) — QS. Ar-Rum: 21 */
  opening: `${CDN}/SLIDE3.mp4`,
  /** Video mempelai (slide 3) — video panjang 1080x3350, discroll */
  couple: `${CDN}/SLIDE2.mp4`,
  /** Video save the date (slide 4) — sudah ada kotak Hari/Jam/Menit/Detik */
  saveTheDate: `${CDN}/SLIDE4.mp4`,
  /** Background RSVP (slide 8) */
  rsvpBg: `${CDN}/BGJ.jpg`,
  /** Video penutup (slide 9) */
  closing: `${CDN}/SLIDE8.mp4`,
  /** Wallpaper galeri & gift */
  wallpaper:
    "https://undanganlink.id/assets/our-wedding/preset-3/images/bg-mempelai.png",
  /** Lagu latar (auto play saat slide 2 dibuka) */
  music:
    "/music/janjisuci.mp3",
};

export const GALLERY_PHOTOS = [
  "https://ik.imagekit.io/au8q7zdvt/VINTAGE%20PEACOCK/HENGKY&SINDI/HENGSIN%204.jpg?updatedAt=1795660939292",
  "https://ik.imagekit.io/au8q7zdvt/VINTAGE%20PEACOCK/HENGKY&SINDI/HENGSIN%203.jpg?updatedAt=1795660939174",
  "https://ik.imagekit.io/au8q7zdvt/VINTAGE%20PEACOCK/HENGKY&SINDI/HENGSIN%205.jpg?updatedAt=1795660939128",
  "https://ik.imagekit.io/au8q7zdvt/VINTAGE%20PEACOCK/HENGKY&SINDI/HENGSIN%202.jpg?updatedAt=1795660939062",
];

export const WEDDING = {
  couple: "Sindi & Hengky",
  brideShort: "Sindi",
  groomShort: "Hengky",
  brideFull: "Sindi Septi Zahra",
  groomFull: "Hengky Kurniawan",
  brideParents: "Bapak Tarno  & Ibu Satilah",
  groomParents: "Bapak Mumtaman  & Ibu Iis Winarti",
  /** Target countdown — akad nikah */
  dateISO: "2026-12-20T09:00:00+07:00",
  dateLabel: "Minggu, 20 Desember 2026",
  timeLabel: "Pukul 09.00 WIB - Selesai",
  venue: "Rumah Mempelai Wanita",
  address: "Dusun 04, RT 019/RW 007, Desa sumberrejo",
};

export const GIFTS = [
  { bank: "MANDIRI", account: "1630011226407", holder: "Sindi Septi Zahra" },
];

/**
 * Posisi kotak countdown di video SLIDE-5.mp4 (1080x1920).
 * Diukur langsung dari frame video (persis nempel di kotak putih).
 * Semua nilai dalam persen terhadap ukuran natural video.
 */
export const COUNTDOWN_BOX = {
  videoW: 1080,
  videoH: 1920,
  /** Pusat-x tiap kotak (4 kotak: Hari, Jam, Menit, Detik) */
  centersX: [16.53, 38.84, 61.06, 83.33],
  /** Pusat-y kotak */
  centerY: 85.49,
  /** Pusat-y angka (sedikit di atas label yang sudah ada di video) */
  numY: 84.4,
  /** Lebar kotak dalam persen lebar video */
  boxW: 13.8,
};
