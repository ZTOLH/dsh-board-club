[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Bungwe la Board Club la DSH

Chinsinsi lotseguka bolodi masewera masewera pulogalamu yowonjezera kwa DeepSeek Harness (DSH) kuphimba Chess, Xiangqi (Chinese chess) ndi Gomoku. Tsegulani Board Club sidebar kusewera ndi configured DSH zitsanzo, kuchotsa, kuyambiranso ndi kupempha masewera ndemanga.

## Zinthu Zake

- Makina a malamulo am'deralo amavomereza kusuntha kulikonse ndi boma lomaliza; AI imangosankha kuchokera ku mayendedwe azovomerezeka ndipo sichili gwero la chowonadi
- Amawerenga katalogu yogwira ntchito ya wothandizira / chitsanzo, amakonda kulingalira pang'ono ndipo amagwiritsa ntchito malire a 90s pa kuyitana; amawonetsa zifukwa mwachidule za kulephera
- Sewerani mbali iliyonse, chotsani, yambitsaninso, sungani zolemba zoyendayenda, onaninso masewera ndikusunga mpaka masewera 20 m'msakatuli
- Chess kutsegula Reference kuchokera CC0 Lichess Masters Kutsegula Explorer ndi 1s nthawi, caching ndi silent fallback
- Ma mouse wheel amazungulira tsamba mwachizolowezi pamwamba pa bolodi; Ctrl/ ⁇ +wheel zooms okha (75% ⁇ 150%). Xiangqi amagwiritsa ntchito bolodi lamatabwa ndi sprites ofiira / wakuda

## Yambani Mwamsanga

Khazikitsani kuchokera npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Kupanga kuchokera ku gwero:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Zitseko: `pnpm typecheck && pnpm test`.

## Zofunika

DeepSeek Harness desktop ndi chitsanzo configured; Node.js ndi pnpm kwa chitukuko.

## Zosonyeza

- AI imagwiritsidwa ntchito posankha mayendedwe azovomerezeka ndikupanga mafotokozedwe ophunzitsira; kasitomala amafanana ndi mndandanda wamilandu yakomweko asanapite.
- Masewera osungidwa amasunga mtundu wa masewera okha, mayendedwe, mbali, zotsatira ndi nthawi ⁇ palibe makiyi kapena zithunzi za bolodi.

## Chilolezo & Zopatsidwa

GPL-3.0 kapena mtsogolo. Ma injini a malamulo: chess.js (BSD-2-Clause), elephanttops (GPL-3.0-kapena mtsogolo), @johnmorrisdotca/narabe (MIT); onani THIRD-PARTY-NOTICES.md.

---

Kuti mudziwe zambiri, zithunzi ndi zolemba zonse, onani [Kuwerenga Kachichepere Kokwanira](../../../README.md)

