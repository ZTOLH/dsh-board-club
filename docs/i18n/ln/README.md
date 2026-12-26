[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Kelasi ya bakambi ya DSH

Lisungi ya kolakisama ya masano ya board-game mpo na DeepSeek Harness (DSH) oyo ezali na libongoli ya libido mpe ezali kosimba Chess, Xiangqi (Chess ya Chine) mpe Gomoku.

## Bizaleli

- Motuka ya mibeko ya mboka endimaka makambo nyonso oyo ezali kosalema mpe ndenge oyo ezali kosalema; AI eponaka kaka makambo oyo ezali na mibeko mpe ezalaka te esika oyo solo euti
- Kotánga mokanda ya motambwisi/motamboli oyo azali kosala, koluka mayele ya moke mpe kosalela ndelo ya 90s na ngonga moko; kolakisa bantina ya kozanga bosembo
- Salá lokola ngambo nyonso mibale, longolá yango, banda sika, kobomba makambo oyo ezali na esika ya liboso, talá masano mpe batela yango kino na 20 na browser
- Reference ya kofungola na échecs oyo euti na CC0 Lichess Masters Opening Explorer na 1s timeout, caching mpe backback ya kimya
- Mboloko ya mbeli etambolaka na lokasa na likoló ya liboke; kaka Ctrl/ ⁇ +wheel zooms (75% ⁇ 150%). Xiangqi asalelaka liboke ya mabaya mpe maboke ya motane oyo ezali na langi ya motane to ya moindo

## Kobanda mbangu

Kotanda na npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Kobimisa yango na esika oyo euti:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Ba chèques: `pnpm typecheck && pnpm test`.

## Masɛngami

DeepSeek Harness desktop na modèle oyo ebongisami; Node.js mpe pnpm mpo na kobimisa yango.

## Ba notes

- AI esalemi bobele mpo na kopona makambo ya mibeko mpe kobimisa ndimbola ya mateya; client ekokani na liste ya makambo ya mibeko liboso ya kobɛta.
- Masano oyo ebombami ezali kobomba kaka lolenge ya masano, misala, pembeni, nsukansuka mpe ngonga ⁇ ata bafungola to ba instant na board te.

## Licence & Credits

GPL-3.0 to na nsima. ba motɛrɛ ya mibeko: chess.js (BSD-2-Clause), elephantops (GPL-3.0-to na nsima), @johnmorrisdotca/narabe (MIT); tala THIRD-PARTY-NOTICES.md.

---

Mpo na koyeba makambo mosusu, ba screenshots mpe mikanda nyonso, talá [LITEYA ya ordinatɛrɛ mobimba na monɔkɔ ya Chinois](../../../README.md)

