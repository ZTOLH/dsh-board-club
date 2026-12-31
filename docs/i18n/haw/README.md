[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

He hoʻohui pākuʻi pāʻani papa hana no ka DeepSeek Harness (DSH) e uhi ana i nā Chess, Xiangqi (Chinese chess) a me Gomoku. Hoʻokomo i ke kīwī o Board Club e pāʻali pū ai me nā hōʻailona DSH i hoʻonohonoho ʻia, hoʻihoʻi hou, ho'āʻo hou a noi i nā loiloi pāʻalena.

## Nā Hiʻohiʻona

- Hoʻokō ka mīkini kānāwai pae ma nā hana a pau a me ke kūlana terminal; koho wale nō ka AI mai nā hoʻololi kūloko a ʻaʻole ia he kumu o ka pono
- E heluhelu i ka mea hāʻawi / hōʻailona kūloko, makemake i ka ho'āʻo noʻonoʻo haʻahaʻa a hoʻohana i kahi palena 90 s per-call; Hōʻike nā kumu pōkole o ka nalowale
- E pāʻani i nā ʻaoʻao like, hoʻihoʻi hou, ho'āʻo hou, mālama i ka hōʻailona o ke kauoha, nānā i nā pāʻana a mālama i 20 mau pāʻini ma ka pūnaewele
- Ka hoʻouna ʻana i ka hōʻike wehe mai ke CC0 Lichess Masters Opening Explorer me 1 s manawa pau, caching a me ka pale leo
- Hoʻohuli ka kāwili ʻana o ke kīwī i ka pou ma luna o ka papa; Ctrl/⌘+kāwili wale nō e hoʻonui ai (75%–150%).

## Ka hoʻomaka wikiwiki

Hoʻonohonoho mai npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
E hoʻomohala mai ka mea kākau:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Ka nānā: `pnpm typecheck && pnpm test`.

## Nā pono

DeepSeek Harness desktop me kahi hoʻonohonoho i hana ʻia; Node.js a pnpm no ka hoʻomohala.

## Nā Mana

- ʻO AI wale nō e hoʻohana ana i nā hana kānāwai a me ka hānai ʻana i nā wehewehe ʻōlelo; ke kūlike nei ka mea kūʻai aku i ka papa inoa o nā hana kūloko ma mua o ka pāʻani.
- Nā pāʻani i mālama ʻia e hoʻouna wale ana i ka'ōpala pāʻali, nā ala, ke poʻohiwi, ka hopena a me ka manawa - ʻaʻohe kī a i ʻole mau kiʻi papa.

## Kaʻana like & Credits

GPL-3.0-a i ʻole ma hope aku. Nā mīkini kānāwai: chess.js (BSD-2-Clause), elephantops (GPL- 3. 0- a i ʻohe mea hou aku), @johnmorrisdotca/narabe (MIT); nānā iā THIRD-PARTY-NOTICES.md.

---

No nā kiko'ī hou aʻe, screenshots a me ka palapala piha, e nānā i [Full Chinese hoʻohālike README](../../../README.md)

