[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Atidžiai atidaryta, atidaryta žaidimo pratimų pluginas DeepSeek Harness (DSH) – šaknys, Xiangqi (Kinijos šachmatai) ir Gomoku. Atidarykite Board Club šoninį panelį, kad žaidytumėte su nustatytų DSH modelių, atšauktumėte, pradėtumėte iš naujo ir užklaustumėte žaidimo vertinimą.

## Įvairūs požymiai

- Vienas vietinis taisyklės kūrinys tikrina kiekvieną judėjimą ir galutinį būdą; AI tik pasirenka leidžiamus judėjimus ir niekada nėra tikrojo šaltinio.
- Įkelia aktyvų žaidimo duomenų katalogą, prekyba mažoje galimybe ir taikoma 90 sekundžių per klausimą riba; rodo konkretų nepavykimo priežastį.
- Žaidžiate vieno ar kitos pusės, atšaukite, pradėkite iš naujo, saugokite judėjimų žymėjimą, vertinkite žaidimus ir saugokite iki 20 žaidimų vietinėje naršyklėje.
- Šachmų atsiradimo šaltinis iš CC0 Lichess Masters Opening Explorer su 1 s laiko riba, kaitinimu ir tylų pakeitimu.
- Mygtuko žiedas normaliai perkelia puslapį per šachmatai; tik Ctrl/⌘+žiedas padaro zoom (75%–150%). Xiangqi naudoja medinį šachmato paviršių ir įkeltus raudonų ir juodų žaidimų paveikslėlius.

## Greitas pradžia

Instaluoti iš npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Kūrimas iš šaltinio:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Patikrinimai: `pnpm typecheck && pnpm test`.

## Reikalavimas

DeepSeek Harness desktop su nustatytu modeliu; Node.js ir pnpm kūrimui.

## Pastabos

- AI naudojamas tik norint pasirinkti teisias žingsnius ir sukurti mokymo paaiškinimus; klientas prieš žaidimą atitinka vietinį teisų žingsnių sąrašą.
- Išsaugoti žaidimai saugo tik žaidimo tipą, žingsnius, šalį, rezultatą ir laiką – nėra raktų arba žaidimo kadrų snaptų.

## Licencijos ir kreditai

GPL-3.0 ar vėlesnė. Reguliavimo programos: chess.js (BSD-2-Clause), elephantops (GPL-3.0 ar vėlesnė), @johnmorrisdotca/narabe (MIT); žiūrėkite THIRD-PARTY-NOTICES.md.

---

Daugiau informacijos, ekrano nuotraukų ir išsamios dokumentacijos galima rasti [Visas paprastesnis kinų kalbos skaitymas](../../../README.md)

