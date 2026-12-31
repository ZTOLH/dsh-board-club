[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

In open-source board-spul oefenplugin foar DeepSeek Harness (DSH) dy' t skaak, Xiangqi (Sjineesk skaken) en Gomoku omfettet. Iepenje de Board Club sydbalke om tsjin ynstelde DSH modellen te spyljen, ûngedien meitsje, opnij begjinne en spulbeoardieling oanfreegje. Name

## Funksjes

- Lokale regelmasine befêstigt eltse beweging en terminaltastân; de AI kiest allinne út legale bewegingen en is nea de boarne fan 'e wierheid
- Lêst de aktive oanbieder/modelkatalogus, jout foarkar oan it leech redenearjen en past in 90 s per-oanrop beheining ta; lit koarte flaterredenen sjen
- Spile as beide partijen, ûngedien meitsje, opnij begjinne, bewegingsnotaasje behâlde, spullen besjen en oant 20 spullen lokaal yn de blêder bewarre
- Sjak iepeningsreferinsje fan de CC0 Lichess Masters Opening Explorer mei 1 s tiidslimyt, cache en stille fallback
- Mûsslyd scrollt de side normaal oer it board; allinne Ctrl/⌘+slyl zoomt (75% - 150%). Xiangqi brûkt in houten bord en ynbêde reade / swarte stikken sprites

## Snelstart

Ynstallear fan npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ontwikkelje fan boarne:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Foarbyld: 0xFF.

## Fersiken

DeepSeek Harness desktop mei in ynsteld model; Node.js en pnpm foar ûntwikkeling.

## Notysje

- De organisaasje is net ferantwurdlik foar de ynhâld fan it materiaal dat op dizze webside publisearre wurdt; dit jildt ek foar alle oare ynformaasje dy't troch de brûkers oanlevere wurdt.
- Bewarre spullen bewarje allinne it type, de bewegingen, de kant, it resultaat en de tiid - gjin toetsen of boardbyldkaikes.

## Lisinsje en tankbewiis

GPL-3.0 of letter. Regels: chess.js (BSD-2-clause), elephantops (GPL- 3. 0 of later), @johnmorrisdotca/narabe (MIT); sjoch THIRD-PARTY-NOTICES.md

---

Foar mear details, skermfoljekopyen en folsleine dokumintaasje sjoch de [Folslein ienfâldich Sjineesk READMEName](../../../README.md)

