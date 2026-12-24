# Portofolio Muhammad Rizqi

Website portofolio pribadi **Muhammad Rizqi** (Siswa SMPN 16 Depok, Humas OSIS SMPN 16 Depok, Public Speaker / MC, dan Web Developer muda), dibangun dengan **HTML5, CSS3, dan Vanilla JavaScript** agar ringan, mudah diperbarui setiap saat, dan langsung siap di-host di **GitHub Pages**.

## Fitur Utama
- **Bilingual (ID / EN):** Tombol ganti bahasa Indonesia ↔ Inggris.
- **Dark / Light Mode:** Tema Modern Clean dengan preferensi tersimpan di `localStorage`.
- **Certificate Viewer:** Melihat sertifikat gambar (`.jpg`, `.png`, `.svg`) maupun `.pdf` langsung di browser lewat modal pratinjau.
- **Download & Pratinjau CV:** Tombol unduh CV PDF + pratinjau CV interaktif yang bisa langsung dicetak / disimpan sebagai PDF (`Print / Save as PDF`).
- **Mudah Di-update (`js/data.js`):** Semua konten terpisah di satu file data.

---

## Cara Update Konten
1. **Tambah Sertifikat (Gambar atau PDF):**
   - Taruh file sertifikatmu ke folder `assets/certificates/` (contoh: `sertifikat-ldks.pdf` atau `sertifikat-ldko.jpg`).
   - Buka `js/data.js`, cari bagian `certificates`, lalu ubah path `file` atau salin blok baru untuk sertifikat tambahan.
2. **Ganti Foto Profil:**
   - Taruh foto di `assets/images/` dan ubah `profile.avatar` di `js/data.js`.
3. **Ganti File CV PDF:**
   - Taruh file CV PDF aslimu di `assets/cv/CV-Muhammad-Rizqi.pdf` (atau ubah `profile.cvFile` di `js/data.js`).
4. **Tambah Proyek / Lomba / Pengalaman OSIS:**
   - Edit atau tambahkan item baru di array `projects`, `achievements`, atau `experiences` pada `js/data.js`.

---

## Cara Deploy ke GitHub Pages
1. Buat repository baru di GitHub (misalnya `portofolio` atau `<username>.github.io`).
2. Upload/push seluruh isi folder ini ke branch `main`.
3. Buka **Settings → Pages** di repository GitHub kamu.
4. Pada bagian **Build and deployment**, pilih **Source: Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu 1–2 menit, dan website portofolio kamu akan online!
