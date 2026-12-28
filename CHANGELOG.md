# Changelog

## 1.0.5-uji — 2026-12-28
- APK: perbaikan layar membeku/tidak bisa dipencet (loop MutationObserver di native.js mengunci main thread); palet warna web/landing/legal diselaraskan dengan icon (ungu tile #44168e, koin emas #f5b841, putih), kontras AA terjaga.

## 1.0.4-uji — 2026-12-28
- APK: status bar ungu solid tidak menimpa header (edge-to-edge dimatikan); login Drive di aplikasi dialihkan ke DailySaku Web di browser sistem (Google menolak OAuth WebView), tanpa error invalid_request.

## 1.0.3-uji — 2026-12-28
- Validasi snapshot uang saku, normalisasi ID, safe-area lanskap/landing, banner URL, kontras gradien, formatter digit panjang, recurring masa depan/anchor mingguan, tautan Cookie/Kontak, legal konsisten.


## [Unreleased]
- Badge CI di README; action CI diperbarui ke versi terkini terpin SHA (runtime Node 24, tanpa warning Node 20); Dependabot github-actions mingguan; dokumentasi sinkronisasi web ke www Android; aset tak terpakai dihapus.

## [1.0.0] - 2026-12-28
- Aplikasi web + PWA DailySaku rilis pertama, backup Google Drive opsional, logo koin saku, font lokal, CSP meta.
- Lisensi MIT, SECURITY.md, template issue/PR, dan CI ditambahkan.
