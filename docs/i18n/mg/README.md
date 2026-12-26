[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Klioba mpanatanteraka DSH

Plugin fampiharana lalao birao misokatra ho an'ny DeepSeek Harness (DSH) manarona Chess, Xiangqi (Chess Shinoa) ary Gomoku. Sokafy ny bara sisiny Board Club hilalao amin'ireo maodely DSH voalamina, hanafoana, hamerina hanomboka ary hangataka famerenana lalao.

## Endri-javatra

- Ny motera fitsipika eo an-toerana dia manamarina ny hetsika rehetra sy ny fanjakana farany; ny AI dia misafidy fotsiny amin'ny hetsika ara-dalàna ary tsy loharanon'ny fahamarinana velively
- Vakio ny katalaogin'ny mpamatsy / modely mavitrika, aleo ny ezaka kely amin'ny fisainana ary ampiharina ny fetran'ny 90 s isaky ny antso; asehoy ny antony fohy mahatonga ny tsy fahombiazana
- Milalao amin'ny lafiny roa, manafoana, mamerina manomboka, mitazona ny famantarana ny hetsika, mamerina mijery lalao ary mitahiry lalao hatramin'ny 20 eo an-toerana ao amin'ny navigateur
- Fanamarihana fanokafana Chess avy amin'ny CC0 Lichess Masters Opening Explorer miaraka amin'ny 1 s timeout, cache ary tsy mihetsika fallback
- Ny kodiarana totozy dia mihodina ny pejy amin'ny ankapobeny eo ambonin'ny takelaka; Ctrl/ ⁇ +fifandraisana tsindry ihany no manitatra (75% ⁇ 150%). Mampiasa takelaka hazo sy sprites mena / mainty voatambatra i Xiangqi

## Manomboka haingana

Fametrahana avy amin'ny npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Mivoatra avy amin'ny loharano:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Fanamarinana: `pnpm typecheck && pnpm test`.

## Fepetra takiana

DeepSeek Harness birao misy modely voaforona; Node.js sy pnpm ho an'ny fampandrosoana.

## Fanamarihana

- Ny AI dia ampiasaina amin'ny fisafidianana hetsika ara-dalàna sy ny famokarana fanazavana fampianarana ihany; mifanandrify amin'ny lisitry ny hetsika ara-drariny eo an-toerana ny mpanjifa alohan'ny hilalaovana.
- Ny lalao voatahiry dia mitahiry karazana lalao, hetsika, lafiny, vokatra ary famantarana ny fotoana ihany ⁇ tsy misy lakilen'ny fanalahidy na sary mihetsika amin'ny birao.

## Fahazoan-dàlana sy trosa

GPL-3.0 na taty aoriana. milina fitsipika: chess.js (BSD-2-Clause), elephantops (GPL-3.0-na taty aoriana), @johnmorrisdotca/narabe (MIT); jereo ny THIRD-PARTY-NOTICES.md.

---

Raha mila tsipiriany bebe kokoa, sary sy antontan-taratasy feno dia jereo ny [Famakiana feno amin'ny teny sinoa tsotra](../../../README.md)

