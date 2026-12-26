[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club Bòrd DSH

Plugin cleachdadh-geama bòrd fo fhoillseachadh airson DeepSeek Harness (DSH) a 'còmhdach Shasanachd, Xiangqi (Shasanaich chess) agus Gomoku. Fosgail an Club Bòrd taobh-bhàr gus cluich an aghaidh modalan DSH air an rèiteachadh, cuir às, ath-thòiseachadh agus iarr ath-bhreithneachaidh geama.

## Feartan

- Bidh einnsean riaghailtean ionadail a 'cur feumach air gach gluasad agus stàit terminal; chan eil an AI a' taghadh ach bho ghluasad laghail agus chan eil e a-riamh na stòr fìrinn
- Leugh an catalog solaraiche/modhalan gnìomhach, a 'cur air adhart an obair-dhearbhadh ìosal agus a' cur ri làimhseachadh 90 s gach glaodh; tha e a 'sealltainn adhbharan fàilligeachd gearr
- Cluich mar aon de na taobh, ath-ghnàthachadh, ath-thòiseachadh, cumail a 'gluasad notation, ath-sgrùdadh geamannan agus sàbhaladh suas ri 20 geamannan gu h-ionad anns an brabhsair
- Seantadh fosglaidh seachad bhon CC0 Lichess Masters Opening Explorer le 1 s timeout, caching agus fallback dìomhair
- Bidh rathan-leigheis a 'sgriobadh an duilleag gu h-àbhaisteach thairis air a' bhòrd; chan eil ach Ctrl / ⁇ +wheel zooms (75% ⁇ 150%). Tha Xiangqi a 'cleachdadh bòrd fiodha agus sprites pìos dearg/daor a tha ann

## Tòisich luath

Install bho npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Leasachadh bho stòr:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Cèic: `pnpm typecheck && pnpm test`.

## Riatanasan

DeepSeek Harness deasg le modail air a chumadh; Node.js agus pnpm airson leasachadh.

## Notaichean

- Chan eil AI air a chleachdadh ach gus gluasadan laghail a thaghadh agus mìneachadh teagaisg a thoirt seachad; bidh an neach-dèiligidh a 'coimeas ri liosta gluasadan lagh ionadail mus cluich e.
- Tha geamannan a chaidh a shàbhaladh a 'stòradh ach seòrsa geama, gluasadan, taobh, toradh agus seampal ùine ⁇ gun phuthan no snàithlean bòrd.

## Cead & Crìdean

GPL-3.0 no nas fhaide air adhart. Innealan riaghailtean: chess.js (BSD-2-Clause), elephantops (GPL-3.0-no nas fhaide air ais), @johnmorrisdotca/narabe (MIT); faic THIRD-PARTY-NOTICES.md.

---

Airson tuilleadh mionaideach, dealbh-sgrìn agus sgrìobhainn iomlan, faic an [Còmhlan le bhith a 'leughadh Sìneach sìmplidh](../../../README.md)

