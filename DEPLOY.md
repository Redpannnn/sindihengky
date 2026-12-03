# Deployment Guide — Undangan Nabila & Ainil

Panduan deploy ke **Vercel** dengan database **Turso (libSQL)**.
Database layer aplikasi sudah contek pola dari `github.com/Redpannnn/ngunduhmantu`:
pakai `@libsql/client` langsung + self-healing migration (`CREATE TABLE IF NOT EXISTS`),
jadi **nggak perlu jalankan migrasi manual** saat pindah ke Turso.

---

## 1. Setup Turso

```bash
# Install CLI Turso (sekali saja)
curl -sSfL https://get.turso.com | sh

# Login
turso auth login

# Buat database
turso db create undangan-nabila-ainil

# Ambil URL database
turso db show undangan-nabila-ainil --url
# contoh output: libsql://undangan-nabila-ainil-<your-org>.turso.io

# Buat token akses (simpan baik-baik)
turso db tokens create undangan-nabila-ainil
```

## 2. Isi `.env` (atau langsung di Vercel)

```env
DATABASE_URL=libsql://undangan-nabila-ainil-xxxx.turso.io
DATABASE_AUTH_TOKEN=eyJ...token-dari-turso...
```

- Kalau `DATABASE_URL` di-set ke `libsql://...` → aplikasi otomatis pakai Turso.
- Kalau kosong/tidak valid → fallback ke SQLite file lokal (`db/wedding.db`)
  (cocok buat development; di serverless file ini ephemeral, jadi production
  **wajib** set Turso).

Tabel `Guest` & `Rsvp` **dibuat otomatis** saat request pertama masuk
(lihat `src/lib/migrate.ts` → `ensureTables`).

## 3. Deploy ke Vercel

```bash
npm i -g vercel
vercel
```

Atau via dashboard:
1. Push repo ini ke GitHub.
2. Import project di [vercel.com/new](https://vercel.com/new).
3. Framework preset: **Next.js** (auto).
4. Environment Variables:
   | Key | Value |
   |---|---|
   | `DATABASE_URL` | `libsql://...` (dari turso) |
   | `DATABASE_AUTH_TOKEN` | token dari turso |
5. Deploy.

## 4. Setelah deploy

- Undangan  : `https://domain.vercel.app/`
- Manager   : `https://domain.vercel.app/?manage`
- Link tamu : `https://domain.vercel.app/?to=<kode-tamu>`

Tambahkan custom domain di Vercel (Settings → Domains) kalau mau pakai
domain sendiri — semua link tamu otomatis mengikuti domain baru.

## Catatan penting

- **Budget/hobby plan Turso** free tier jauh lebih dari cukup untuk undangan
  (ratusan tamu + RSVP).
- Aset video/gambar dihosting CDN (jsDelivr) — tidak membebani Vercel.
- Ubah tanggal/acara/nama di `src/lib/config.ts` bila perlu.
- Tidak ada langkah `prisma migrate` — runtime memakai `@libsql/client`
  langsung; `prisma/schema.prisma` hanya cermin struktur untuk tooling lokal.
