[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Dwumadi-kyi-nkyerεmu a wͻde ma DeepSeek Harness (DSH) a εfa Chess, Xiangqi (Chinese chess) ne Gomoku. bue Board Club sidebar no na fa di agorɔ tia DSH models a wͻasiesiee no, sesa, reset na bisa game reviews.

## Nneɛma a ɛwɔ hɔ

- Local rules engine di every move and terminal state ho dwuma; AI no paw nea mmara kyerɛ na ɛnnyɛ nokware no nnyinaso
- Ɔkenkan ɔhwɛfoɔ/ɔkyerɛkyerɛfo no nkrataa a ɛwɔ hɔ, pɛ adwenfa a ɛnnyɛ den na ɔde 90 s per-call hyehyε so; kyerɛ nsεmfua a εbͻ yεn so ntεm
- Di agoru sɛ ɔfã biara, yɛ ade a woayɛ no foforo, san bɔ no bio, fa nnoɔma ho nsɛnkyerɛne di dwuma, hwɛ agodie so na kora agodie 20 wɔ hɔ wɔ browser no mu
- Chess opening reference from the CC0 Lichess Masters Opening Explorer with 1 s timeout, caching and silent fallback
- Mouse wheel no twetwe kratafa no sɛnea ɛte biara wɔ board no so; Ctrl/⌘+wheel zooms nkutoo (75%–150%). Xiangqi de dua board ne embedded kɔkɔɔ / tuntum asinasin sprites di dwuma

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
Nhwehwɛmu: `pnpm typecheck && pnpm test`.

## Nsεm a wɔde di dwuma

DeepSeek Harness desktop a' wɔ de no yɛ model; Node.js ne pnpm ma development.

## Nkrataa ahodoɔ a etwa sɛ yɛhyehyɛ

- AI de di dwuma ma wɔpaw mmara kwan so nsesae na ɛde nkyerɛkyerɛmu ma; ɔhwεfoɔ no ne baabi a mmara kwan so asesae no hyia ansa na w'adi agoru.
- Agodie a wɔakora so no sie agodie no su, kankyee, ɔfã, nea efi mu ba ne bere nsɔano nkutoo — safe anaa board snapshots biara nni hɔ.

## Adwumayɛ ho agyinatuo ne nkontaabu

GPL-3.0-or-later. Rules engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0 -or-later), @johnmorrisdotca/narabe (MIT); see THIRD-PARTY-NOTICES.md.

---

Sɛ wopɛ nsɛm pii a ɛfa screenshots ne documentation nyinaa ho a, hwɛ [Chinafo Akenkan a Wɔahyɛ no Fɛ](../../../README.md)

