[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Nin ye forobaciyɛn dayɛlɛlen tabali-ɲɛnajɛ taabolo plugin dɔ DeepSeek Harness (DSH) min bɛ Chess, Xiangqi (Chess Chine) ani Gomoku.

## Fɛɛrɛw

- Local rules engine bɛ ko bɛɛ jatebɔ ani a laban cogoya; AI bɛ sugandi ka bɔ sariya siraw dɔrɔn na wa a tɛ tiɲɛ sɔrɔyɔrɔ ye abada
- A bɛ baarakɛla/modeli ka katalogi lakika kalan, a ka di a ye hakilila baara dɔgɔya ani a bɛ segin 90 kɛ wele kelen o wele kelen kama; a bɛ fili sababuw jira
- Play as either side, undo, restart, keep move notation, review games and save up to 20 games locally in the browser
- Chess dayɛlɛli tagabɔ ka bɔ CC0 Lichess Masters Opening Explorer ni 1 s waati, cache ani silent fallback
- Souris roue défilé la page normalement sur le conseil; seulement Ctrl/ ⁇ +roue zooms (75% ⁇ 150%). Xiangqi utilise un conseil de bois et des sprites encastrés rouge/noir

## Aw bɛ aw ka baara daminɛ joona

K'a sigi ni npm ye:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ka yiriwa bɔyɔrɔ la:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Jɛkuluw: `pnpm typecheck && pnpm test`.

## Kanw ni kanw

DeepSeek Harness baara kɛyɔrɔ ni modɛli labɛnnen; Node.js ani pnpm yiriwali kama.

## Fɛɛrɛ min bɛ fɔ

- AI bɛ labaara dɔrɔn ka sariya labɛniw sugandi ani ka kalanni ɲɛfɔliw dilan; client bɛ bɛn ni sigida sariya-labɛn lisi ye sani a ka tulon kɛ.
- Ɲɛnɛmaya minnu maralen don, olu bɛ ɲɔgɔndan suguya dɔrɔn de mara, u taamasiraw, u kɛrɛw, u labanw ani waati tagamasiyɛn ⁇ tnɛ foyi tɛ walima kalafiliw.

## Lisiɛnsi ni juruw

GPL-3.0-walima kɔfɛ. Sariya motɛriw: chess.js (BSD-2-Clause), elephantops (GPL-3.0 walima kɔfɛ), @johnmorrisdotca/narabe (MIT); a filɛ THIRD-PARTY-NOTICES.md.

---

Walasa ka kunnafoni wɛrɛw sɔrɔ, screenshots ani sɛbɛn ɲɛ K'a lajɛ [Kɛnɛya kalancogo nɔgɔman](../../../README.md)

