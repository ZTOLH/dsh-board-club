[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Klub Dewan DSH

Plugin latihan game papan sumber terbuka kanggo DeepSeek Harness (DSH) sing nutupi Catur, Xiangqi (catur Cina) lan Gomoku. Bukak sidebar Klub Papan kanggo main nglawan model DSH sing wis dikonfigurasi, mbatalake, miwiti maneh lan njaluk review game.

## Fitur

- Mesin aturan lokal validasi saben pamindhahan lan negara terminal; AI mung milih saka pamindhahan legal lan ora tau dadi sumber bebener
- Maca katalog panyedhiya / model aktif, luwih seneng upaya penalaran sing sithik lan ngetrapake watesan 90 s saben telpon; nuduhake alasan kegagalan sing ringkes
- Play minangka salah siji sisih, mbatalake, miwiti maneh, tetep mindhah notasi, review game lan nyimpen nganti 20 game lokal ing browser
- Rujukan bukaan catur saka CC0 Lichess Masters Opening Explorer kanthi 1 s timeout, caching lan silent fallback
- Rodha mouse nggulung kaca kanthi normal ing papan; mung zoom Ctrl / ⁇ + roda (75% ⁇ 150%). Xiangqi nggunakake papan kayu lan sprite potongan abang / ireng sing dipasang

## Wiwit cepet

Instal saka npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Mbangun saka sumber:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Priksa: `pnpm typecheck && pnpm test`.

## Syarat

Desktop DeepSeek Harness kanthi model sing wis dikonfigurasi; Node.js lan pnpm kanggo pangembangan.

## Cathetan

- AI digunakake mung kanggo milih pamindhahan legal lan ngasilake panjelasan pengajaran; klien cocog karo dhaptar pamindhahan hukum lokal sadurunge muter.
- Game sing disimpen mung nyimpen jinis game, pamindhahan, sisih, asil lan tandha wektu ⁇ ora ana tombol utawa snapshot papan.

## Lisensi & Kredit

GPL-3.0-or-later. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0 -or-later), @johnmorrisdotca/narabe (MIT); see THIRD-PARTY-NOTICES.md.

---

Kanggo rincian liyane, gambar layar lan dokumentasi lengkap, deleng [README Cina sing Diprasajahi Lengkap](../../../README.md)

