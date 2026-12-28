<p align="center"><img src=".github/assets/banner.png" alt="DailySaku" width="100%"></p>

<p align="center"><a href="https://dailysaku.github.io/DailySaku/"><img src="https://img.shields.io/badge/live-GitHub%20Pages-7c3aed" alt="GitHub Pages"></a> <a href="https://dailysaku.github.io/DailySaku/"><img src="https://img.shields.io/badge/PWA-installable-4c1d95" alt="PWA: buka dan pasang DailySaku"></a> <a href="#lisensi"><img src="https://img.shields.io/badge/license-MIT-7c3aed" alt="License"></a></p>

# DailySaku

Aplikasi keuangan harian untuk mengatur uang saku: catat transaksi, anggaran per kategori, jatah aman harian, dan target tabungan. **Coba langsung:** https://dailysaku.github.io/DailySaku/

## Unduh aplikasi Android

[![Unduh APK DailySaku (build uji)](https://img.shields.io/badge/Unduh%20APK-Android%20(build%20uji)-7c3aed?style=for-the-badge&logo=android&logoColor=white)](https://github.com/DailySaku/DailySaku-app/releases/download/v1.0.0-uji/DailySaku-debug.apk)

**[⬇ Unduh APK langsung (build uji v1.0.0-uji)](https://github.com/DailySaku/DailySaku-app/releases/download/v1.0.0-uji/DailySaku-debug.apk)** · [Lihat halaman rilis](https://github.com/DailySaku/DailySaku-app/releases/tag/v1.0.0-uji)

> APK ini build uji (debug), belum rilis produksi. Android 8+, izinkan instal dari sumber ini bila diminta.

<p align="center"><img src=".github/assets/mockup.png" alt="Mockup DailySaku" width="260"></p>


## Fitur

- Catat pemasukan & pengeluaran, kategori bisa disesuaikan
- Anggaran bulanan + pengeluaran tetap harian/mingguan/bulanan
- **Jatah aman harian** dari sisa uang tercatat dibagi sisa hari (patokan batas jajan; pengeluaran tetap yang belum jatuh tempo dan target tabungan tidak dicadangkan di muka)
- Target tabungan, utang-piutang, patungan, transaksi berulang
- Laporan bulanan, diagram, mode gelap/terang
- PWA: bisa dipasang di layar utama, dipakai offline
- Data lokal di perangkat; backup Google Drive opsional berupa JSON polos tanpa enkripsi tambahan, izin hanya `drive.appdata` (folder app data khusus aplikasi)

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

## Roadmap (repo aplikasi web)

- [x] Aplikasi web + PWA offline
- [x] Backup Google Drive opsional (JSON polos, `drive.appdata`)
- [ ] Backup JSON terenkripsi opsional (kata sandi)
- [ ] Kunci PIN di web + enkripsi lokal (PBKDF2)
- [ ] Uji aksesibilitas pembaca layar menyeluruh

## Kontribusi

Baca [CONTRIBUTING.md](CONTRIBUTING.md). Laporkan bug lewat Issues, jangan sertakan data keuangan pribadi.

## Lisensi

Proyek ini berlisensi [MIT](LICENSE). Nama dan logo DailySaku adalah milik DailySaku Team.

<p align="center">© 2026 DailySaku Team</p>
