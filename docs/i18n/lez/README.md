[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Шахмат клуб

DeepSeek Harness (DSH) патал шахмат, китай шахмат ва гомоку кӏелун plugin. 「棋友会」 панелда DSH модель галаз оюн, гьан чӏух, тӏасил ва разбор ийиз хъижеда.

## Функциялар

- Локальный rules engine гьар кӏеч ва ахир тест ийида; AI тек legal кӏечер сен ийида
- Актив provider ва модель прочитайда, 90 с лимит; гъавур тахьайтӏа себеб кьацӏур
- AI садлагьай яки кьведлагьай, гьан чӏух, тӏасил, 20 партиягьан архив
- Lichess Masters (CC0) дебют Methodology; китай шахматдин чуб тахта

## Ваддик Башлаву

npm вай install:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Source-диз:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Тест: `pnpm typecheck && pnpm test`.

## Талабар

DSH Desktop ва модель; Node.js ва pnpm.

## Кьетӏен ахвар

- AI тек legal кӏеч ва чирвилер гъавурда; клиент локальный table галаз бар авурда.
- Архивда оюн, кӏечер, тараф, натижа ва вахт ава; ключ ва тахтадин фото авач.

## Лицензия ва рахмет

GPL-3.0-or-later; chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT).

---

Вириrolysis Details, сиретар ва тафсифат патал [Китай чӏалдин сад-сад README](../../../README.md)

