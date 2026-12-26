[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Yon plugin louvri-sous pran pratik jwèt tablo pou DeepSeek Harness (DSH) ki kouvri Echanj, Xiangqi (Echanj Chinwa) ak Gomoku. Louvri bar la bò Club Komisyon Konsèy yo jwe kont modèl DSH konfigirasyon, retire, rekòmanse ak mande revizyon jwèt.

## Karakteristik

- Motè règ lokal valide chak mouvman ak eta tèminal; AI la sèlman chwazi nan mouvman legal epi li pa janm sous la nan verite
- Li katalo a founisè aktif / modèl, pito efò rezonaj ki ba ak aplike yon limit 90 segonn pou chak apèl; montre rezon kout echèk
- Jwe kòm tou de bò, ranvwaye, rekòmanse, kenbe mouvman notasyon, revize jwèt ak sove jiska 20 jwèt lokalman nan navigatè a
- Referans ouvèti chanjo soti nan CC0 Lichess Masters Opening Explorer ak 1s timeout, cache ak silans tonbe
- Mouse wou roulo paj la nòmalman sou tablo a; sèlman Ctrl / ⁇ +wo zoom (75% ⁇ 150%). Xiangqi itilize yon tablo bwa ak mete nan moso wouj / nwa sprites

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
Tchèk: `pnpm typecheck && pnpm test`.

## Rechèch

DeepSeek Harness Desktop ak yon modèl konfigirasyon; Node.js ak pnpm pou devlopman.

## Nòt

- AI se itilize sèlman pou chwazi mouvman legal ak pwodwi eksplikasyon ansèyman; kliyan an matche kont lis lokal la legal-move anvan jwe.
- Jwèt sove magazen sèlman kalite jwèt, mouvman, bò, rezilta ak timestamp ⁇ pa gen kle oswa tablo snapshots.

## Lisans & Kredi

GPL-3.0 oswa pita. motè règ: chess.js (BSD-2-Clause), elefantops (GPL-3.0-oswa pita), @johnmorrisdotca/narabe (MIT); gade THIRD-PARTY-NOTICES.md.

---

Pou plis detay, ekran ak dokiman konplè, gade [README Chinwa Senplifye konplè](../../../README.md)

