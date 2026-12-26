[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Bordenspelclub

Een opensource-plugin voor bordspeltraining voor DeepSeek Harness (DSH) met schaak, Xiangqi (Chinees schaak) en Gomoku. Open de zijbalk Bordenspelclub om tegen ingestelde DSH-modellen te spelen, ongedaan te maken, opnieuw te starten en partijen te laten beoordelen.

## Belangrijkste functies

- Lokale regelengine valideert elke zet en eindtoestand; de AI kiest alleen uit legale zetten en is nooit de bron van waarheid
- Leest de actieve provider-/modelcatalogus, geeft de voorkeur aan lage redeneerinspanning en past een limiet van 90 s per aanroep toe; toont beknopte foutredenen
- Speel aan beide kanten, maak zetten ongedaan, herstart, bewaar zetnotatie, beoordeel partijen en sla tot 20 partijen lokaal in de browser op
- Schaakopeningsreferentie uit de CC0 Lichess Masters Opening Explorer met time-out van 1 s, caching en stille terugval
- Het muiswiel scrolt normaal over het bord; alleen Ctrl/⌘+wiel zoomt (75%–150%). Xiangqi gebruikt een houten bord en ingebedde rood/zwart-stukken

## Snel aan de slag

Installeren vanuit npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ontwikkelen vanuit de broncode:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Controles: `pnpm typecheck && pnpm test`.

## Systeemvereisten

DeepSeek Harness Desktop met een ingesteld model; Node.js en pnpm voor ontwikkeling.

## Opmerkingen

- AI wordt alleen gebruikt om legale zetten te kiezen en leeruitleg te geven; de client controleert zetten tegen de lokale lijst met legale zetten.
- Opgeslagen partijen bevatten alleen speltype, zetten, kant, resultaat en tijdstempel — geen sleutels of bordschetsen.

## Licentie & bronvermelding

GPL-3.0-or-later. Regelengines: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); zie THIRD-PARTY-NOTICES.md.

---

Alle details, schermafbeeldingen en technische notities vindt u in [Volledige Chinese documentatie](../../../README.md)

