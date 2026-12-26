[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club y'inama nshingamateka ya DSH

Igisomwa co gukinisha igiteramo c'umukino w'igikombe (Plugin) co kuri DeepSeek Harness (DSH) gitanga isoko ryuguruye, gifasha mu gukina Chess, Xiangqi (Chess y'Ubushinwa) na Gomoku.

## Ibimenyetso

- Ingene inganji z'ibwirizwa nshingiro zikoresha mu kwemeza ikintu cose kiba kiriko kiragenda be n'uko ibintu vyose biba birangiye; ubwo bwenge bwo kwiyumvira buca butora gusa mu ngingo zijanye n'amategeko kandi ntibugera buba isoko y'ukuri
- Soma ikiganiro c'uwutanga/umuco, uhitemwo utwigoro duke tw'uguharura kandi ugashiraho ikiringo c'amasegonda 90 ku murongo; yerekana imvo zituma haba ingorane
- Kwinana mu migwi ibiri, guhanagura, gusubira gutangura, kugumiza urutonde rw'ivyo ugiye gukora, gusuzuma imikino no kubika imikino 20 ku rubuga rwawe
- Insiguro y'igikorwa co kwugurura igitabu ca CC0 Lichess Masters Opening Explorer, ifise umwanya umwe, icuka ry'ibikoresho mu kibanza ca mbere n'ubugarariji budafise ijambo
- Mu gihe igipikirije gitemba ku rupapuro, gica kigenda hejuru y'ico kibaho; gusa Ctrl/ ⁇ + igipikirize kirongerekana (75% ⁇ 150%). Xiangqi akoresha igiti c'ibiti be n'ibipande vy'ubururu canke bito

## Gutangura ningoga

Gushiraho npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Gutegura ibivuye ku makuru:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
`pnpm typecheck && pnpm test`.

## Ibisabwa

DeepSeek Harness desktop ifise imodeli ihinguriwe; Node.js na pnpm kuvyubaka.

## Amanota

- Ubuhinga bwo kwiyumvira bufasha gusa mu gutora ingingo z'amategeko no mu gutanga ibisobanuro vyigisha; umukiriya arahuza n'urutonde rw'abantu baciye mu mategeko imbere yo gukina.
- Inkino z'uruhara ziguma zihari, ni ukuvuga ubwoko bw'inkino, ingendo, uruhande, iherezo n'ikiringo c'umukino gusa.

## Urutonde rw'ibitabu vy'umutsindo

GPL-3.0 canke izoshika. Injini z'amategeko: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); raba THIRD-PARTY-NOTICES.md.

---

Ushaka kumenya n'ibindi, amafoto y'icaduka be n'ibitabu vy'ido n'ido, raba [INKURU Y'IGICHINESE YORONDIWE mu buryo bworoshe](../../../README.md)

