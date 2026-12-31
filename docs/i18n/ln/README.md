[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Lisangá ya bakambi ya DSH

Plugin ya lisano ya liboke mpo na DeepSeek Harness (DSH) oyo ezali kofungola Chess, Xiangqi (Chess ya Chine) mpe Gomoku. Fungola Barre latérale ya Club ya Lisanga mpo na kosakana na ba modèles DSH oyo etongami, kolongola, kozongisa lisusu mpe kosenga ba examens ya masano.

## Bizaleli

- Motuka ya mibeko ya mboka endimaka eloko nyonso oyo ezali kotambola mpe ezalela ya nsuka; AI eponaka kaka na kati ya makambo oyo ezali kolanda mibeko mpe ezalaka soko moke te esika ya bosolo
- Kotanga liste ya ba fournisseurs/ba modèles oyo bazali kosala mosala, kolinga te ete moto asala makasi mingi mpo na kokanisa mpe kosalela ndelo ya 90 s na ngonga moko; kolakisa polele ntina ya kokwea
- Kosala na ngambo nyonso, kozongisa nsima, kobandisa lisusu, kobomba notation ya botamboli, kotala masano mpe kobomba kino masano 20 na esika moko kati na navigateur
- Botala esika ya kofungola na CC0 Lichess Masters Opening Explorer na 1 s timeout, caching mpe silent fallback
- Roue ya souris e défiler lokasa yango normalement likolo ya tableau; kaka ba zooms ya Ctrl/⌘+roue (75%–150%). Xiangqi asalelaka etanda ya mabaya mpe ba sprites ya eteni ya motane/ya moindo oyo ekɔtisami

## Kobanda mbangu

Kofandisa na npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Kobongisa na esika ya ebandeli:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Bazali kotala: `pnpm typecheck && pnpm test`.

## Masɛngami

DeepSeek Harness na bureau na modèle ya configuré; Node.js mpe pnpm mpo na développement.

## Ba notes

- AI esalemi kaka mpo na kopona ba mouvements ya mibeko mpe kobimisa mateya; client ekokani na liste ya ba mouvements oyo ezali na mibeko liboso ya kosakana.
- Masano oyo ebombami ebombaka kaka lolenge ya lisano, ba mouvements, côté, résultat mpe timestamp — ba touches to ba snapshots ya tableau te.

## Licence & Credits

GPL-3.0-to-na nsima. Ba motere ya mibeko: chess.js (BSD-2-Clause), elephantops (GPL-3.0 to na sima), @johnmorrisdotca/narabe (MIT); tala THIRD-PARTY-NOTICES.md.

---

Mpo na koyeba makambo mosusu, ba screenshots mpe mikanda nyonso, talá [LITEYA ya ordinatɛrɛ mobimba na monɔkɔ ya Chinois](../../../README.md)

