[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club — Klub Permainan Papan

Plugin latihan permainan papan sumber terbuka untuk DeepSeek Harness (DSH): Catur, Xiangqi (catur Tiongkok), dan Gomoku. Buka bilah samping Board Club untuk bermain melawan model DSH yang dikonfigurasi, mundur, mulai ulang, dan meminta ulasan pertandingan.

## Fitur Utama

- Mesin aturan lokal memvalidasi setiap langkah dan kondisi akhir; AI hanya memilih dari langkah sah dan bukan sumber kebenaran
- Membaca katalog penyedia/model aktif, mengutamakan reasoning effort rendah, batas 90 s per panggilan; menampilkan alasan kegagalan ringkas
- Bermain di kedua sisi, mundur, mulai ulang, menyimpan notasi langkah, mengulas pertandingan, dan menyimpan hingga 20 pertandingan secara lokal di browser
- Referensi pembukaan catur dari CC0 Lichess Masters Opening Explorer dengan batas waktu 1 s, cache, dan fallback senyap
- Roda mouse di atas papan menggulir halaman seperti biasa; hanya Ctrl/⌘+roda yang memperbesar (75%–150%). Xiangqi memakai papan kayu dan bidak merah/hitam bawaan

## Mulai Cepat

Pasang dari npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Pengembangan dari sumber:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Pemeriksaan: `pnpm typecheck && pnpm test`.

## Persyaratan Sistem

DeepSeek Harness desktop dengan model terkonfigurasi; Node.js dan pnpm untuk pengembangan.

## Catatan

- AI hanya digunakan untuk memilih langkah sah dan memberi penjelasan pengajaran; klien mencocokkan dengan daftar langkah sah lokal sebelum memainkannya.
- Pertandingan tersimpan hanya berisi jenis permainan, langkah, sisi, hasil, dan stempel waktu — tanpa kunci atau snapshot papan.

## Lisensi & Kredit

GPL-3.0-or-later. Mesin aturan: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); lihat THIRD-PARTY-NOTICES.md.

---

Untuk detail lengkap, tangkapan layar dan catatan teknis, lihat [Dokumentasi lengkap bahasa Mandarin](../../../README.md)

