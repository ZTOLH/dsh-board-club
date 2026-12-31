[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Klub kuzul-merañ DSH

Un enlugellad pleustriñ c'hoarioù-taol digor evit DeepSeek Harness (DSH) a denn d'an Echedoù, Xiangqi (echedoù sinaat) ha Gomoku. Digeriñ ar varrenn gostez Board Club evit c'hoari a-enep ar patromoù DSH kefluniet, distreiñ, adloc'hañ ha goulenn adwelet ar c'hoari.

## Perzhioù

- Gwiriekaat a ra al lusker reolennoù lec'hel pep fiñv ha pep stad termenel; an IA ne zibab nemet etre emdroadurioù lezennel ha n'eo ket biskoazh mammenn ar wirionez
- Lenn a ra ar c'hatalog pourvezer/model oberiant, gwelloc'h eo dezhañ ar striv reizhañ izel ha lakaat a ra ur vevenn 90 s dre galv; diskouez abegoù berr evit ar c'hwitadennoù
- C'hoari evel an eil tu pe egile, distreiñ, adloc'hañ, mirout notennoù dilec'hiañ, adwelet ar c'hoarioù hag enrollañ betek 20 c'hoari lec'hel er merdeer
- Daveenn digoradur an echedoù eus an ergerzher digoradur CC0 Lichess Masters gant 1 eilenn amzer-dremenet, gwareziñ ha mont en-dro didrouz
- Rod al logodenn a ruilh ar bajenn dre ret war ar bladenn; zomañ Ctrl/⌘+wheel hepken (75%–150%). Implijout a ra Xiangqi ur bladenn goad ha tammoù ruz/du enkorfet

## Loc' hañ buan

Staliañ diwar npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Diorren diwar ar vammenn:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Gwirioù: `pnpm typecheck && pnpm test`.

## Reoù ret

Burev DeepSeek Harness gant ur patrom kefluniet; Node.js ha pnpm evit an diorren.

## Notenn

- Implijet e vez an IA evit dibab emdroadurioù lezennel ha produiñ displegadennoù kelenn hepken; ar c'hlient a glot gant ar roll fiñvoù lezennel lec'hel a-raok c'hoari.
- Ar c'hoarioù enrollet ne zalc'hont nemet ar seurt c'hoari, an emdroadurioù, an tu, an disoc'h hag an amzer — hep alc'hwezioù pe skeudennoù eus ar bladenn.

## Aotre & titouroù

GPL-3.0-pe-diwezhatoc'h. Lusker reolennoù: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); gwelet KEMENNOÙ-DREDE-PAR.md.

---

Evit muioc'h a munudoù, skramm-lastez ha teuliadur leun, gwelit ar [README Sinaek eeunaet](../../../README.md)

