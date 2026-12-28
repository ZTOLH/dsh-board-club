[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Plugin praktik permainan papan sumber terbuka kanggo DeepSeek Harness (DSH) sing mencakup Chess, Xiangqi (catur Tiongkok) lan Gomoku. Buka sidebar Board Club supaya main lawan model DSH sing dikonfigurasi, undo, restart, mungkinkan permintaan review permainan.

## Fitur

- Mesin aturan lokal validasi setiap gerakan lan keadaan akhir; AI nggawe pilihan saka gerakan legal lan tak pernah jadi sumber kebenaran
- Membaca katalog penyedia/model sing aktif, milih sing nggunakake usaha penalaran rendah, lan menerapake batasan 90 detik per-panggilan; menunjukkan alasan gagal sing ringkas
- Main kanthi siji sisi, undo, restart, simpan notasi gerakan, review permainan, lan nglowangke 20 permainan lokal ing browser
- Referensi pembukaan catur dari CC0 Lichess Masters Opening Explorer karo timeout 1 detik, caching lan fallback tanpa suara
- Scroll gulungan mouse mangkono normal ing papan; ana zoom (75%–150%) kanggo Ctrl/⌘+gulungan. Xiangqi nggunakake papan kayu lan sprite catur merah/abu sing terintegrasi

## Wiwit cepet

Instal dening npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ngembangkan saka sumber:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Cek: `pnpm typecheck && pnpm test`.

## Syarat

DeepSeek Harness desktop singa model anyar; Node.js lan pnpm kanggo pengembangan.

## Cathetan

- AI digunakake mung kanggo ngluwrakake gerakan legal lan njaluk penjelasan pelajaran; klien nggabungake dening daftar gerakan legal lokal sebelum main.
- Permainan sing disimpen nganggo jenis permainan, gerakan, sisi, hasil, lan waktu — tanpa kunci utawa snapshot papan.

## Lisensi & Kredit

GPL-3.0-or-later. Engine aturan: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); lihat THIRD-PARTY-NOTICES.md.

---

Kanggo rincian liyane, gambar layar lan dokumentasi lengkap, deleng [README Cina sing Diprasajahi Lengkap](../../../README.md)

