[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Klub deskových her

Open-source plugin pro trénink deskových her v DeepSeek Harness (DSH): šachy, xiangqi (čínské šachy) a gomoku. Otevřete postranní panel Klubu a hrajte proti nastaveným modelům DSH, vracejte tahy, začínejte znovu a vyžadujte rozbor partie.

## Hlavní funkce

- Místní pravidlový engine ověřuje každý tah a koncový stav; AI vybírá pouze legální tahy a nikdy není zdrojem pravdy
- Čte aktivní katalog poskytovatelů/modelů, upřednostňuje nízkou míru uvažování a uplatňuje limit 90 s na volání; zobrazuje stručné důvody chyb
- Hra za obě strany, vracení tahů, restart, zápis notace, rozbor partií a místní uložení až 20 partií v prohlížeči
- Reference šachových zahájení z CC0 Lichess Masters Opening Explorer s časovým limitem 1 s, mezipamětí a tichým záložním řešením
- Kolečko myši nad deskou běžně posouvá stránku; pouze Ctrl/⌘+kolečko přibližuje (75 %–150 %). Xiangqi používá dřevěnou desku a vestavěné červené/černé figurky

## Rychlý start

Instalace z npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Vývoj ze zdrojů:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kontroly: `pnpm typecheck && pnpm test`.

## Systémové požadavky

DeepSeek Harness Desktop s nastaveným modelem; Node.js a pnpm pro vývoj.

## Poznámky

- AI slouží pouze k výběru legálního tahu a tvorbě výukového vysvětlení; klient porovnává tah s místním seznamem legálních tahů.
- Uložené partie obsahují jen typ hry, tahy, stranu, výsledek a časové razítko — bez klíčů či snímků desky.

## Licence a poděkování

GPL-3.0-or-later. Pravidlové enginy: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); viz THIRD-PARTY-NOTICES.md.

---

Podrobnosti, snímky obrazovky a technické poznámky najdete v [Úplná čínská dokumentace](../../../README.md)

