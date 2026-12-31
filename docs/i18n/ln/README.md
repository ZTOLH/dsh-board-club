[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Lisangá ya bakambi ya DSH

Plugin ya lisano ya libándá mpo na DeepSeek Harness (DSH) oyo etali Chess, Xiangqi (Chess chinois) mpe Gomoku. Fungola esika ya pembeni ya Club ya Lisanga mpo na kosakana na ba modèles ya DSH oyo etongami, kolongola, kobandisa lisusu mpe kosenga bataleli ya lisano.

## Bizaleli

- Motɛ́lɛ ya mibeko ya mboka endimisaka mobémbo nyonso mpe ezalela ya nsuka; AI eponaka bobele na kati ya mibémbo oyo ezali sembo mpe ezalaka soko moke te liziba ya bosolo
- Kotanga liste ya ba fournisseurs/ba modèles oyo bazali kosala mosala na bango, kopona mayele moke ya kokanisa mpe kosalela ndelo ya 90 s mpo na kobenga moko; kolakisa polele ntina ya kokwea
- Kosala na ngambo nyonso mibale, kozonga nsima, kobandisa lisusu, kobomba notation ya botamboli, kotala masano mpe kobomba kino 20 masano na esika moko kati na navigateur
- Liboke ya bofungoli na lisano ya Chess oyo euti na CC0 Lichess Masters Opening Explorer na 1 s timeout, caching mpe silent fallback
- Kolo ya souris ekendaka na lokasa ndenge ezalaka; kaka Ctrl/ ⁇ +zoom ya kolo (75% ⁇ 150%). Xiangqi asalelaka etanda ya mabaya mpe ba sprites ya biteni motane / moindo

## Kobanda mbangu

Kotia na npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Kobongisa na esika ya ebandeli:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Bamonisi: `pnpm typecheck && pnpm test`.

## Masɛngami

Desktop ya DeepSeek Harness na modele oyo etongami; Node.js mpe pnpm mpo na bokolisi.

## Ba notes

- AI esalemi kaka mpo na kopona ba mouvements ya mibeko mpe kobimisa bandimbola ya mateya; client ekokani na liste ya ba mouvements oyo ezali na mibeko liboso ya kosakana.
- Masano oyo ebombami ebombaka kaka lolenge ya lisano, ndenge ya kosala masano, ngámbo, mbuma mpe ngonga ⁇ bafungola to bililingi ya lisano te.

## Licence & Credits

GPL-3.0-to ya sima. Ba motere ya mibeko: chess.js (BSD-2-Clause), elephantops (GPL-3.0 to ya sima), @johnmorrisdotca/narabe (MIT); tala THIRD-PARTY-NOTICES.md.

---

Mpo na koyeba makambo mosusu, ba screenshots mpe mikanda nyonso, talá [LITEYA ya ordinatɛrɛ mobimba na monɔkɔ ya Chinois](../../../README.md)

