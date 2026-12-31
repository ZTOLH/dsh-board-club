[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH lentos klubas

Atvirojo kodo stalo žaidimų praktikos papildinys, skirtas DeepSeek Harness (DSH), apimantis šachmatus, Xiangqi (kinų šachmatus) ir Gomoku. Atidarykite „Board Club“ šoninę juostą, kad galėtumėte žaisti su sukonfigūruotais DSH modeliais, anuliuoti, paleisti iš naujo ir prašyti žaidimų peržiūros.

## Įvairūs požymiai

- Vietinių taisyklių variklis patvirtina kiekvieną judesį ir terminalo būseną; AI renkasi tik iš teisėtų veiksmų ir niekada nėra tiesos šaltinis
- Skaito aktyvų teikėjo / modelio katalogą, teikia pirmenybę mažai argumentavimo pastangoms ir taiko 90 s vienam skambučiui limitą; parodo glaustas gedimo priežastis
- Žaiskite kaip iš abiejų pusių, anuliuokite, paleiskite iš naujo, palikite judėjimo žymas, peržiūrėkite žaidimus ir išsaugokite iki 20 žaidimų vietoje naršyklėje
- Šachmatų atidarymo nuoroda iš CC0 „Lichess Masters Opening Explorer“ su 1 s skirtuoju laiku, talpyklos saugojimu ir tyliu atsarginiu režimu
- Pelės ratukas paprastai slenka puslapiu per lentą; tik Ctrl / ⌘ + ratukas priartina (75–150 %). Xiangqi naudoja medinę lentą ir įterptus raudonus/juodus gabalėlius

## Greitas pradžia

Įdiegti iš npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Sukurti iš šaltinio:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Patikros: `pnpm typecheck && pnpm test`.

## Reikalavimas

DeepSeek Harness darbalaukis su sukonfigūruotu modeliu; Node.js ir pnpm plėtrai.

## Pastabos

- AI naudojamas tik teisėtiems žingsniams parinkti ir mokymo paaiškinimams rengti; klientas prieš žaisdamas sutampa su vietiniu legalių ėjimų sąrašu.
- Išsaugotuose žaidimuose saugomas tik žaidimo tipas, judesiai, pusė, rezultatas ir laiko žyma – nėra klavišų ar lentos momentinių nuotraukų.

## Licencijos ir kreditai

GPL-3.0 arba naujesnė versija. Taisyklių varikliai: chess.js (BSD-2-Clause), elephantops (GPL-3.0 arba naujesnė versija), @johnmorrisdotca/narabe (MIT); žr. TREČIŲJŲ ŠALIŲ PRANEŠIMAI.md.

---

Daugiau informacijos, ekrano nuotraukų ir išsamios dokumentacijos galima rasti [Visas paprastesnis kinų kalbos skaitymas](../../../README.md)

