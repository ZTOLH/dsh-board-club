[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Club Komisyon Konsèy

Yon louvri-sous tablo-jwèt pratik Plugin pou DeepSeek Harness (DSH) ki kouvri Echaz, Xiangqi (Echaz Chinwa) ak Gomoku. Louvri tab la bò kote Club nan jwe kont modèl DSH configuré, ranvwaye, rdemare epi mande revize jwèt.

## Karakteristik

- Lokal règ motè valides chak mouvman ak eta tèminal; AI a sèlman chwazi soti nan legal deplase epi li se pa janm sous la nan verite
- Li katalogo a aktif founisè / modèl, prefere efò rezònman ki ba ak aplike yon limit 90 s pou chak apèl; montre rezon kout echèk
- Jwe kòm nenpòt bò, ranvwaye, rekòmanse, kenbe mouvman notasyon, revize jwèt ak sove jiska 20 jwèt lokalman nan navigatè a
- Chess ouvèti referans soti nan CC0 Lichess Masters Opening Explorer ak 1 s tan, caching ak silans fallback
- Wou sourit la ap woulo paj la nòmalman sou tablo a; sèlman Ctrl / ⁇ + wou zoom (75% ⁇ 150%). Xiangqi itilize yon tablo bwa ak entegre sprites moso wouj / nwa

## Kòmanse rapid

Enstale nan npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Devlope soti nan sous:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Tcheke: `pnpm typecheck && pnpm test`.

## Rechèch

DeepSeek Harness Desktop ak yon modèl configuré; Node.js ak pnpm pou devlopman.

## Nòt

- AI se itilize sèlman yo chwazi mouvman legal ak pwodwi eksplikasyon ansèyman; kliyan an matche kont lis la lokal legal-move anvan jwe.
- Jwèt sove magazen sèlman kalite jwèt, deplase, bò, rezilta ak timestamp ⁇ pa gen okenn kle oswa tablo snapshots.

## Lisans & Kredi

GPL-3.0-ou-pi ta. motè règ: chess.js (BSD-2-Klaus), elephantops (GPL-3.0 -ou-pi-ta), @johnmorrisdotca/narabe (MIT); gade THIRD-PARTY-NOTICES.md.

---

Pou plis detay, ekran ak dokiman konplè, gade [README Chinwa Senplifye konplè](../../../README.md)

