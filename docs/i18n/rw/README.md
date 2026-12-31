[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Ikigo cy'ubuyobozi cya DSH

Porogaramu ya open-source yo gukina umukino wo kwitoza wa DeepSeek Harness (DSH) ikora kuri Chess, Xiangqi (Chess y'Abashinwa) na Gomoku. Fungura uruhande rwa Board Club kugirango ukine n'ibipimo bya DSH byashyizweho, gusiba, kongera gutangira no gusaba gusuzuma imikino.

## Imirimo

- Moteri y'amategeko yo mu karere yemeje buri ntambwe n'imiterere ya terminal; AI ihitamo gusa kuva mu bikorwa byemewe kandi ntabwo ari isoko y'ukuri
- Isoma urutonde rw'abatanga serivisi / imiterere ikora, ihitamo imbaraga nke zo gutekereza kandi igashyiraho imipaka yamasegonda 90 kuri buri guhamagara; yerekana mu buryo bwumvikana impamvu zituma habaho kunanirwa
- Gukina nk'uruhande urwo arirwo rwose, gusiba, gutangira bundi bushya, gukomeza kwerekana ingendo, gusubiramo imikino no kubika imikino igera kuri 20 muburyo bwabushakisha
- Igishushanyo cyo gufungura umukino wa chess kivuye muri CC0 Lichess Masters Opening Explorer hamwe n'igihe cy'isaha imwe, guhisha no kugaruka mu mutuzo
- Uruziga rw'imbeba ruzenguruka urupapuro bisanzwe hejuru y'urwego; gusa Ctrl / ⁇ + uruziga rwagutse (75% ⁇ 150%). Xiangqi ikoresha urwego rw'ibiti kandi yashyizwemo amabara atukura / umukara

## Gutangira vuba

Gushyiraho kuva npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Gutegura uhereye ku isoko:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Genzura: `pnpm typecheck && pnpm test`.

## Ibyo usabwa

DeepSeek Harness desktop hamwe na moderi yashyizweho; Node.js na pnpm yo guteza imbere.

## Ibimenyetso

- AI ikoreshwa gusa muguhitamo kwimuka byemewe no gukora ibisobanuro byo kwigisha; umukiriya ahuza na lisiti yimikorere yemewe mbere yo gukina.
- Imikino ibitswe ibika gusa ubwoko bwimikino, kwimuka, uruhande, ibisubizo n'igihe ⁇ nta mfunguzo cyangwa amafoto y'urwego.

## Imirimo y'ubucuruzi

GPL-3.0-cyangwa nyuma. Ingingo z'amategeko: chess.js (BSD-2-Clause), elephantops (GPL-3.0 cyangwa nyuma), @johnmorrisdotca/narabe (MIT); reba THIRD-PARTY-NOTICES.md.

---

Niba ushaka ibindi bisobanuro, amashusho ya screenshot n'inyandiko yuzuye, reba [Gusoma mu rurimi rw'igishinwa cyoroheje](../../../README.md)

