[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

E open-source board-spel oefenplugin vir DeepSeek Harness (DSH) wat Chess, Xiangqi (Chinees speler) en Gomoku dek. Open de Board Club sidebar om te spelen tegen geconfigureerde DSH modellen, terugkeer, opnieuw beginnen en spelreview verzoeken.

## Funksjes

- Lokale regelengine validera elke beweging en eindtoestand; de AI kieze sjeal oonder legale bewegingen en is nooit de bron vaan waarheid
- Lees de aktieve provider/model catalogus, kier de laag reëns inspanning en toepas ‘n 90 s per-call limiet; toont konkreet mislukt oorzaak
- Spel as eige side, terugkeer, opnieuw beginnen, beweging notatie behoude, spelreview en sla op tot 20 spellen lokaal op in de browser
- Chess opening reference vaan de CC0 Lichess Masters Opening Explorer mei 1 s timeout, caching en stil fallback
- Muisrol scrollt de pagina normaal oonder de bord; sjeu ‘n Ctrl/⌘+rol zoomt (75%–150%). Xiangqi bruijt e houten bord en ingebouwde rood/zoe piece sprites

## Snelstart

Installeer vaan npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ontwikkel vaan bron:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kontrole: `pnpm typecheck && pnpm test`.

## Fersiken

DeepSeek Harness desktop mei in geconfigureerd model; Node.js en pnpm foar ontwikkeling.

## Notysje

- AI is gebrukte oonder ‘t kiezen vaan wèrlegge bewegingen en produksje vaan lesverklaringen; de klant kontroleert ‘t lokal wèrlegge bewegingslijst voordat ‘t speelt.
- Geleide spelen opslaege sjeuwe oonder speltype, bewegingen, kant, resultaot en tijdstip — gein sleutels of bordsnaphaak.

## Lisinsje en tankbewiis

GPL-3.0-of-later. Regelsysteme: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); zien THIRD-PARTY-NOTICES.md.

---

Foar mear details, skermfoljekopyen en folsleine dokumintaasje sjoch de [Folslein ienfâldich Sjineesk READMEName](../../../README.md)

