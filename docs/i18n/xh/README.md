[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Iqela leBhodi ye-DSH

I-plugin yomthombo ovulekileyo yokuziqhelanisa nebhodi ye-board game ye-DeepSeek Harness (DSH) ehlanganisa i-Chess, Xiangqi (i-Chinese chess) kunye neGomoku. Vula ibha esecaleni yeBhodi yeClub ukuze udlale kwiimodeli ze-DSH ezilungisiweyo, undo, restart kwaye ucele ukuphononongwa komdlalo.

## Iimpawu

- Iinjini zokulawula zasekuhlaleni ziqinisekisa yonke intshukumo kunye nesimo esiphelisayo; i-AI ikhetha kuphela kwintshukumo esemthethweni kwaye ayize ibe ngumthombo wenyaniso
- Funda ikhathalogu yomnikezeli / imodeli esebenzayo, ukhetha umzamo omncinci wokuqiqa kwaye usebenzisa umda we-90s ngomnxeba; ibonisa izizathu ezifutshane zokungaphumeleli
- Dlala njengecala ngalinye, ukucima, ukuqala kwakhona, ukugcina umqondiso wokuhamba, ukujonga imidlalo kunye nokugcina ukuya kuthi ga kwimidlalo engama-20 kwindawo yakho kwisikhangeli
- Isikhokelo sokuvula i-chess kwi-CC0 Lichess Masters Opening Explorer ene-1s timeout, ukufaka ngekheshi kunye nokubuyela umva okungathethi
- Ivili le mouse libhukuda iphepha ngokuqhelekileyo phezu kwebhodi; kuphela i-Ctrl/ ⁇ +wheel zooms (75% ⁇ 150%).

## Qalisa Ngokukhawuleza

Ukufakela ukusuka kwi-npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ukuphuhlisa umthombo:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Iitsheki: `pnpm typecheck && pnpm test`.

## Iimfuno

DeepSeek Harness desktop kunye nemodeli ezilungiselelwe; Node.js kunye pnpm kuphuhliso.

## Amanqaku

- I-AI isetyenziselwa ukukhetha iintshukumo zomthetho kunye nokuvelisa iinkcazo zokufundisa; umxhasi uhambelana noluhlu lwasekuhlaleni lwezokusebenza komthetho ngaphambi kokudlala.
- Imidlalo egciniweyo igcina kuphela uhlobo lomdlalo, iintshukumo, icala, isiphumo kunye nexesha lokutywina ⁇ akukho zitshixo okanye iifoto zebhodi.

## Iilayisensi & iikhredithi

GPL-3.0 okanye kamva. iinjini zomthetho: chess.js (BSD-2-Clause), i-elephanttops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); bona I-THIRD-PARTY-NOTICES.md.

---

Ukuze ufumane iinkcukacha ezingakumbi, imifanekiso yesikrini kunye namaxwebhu apheleleyo, bona [INDLELA Yokufunda IsiTshayina EYONKE](../../../README.md)

