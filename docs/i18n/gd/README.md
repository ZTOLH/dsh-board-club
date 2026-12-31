[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club Bòrd DSH

Plugin cleachdaidh geama bùird fo-fhoinse fosgailte airson DeepSeek Harness (DSH) a 'còmhdach Chess, Xiangqi (chess Sìneach) agus Gomoku. Fosgail am bàr taobh Club Bòrd gus cluich an aghaidh mhodalan DSH air an rèiteachadh, cuir às, ath-thòiseachadh agus ath-sgrùdadh geamannan iarraidh.

## Feartan

- Bidh einnsean riaghailtean ionadail a 'dearbhadh gach gluasad agus staid chrìochnachaidh; chan eil an AI ach a' taghadh bho ghluasadan laghail agus cha bhith e a-riamh na stòr fìrinn
- Leugh an catalog solaraiche / modail gnìomhach, is fheàrr leis an oidhirp reusanachaidh ìosal agus bidh crìoch 90 s gach gairm; tha adhbharan fàilligeadh goirid
- Cluich mar aon taobh, cuir air ais, ath-thòiseachadh, cùm gluasad notaichean, ath-sgrùdadh geamannan agus a shàbhaladh suas ri 20 geamannan gu h-ionadail anns an brabhsair
- Co-chomharran fosglaidh ceàrn bho CC0 Lichess Masters Opening Explorer le 1 s timeout, caching agus fallback ciùin
- Bidh roth na luchag a 'cromadh an duilleig gu h-àbhaisteach thairis air a' bhòrd; chan eil ach zooms Ctrl / ⁇ + ruidhle (75% ⁇ 150%). Xiangqi a 'cleachdadh bòrd fiodha agus sprites pìos dearg / dubh air am meas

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
Seic: `pnpm typecheck && pnpm test`.

## Riatanasan

DeepSeek Harness deasg le modail rèiteichte; Node.js agus pnpm airson leasachadh.

## Notaichean

- Tha AI air a chleachdadh a-mhàin gus gluasadan laghail a thaghadh agus mìneachaidhean teagaisg a thoirt gu buil; bidh an neach-dèiligidh a 'maidseadh an aghaidh an liosta gluasaid laghail ionadail mus cluich e.
- Bidh geamannan a chaidh a shàbhaladh a 'stòradh dìreach seòrsa geama, gluasadan, taobh, toradh agus timestamp ⁇ chan eil iuchair no dealbhan-luirg air a' bhòrd.

## Cead & Crìdean

GPL-3.0 no nas fhaide air adhart. Innealan riaghailtean: chess.js (BSD-2-Clausle), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); faic THIRD-PARTY-NOTICES.md.

---

Airson tuilleadh mionaideach, dealbh-sgrìn agus sgrìobhainn iomlan, faic an [Còmhlan le bhith a 'leughadh Sìneach sìmplidh](../../../README.md)

