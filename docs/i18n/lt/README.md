[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH valdybos klubas

Atvirais šaltiniais platinamas žaidimų praktikavimo įtaisas DeepSeek Harness (DSH), apimantis šachus, Xiangqi (Kinijos šachus) ir Gomoku. Atverti "Board Club" puslapį žaisti prieš konfigūruotus DSH modelius, atšaukti, iš naujo pradėti ir paprašyti žaidimo apžvalgų.

## Įvairūs požymiai

- Vietinės taisyklės variklis patvirtina kiekvieną judėjimą ir terminalinę padėtį; KI tik pasirenka iš teisinių judėjimų ir niekada nėra tiesos šaltinis
- Skaito aktyvų teikėjo/modelo katalogą, mėgsta mažą motyvavimo pastangas ir taikomas 90 sekundžių per skambučius ribas; rodo trumpas nesėkmių priežastis
- Žaidykite kaip viena pusė, atšaukite, pradėkite iš naujo, laikykite judėjimo notą, persvarstykite žaidimus ir išsaugokite iki 20 žaidimų vietiniu būdu naršyklėje
- Šachmų atidarymo nuorodos iš CC0 Lichess Masters atidarymo Explorer su 1 s laiko pertrauka, atsarginis saugyklas ir tylus atšaukimas
- Žirgo ratas paprastai perplaukia puslapį ant plokštės; tik Ctrl/ ⁇ +rūdų zooms (75% ⁇ 150%). Xiangqi naudoja medinį plokštę ir įterptus raudoną ir juodą spalvą.

## Greitas pradžia

Įmontuoti nuo npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Išradimas iš šaltinio:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
`pnpm typecheck && pnpm test`.

## Reikalavimas

DeepSeek Harness darbelis su konfigūruotu modeliu; Node.js ir pnpm plėtrai.

## Pastabos

- KTO naudojamas tik pasirinkti teisinius judėjimus ir gaminti mokymosi paaiškinimus; klientas prieš žaidimą atitinka vietinį teisinį judėjimą.
- Išsaugoti žaidimai saugomi tik žaidimo tipą, judėjimus, pusę, rezultatą ir laiko ženklą ⁇ jokių raktų ar plokštės nuotraukų.

## Licencijos ir kreditai

GPL-3.0 arba vėlesnė. taisyklės varikliai: šachmas.js (BSD-2-Clause), Elephanttops (GPL-3.0 ar vėlesnė), @johnmorrisdotca/narabe (MIT); žr. THIRD-PARTY-NOTICES.md.

---

Daugiau informacijos, ekrano nuotraukų ir išsamios dokumentacijos galima rasti [Visas paprastesnis kinų kalbos skaitymas](../../../README.md)

