[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSHko Kontseiluko kidea

DeepSeek Harness (DSH) -rentzako taula-jokoaren iturri irekiko plugin bat, xakea, Xiangqi (txaketa txinatarra) eta Gomoku estaltzen dituena.

## Berezitasunak

- Tokiko arauen motorrak mugimendu eta egoera terminal guztiak balioesten ditu; IAk legezko mugimenduetatik bakarrik aukeratzen du eta ez da inoiz egiaren iturria
- Eragile aktiboaren/ereduaren katalogoa irakurtzen du, arrazoiketa ahalegin txikia nahiago du eta dei bakoitzeko 90 segundoko muga bat aplikatzen du; porrotaren arrazoiak laburki erakusten ditu
- Jokatu alde bakoitzean bezala, desegin, berrabiarazi, mugimenduaren notazioa mantentzeko, jokoak berrikustea eta salbatu 20 partida arte nabigatzailean.
- CC0 Lichess Masters Opening Explorer-eko xake irekieraren erreferentzia, 1 s-ko timeoutarekin, caching eta fallback isila
- Arratoiaren gurpilak orria normalean arbelean zehar biratzen du; Ctrl / ⁇ + gurpila zoom egiten du soilik (% 75 ⁇ 150). Xiangqi-k egurrezko taula bat eta pieza gorri / beltz txertatutako sprites erabiltzen ditu

## Azkar hasi

Instalatu npm-tik aurrera:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Iturritik garatu:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
`pnpm typecheck && pnpm test` bidalketa.

## Beharrezkoak

DeepSeek Harness mahaigaineko eredu konfiguratua; Node.js eta pnpm garapenerako.

## Oharrak

- Adimen artifiziala mugimendu legalak aukeratzeko eta irakaskuntza-azalpenak sortzeko bakarrik erabiltzen da; bezeroak tokiko mugimendu legalen zerrendarekin bat egiten du jokatzen hasi aurretik.
- Gordutako jokoek soilik joko mota, mugimenduak, alde, emaitza eta denbora-zigiluak gordetzen dituzte ⁇ ez dago teklarik edo taulako argazkirik.

## Lizentzia eta kredituak

GPL-3.0- edo beranduago. Arau motoreak: chess.js (BSD-2-Klausula), elephantops (GPL-3.0 edo beranduagoko), @johnmorrisdotca/narabe (MIT); ikusi THIRD-PARTY-NOTICES.md.

---

Informazio gehiago, pantaila-irudiak eta dokumentazio osoa [Txinatar Hizkuntza Sinplifikatuaren Irakurketa](../../../README.md)

