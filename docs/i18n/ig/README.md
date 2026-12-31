[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Ihe mgbakwunye na-emeghe maka DeepSeek Harness (DSH) nke na-ekpuchi Chess, Xiangqi (Chinese chess) na Gomoku. Mepee ogwe osisi Club iji kpọọ megide ụdị DSH ahaziri, kagbuo, malitegharịa ma rịọ nyocha egwuregwu.

## Ihe Ndị Dị Mkpa

- Usoro iwu mpaghara na-enyocha ọ bụla na ọnọdụ njedebe; AI na-ahọrọ naanị site na iwu iwu ma ọ bụghị isi iyi nke eziokwu
- Na-agụ ndị na-arụsi ọrụ ike na-eweta / nlereanya katalọgụ, prefers ala arụmụka mgbalị na-emetụta a 90 s kwa oku ịgba; egosi nkenke ọdịda ihe
- Gwuo dị ka akụkụ ọ bụla, dozie, malitegharịa, debe akara ngosi, nyochaa egwuregwu ma chekwaa ihe ruru egwuregwu 20 na mpaghara na ihe nchọgharị ahụ
- Chess na-emepe ihe site na CC0 Lichess Masters Opening Explorer na 1 s timeout, caching and silent fallback
- Mouse wheel pịgharịa ibe na-emekarị n'elu osisi; naanị Ctrl/⌘+ mbugharị wheel (75%-150%). Xiangqi na-eji bọọdụ osisi yana sprites na-acha uhie uhie/oji agbakwunyere

## Malite Ngwa ngwa

Wụnye site npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Mepụta site na isi iyi:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Nyocha: `pnpm typecheck && pnpm test`.

## Ihe Ndị A Chọrọ

DeepSeek Harness desktọọpụ nwere ụdị ahaziri; Node.js na pnpm maka mmepe.

## Ihe odide

- A na-eji AI eme ihe naanị iji họrọ iwu na-agagharị ma mepụta nkọwa nkuzi; onye ahịa ahụ kwekọrọ na ndepụta iwu mpaghara tupu ị na-egwu egwu.
- Egwuregwu echekwara na-echekwa naanị ụdị egwuregwu, mmegharị, akụkụ, nsonaazụ yana timestamp - enweghị igodo ma ọ bụ bọọdụ snapshots.

## Akwụkwọ ikike & Ebe E Si Nweta

GPL-3.0-ma ọ bụ mgbe e mesịrị. Iwu iwu: chess.js (BSD-2-Clause), elephantops (GPL-3.0 ma ọ bụ mgbe emechara), @johnmorrisdotca/narabe (MIT); lee THIRD-PARTY-NOTICES.md.

---

Maka nkọwa ndị ọzọ, nseta ihuenyo na akwụkwọ zuru ezu, lee [Ịgụ Ihe Ndị Dịịrị Ọgụgụ Chinese](../../../README.md)

