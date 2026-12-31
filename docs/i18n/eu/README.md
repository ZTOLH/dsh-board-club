[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

DeepSeek Harness (DSH)eko abiadurazko jokoa egiteko plugina, Chess, Xiangqi (China jokoak) eta Gomoku. Board Club ezarpenaren barruan jokatu, bidezko jokotik ateratzea, berrezarri, jokoa azaldu eta jokoen azalpena eskatu.

## Berezitasunak

- Jokoa egiteko egiaztadura mota bat egiten du, eta AI ez da jokoa egiteko egiaztatzen, baina ez da egiaztatzen.
- Egiaztatzen dago aktiboki dagoen erabiltzailea/erabiltzailea, zehaztutako gaitasunak eta 90 s/konexioa limita; azalpena konpontzeko aukera du.
- Jokoa batean jokatu, berrezarri, jokotik ateratzea, jokoen notazioa gorde, jokoen azalpena eta gehienez 20 joko egiteko gorde.
- CC0 Lichess Masters Opening Explorerren jokoa, 1 s timeout, cache eta gaitasunak.
- Zerbitzua jokotan, bidezko jokotan, Ctrl/⌘+wheel zoom (75%–150%). Xiangqi zehaztutako zerbaita eta zerbaita.

## Azkar hasi

npm-tik instalatu:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Aukeratzen da: ZTP*Z
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Egiaztapenak: `pnpm typecheck && pnpm test`.

## Beharrezkoak

DeepSeek Harness desktopa, modeloa konfiguratua; Node.js eta pnpm ezarriko da erabiltzeko.

## Oharrak

- AI bakarrik erabili daiteke lehendako hizkuntzak hautatzeko eta egiazko aukerak sortzeko; kendu egingo dugu lehendako hizkuntzak ezagutzen dituzten zerbitzuari.
- Jokabideak soilik joko mota, hizkuntza, gaindian, emaitza eta data egiten dituzte — ez dago gaiak edo taldeak.

## Lizentzia eta kredituak

GPL-3.0 edo gehiago. Zerbitzu-mekanismoak: chess.js (BSD-2-Clause), elephantops (GPL-3.0 edo gehiago), @johnmorrisdotca/narabe (MIT); ikusi: THIRD-PARTY-NOTICES.md.

---

Informazio gehiago, pantaila-irudiak eta dokumentazio osoa [Txinatar Hizkuntza Sinplifikatuaren Irakurketa](../../../README.md)

