[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Kelab Papan DSH

Pemalam sumber terbuka untuk latihan permainan papan dalam DeepSeek Harness (DSH): catur, xiangqi (catur Cina) dan gomoku. Buka panel sisi Kelab Papan untuk bermain dengan model DSH yang dikonfigurasi, membuat semula langkah, memulakan semula dan meminta analisis permainan.

## Ciri Utama

- Enjin peraturan setempat mengesahkan setiap langkah dan keadaan tamat; AI hanya memilih langkah sah dan tidak pernah menjadi punca kebenaran
- Membaca katalog penyedia/model aktif, mengutamakan usaha penalaran rendah dan menetapkan had 90 s setiap panggilan; menunjukkan sebab kegagalan ringkas
- Main kedua-dua belah, batalkan langkah, mula semula, simpan notasi, analisis permainan dan simpan sehingga 20 permainan secara setempat dalam pelayar
- Rujukan pembukaan catur daripada CC0 Lichess Masters Opening Explorer dengan tamat masa 1 s, cache dan ganti senyap
- Roda tetikus menatal halaman biasa di atas papan; hanya Ctrl/⌘+roda zum (75 %–150 %). Xiangqi menggunakan papan kayu dan kepingan merah/hitam terbenam

## Mula Pantas

Pasang daripada npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Bangunkan daripada sumber:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Semakan: `pnpm typecheck && pnpm test`.

## Keperluan Sistem

DeepSeek Harness Desktop dengan model yang dikonfigurasi; Node.js dan pnpm untuk pembangunan.

## Nota

- AI hanya digunakan untuk memilih langkah sah dan memberi penjelasan pengajaran; klien menyemak langkah terhadap senarai langkah sah setempat.
- Permainan yang disimpan hanya menyimpan jenis permainan, langkah, belah, hasil dan cap masa — tanpa kunci atau imej papan.

## Lesen & Penghargaan

GPL-3.0-or-later. Enjin peraturan: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); lihat THIRD-PARTY-NOTICES.md.

---

Untuk butiran lengkap, tangkapan skrin dan nota teknikal, lihat [Dokumentasi penuh bahasa Cina](../../../README.md)

