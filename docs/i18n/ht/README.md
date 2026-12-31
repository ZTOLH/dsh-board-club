[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Yon Plugin pratik pou DeepSeek Harness (DSH) ki kouvri Echèk, Xiangqi (Chinwa echèk) ak Gomoku. Louvri ankadreman Board Club la pou jwe kont modèl DSH konfigirasyon, defèt, rekòmanse epi mande revizyon jwèt.

## Karakteristik

- Motè règ lokal yo valide chak mouvman ak eta tèminal; AI a sèlman chwazi nan mouvman legal epi li pa janm sous la nan verite
- Li katalòg founisè aktif/modèl la, prefere efò rezònman ki ba epi aplike yon limit 90 s pou chak apèl; montre rezon echèk kout
- Jwe kòm chak bò, defèt, rekòmanse, kenbe notasyon mouvman, revize jwèt epi sove jiska 20 jwèt lokalman nan navigatè a.
- Referans ouvèti echèk soti nan CC0 Lichess Masters Opening Explorer a ak delè 1 s, kachèt ak repli silans
- Wou sourit woule paj la nòmalman sou tablo a; sèlman Ctrl/⌘+wou zoom (75%–150%). Xiangqi sèvi ak yon tablo bwa ak embedded wouj/nwa moso luten

## Kòmanse rapid

Enstale soti nan npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Devlope soti nan sous:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Chèk: `pnpm typecheck && pnpm test`.

## Rechèch

DeepSeek Harness Desktop ak yon modèl configuré; Node.js ak pnpm pou devlopman.

## Nòt

- AI yo itilize sèlman pou chwazi mouvman legal epi pwodui eksplikasyon ansèyman; kliyan an matche ak lis lokal legal-deplase anvan jwe.
- Jwèt ki sove yo magazen sèlman kalite jwèt, mouvman, bò, rezilta ak timestamp - pa gen kle oswa snapshots tablo.

## Lisans & Kredi

GPL-3.0-oswa-pita. Motè règ: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); gade TWAZI-PATI-AVI.md.

---

Pou plis detay, ekran ak dokiman konplè, gade [README Chinwa Senplifye konplè](../../../README.md)

