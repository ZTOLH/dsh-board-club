[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH valdybos klubas

Atviras šaltinis stalo žaidimų pratybų įskiepis "DeepSeek Harness" (DSH), apimantis šachmatus, Xiangqi (kinų šachmatais) ir Gomoku. Atidarykite "Board Club" šalutinę juostą, kad galėtumėte žaisti su konfigūruotais DSH modeliais, atšaukti, iš naujo paleisti ir paprašyti žaidimo apžvalgų.

## Įvairūs požymiai

- Vietinės taisyklės variklis patvirtina kiekvieną judėjimą ir galutinę būseną; DI tik renkasi iš teisėtų judesių ir niekada nėra tiesos šaltinis
- Skaito aktyvų paslaugų teikėjo/modelo katalogą, renkasi nedidelę motyvacijos pastangą ir taiko 90 sekundžių per skambutį apribojimą; glaustai rodo gedimo priežastis
- Žaisti kaip bet pusė, atšaukti, iš naujo paleisti, išlaikyti judėti žymėjimo, peržiūrėti žaidimus ir išsaugoti iki 20 žaidimų vietoje naršyklėje
- Šachmatų atidarymo nuoroda iš CC0 "Lichess Masters Opening Explorer" su 1 s laiko tarpu, talpykla ir tyliu atkūrimu
- Pelės ratas paprastai perkeliamas per plokštę; tik Ctrl/ ⁇ +ratas zoomuoja (75% ⁇ 150%). Xiangqi naudoja medinę lentą ir įterptus raudonus / juodus gabalus sprites

## Greitas pradžia

Įdiegti iš npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Parengti iš šaltinio:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Patikrinimai: `pnpm typecheck && pnpm test`

## Reikalavimas

"DeepSeek Harness" darbalaukis su konfigūruotu modeliu; Node.js ir pnpm kūrimui.

## Pastabos

- Dirbtinis intelektas naudojamas tik teisiniams žingsniams pasirinkti ir pateikti mokymo paaiškinimus; klientas prieš žaidimą susieja su vietiniu teisinių žingsnių sąrašu.
- Išsaugotose žaidynėse saugomi tik žaidimo tipas, judesiai, pusė, rezultatas ir laiko ženklas ⁇ nėra raktų ar stalo nuotraukų.

## Licencijos ir kreditai

GPL-3.0 ir vėlesni. Taisyklės varikliai: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); žr. THIRD-PARTY-NOTICES.md.

---

Daugiau informacijos, ekrano nuotraukų ir išsamios dokumentacijos galima rasti [Visas paprastesnis kinų kalbos skaitymas](../../../README.md)

