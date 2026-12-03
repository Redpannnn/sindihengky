/**
 * Konfigurasi utama website undangan pernikahan
 * The Wedding of Nabila & Ainil
 */

const CDN = "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/NABILA-AINIL";

export const ASSET = {
  /** Video cover (slide 1) */
  cover: `${CDN}/SLIDE-1.mp4`,
  /** Video pembuka (slide 2) — QS. Ar-Rum: 21 */
  opening: `${CDN}/SLIDE-2.mp4`,
  /** Video mempelai (slide 3) — video panjang 1080x3350, discroll */
  couple: `${CDN}/SLIDE3BARU.mp4`,
  /** Video save the date (slide 4) — sudah ada kotak Hari/Jam/Menit/Detik */
  saveTheDate: `${CDN}/SLIDE4.mp4`,
  /** Our love story (slide 5) */
  loveStory: `${CDN}/SLIDE-4.jpg`,
  /** Background RSVP (slide 8) */
  rsvpBg: `${CDN}/SLIDE-8.jpg`,
  /** Video penutup (slide 9) */
  closing: `${CDN}/SLIDE-9.mp4`,
  /** Wallpaper galeri & gift */
  wallpaper:
    "https://undanganlink.id/assets/our-wedding/preset-3/images/bg-mempelai.png",
  /** Lagu latar (auto play saat slide 2 dibuka) */
  music:
    "/music/tiaraanidini.mp3",
};

export const GALLERY_PHOTOS = Array.from(
  { length: 6 },
  (_, i) => `${CDN}/FOTO-${i + 1}.jpg`
);

export const WEDDING = {
  couple: "Nabila & Ainil",
  brideShort: "Nabila",
  groomShort: "Ainil",
  brideFull: "Maghfirotun Nabila",
  groomFull: "Ainil Mulki Zubaidillah",
  brideParents: "Bapak Sugianto & Ibu Rusmiati",
  groomParents: "Bapak Drs. Subli & Ibu Mariyam S.pdl",
  /** Target countdown — akad nikah */
  dateISO: "2027-01-24T08:00:00+07:00",
  dateLabel: "Minggu, 24 Januari 2027",
  timeLabel: "Pukul 08.00 WIB - Selesai",
  venue: "Rumah Mempelai Wanita",
  address: "Watukebo, Wongsorejo, Banyuwangi",
};

export const GIFTS = [
  { bank: "DANA", account: "081934219824", holder: "Maghfirotun Nabila" },
  { bank: "Seabank", account: "901986775849", holder: "Maghfirotun Nabila" },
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
