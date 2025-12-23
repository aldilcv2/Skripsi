# Penjelasan Teknis & Implementasi Sistem
**Judul Skripsi**: Rancang Bangun Sistem Informasi Profil Usaha Berbasis Jamstack dengan Infrastruktur Serverless GitHub Pages

## 1. Konsep Dasar & Arsitektur

### Apa itu Jamstack?
Sistem ini dibangun menggunakan arsitektur **Jamstack** (JavaScript, API, Markup).
- **JavaScript**: Menangani fungsionalitas interaktif di sisi klien (contoh: tombol WhatsApp, interaksi menu mobile) menggunakan framework Astro yang minim JS (Zero-JS by default).
- **API**: Menggunakan layanan pihak ketiga (API WhatsApp) dan peta (Google Maps Embed) tanpa perlu membangun backend sendiri (Decoupled).
- **Markup**: Konten website di-generate menjadi file HTML statis saat proses *build* (Prerendering), bukan saat ada user yang akses (Server-Side Rendering).

### Apa itu Serverless Infrastructure?
**GitHub Pages** bertindak sebagai infrastruktur serverless untuk hosting.
- Tidak perlu sewa VPS/Hosting (CPanel).
- Tidak perlu manage server (install Apache/Nginx sendiri).
- Skalabilitas otomatis ditangani oleh GitHub.
- **Zero-Cost**: Hosting gratis selamanya untuk repositori publik.

---

## 2. Bedah Kode & Alur Kerja (Workflow)

Berikut adalah penjelasan detail setiap komponen kode sesuai alur sistem:

### A. Manajemen Konten (Headless CMS sederhana)
Anda tidak menggunakan database SQL (MySQL) melainkan **Markdown**, yang membuat sistem ini sangat ringan dan aman.

**File**: `src/content/config.ts`
```typescript
const productsCollection = defineCollection({
  schema: z.object({
    title: z.string(), // Validasi: Judul wajib string
    price: z.string(), // Validasi: Harga wajib string
    // ...
  }),
});
```
* **Fungsi**: Memastikan data yang diinput di file Markdown konsisten. Jika lupa mengisi harga, proses build akan error (Type Safety). Ini mencegah website "rusak" saat runtime.

**File**: `src/content/products/*.md`
* **Fungsi**: Sebagai database produk. Cukup buat file baru untuk tambah produk. Frontmatter (bagian di antara `---`) berisi metadata, body berisi deskripsi detail.

### B. Logic & Templating (Astro Components)
Astro bekerja sebagai "mesin pabrik" yang menyatukan data Markdown dengan template HTML.

**File**: `src/pages/index.astro`
```astro
---
// Bagian "Server Script" (Hanya jalan saat Build Time)
import { getCollection } from 'astro:content';
const allProducts = await getCollection('products'); // Mengambil semua data produk
---
<!-- Bagian Template HTML -->
{allProducts.map((product) => (
    <ProductCard title={product.data.title} ... />
))}
```
* **Alur**:
  1. `getCollection('products')` membaca folder `content/products`.
  2. Data diloop menggunakan `.map()`.
  3. Komponen `ProductCard` dirender berulang kali sesuai jumlah produk.
  4. Hasil akhirnya adalah **HTML Murni** yang berisi daftar semua produk. Tidak ada query database saat user membuka web.

### C. Styling (Tailwind CSS)
**File**: `tailwind.config.mjs`
* **Konsep**: *Utility-First CSS*. Kita tidak menulis file `.css` terpisah. Styling langsung ditulis di class HTML (contoh: `text-red-500`, `p-4`).
* **Kelebihan**: Saat build, Tailwind hanya mengambil class yang *dipakai* saja. CSS yang tidak dipakai dibuang (Tree Shaking), membuat load website sangat cepat.

### D. Otomatisasi Deployment (CI/CD)
**File**: `.github/workflows/deploy.yml`
Ini adalah "robot" yang bekerja di infrastruktur GitHub Actions.

```yaml
on:
  push:
    branches: [ main ] # Trigger: Saat ada push ke main
jobs:
  build:
    steps:
      - uses: actions/checkout@v4 # 1. Download kode kita
      - uses: withastro/action@v2 # 2. Install & Build Astro
      - uses: actions/deploy-pages@v4 # 3. Upload hasil build ke GitHub Pages
```
* **Implementasi Serverless**: Anda tidak perlu upload manual via FTP. Cukup `git push`, sistem GitHub akan "bangun" server sementara, memproses kode Anda, membuat file HTML (Build), lalu menaruhnya di server hosting global (Deploy).

---

## 3. Implementasi Fitur Khusus

### Integrasi WhatsApp (API)
**File**: `src/components/WhatsAppFloat.astro`
```javascript
const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
```
* **Penjelasan**: Menggunakan URL Scheme `wa.me` untuk membuka aplikasi WhatsApp secara otomatis tanpa backend. Pesan di-encode agar mendukung spasi dan karakter khusus.

### SEO & Meta Tags
**File**: `src/layouts/Layout.astro`
```html
<meta name="description" content={description} />
<title>{title}</title>
```
* **Penting untuk Skripsi**: Jelaskan bahwa karena ini **Static Site**, Google Crawler bisa membaca konten dengan sangat mudah dibandingkan website SPA (Single Page Application) biasa yang kosong jika JS dimatikan. Ini nilai plus untuk "Profil Usaha" agar mudah ditemukan.

---

## 4. Kesimpulan untuk Sidang

Sistem ini memenuhi kriteria **Efisiensi** dan **Modernisasi** karena:
1. **Kecepatan**: Skor Lighthouse/PageSpeed pasti tinggi karena outputnya HTML statis dan CSS yang sudah dipangkas.
2. **Biaya**: Rp 0,- (Zero Cost) untuk hosting dan database.
3. **Keamanan**: Tidak ada database login (MySQL) atau form input server-side yang bisa di-hack (SQL Injection/XSS).
4. **Skalabilitas**: Mampu menangani traffic tinggi tanpa server down (karena disajikan lewat CDN GitHub).
