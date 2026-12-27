# Atlas Peradaban Islam

Situs statis berbahasa Indonesia, dibuat dengan React dan Vite. Navigasi memakai hash URL sehingga halaman wilayah dan kisah dapat berjalan di hosting statis tanpa konfigurasi rewrite.

## Menjalankan secara lokal

Perlu Node.js 20.19 atau lebih baru dan npm.

```bash
npm install
npm run dev
```

## Build untuk deployment

```bash
npm run build
```

Unggah isi folder `dist/` ke layanan hosting statis seperti GitHub Pages, Netlify, Vercel, atau Cloudflare Pages. `npm run preview` menjalankan pratinjau lokal hasil build.

## Struktur halaman

- Beranda: ringkasan lintas wilayah dan globe interaktif.
- Halaman wilayah: Asia, Eropa, Afrika, Australia, dan Amerika.
- Halaman kisah: sejarah, peninggalan, dan linimasa dengan globe sticky.

Data ringkas disimpan di `src/data/content.js`. Mesin Three.js dengan angka biner berada di `src/components/Globe.jsx`; tampilan beranda, wilayah, dan detail dipisah menjadi `HomeGlobe.jsx`, `RegionGlobe.jsx`, dan `PlaceGlobe.jsx` di folder yang sama. Kontrol seret dan rotasi lambat dikelola oleh mesin globe.
