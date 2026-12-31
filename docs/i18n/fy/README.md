[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

In iepen boarne boerdspulpraktykplugin foar DeepSeek Harness (DSH) dy't Chess, Xiangqi (Sineesk skaken) en Gomoku dekt. Iepenje de sydbalke fan 'e Board Club om te spyljen tsjin konfigureare DSH-modellen, ûngedien meitsje, opnij starte en spielbeoardielingen oanfreegje.

## Funksjes

- Lokale regels motor falidearret elke beweging en terminal steat; de AI kiest allinich út juridyske bewegingen en is nea de boarne fan 'e wierheid
- Lês de aktive provider / model katalogus, leaver de lege redenearring ynspannings en jildt in 90 s per-oprop limyt; toant beknopte mislearring redenen
- Spielje as beide kanten, ûngedien meitsje, opnij starte, ferpleatse notaasje hâlde, spultsjes beoardielje en maksimaal 20 spultsjes lokaal opslaan yn 'e browser
- Referinsje fan skaak iepening fan 'e CC0 Lichess Masters Opening Explorer mei 1 s time-out, caching en stille fallback
- Mûs tsjil rôlet de side normaal oer it boerd; allinich Ctrl/⌘+wielzooms (75%–150%). Xiangqi brûkt in houten boerd en ynbêde reade / swarte stik sprites

## Snelstart

Ynstallearje fan npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Untwikkelje fan boarne:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
kontrôles: `pnpm typecheck && pnpm test`.

## Fersiken

DeepSeek Harness buroblêd mei in ynsteld model; Node.js en pnpm foar ûntwikkeling.

## Notysje

- AI wurdt allinich brûkt om juridyske bewegingen te selektearjen en learferklearrings te produsearjen; de klant komt oerien mei de lokale list mei juridyske bewegingen foardat se spielje.
- Opsleine spultsjes bewarje allinich spultsjetype, bewegingen, kant, resultaat en tiidstempel - gjin toetsen of boerdsnapshots.

## Lisinsje en tankbewiis

GPL-3.0-of-letter. Regel motoren: chess.js (BSD-2-Clause), elephantops (GPL-3.0-of-letter), @johnmorrisdotca/narabe (MIT); sjoch THIRDE-PARTY-NOTICES.md.

---

Foar mear details, skermfoljekopyen en folsleine dokumintaasje sjoch de [Folslein ienfâldich Sjineesk READMEName](../../../README.md)

