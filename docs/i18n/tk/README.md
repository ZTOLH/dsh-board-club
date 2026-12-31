[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Geňeş kluby

Küşt, Sýanki (Hytaý küşt) we Gomoku öz içine alýan “DeepSeek Harness” (DSH) üçin açyk çeşme tagtasy oýun praktikasy. Düzülen DSH modellerine garşy oýnamak, yzyna gaýtarmak, täzeden başlamak we oýun synlaryny soramak üçin Board Club gapdal panelini açyň.

## Öňki aýratynlyklar

- Ruleserli düzgünler hereketlendirijisi her hereketi we terminal ýagdaýyny tassyklaýar; AI diňe kanuny hereketlerden saýlaýar we hiç haçan hakykatyň çeşmesi däl
- Işjeň üpjün edijiniň / model katalogyny okaýar, pes pikirlenmegi makul bilýär we jaň üçin 90 s çäk ulanýar; gysga şowsuzlyk sebäplerini görkezýär
- Iki tarap ýaly oýnaň, yzyna alyň, täzeden başlaň, hereket belligini saklaň, oýunlary gözden geçiriň we brauzerde ýerli 20-ä çenli oýun tygşytlaň
- CC0 Lichess Masters Opening Explorer-den küşt açylyşy 1 s wagt gutarmak, keş we sessiz yza gaýtmak
- Syçan tekeri sahypany adatça tagtanyň üstünden aýlaýar; diňe Ctrl / ⌘ + tigir ulaltmak (75% –150%). Sýanqi agaç tagtany we gyzyl / gara bölek spritleri ulanýar

## Tizden başlamak

Npm-den guruň:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Çeşmeden ösdüriň:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Barlaglar: `pnpm typecheck && pnpm test`.

## Çykgytlar

Düzülen modelli “DeepSeek Harness” iş stoly; Ösüş üçin Node.js we pnpm.

## Ýapyklamalar

- AI diňe kanuny hereketleri saýlamak we okatmak düşündirişlerini bermek üçin ulanylýar; müşderi oýnamazdan ozal ýerli kanuny hereket sanawyna gabat gelýär.
- Saklanan oýunlar diňe oýun görnüşini, hereketleri, gapdal, netije we wagt belgisini saklaýar - düwmeler ýa-da tagtanyň suratlary ýok.

## Lisans we kreditler

GPL-3.0-ýa-da soňrak. Düzgün hereketlendirijileri: küşt.js (BSD-2-madda), piller (GPL-3.0-ýa-da soňraky), @ johnmorrisdotca / narabe (MIT); THIRD-PARTY-NOTICES.md serediň.

---

Galyberse - de, bu barada köpräk bilmek üçin [Gümraçlanan Çinçe okamak](../../../README.md)

