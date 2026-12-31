[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSHko Kontseilu Klubea

Goi-iturri irekieko taula-joko praktikako plugin bat DeepSeek Harness (DSH) -rentzat Xake, Xiangqi (txinatar xakea) eta Gomoku-ren inguruan.

## Berezitasunak

- Tokiko arauak motorrak mugimendu eta egoera terminale guztiak balioesten ditu.
- Prestatzaile/modeloaren katalogo aktiboa irakurtzen du, ahalegin gutxiak egiten ditu eta 90 segundoko muga bat aplikatzen du dei bakoitzeko.
- Jokatu alboetan, desegin, berriro hasi, mugimendu notazioa gorde, jokoak berrikusi eta 20 joko baino gehiago gorde nabigatzailean.
- CC0 Lichess Masters Opening Explorer-eko xake irekiera erreferentzia, 1 segundo iraupena, artxibatzea eta atzera egitea isilduta
- Arratoiaren gurpila orrialdea normalean taula gainean biratzen du; Ctrl/ ⁇ +gurpil zoomak (75% ⁇ 150%). Xiangqi-k egurrezko taula eta txertatutako gorri / beltz pusketako sprites erabiltzen ditu

## Azkar hasi

Npm-etik instalatu:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Iturriaren arabera garatu:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
`pnpm typecheck && pnpm test`.

## Beharrezkoak

DeepSeek Harness mahaigaineko eredu konfiguratua; Node.js eta pnpm garatzeko.

## Oharrak

- AI lege mugimenduak aukeratzeko eta irakaskuntza azalpenak emateko bakarrik erabiltzen da; bezeroak jokatu aurretik tokiko lege mugimenduen zerrendaren aurka bat egiten du.
- Salbatuak joko mota, mugimendu, albo, emaitza eta denbora-markak bakarrik gordetzen dira.

## Lizentzia eta kredituak

GPL-3.0 edo beranduago. arau motoreak: chess.js (BSD-2-Clause), elephanttops (GPL-3.0-edo beranduago), @johnmorrisdotca/narabe (MIT); ikusi THIRD-PARTY-NOTICES.md.

---

Informazio gehiago, pantaila-irudiak eta dokumentazio osoa [Txinatar Hizkuntza Sinplifikatuaren Irakurketa](../../../README.md)

