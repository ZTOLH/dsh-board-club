[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Klub Déwan DSH

Plugin latihan kaulinan dewan open-source pikeun DeepSeek Harness (DSH) ngawengku Catur, Xiangqi (catur Cina) jeung Gomoku. Buka bilah sisi Board Club pikeun maén ngalawan model DSH anu dikonfigurasi, ngabatalkeun, ngamimitian deui sareng nyungkeun ulasan game.

## Fitur-fitur

- Mesin aturan lokal ngavalidasi unggal gerak jeung kaayaan terminal; AI ngan ukur milih tina gerakan hukum sareng henteu pernah sumber bebeneran
- Maca katalog panyadia / modél aktip, prefers usaha reasoning low jeung ngalamar wates 90 s per panggero; nembongkeun alesan gagalna singket
- Maén salaku boh sisi, undo, ngabalikan, tetep pindah notasi, review kaulinan jeung nyimpen nepi ka 20 kaulinan sacara lokal dina panyungsi
- Rujukan bubuka catur ti CC0 Lichess Masters Opening Explorer kalawan 1 s timeout, caching jeung silent fallback
- Roda beurit ngagulung kaca sacara normal dina papan; ngan ukur Ctrl / ⁇ + zoom roda (75% ⁇ 150%). Xiangqi nganggo papan kai sareng sprites potongan beureum / hideung anu dipasang

## Mimiti Gancang

Pasang ti npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ngembangkeun tina sumber:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Cék: `pnpm typecheck && pnpm test`.

## Syarat

DeepSeek Harness desktop kalawan model dikonfigurasi; Node.js jeung pnpm pikeun ngembangkeun.

## Catetan

- AI ngan dipaké pikeun milih gerakan hukum jeung ngahasilkeun penjelasan pangajaran; klien cocog ngalawan daptar lokal hukum-pindahkeun saméméh maén.
- Kaulinan anu disimpen ngan ukur nyimpen jinis kaulinan, gerak, sisi, hasil sareng cap waktos ⁇ teu aya konci atanapi snapshot dewan.

## Lisénsi & Kredit

GPL-3.0-atawa-tuluy. Mesin aturan: chess.js (BSD-2-Klausul), elephantops (GPL-3.0 atawa-tuluyna), @johnmorrisdotca/narabe (MIT); tingali THIRD-PARTY-NOTICES.md.

---

Pikeun leuwih jéntré, screenshots jeung dokuméntasi lengkep, tingali [Bacaan Basa Cina Nu Dibasajankeun](../../../README.md)

