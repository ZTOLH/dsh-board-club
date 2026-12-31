[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Porogaramu ya open-source yo gukina umukino wo kwitoza wa DeepSeek Harness (DSH) ikora kuri Chess, Xiangqi (Chess y'Abashinwa) na Gomoku. Fungura uruhande rw'urubuga rwa Board Club kugirango ukine n'ibipimo bya DSH byashyizweho, gusiba, kongera gutangira no gusaba gusuzuma imikino.

## Imirimo

- Moteri y'amategeko yo mu karere yemeje buri gikorwa cyose n'imiterere ya terminal; AI ihitamo gusa kuva mu bikorwa byemewe kandi ntabwo ari isoko y'ukuri
- Isoma kataloge y'abatanga serivisi/moderi ikora, ihitamo gukoresha ibitekerezo bike kandi igashyiraho imipaka ya 90 s kuri buri guhamagara; yerekana mu buryo bwumvikana impamvu z'icyuho
- Gukina nk'uruhande urwo arirwo rwose, gusubiramo, gutangira bundi bushya, gukomeza kwerekana ingendo, gusuzuma imikino no kubika imikino igera kuri 20 muburyo bwabushakisha
- Gufungura guhererekanya guhera kuri CC0 Lichess Masters Opening Explorer hamwe n'igihe cy'isaha imwe, kubika no guhagarika ijwi
- Uruziga rwa souris ruzunguruka page bisanzwe kurupapuro; gusa Ctrl / ⁇ + uruziga rwihuta (75% ⁇ 150%). Xiangqi ikoresha urwego rwinkwi kandi yashyizwemo imbonerahamwe itukura / umukara

## Gutangira vuba

Gushyiraho uhereye kuri npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Gukura uhereye ku isoko:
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
- Imikino ibitswe ibika gusa ubwoko bwimikino, kwimuka, uruhande, ibisubizo n'igihe ⁇ nta mfunguzo cyangwa ifoto y'urwego.

## Imirimo y'ubucuruzi

GPL-3.0-cyangwa nyuma. Ingingo z'amategeko: chess.js (BSD-2-Icyemezo), elephanttops (GPL-3.0 cyangwa nyuma), @johnmorrisdotca/narabe (MIT); reba THIRD-PARTY-NOTICES.md.

---

Niba ushaka ibindi bisobanuro, amashusho ya screenshot n'inyandiko yuzuye, reba [Gusoma mu rurimi rw'igishinwa cyoroheje](../../../README.md)

