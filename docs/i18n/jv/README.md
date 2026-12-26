[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Klub Dewan DSH

Plugin latihan game papan open-source kanggo DeepSeek Harness (DSH) sing nutupi Catur, Xiangqi (Catur Cina) lan Gomoku. Bukak sidebar Klub Papan kanggo muter nglawan model DSH sing dikonfigurasi, mbatalake, miwiti maneh lan njaluk review game.

## Fitur

- Mesin aturan lokal mbuktekake saben gerakan lan negara terminal; AI mung milih saka gerakan legal lan ora nate dadi sumber bebener
- Maca katalog panyedhiya / model aktif, seneng gaweyan alesan sing sithik lan ngetrapake watesan 90 s saben telpon; nuduhake alasan kegagalan sing ringkes
- Play minangka loro-lorone, mbatalake, miwiti maneh, tetep gerakan notasi, review game lan nyimpen nganti 20 game lokal ing browser
- Referensi pambuka catur saka CC0 Lichess Masters Opening Explorer kanthi wektu kadaluwarsa, cache lan mundur bisu
- Rodha mouse nggulung kaca biasane liwat papan; mung Ctrl / ⁇ +rodha zoom (75% ⁇ 150%). Xiangqi nggunakake papan kayu lan sprites potongan abang/ireng sing dilebokake

## Wiwit cepet

Instal saka npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ngembangake saka sumber:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Sek: `pnpm typecheck && pnpm test`.

## Syarat

DeepSeek Harness desktop kanthi model sing dikonfigurasi; Node.js lan pnpm kanggo pangembangan.

## Cathetan

- AI mung digunakake kanggo milih gerakan legal lan ngasilake panjelasan pengajaran; klien cocog karo dhaptar gerakan hukum lokal sadurunge muter.
- Game disimpen nyimpen mung jinis game, gerakan, sisih, asil lan timestamp ⁇ ora tombol utawa papan snapshot.

## Lisensi & Kredit

GPL-3.0 utawa mengko. mesin aturan: chess.js (BSD-2-Clause), elephanttops (GPL-3.0-utawa mengko), @johnmorrisdotca/narabe (MIT); deleng THIRD-PARTY-NOTICES.md.

---

Kanggo rincian liyane, gambar layar lan dokumentasi lengkap, deleng [README Cina sing Diprasajahi Lengkap](../../../README.md)

