[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Plugin praktik permainan papan terbuka bagian DeepSeek Harness (DSH) yaitu Chess, Xiangqi (catur Tiongkok) sareng Gomoku. Buka sidebar Board Club utuk main lawan model DSH yang diatur, batalkan, mulai ulang, sarta minta peninjauan permainan.

## Fitur-fitur

- Mesin aturan lokal validasi setiap gerakan sareng keadaan akhir; AI cuma memilih dari gerakan sah, sareng tida jadi sumber kebenaran.
- Membaca katalog penyedia/model aktif, memilih yang kurang membutuhkan usaha berpikir, lan menerapkeun batas 90 detik per panggilan; menunjukkan alasan gagal singkat.
- Main bagian kana sarta kana, batalkan, mulai ulang, simpan notasi gerakan, tinjau permainan, sareng simpan sampai 20 permainan lokal di browser.
- Referensi pembukaan catur dari Lichess Masters Opening Explorer CC0 denan timeout 1 detik, penampungan, sareng fallback tanpa suara.
- Scroll gulungan mouse mangkuek halaman biasa di atas papan; hanyalah Ctrl/⌘+gulungan zoom (75%–150%). Xiangqi gunakkeun papan kayu sareng sprite warna merah/hitam.

## Mimiti Gancang

Pasang dari npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Kembangkan dari sumber:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Cek: `pnpm typecheck && pnpm test`.

## Syarat

DeepSeek Harness desktop sareng model anyar; Node.js éta ngan pnpm pikeun pengembangan.

## Catetan

- AI digunakeun henteu mungkin pikeun nangonkeun gerak hukum sareng ngeunaan penjelasan pelajaran; klien dipikareka tiasa dina daftar gerak hukum lokal sebelum main.
- Game disimpen anyar ngagaduh tipe game, gerak, sisi, hasil, sareng waktu - tanpa kunci atawa snapshot papan.

## Lisénsi & Kredit

GPL-3.0-atau-leter. Sistem aturan: chess.js (BSD-2-Clause), elephantops (GPL-3.0-atau-leter), @johnmorrisdotca/narabe (MIT); lihat THIRD-PARTY-NOTICES.md.

---

Pikeun leuwih jéntré, screenshots jeung dokuméntasi lengkep, tingali [Bacaan Basa Cina Nu Dibasajankeun](../../../README.md)

