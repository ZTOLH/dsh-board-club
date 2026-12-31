[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Bestuursklub

'n Oop-bron bordspel praktyk plugin vir DeepSeek Harness (DSH) wat skaak, Xiangqi (Chinese skaak) en Gomoku. Maak die Raad Club sybalk om te speel teen gekonfigureer DSH modelle, ongedaan maak, weer te begin en versoek spel resensies.

## Kenmerke

- Plaaslike reëls enjin bekragtig elke skuif en terminale staat; die AI kies slegs uit wettige bewegings en is nooit die bron van waarheid
- Lees die aktiewe verskaffer/model katalogus, verkies die lae redenasie poging en pas 'n 90 s per oproep limiet; toon bondige mislukking redes
- Speel as enige kant, ongedaan te maak, weer te begin, hou beweeg notasie, hersiening speletjies en stoor tot 20 wedstryde plaaslik in die leser
- Skaakopening verwysing van die CC0 Lichess Masters Opening Explorer met 1 s timeout, caching en stille fallback
- Muiswiel blaai die bladsy normaalweg oor die bord; slegs Ctrl / ⁇ + wielzoom (75% ⁇ 150%). Xiangqi gebruik 'n houtbord en ingebedde rooi / swart stuk sprites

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

- KI word slegs gebruik om wettige bewegings te kies en onderrigverduidelikings te produseer; die kliënt pas by die plaaslike lys van wettige skuif voordat hy speel.
- Gestoor speletjies stoor net spel tipe, beweeg, kant, resultaat en tydstempel ⁇ geen sleutels of raad snapshots.

## Lisensie en krediete

GPL-3.0-of later. Reël enjins: chess.js (BSD-2-Klousule), elephantops (GPL-3.0 of later), @johnmorrisdotca/narabe (MIT); sien DERDE-PARTY-NOTICES.md

---

Vir meer besonderhede, skermkiekies en volledige dokumentasie, sien die [Volledige vereenvoudigde Chinese LEES](../../../README.md)

