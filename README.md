# DailySaku

Aplikasi keuangan harian satu file. Data tersimpan di browser pengguna, backup otomatis ke Google Drive pengguna sendiri.

## Deploy GitHub Pages

1. Buat repository baru di GitHub, misalnya `dailysaku` (public).
2. Upload isi folder ini (`index.html`, ikon, `favicon.ico`) ke root repository, branch `main`.
3. Buka Settings > Pages, Source: Deploy from a branch, Branch: `main` / `(root)`, Save.
4. Tunggu 1-2 menit, aplikasi live di `https://<username>.github.io/dailysaku/`.

Catatan: data lama di Netlify tidak otomatis pindah karena beda domain. Ekspor backup JSON dari aplikasi lama, lalu impor di DailySaku, atau login Google Drive yang sama untuk memulihkan backup.
