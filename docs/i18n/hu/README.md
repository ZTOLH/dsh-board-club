[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Táblásjáték Klub

Nyílt forráskódú táblásjáték-gyakorló bővítmény a DeepSeek Harnesshez (DSH): sakktábla, xiangqi (kínai sakk) és gomoku. Nyissa meg a Táblásjáték Klub oldalsávot, hogy a beállított DSH-modellek ellen játsszon, lépéseket vonjon vissza, újrakezdjen és elemzést kérjen.

## Fő funkciók

- Helyi szabálymotor ellenőriz minden lépést és végállapotot; az AI csak legális lépéseket választ, és soha nem az igazság forrása
- Beolvassa az aktív szolgáltató-/modellkatalógust, alacsony érvelési szintet részesít előnyben, és 90 s híváskorlátot alkalmaz; rövid hibaokokat mutat
- Játék mindkét oldalon, visszalépés, újraindítás, lépésjegyzés, játszmaelemzés és legfeljebb 20 játszma helyi mentése a böngészőben
- Sakk-nyitási referencia a CC0 Lichess Masters Opening Explorerből 1 s időkorlátral, gyorsítótárral és csendes tartalékkal
- Az egérgörgő a tábla felett normálisan görgeti az oldalt; csak Ctrl/⌘+görgő nagyít (75 %–150 %). Az xiangqi fa táblát és beágyazott piros/fekete bábukat használ

## Gyors indítás

Telepítés npm-ből:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Fejlesztés forráskódból:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Ellenőrzések: `pnpm typecheck && pnpm test`.

## Rendszerkövetelmények

DeepSeek Harness Desktop beállított modellel; Node.js és pnpm a fejlesztéshez.

## Megjegyzések

- Az AI csak legális lépések kiválasztására és tanító magyarázatra szolgál; a kliens a helyi legális lépések listájával egyezteti a lépést.
- A mentett játszmák csak játéktípust, lépéseket, oldalt, eredményt és időbélyeget tárolnak — kulcsokat vagy tábla-pillanatképeket nem.

## Licenc és köszönetnyilvánítás

GPL-3.0-or-later. Szabálymotorok: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); lásd THIRD-PARTY-NOTICES.md.

---

A részletekért, képernyőképekért és műszaki megjegyzésekért lásd [Teljes kínai dokumentáció](../../../README.md)

