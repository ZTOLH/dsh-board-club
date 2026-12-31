[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Raadsklub

'n Oopbron-bordspeletjie-oefeninprop vir DeepSeek Harness (DSH) wat skaak, Xiangqi (Chinese skaak) en Gomoku dek. Maak die Board Club-sybalk oop om teen gekonfigureerde DSH-modelle te speel, ontdoen, herbegin en versoek speletjie-resensies.

## Kenmerke

- Plaaslike reëls enjin bekragtig elke beweging en terminale toestand; die KI kies slegs uit wettige skuiwe en is nooit die bron van waarheid nie
- Lees die aktiewe verskaffer/model-katalogus, verkies die lae redenasiepoging en pas 'n 90 s per-oproep-limiet toe; toon bondige mislukkingsredes
- Speel as weerskante, ontdoen, herbegin, hou skuifnotasie, hersien speletjies en stoor tot 20 speletjies plaaslik in die blaaier
- Skaak openingsverwysing van die CC0 Lichess Masters Opening Explorer met 1 s time-out, kas en stille terugval
- Muiswiel rol die bladsy normaalweg oor die bord; net Ctrl/⌘+wielzoom (75%–150%). Xiangqi gebruik 'n houtbord en ingebedde rooi/swart stuk sprites

## Vinnige begin

Installeer vanaf npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ontwikkel vanaf bron:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Tjeks: `pnpm typecheck && pnpm test`.

## Vereistes

DeepSeek Harness lessenaar met 'n gekonfigureerde model; Node.js en pnpm vir ontwikkeling.

## Notas

- KI word slegs gebruik om wettige skuiwe te kies en onderrigverduidelikings te produseer; die kliënt pas teen die plaaslike wettige skuiflys voordat hy speel.
- Gestoorde speletjies stoor slegs speletjietipe, bewegings, kant, resultaat en tydstempel - geen sleutels of bordfoto's nie.

## Lisensie en krediete

GPL-3.0-of-later. Reël enjins: chess.js (BSD-2-klousule), olifantops (GPL-3.0-of-later), @johnmorrisdotca/narabe (MIT); sien DERDEPARTY-KENNISGEWINGS.md.

---

Vir meer besonderhede, skermkiekies en volledige dokumentasie, sien die [Volledige vereenvoudigde Chinese LEES](../../../README.md)

