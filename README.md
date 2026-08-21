# untuk kamu 🌙 — website confession

Website 4-babak: Gerbang → Cerita → Mini game (kumpulin bintang) → Konfesi (dengan tombol "tidak" yang kabur) + popup.

## Cara pakai

1. **Edit `config.js`** — satu-satunya file yang perlu kamu ubah untuk personalisasi:
   - `namaDia` → nama orangnya
   - `gateSub`, `pertanyaan`, `popupTitle`, `popupText` → ganti kalau mau ubah kalimat
   - `totalBintang` → jumlah bintang yang harus diklik sebelum halaman konfesi kebuka
   - `musicSrc` → path ke file lagu

2. **Tambahkan lagu.** Taruh file `.mp3` di folder `assets/`, kasih nama sesuai `musicSrc` di `config.js` (default: `assets/song.mp3`). **Pastikan kamu punya hak pakai lagunya** (lagu sendiri, royalty-free, atau lisensi yang sah) — file lagu tidak disertakan di sini karena alasan hak cipta.

3. **Buka `index.html`** langsung di browser, atau upload ketiga file (`index.html`, `style.css`, `script.js`, `config.js`) + folder `assets/` ke hosting statis (GitHub Pages, Netlify, Vercel, dsb).

## Struktur file

```
website-untuk-dia/
├── index.html      → struktur halaman
├── style.css        → semua styling & animasi
├── script.js         → semua interaksi (game, tombol kabur, popup, musik)
├── config.js         → SATU-SATUNYA file yang perlu diedit untuk personalisasi
└── assets/
    └── song.mp3       → taruh lagu kamu di sini (belum disertakan)
```

## Fitur

- Fully responsive (mobile → desktop)
- Animasi typewriter, scroll-reveal, floating stars, progress ring
- Mini game "kumpulin bintang" sebagai gerbang sebelum halaman konfesi terbuka
- Tombol "tidak" yang berpindah posisi (evasive button) — hanya tombol "iya" yang bisa diklik
- Popup dengan animasi hati melayang setelah menjawab "iya"
- Tombol musik on/off (autoplay browser di-handle lewat interaksi user pertama)
- Menghormati `prefers-reduced-motion` untuk aksesibilitas

Selamat coba-coba, semoga lancar! 🤍
