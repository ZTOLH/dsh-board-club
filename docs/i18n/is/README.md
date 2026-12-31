[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Öppanlegur plús til notkunar á bæða DeepSeek Harness (DSH) sem hefur ákvarðað Chess, Xiangqi (hjálskír) og Gomoku. Opna Board Club-síðuna til að spila gegn verkefni DSH, fjarlægja, byrja úr neðan, og skilja spiluverð.

## Líkleikar

- Lokað reglubréf valdir hverja ákvarða og enda stað; AI er aðeins að velja frá lögum og er alveg ekki kynningarhjarta
- Lesar verkefni- og málakatalog, valdir laugt lýsingu og setur 90 sekúndu líkamaskil; sýnir klára misstæði
- Spila á einu hlið, fjarlægja, byrja úr neðan, hafa notkun á ákvarða, skilja spiluverð og vista upp til 20 spiluverð í netinu
- Bæði af CC0 Lichess Masters Opening Explorer með 1 s tímabili, kæðing og stilla fyrir
- Myndarhjálmi skrifar síðu á sama hátt á bæða; aðeins Ctrl/⌘+hjálmi zoomar (75%–150%). Xiangqi nota húf- og innbíða röðu röðu og röðu

## Hraða byrjun

Setja frá npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Byggja frá kóða:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kanna: `pnpm typecheck && pnpm test`.

## Þörf

DeepSeek Harness desktop með stafrænum mál; Node.js og pnpm fyrir úrval.

## Viðskiptablaði

- AI er notað að velja lagi ákveðna hæð og búa til leiðbeiningar; kliði skilur við lokale lista um lagi fyrir þá sem spila.
- Lagarstaða staða bara spilun, hæð, sida, niðurstöðu og tíma – engin lykilorð eða stillingar af bordi.

## Leyfingar og lán

GPL-3.0 eða síðari. Hættustyrk: chess.js (BSD-2-Clause), elephantops (GPL-3.0 eða síðari), @johnmorrisdotca/narabe (MIT); séð THIRD-PARTY-NOTICES.md.

---

Til að fá nánari upplýsingar, skjáskot og fullri heimildir sjá [Fullur einfaldur kínverski README](../../../README.md)

