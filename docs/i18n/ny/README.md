[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

A lotseguka gwero bolodi masewera-mchitidwe yowonjezera kwa DeepSeek Harness (DSH) kuphimba Chess, Xiangqi (Chinese chess) ndi Gomoku. Tsegulani gululi Club sidebar kusewera motsutsana configured DSH zitsanzo, undo, kuyambiransoko ndi kuitanitsa masewera ndemanga.

## Zinthu Zake

- Malamulo injini m'dera amatsimikizira aliyense kusuntha ndi boma osachiritsika; ndi AI yekha amasankha kwa malamulo amayenda ndipo si gwero la choonadi
- Amawerenga yogwira wosamalira / chitsanzo m'ndandanda, amakonda otsika kulingalira khama ndi ntchito 90 masekondi pa kuitana malire; limasonyeza mwachidule zifukwa kulephera
- Sewerani ngati mbali iliyonse, bwererani, yambitsaninso, sungani kusuntha notation, onaninso masewera ndikusunga mpaka masewera 20 kwanuko mu msakatuli
- Chess kutsegula umboni kuchokera CC0 Lichess Masters Kutsegula Explorer ndi 1 s timeout, caching ndi chete fallback
- Gudumu la mbewa limayendetsa tsamba mwachizolowezi pa bolodi; Ctrl / ⁇ + gudumu lokha limawonjezera (75% ⁇ 150%). Xiangqi amagwiritsa ntchito bolodi lamatabwa ndi zidutswa zofiira / zakuda

## Yambani Mwamsanga

Ikani kuchokera ku npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Kupanga kuchokera ku gwero:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Zotsimikizira: `pnpm typecheck && pnpm test`.

## Zofunika

DeepSeek Harness desktop ndi chitsanzo kukhazikitsidwa; Node.js ndi pnpm chitukuko.

## Zosonyeza

- AI imagwiritsidwa ntchito kokha kusankha kusuntha kwalamulo ndikupanga mafotokozedwe ophunzitsira; kasitomala amafanana ndi mndandanda wamalo osunthira malamulo asanayambe kusewera.
- Masewera opulumutsidwa amasunga mtundu wamasewera okha, kusuntha, mbali, zotsatira ndi timestamp ⁇ palibe mafungulo kapena zithunzi za bolodi.

## Chilolezo & Zopatsidwa

GPL-3.0-kapena mtsogolo. Malamulo injini: chess.js (BSD-2-Ndime), elephantops (GPL-3.0 kapena mtsogolo), @johnmorrisdotca/narabe (MIT); onani THIRD-PARTY-NOTICES.md.

---

Kuti mudziwe zambiri, zithunzi ndi zolemba zonse, onani [Kuwerenga Kachichepere Kokwanira](../../../README.md)

