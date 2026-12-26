[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Raad Klub

'N oopbron-bord spel oefening inprop vir DeepSeek Harness (DSH) wat Sjas, Xiangqi (Chinese skaak) en Gomoku dek. Maak die Board Club kantbalk om te speel teen gekonfigureerde DSH modelle, onttrek, herlaai en vra spel resensies.

## Kenmerke

- Plaaslike reëls enjin valideer elke beweging en terminale toestand; die AI kies net uit wettige bewegings en is nooit die bron van waarheid
- Lees die aktiewe verskaffer/model katalogus, verkies die lae redenasie moeite en toepas 'n 90 s per oproep limiet; toon kort oorsaak mislukking redes
- Speel as beide kante, onttrek, herlaai, hou beweging notasie, kyk speletjies en stoor tot 20 speletjies plaaslik in die leser
- Skenk openings verwysing van die CC0 Lichess Masters Opening Explorer met 1 s tydsverloop, kas en stil terugval
- Muiswiel rol die bladsy gewoonlik oor die bord; net Ctrl/ ⁇ +wiel zoom (75% ⁇ 150%). Xiangqi gebruik 'n houtbord en ingeboude rooi / swart stuk sprites

## Vinnige begin

Installeer vanaf npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ontwikkel uit bron:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kontroles: `pnpm typecheck && pnpm test`.

## Vereistes

DeepSeek Harness lessenaar met 'n gekonfigureerde model; Node.js en pnpm vir ontwikkeling.

## Notas

- KI word slegs gebruik om regsbewegings te kies en leerverduidelikings te produseer; die kliënt pas by die plaaslike wetlike bewegingspunt voordat hy speel.
- Gestoor speletjies stoor net spel tipe, bewegings, kant, resultaat en tydstempel ⁇ geen sleutels of bord snapshots.

## Lisensie en krediete

GPL-3.0- of latere. Reël enjins: chess.js (BSD-2-Clause), elephanttops (GPL-3.0 - of later), @johnmorrisdotca/narabe (MIT); sien THIRD-PARTY-NOTICES.md.

---

Vir meer besonderhede, skermkiekies en volledige dokumentasie, sien die [Volledige vereenvoudigde Chinese LEES](../../../README.md)

