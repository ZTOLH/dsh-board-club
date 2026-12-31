[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Xakea, Xiangqi (Txinako xakea) eta Gomoku biltzen dituen DeepSeek Harness (DSH) kode irekiko mahai-jokoen praktika plugina. Ireki Board Club alboko barra konfiguratutako DSH modeloen aurka jolasteko, desegin, berrabiarazi eta jokoen berrikuspenak eskatzeko.

## Berezitasunak

- Tokiko arauen motorrak mugimendu eta terminal egoera guztiak balioztatzen ditu; AIak mugimendu legaletatik bakarrik aukeratzen du eta ez da inoiz egiaren iturria
- Hornitzaile/eredu aktiboaren katalogoa irakurtzen du, arrazoiketa-esfortzu txikia nahiago du eta dei bakoitzeko 90 s-ko muga aplikatzen du; hutsegite-arrazoi zehatzak erakusten ditu
- Jolastu alde batetik bestera, desegin, berrabiarazi, mantendu mugimenduaren notazioa, berrikusi jokoak eta gorde 20 joko lokalean arakatzailean
- CC0 Lichess Masters Opening Explorer-ren xakearen irekiera-erreferentzia 1 s-ko denbora-muga, caching-a eta isil-errepidea duena
- Saguaren gurpilak orria korritzen du normalean arbelaren gainean; Ktrl/⌘+gurpileko zoomak soilik (%75–%150). Xiangqi-k egurrezko ohol bat eta txertatutako pieza gorri/beltzak erabiltzen ditu

## Azkar hasi

Instalatu npm-tik:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Sortutik garatu:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Txekeak: `pnpm typecheck && pnpm test`.

## Beharrezkoak

DeepSeek Harness mahaigaina konfiguratutako modelo batekin; Node.js eta pnpm garapenerako.

## Oharrak

- AI mugimendu legalak hautatzeko eta azalpen didaktikoak sortzeko soilik erabiltzen da; bezeroak tokiko lege-mugimenduen zerrendarekin bat egiten du jolastu aurretik.
- Gordetako jokoek joko mota, mugimenduak, alboak, emaitza eta denbora-zigilua soilik gordetzen dituzte; ez dago teklarik edo taulako argazkirik.

## Lizentzia eta kredituak

GPL-3.0-edo geroago. Arauen motorrak: chess.js (BSD-2-Clause), elephantops (GPL-3.0-edo geroago), @johnmorrisdotca/narabe (MIT); ikus HIRUGARRENENTZAKO OHARRAK.md.

---

Informazio gehiago, pantaila-irudiak eta dokumentazio osoa [Txinatar Hizkuntza Sinplifikatuaren Irakurketa](../../../README.md)

