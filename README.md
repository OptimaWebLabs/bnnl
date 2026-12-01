# PT. Bhinneka Niaga Nusa Lestari — Corporate Website

Website profil perusahaan resmi **PT. Bhinneka Niaga Nusa Lestari** (*General Trade – Engineering – Mechanical & Electrical Contractor*) yang dibangun menggunakan **pure HTML5, CSS3, dan Vanilla JavaScript (ES6+)** tanpa framework, library eksternal, maupun proses kompilasi/build.

Seluruh konten, identitas visual, warna merek, tipografi (`Montserrat` & `Inter`), logo vektor, daftar 44 proyek (2020–2026), data legalitas, struktur organisasi, dan 20 foto dokumentasi diambil secara langsung dan akurat dari 16 halaman profil perusahaan (`svg/01.svg`–`svg/16.svg`).

## Struktur Direktori

```text
bnnl/
├── index.html                  # Halaman utama semantik HTML5 (single-page corporate architecture)
├── README.md                   # Dokumentasi proyek
├── assets/
│   ├── doc/
│   │   └── BNNL-ComPro-HQ.pdf  # Dokumen Company Profile PDF resolusi tinggi (siap unduh)
│   ├── images/                 # 20 foto asli perusahaan yang telah dioptimasi
│   └── svg/
│       ├── logo-full.svg       # Logo lengkap perusahaan (ekstraksi vektor asli dari 01.svg)
│       └── logo-mark.svg       # Emblem logo untuk navigasi, footer, dan favicon
├── css/
│   ├── style.css               # Design tokens, sistem warna merek, dan gaya seluruh komponen
│   ├── responsive.css          # Mobile-first breakpoints (320px hingga 1920px+)
│   └── animations.css          # Scroll-reveal animations, transisi UI, dan prefers-reduced-motion
├── js/
│   ├── data.js                 # Data terstruktur 44 pengalaman proyek & 16 dokumentasi pekerjaan
│   ├── navigation.js           # Sticky header, mobile slide drawer, active section, back-to-top
│   ├── projects.js             # Filter kategori, filter tahun, pencarian langsung, tabel/kartu responsif
│   ├── gallery.js              # Galeri dokumentasi pekerjaan dengan filter & lightbox keyboard-accessible
│   ├── contact.js              # Validasi formulir & penyiapan draf email (mailto / copy to clipboard)
│   └── main.js                 # Inisialisasi modul dan IntersectionObserver scroll reveal
└── svg/                        # 16 file SVG sumber asli (01.svg–16.svg)
```

## Fitur Utama

- **100% Pure HTML5, CSS3 & Vanilla ES6+**: Tanpa React, Vue, Tailwind, Bootstrap, jQuery, atau bundler.
- **Identitas Visual Asli**: Palet warna korporasi (`#01336C`, `#005BA7`, `#00B9F2`, `#FE9D17`), tipografi `Montserrat` & `Inter`, serta logo vektor asli perusahaan.
- **Desain Mobile-First Responsif**: Mendukung layar mulai dari `320px` hingga `1920px+` tanpa horizontal scrolling.
  - **Struktur Organisasi** menggunakan bagan hierarki HTML/CSS dengan garis penghubung akurat sesuai `08.svg` di desktop, dan bertransformasi menjadi hierarki vertikal yang mudah dibaca di seluler.
  - **Pengalaman Proyek (44 Proyek, 2020–2026)** menampilkan tabel industri di desktop dan kartu terstruktur di seluler, lengkap dengan filter tahun, kategori, dan pencarian langsung.
- **Galeri Dokumentasi & Lightbox**: 16 foto dokumentasi lapangan dengan filter kategori dan modal lightbox interaktif (dukungan tombol panah keyboard `←`/`→` dan `Esc`).
- **Formulir Kontak Transparan**: Melakukan validasi sisi klien dan secara jujur menyiapkan draf email resmi (`mailto:bnniaganusalestari@gmail.com`) serta opsi salin ringkasan pesan (tidak mensimulasikan pengiriman server palsu).

## Cara Menjalankan

1. **Langsung di Browser (Lokal)**:
   Klik dua kali `index.html` atau buka melalui browser modern (Chrome, Edge, Firefox, Safari). Seluruh skrip dan aset lokal menggunakan path relatif sehingga langsung berfungsi.
2. **Static Web Hosting**:
   Unggah seluruh folder proyek (kecuali folder `svg/` sumber bila tidak diperlukan saat produksi) ke layanan static hosting apa pun (Netlify, Vercel, GitHub Pages, Cloudflare Pages, cPanel/Nginx/Apache).

### Catatan Akses Lokal (`file://`)
- Google Fonts (`Montserrat` dan `Inter`) serta embed **Google Maps** pada bagian Hubungi Kami memerlukan koneksi internet untuk dimuat; saat offline, website tetap rapi menggunakan fallback font sistem dan alamat lengkap tetap tampil dengan tautan langsung ke Google Maps.
- Salin pesan via Clipboard API pada formulir kontak memerlukan konteks aman (`https://` atau `localhost`), namun sudah dilengkapi mekanisme fallback agar tetap bekerja saat dibuka dari `file://`.
