[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club Bùird DSH

Plugin cleachdaidh geama-bùird stòr fosgailte airson DeepSeek Harness (DSH) a’ còmhdach tàileasg, Xiangqi (tàileasg Sìneach) agus Gomoku. Fosgail bàr-taobh Club a’ Bhùird gus cluich an aghaidh mhodalan DSH rèiteachaidh, cuir dheth, ath-thòisich agus iarr lèirmheasan geama.

## Feartan

- Bidh einnsean riaghailtean ionadail a’ dearbhadh gach gluasad agus staid crìochnachaidh; chan eil an AI a’ taghadh ach bho ghluasadan laghail agus chan eil e a-riamh na thùs fìrinn
- Leughadh an catalog solaraiche/modail gnìomhach, is fheàrr leis an oidhirp reusanachaidh ìosal agus cuir crìoch air 90 s gach gairm; a’ nochdadh adhbharan fàilligeadh pongail
- Cluich mar gach taobh, cuir dheth, ath-thòisich, cùm comharra gluasad, dèan lèirmheas air geamannan agus sàbhail suas ri 20 geama gu h-ionadail sa bhrobhsair
- Iomradh fosglaidh tàileasg bhon CC0 Lichess Masters Opening Explorer le 1 s ùine a-mach, caching agus tuiteam air ais sàmhach
- Sgrolaich cuibhle na luchaige an duilleag gu h-àbhaisteach thairis air a' bhòrd; dìreach zooms cuibhle Ctrl/⌘+ (75%–150%). Bidh Xiangqi a’ cleachdadh bòrd fiodha agus sprites pìos dearg/dubh freumhaichte

## Tòisich luath

Stàlaich bho npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Leasaich bhon stòr:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Sgrùdaidhean: `pnpm typecheck && pnpm test`.

## Riatanasan

Deasg DeepSeek Harness le modail rèiteachaidh; Node.js agus pnpm airson leasachadh.

## Notaichean

- Chan eil AI air a chleachdadh ach airson gluasadan laghail a thaghadh agus mìneachadh teagaisg a thoirt gu buil; bidh an neach-dèiligidh a’ maidseadh an aghaidh liosta gluasad laghail ionadail mus cluich e.
- Chan eil geamannan glèidhte a’ stòradh ach seòrsa geama, gluasadan, taobh, toradh agus clàr-ama - gun iuchraichean no dealbhan bùird.

## Cead & Crìdean

GPL-3.0-no nas fhaide air adhart. Einnseanan riaghlaidh: tàileasg.js (BSD-2-Clause), elephantops (GPL-3.0-no nas fhaide air adhart), @johnmorrisdotca/narabe (MIT); see TRIU-PARTY-NOTICES.md.

---

Airson tuilleadh mionaideach, dealbh-sgrìn agus sgrìobhainn iomlan, faic an [Còmhlan le bhith a 'leughadh Sìneach sìmplidh](../../../README.md)

