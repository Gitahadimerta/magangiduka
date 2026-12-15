# Jurnal Magang IDUKA - Bagian Hukum Setda Buleleng 2026

Cara pakai lokal: buka `index.html` di browser.

Struktur:
- index.html : halaman utama (semua bagian)
- assets/css/style.css : tampilan
- assets/js/main.js : filter, pencarian, arsip, menu
- assets/data/artikel.js : daftar artikel (edit di sini)
- assets/img/ : foto dokumentasi

## Deploy ke Vercel

Situs ini berupa HTML, CSS, dan JavaScript statis, jadi tidak memerlukan proses build.

### Melalui dashboard Vercel

1. Push folder proyek ini ke repository GitHub.
2. Di Vercel, pilih **Add New Project** lalu import repository tersebut.
3. Atur **Root Directory** ke folder yang berisi `index.html` (misalnya `jurnal-magang-iduka` jika repository berisi folder proyek ini).
4. Biarkan konfigurasi dari `vercel.json`, lalu pilih **Deploy**.

### Melalui Vercel CLI

Jalankan perintah berikut dari folder yang berisi `index.html`:

```bash
npx vercel
```

Untuk deploy produksi:

```bash
npx vercel --prod
```

Sebelum publikasi: sesuaikan tanggal, periode, pembimbing/mentor, foto, bagan organisasi, dan tautan JDIH.
