[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

'n Open-bron board-spel oefenplugin vir DeepSeek Harness (DSH) wat Skakel, Xiangqi (Chinees skakel) en Gomoku omsluit. Oop die Board Club sidebar om te speel teen geconfigureerde DSH modelle, herstel, herstart en spelerkeur van spelbesprekings.

## Kenmerke

- Lokale regelmotor bevestig elke beweging en eindtoestand; die AI kies slegs uit geldige bewegings en is nooit die bron van waarheid nie
- Lees die aktiewe verskaffer/modelkatalogus, voorkom hoë besluitvermoë en toepas 'n 90 s per-ruil beperking; toon kort oorlogredenasies
- Speel as een van die kante, herstel, herstart, behou bewegingsnotatie, beoordeel spelletjies en bewaar tot 20 spelletjies lokaal in die webblad
- Skakelbeginreferensie uit die CC0 Lichess Masters Opening Explorer met 'n 1 s timeout, koppel en stil fallback
- Ryskool van die muiskiel skroef die bladsy normaal oor die bord; alleen Ctrl/⌘+wheel vergroot (75%–150%). Xiangqi gebruik 'n houtbord en ingeboude rood/wit stukspelsprieten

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
Sêe: `pnpm typecheck && pnpm test`.

## Vereistes

Die DeepSeek Harness desktop met 'n geconfigureerde model; Node.js en pnpm vir ontwikkeling.

## Notas

- AI word alleen gebruik om wettige bewegings te kies en onderwysverduidelikings te produseer; die klant vergelyk teen die lokale lys van wettige bewegings voor speler.
- Geseunde spele stoor slegs speeltyd, bewegings, kant, resultaat en tydstip — geen sleutels of bordsnappings nie.

## Lisensie en krediete

GPL-3.0-of-later. Regmeganies: chess.js (BSD-2-Clause), elephantops (GPL-3.0-of-later), @johnmorrisdotca/narabe (MIT); sien THIRD-PARTY-NOTICES.md.

---

Vir meer besonderhede, skermkiekies en volledige dokumentasie, sien die [Volledige vereenvoudigde Chinese LEES](../../../README.md)

