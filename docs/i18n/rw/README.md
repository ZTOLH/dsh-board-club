[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club y'inama y'ubuyobozi ya DSH

Igishushanyo mbonera cyo gukora umukino wa board-game ku isoko ryuguruye cya DeepSeek Harness (DSH) gihuza Chess, Xiangqi (Chess y'Ubushinwa) na Gomoku. Fungura urubuga rw'urubuga rwa Board Club kugirango ukunde gukina imideli ya DSH yashyizweho, uhagarike, wongere utange ibitekerezo byumukino kandi usabe gusuzuma imikino.

## Imirimo

- Injini y'amategeko yo mu karere ihindura buri kintu cyose kigenda gitera imbere n'aho giherereye; AI ihitamo gusa ibintu byemewe n'amategeko kandi nta na rimwe iba ari isoko ry'ukuri
- Isoma ikinyamakuru cy'abatanga/abakora, yifuza ko hagira umuntu utekereza cyane kandi akareba igihe cyo guhamagara mu masaha 90; yerekana impamvu z'ibanze zituma habaho ikibazo
- Kuririmba ku mpande zombi, gusesa, kongera gutangiza, gukomeza gukora imyitozo, gusuzuma imikino no kubika imikino igera kuri 20 mu mushakisha
- Ibimenyetso by'igitaramo cya Lichess Masters Opening Explorer ya CC0 hamwe n'igihe cyo gusama, kubika no guhagarara mu gihe cyihariye
- Mu gihe cy'iminota itanu, igipimo cy'ibiro by'ibiro bya Xiangqi kigenda gitangazwa n'abantu benshi.

## Gutangira vuba

Gushyiraho npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Gutegura umwirondoro:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Igeragezwa: `pnpm typecheck && pnpm test`.

## Ibyo usabwa

DeepSeek Harness desktop ifite icyitegererezo cyashyizweho; Node.js na pnpm yo gukora.

## Ibimenyetso

- AI ikoreshwa gusa mu guhitamo ingendo z'amategeko no gutanga ibisobanuro byo kwigisha; umukiriya ahura n'urutonde rw'ingendo z'ubutabera mbere yo gukina.
- Imikino yazigamishijwe ibika ubwoko bw'umukino gusa, intambwe, uruhande, igisubizo n'ikimenyetso cyigihe ⁇ nta mpfunguruzo cyangwa amashusho yo ku kabati.

## Imirimo y'ubucuruzi

GPL-3.0 cyangwa nyuma. Injini z'amategeko: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or later), @johnmorrisdotca/narabe (MIT); reba THIRD-PARTY-NOTICES.md.

---

Niba ushaka ibindi bisobanuro, amashusho ya screenshot n'inyandiko yuzuye, reba [Gusoma mu rurimi rw'igishinwa cyoroheje](../../../README.md)

