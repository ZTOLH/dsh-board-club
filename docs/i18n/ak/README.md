[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Agodie a w'atumi de adi dwuma ma DeepSeek Harness (DSH) a ɛfa Chess, Xiangqi (Chinese chess) ne Gomoku ho.

## Nneɛma a ɛwɔ hɔ

- Local rules engine no si kwan biara ne terminal state no so dua; AI no di mmara kwan nyinaa akyi na ɛnnyɛ nokwaresɛm no fabea
- Kenkan dwumadiefoɔ/nkyerεkyerεfoɔ no nkrataa a w'atwerε no, pɛ nsusuyε a εnyε kεse na fa nnɔnhwerew 90 si dwuma biara so; da mfomsoɔ ho nsunsuansoɔ adi pefee
- Di agorɔ sɛ ɔfã biara, yɛ adeyɛ no, san bɔ no bio, fa nnoɔma no di dwuma, kenkan agodie no na kora agodie bɛyɛ 20 wɔ browser no mu
- Chess opening reference from the CC0 Lichess Masters Opening Explorer with 1 s timeout, caching and silent fallback
- Mouse wheel scrolls the page normally over the board; only Ctrl/ ⁇ +wheel zooms (75% ⁇ 150%). Xiangqi uses a wood board and embedded red/black piece sprites

## Ahyɛase a Ɛtwa Ntɛm

Siesie firi npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Fi beae a efi bae no:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Hwԑ ase: `pnpm typecheck && pnpm test`.

## Nsεm a wɔde di dwuma

DeepSeek Harness desktops a' wɔn de no yɛ model; Node.js ne pnpm ma development.

## Nkrataa ahodoɔ a etwa sɛ yɛhyehyɛ

- Wͻde AI di dwuma de paw kwan a wͻn fa so na wͻkyerɛ nkyerɛkyerɛmu; kͻfo no ne wͻn a wͻdi wͻn afa so no di nsεm bere a wͻrekyεε agodie.
- Agorɔ a wɔde asie no fa agodie, akwantu, afa, nea efii mu bae ne bere ano ⁇ ɛnfa nsaano nkyerɛwee anaa agodie ho mfonini biara.

## Adwumayɛ ho agyinatuo ne nkontaabu

GPL-3.0-or-later. Rules engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0 -or-later), @johnmorrisdotca/narabe (MIT); see THIRD-PARTY-NOTICES.md.

---

Sɛ wopɛ nsɛm pii a ɛfa screenshots ne documentation nyinaa ho a, hwɛ [Chinafo Akenkan a Wɔahyɛ no Fɛ](../../../README.md)

