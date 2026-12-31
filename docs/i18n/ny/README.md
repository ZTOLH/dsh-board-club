[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

A lotseguka gwero bolodi masewera-zochita pulogalamu yowonjezera kwa DeepSeek Harness (DSH) chophimba Chess, Xiangqi (Chinese chess) ndi Gomoku. Tsegulani Board Club sidebar kusewera motsutsana kukhazikitsidwa DSH zitsanzo, undo, kuyambiransoko ndi kupempha masewera ndemanga.

## Zinthu Zake

- Local malamulo injini amatsimikizira aliyense kusuntha ndi osachiritsika boma; ndi AI yekha amasankha mwa malamulo amayenda ndipo si gwero la choonadi
- Amawerenga yogwira wosamalira / chitsanzo m'ndandanda, amakonda otsika kulingalira khama ndi ntchito 90 masekondi pa kuitana malire; limasonyeza mwachidule zifukwa kulephera
- Sewerani ngati mbali iliyonse, sinthani, yambitsaninso, sungani kusuntha kwa notation, onaninso masewera ndikusunga mpaka masewera 20 kwanuko mu msakatuli
- Chess kutsegula Buku kuchokera CC0 Lichess Masters Kutsegula Explorer ndi 1 s timeout, caching ndi chete fallback
- Gudumu la mbewa limayendetsa tsamba mwachizolowezi pa bolodi; Ctrl / ⁇ + gudumu lokha limakulitsa (75% ⁇ 150%). Xiangqi amagwiritsa ntchito bolodi lamatabwa ndi zidutswa zofiira / zakuda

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
Kufufuza: `pnpm typecheck && pnpm test`.

## Zofunika

DeepSeek Harness kompyuta ndi chitsanzo kukhazikitsidwa; Node.js ndi pnpm kwa chitukuko.

## Zosonyeza

- AI imagwiritsidwa ntchito posankha mayendedwe ovomerezeka ndikupanga malongosoledwe ophunzitsira; kasitomala amafanana ndi mndandanda wamayendedwe am'deralo asanayambe kusewera.
- Masewera opulumutsidwa amasunga mtundu wamasewera okha, kusuntha, mbali, zotsatira ndi timestamp ⁇ palibe makiyi kapena zithunzi za bolodi.

## Chilolezo & Zopatsidwa

GPL-3.0-kapena mtsogolo. Malamulo injini: chess.js (BSD-2-Ndime), elephantops (GPL-3.0 kapena mtsogolo), @johnmorrisdotca/narabe (MIT); onani THIRD-PARTY-NOTICES.md.

---

Kuti mudziwe zambiri, zithunzi ndi zolemba zonse, onani [Kuwerenga Kachichepere Kokwanira](../../../README.md)

