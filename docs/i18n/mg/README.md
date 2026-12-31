[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Fikambanan'ny Birao DSH

Plugin iray ho an'ny fampiharana lalao malalaka amin'ny loharano misokatra ho an'i DeepSeek Harness (DSH) izay mandrakotra ny Chess, Xiangqi (Chess Shinoa) ary Gomoku. Sokafy ny sidebar Board Club hilalao mifanohitra amin'ireo maodely DSH voalamina, esory, avereno indray ary angataho ny famerenana ny lalao.

## Endri-javatra

- Ny motera fitsipika eo an-toerana dia manamarina ny hetsika rehetra sy ny fanjakana farany; ny AI ihany no misafidy amin'ny hetsika ara-dalàna ary tsy loharanom-pahamarinana mihitsy
- Mamaky ny mavitrika mpamatsy / modely katalaogy, aleony ambany fisainana ezaka sy mampihatra ny 90 s isaky ny antso fetra; mampiseho fohy tsy fahombiazana antony
- Milalao amin'ny lafiny roa, manafoana, manomboka indray, mitazona ny fanamarihana mihetsika, mandinika lalao ary mitahiry lalao hatramin'ny 20 eo an-toerana ao amin'ny browser
- Fanokafana fanokafana avy amin'ny CC0 Lichess Masters Opening Explorer miaraka amin'ny 1 s timeout, caching ary fallback mangina
- Ny kodiaran'ny totozy dia mihodina ny pejy amin'ny ankapobeny; Ctrl / ⁇ + kodiarana ihany no manitatra (75% ⁇ 150%). Xiangqi dia mampiasa tabilao hazo sy sprites mena / mainty

## Manomboka haingana

Mametraka avy amin'ny npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Mivoatra avy amin'ny loharano:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Fanaraha-maso: `pnpm typecheck && pnpm test`.

## Fepetra takiana

DeepSeek Harness birao miaraka amin'ny modely voaendrika; Node.js sy pnpm ho an'ny fampandrosoana.

## Fanamarihana

- Ny AI dia ampiasaina fotsiny hisafidianana hetsika ara-dalàna sy hamokarana fanazavana fampianarana; ny mpanjifa dia mifanandrify amin'ny lisitry ny hetsika ara-drariny eo an-toerana alohan'ny filalaovana.
- Ny lalao voatahiry ihany no mitahiry ny karazana lalao, ny hetsika, ny lafiny, ny vokatra ary ny mari-potoana ⁇ tsy misy fanalahidy na sary avy amin'ny solaitrabe.

## Fahazoan-dàlana sy trosa

GPL-3.0-na taty aoriana. Ny motera fitsipika: chess.js (BSD-2-Clause), elephantops (GPL-3.0 na taty aoriana), @johnmorrisdotca/narabe (MIT); jereo ny THIRD-PARTY-NOTICES.md.

---

Raha mila tsipiriany bebe kokoa, sary sy antontan-taratasy feno dia jereo ny [Famakiana feno amin'ny teny sinoa tsotra](../../../README.md)

