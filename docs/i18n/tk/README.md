[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Ýolbaşçylyk Kluby

Açyk çeşmäniň açylan deska oýunlary DeepSeek Harness (DSH) üçin bir tälim plagini, şahmat, Xiangqi (Çin şahmat) we Gomoku.

## Öňki aýratynlyklar

- Ýerli düzgünler motory her bir hereketleri we terminal ýagdaýlary tassyklaýar; S.I diňe kanuny hereketleri saýlaýar we hiç haçan hakykat çeşmesi däldir
- Aktyw provayderi/model katalogyny okaýar, kiçi pikirlenmek çalyşyny gowy görýär we her bir çagyryş üçin 90 sekunt çäklendirgini ulanýar; agzalalyk sebäplerini gysgaça görkezýär
- Her hili taraplarda oýna, ýogalt, täzeden başla, hereket notasyny sakla, oýunlary synla we 20 oýuna çenli ýerli taryhça gaýd et
- CC0 Lichess Masters Opening Explorer bilen 1 s wagtlaýyn, keşe we sessiz gaýd edilýän açyş
- Syçanyň tigiri sahypany adaty tärde çarçuwa ýüzünden süýşürýär; diňe Ctrl/ ⁇ +tögir köpelder (75% ⁇ 150%). Xiangqi agaç tarapyndan ulanylýar we gyzyl/gara parça spritleri eklenilýär

## Tizden başlamak

Install from npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Çeşmeden bejermek:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kontroller: `pnpm typecheck && pnpm test`.

## Çykgytlar

Gurama modeli bilen DeepSeek Harness desktopy; Node.js we pnpm ögrenmek üçin.

## Ýapyklamalar

- AI diňe kanuny hereketleri saýlamak we düşündirişleri taýýarlamak üçin ulanylýar; klient oýnamadan öň ýerli kanuny hereketler listi bilen deňleşýär.
- Gaýd edilen oýunlar diňe oýun görnüşini, hereketlerini, tarapyny, netijesini we wagt belgisini saklaýarlar ⁇ açarlary ýa-da tagta suraty ýok.

## Lisans we kreditler

GPL-3.0-or-later. Rewle engine: chess.js (BSD-2-Clause), elephantops (GPL-3.0 -or-later), @johnmorrisdotca/narabe (MIT); see THIRD-PARTY-NOTICES.md.

---

Galyberse - de, bu barada köpräk bilmek üçin [Gümraçlanan Çinçe okamak](../../../README.md)

