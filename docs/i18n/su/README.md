[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Klub Déwan DSH

Hiji plugin latihan kaulinan dewan-kasus kabuka pikeun DeepSeek Harness (DSH) anu nutupan Catur, Xiangqi (Cina catur) sareng Gomoku. Buka sidebar Klub Papan pikeun maénkeun ngalawan modél DSH anu dikonfigurasi, ngabatalkeun, ngamimitian deui sareng nyungkeun ulasan game.

## Fitur-fitur

- Mesin aturan lokal ngabalikeun unggal gerakan sareng kaayaan terminal; AI ngan ukur milih tina gerakan hukum sareng henteu pernah sumber bebeneran
- Maca katalog panyadia / modél aktif, resep usaha alesan anu handap sareng nerapkeun wates 90 s per telepon; nunjukkeun alesan gagal singket
- Maénkeun salaku boh sisi, ngabatalkeun, ngamimitian deui, tetep notasi gerak, marios kaulinan sareng nyimpen dugi ka 20 gim sacara lokal dina panyungsi
- Referénsi pembukaan catur ti CC0 Lichess Masters Opening Explorer kalayan 1 s timeout, caching jeung backback sepi
- roda mouse ngagulung kaca normal di luhur papan; ngan Ctrl / ⁇ +roda zooms (75% ⁇ 150%). Xiangqi ngagunakeun dewan kai jeung embedded beureum / hideung sapotong sprites

## Mimiti Gancang

Masang ti npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ngembangkeun ti sumber:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Cék: `pnpm typecheck && pnpm test`.

## Syarat

DeepSeek Harness desktop kalawan modél dikonfigurasi; Node.js jeung pnpm pikeun ngembangkeun.

## Catetan

- AI ngan ukur dianggo pikeun milih gerakan hukum sareng ngahasilkeun penjelasan ngajar; klien cocog sareng daptar gerakan hukum lokal sateuacan maén.
- Kaulinan disimpen nyimpen ngan tipe kaulinan, gerakan, sisi, hasil jeung timestamp ⁇ euweuh tombol atawa papan snapshots.

## Lisénsi & Kredit

GPL-3.0 atawa salajengna. mesin aturan: chess.js (BSD-2-Clause), elephanttops (GPL-3.0-or later), @johnmorrisdotca/narabe (MIT); tingali THIRD-PARTY-NOTICES.md.

---

Pikeun leuwih jéntré, screenshots jeung dokuméntasi lengkep, tingali [Bacaan Basa Cina Nu Dibasajankeun](../../../README.md)

