[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Ụlọ ọrụ DSH Board Club

A na-emeghe isi iyi board-egwuregwu omume ngwa mgbakwunye maka DeepSeek Harness (DSH) ekpuchi Chess, Xiangqi (Chinese chess) na Gomoku. Mepee Board Club sidebar igwu megide configured DSH ụdị, undo, restart na rịọ egwuregwu nyochaa.

## Ihe Ndị Dị Mkpa

- Usoro mpaghara engine na-akwado ọ bụla ije na njedebe ala; AI naanị họrọ site iwu ije na bụ mgbe isi iyi nke eziokwu
- Na-agụ katalọgụ ọrụ na-arụ ọrụ / ụdị, na-ahọrọ obere mgbalị echiche ma tinye njedebe 90 s kwa oku; gosipụtara ihe kpatara ọdịda dị nkenke
- Play dị ka ma n'akụkụ, undo, maliteghachi, na-agagharị notation, nyochaa egwuregwu na chekwaa ruo 20 egwuregwu na mpaghara na nchọgharị
- Nkọwa mmeghe nke Chess site na CC0 Lichess Masters Opening Explorer na 1 s timeout, caching na nkịtị ọdịda azụ
- Mouse wheel scrolls the page normally over the board; naanị Ctrl/ ⁇ +wheel zooms (75% ⁇ 150%). Xiangqi na-eji osisi osisi na etinyere red / black bit sprites

## Malite Ngwa ngwa

Wụnye site npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Mepụta site na isi iyi:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Ihe ndị a bụ: `pnpm typecheck && pnpm test`.

## Ihe Ndị A Chọrọ

DeepSeek Harness desktọọpụ na a configured nlereanya; Node.js na pnpm maka mmepe.

## Ihe odide

- A na-eji AI naanị iji họrọ usoro iwu ma mepụta nkọwa nkuzi; onye ahịa ahụ kwekọrọ na ndepụta nke usoro iwu mpaghara tupu egwu.
- Egwuregwu echekwara na-echekwa naanị ụdị egwuregwu, mmegharị, akụkụ, nsonaazụ na akara oge ⁇ enweghị igodo ma ọ bụ bọọdụ snapshots.

## Akwụkwọ ikike & Ebe E Si Nweta

GPL-3.0 ma ọ bụ mgbe e mesịrị. Ụzọ iwu: chess.js (BSD-2-Clause), elephanttops (GPL-3.0-ma ọ bụ mgbe a gasịrị), @johnmorrisdotca/narabe (MIT); lee THIRD-PARTY-NOTICES.md.

---

Maka nkọwa ndị ọzọ, nseta ihuenyo na akwụkwọ zuru ezu, lee [Ịgụ Ihe Ndị Dịịrị Ọgụgụ Chinese](../../../README.md)

