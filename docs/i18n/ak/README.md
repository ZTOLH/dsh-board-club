[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Adwumakuo board game practice plugin a ɛwɔ hɔ ma DeepSeek Harness (DSH) a ɛfa Chess, Xiangqi (China chess) ne Gomoku ho.

## Nneɛma a ɛwɔ hɔ

- Ɛwɔ hɔ mmara mfiri no gye nkontaa biara ne awiei tebea; AI de mmirika a ɛyɛ mmara nkutoo na ɛpaw na ɛnnyɛ nokware no nsunsuansoɛ
- Kenkan ɔsofoɔ/nsuasuafoɔ a wɔwɔ hɔ no ho nsɛm, gye adwenkyerɛ mmɔdenbɔ a ɛkorɔn na ɔde 90 s wɔ frɛ biara mu; kyerɛ nsɛdi a ɛkɔfa ɔhaw ba
- Bɔ sɛ ɔfã biara, twe, san bɔ, hwɛ nsesae a wɔatwa, hwɛ agodie no ho nsɛm na fa kɔto agodie 20 wɔ wo browser mu
- Sεnea wɔde bͻ nnwom a wɔato so no di dwuma no, wͻn de saa nsεm yi nyinaa bͻ wo ho ban.
- Nkrataa a wɔtotow no fa paneɛ no so; Ctrl/ ⁇ +wheel zooms nko (75% ⁇ 150%). Xiangqi de dua board ne kratafa kɔkɔɔ/nwa a wɔde ahyɛ mu sprites di dwuma

## Ahyɛase a Ɛtwa Ntɛm

Fa firi npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Efi baabi a wofii bae:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Nkrataa ahodoɔ a etwa sɛ yɛhyehyɛ wɔ kasahorow mu:

## Nsεm a wɔde di dwuma

DeepSeek Harness desktop a ɛwɔ configured model; Node.js ne pnpm ma nkɔsoɔ.

## Nkrataa ahodoɔ a etwa sɛ yɛhyehyɛ

- Wɔde AI di dwuma de paw mmaransɛm a ɛfa mmara ho na ɛma nkyerɛkyerɛmu; obi a ɔhwɛ so no gyina mmara a ɛfa mmara mu nsɛm ho wɔ hɔ ansa na ɔreyɛ.
- Agodie a wɔde sie no gye agodie no ho nsɛm, ne mmirika, ne faako, ne nsεm ne bere stamp ⁇ nketewa anaa board snapshots biara.

## Adwumayɛ ho agyinatuo ne nkontaabu

GPL-3.0 anaa akyire yi. mmara enjini: chess.js (BSD-2-Clause), elephanttops (GPL-3.0-anaa akyire yi), @johnmorrisdotca/narabe (MIT); hwɛ THIRD-PARTY-NOTICES.md.

---

Sɛ wopɛ nsɛm pii a ɛfa screenshots ne documentation nyinaa ho a, hwɛ [Chinafo Akenkan a Wɔahyɛ no Fɛ](../../../README.md)

