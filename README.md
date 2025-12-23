# Company Profile UMKM - Astro + Tailwind

Project ini adalah boilerplate untuk Skripsi dengan judul:
**"Rancang Bangun Sistem Informasi Company Profile UMKM Berbasis Jamstack dengan Pemanfaatan GitHub Pages sebagai Solusi Hosting Zero-Cost"**

## Fitur Utama
- **Framework**: Astro (Static Site Generator) - Cepat dan Ringan.
- **Styling**: Tailwind CSS - Modern dan Responsive.
- **Content**: Headless Data menggunakan Markdown di `src/content/products/`.
- **Integrasi**: WhatsApp Chat & Google Maps Embed.
- **Deployment**: Otomatis ke GitHub Pages menggunakan GitHub Actions.

## Struktur Project
Struktur folder ini dirancang agar mudah dijelaskan saat sidang skripsi:

```text
/
├── public/             # File statis (favicon, gambar yang tidak di-process)
├── src/
│   ├── components/     # Komponen UI (Hero, Card, Navbar, dll)
│   ├── layouts/        # Template utama halaman (mengatur SEO & Meta tags)
│   ├── content/        # Data produk (CMS Headless sederhana)
│   ├── pages/          # Halaman website (Routing otomatis berdasarkan file)
│   └── styles/         # CSS global & konfigurasi Tailwind
├── astro.config.mjs    # Konfigurasi Astro
└── tailwind.config.mjs # Konfigurasi tema Tailwind
```

## Cara Menjalankan (Local Development)

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Jalankan Server Development**
   ```bash
   npm run dev
   ```
   Buka browser di `http://localhost:4321`

3. **Build untuk Production**
   ```bash
   npm run build
   ```

## Cara Deploy ke GitHub Pages (Zero-Cost Hosting)

1. Buat repository baru di GitHub.
2. Push kode ke repository tersebut:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPO-NAME.git
   git push -u origin main
   ```
3. Buka tab **Settings** > **Pages** di GitHub Repository.
4. Pastikan **Source** di set ke `GitHub Actions`.
5. Deployment akan berjalan otomatis (lihat tab **Actions**).

## Kustomisasi

- **Ganti Data Produk**: Edit file `.md` di `src/content/products/`.
- **Ganti Lokasi Maps**: Update iframe `src` di `src/components/MapSection.astro`.
- **Ganti Nomor WA**: Update props di `src/pages/index.astro`.
