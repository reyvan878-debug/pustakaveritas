# PustakaVeritas — Asisten Riset Skripsi Anti-Halusinasi

Aplikasi riset akademik berbasis AI untuk membantu mahasiswa S1 menemukan literatur skripsi yang dapat diverifikasi, menyaring referensi dengan label validasi **A/B/C**, memeringkat jurnal berdasarkan bobot multi-kriteria, menyusun daftar pustaka otomatis, serta menulis draf kajian pustaka yang berlandaskan sumber nyata.

## Fitur Utama

- **Penelusuran Multi-Basis Data Nyata**: Menggabungkan **OpenAlex**, **Crossref DOI API**, dan **Google Search Grounding** (melalui Gemini API di sisi server) sehingga seluruh judul, penulis, tahun, dan tautan DOI berasal dari indeks akademik nyata.
- **Label Verifikasi A / B / C**:
  - **A (Terverifikasi Kuat)**: Cocok di $\ge 2$ sumber berbeda (misalnya OpenAlex + Crossref atau Google Search + Crossref) beserta abstrak.
  - **B (Terverifikasi)**: Ditemukan di 1 sumber resmi dengan DOI/URL valid dan abstrak.
  - **C (Perlu Cek Manual)**: Data belum lengkap atau tidak memiliki abstrak terbuka.
- **Pemeringkatan Prioritas Terbobot**: Mengurutkan jurnal berdasarkan Relevansi (40%), Tingkat Verifikasi (25%), Kebaruan (15%), Reputasi Scopus/SINTA (10%), dan Kesesuaian Metode (10%).
- **Daftar Pustaka & Ekspor**: Konversi instan ke format **APA 7**, **IEEE**, **Harvard**, dan **Chicago** (khusus Label A & B), serta ekspor ke Markdown dan PDF/cetak.
- **Studio Draf Kajian & Langkah Lanjutan**: Cari jurnal tambahan per bab skripsi, perluas/persempit kata kunci, serta susun draf terstruktur yang hanya mengutip referensi terverifikasi.
- **Perlindungan Kuota**: Dilengkapi *rate limiter* per alamat IP (`12` permintaan per `15` menit pada endpoint `/api/research/*`).

## Menjalankan Secara Lokal

1. Pastikan Node.js versi 22+ terpasang.
2. Instal dependensi:
   ```bash
   npm install
   ```
3. Salin `.env.example` menjadi `.env` lalu isi `GEMINI_API_KEY`:
   ```env
   GEMINI_API_KEY=your_gemini_api_key
   ```
4. Jalankan mode pengembangan:
   ```bash
   npm run dev
   ```
   Buka `http://localhost:3000`.

## Deploy ke Render (via GitHub)

1. Push repositori ini ke GitHub (pastikan file `.env` tidak ikut ter-commit; `.env*` sudah tercantum di `.gitignore`).
2. Di **Render**, pilih **New → Web Service** dan hubungkan repositori GitHub Anda.
3. Gunakan pengaturan berikut:
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
4. Tambahkan **Environment Variables** di Render:
   - `GEMINI_API_KEY` = API key Gemini Anda
   - `NODE_ENV` = `production`
   - `NODE_VERSION` = `22`
5. Setelah status **Live**, verifikasi kesehatan server melalui `/api/health`.
