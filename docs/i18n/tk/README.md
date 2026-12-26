[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Ýolbaşçylyk Kluby

DeepSeek Harness (DSH) üçin açyk esbaply etek oýunlary üpjün edýän ekleme. Şahs, Xiangqi (Çin şahsyýeti) we Gomoku. Konfigurasiýa edilen DSH modelleri bilen oynamak üçin Board Club tarap çaryny açyň, gaýdyp başlaň we oýun tekliplerini sorap bilersiňiz.

## Öňki aýratynlyklar

- Ýurduň kadalary motory her bir hereketini we terminal ştatyny tassyklaýar; AI diňe kanun hereketlerinden saýlaýar we hiç haçan hakykatyň esasy gözbaşy däldir
- Aktywly sylagçy/model katalogyny okadýar, az pikirlenme çalyşmagy gowy görýär we her seslenmäge 90 s limitini ulanýar; kemçilikleriň sebäbini gysgaça görkezýär
- Her iki tarapda oýnaň, gaýd et, ýene başlaň, hereketleri ýazgaryň, oýunlary seret we tarapyndan 20 oýunlary sakla
- Şahmat açyşy üçin CC0 Lichess Masters Açyş Explorer-dan 1 s wagtly, kaş we sessiz gaýd etmek bilen
- Garawul diňi (Garawul diňiniň) 2004-nji ýylyň 15 - nji sentýabrynda çykan "Alarma" žurnalyna seret.

## Tizden başlamak

Npm-den goý:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Çykgydan taýýarlan:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Çekler: `pnpm typecheck && pnpm test`.

## Çykgytlar

DeepSeek Harness (depoşta) konfigurasiýalan nusgasy bilen; Node.js we pnpm üçin

## Ýapyklamalar

- AI diňe kanun hereketlerini saýlamak we öwretmek üçin düşündirmeler taýýarlamak üçin ulanylýar; klient oýnamagyň öň ýerli kanun hereketleri royjy bilen deňeşdirilýär.
- Saved oýunlar diňe oýun görnüşi, hereketleri, taraplary, netijesi we wagt möhürini saklaýarlar ⁇ hiç bir düýşler ýa-da tablon çalt çekiler ýok.

## Lisans we kreditler

GPL-3.0 ýa-da soňky. Kanunlar motory: chess.js (BSD-2-Clause), elephantops (GPL-3.0- ýa-da soňy), @johnmorrisdotca/narabe (MIT); seret III-PARTY-NOTICES.md

---

Galyberse - de, bu barada köpräk bilmek üçin [Gümraçlanan Çinçe okamak](../../../README.md)

