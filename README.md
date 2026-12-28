<p align="center"><img src=".github/assets/banner.png" alt="DailySaku" width="100%"></p>

<p align="center"><a href="https://dailysaku.github.io/DailySaku/"><img src="https://img.shields.io/badge/live-GitHub%20Pages-7c3aed" alt="GitHub Pages"></a> <a href="#"><img src="https://img.shields.io/badge/PWA-installable-4c1d95" alt="PWA"></a> <a href="#lisensi"><img src="https://img.shields.io/badge/license-TBD-lightgrey" alt="License"></a></p>

# DailySaku

Aplikasi keuangan harian untuk mengatur uang saku: catat transaksi, anggaran per kategori, jatah aman harian, dan target tabungan. **Coba langsung:** https://dailysaku.github.io/DailySaku/

<p align="center"><img src=".github/assets/mockup.png" alt="Mockup DailySaku" width="260"></p>


## Fitur

- Catat pemasukan & pengeluaran, kategori bisa disesuaikan
- Anggaran bulanan + pengeluaran tetap harian/mingguan/bulanan
- **Jatah aman harian** yang menyesuaikan sisa uang dan sisa hari
- Target tabungan, hutang-piutang, transaksi berulang
- Laporan bulanan, diagram, mode gelap/terang
- PWA: bisa dipasang di layar utama, dipakai offline
- Data lokal di perangkat, backup Google Drive opsional (`drive.appdata`)

## Instalasi / menjalankan lokal

Tidak ada build step. Clone lalu buka `index.html`, atau sajikan folder ini:

```bash
git clone https://github.com/DailySaku/DailySaku.git
cd DailySaku
python3 -m http.server 8000
# buka http://localhost:8000
```

## Arsitektur

Satu file aplikasi (`index.html`, vanilla JS, tanpa framework) + `manifest.webmanifest` + `sw.js` (service worker, network-first untuk halaman). Data di `localStorage`; tidak ada server penyimpan data keuangan. Login Google hanya untuk backup Drive opsional.

```text
.
├── index.html            # aplikasi (UI + logika)
├── manifest.webmanifest  # PWA
├── sw.js                 # service worker
├── icon-*.png, favicon.* # ikon
└── .github/              # aset, template, workflow CI
```

## Roadmap

- [x] Aplikasi web + PWA offline
- [x] Backup Google Drive opsional
- [x] Landing page + halaman legal
- [x] APK Android uji pertama
- [ ] Login Google native di Android
- [ ] Kunci PIN PBKDF2 + enkripsi lokal
- [ ] Rilis Play Store

## Kontribusi

Baca [CONTRIBUTING.md](CONTRIBUTING.md). Laporkan bug lewat Issues, jangan sertakan data keuangan pribadi.

## Lisensi

Lisensi belum dipilih pemilik (placeholder). Seluruh hak dilindungi sampai lisensi resmi ditambahkan.

<p align="center">© 2026 DailySaku Team</p>
