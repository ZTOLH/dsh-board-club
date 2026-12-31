[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Il-Klub tal-Bord DSH

Plugin ta 'prattika tal-logħob tal-bord b'sors miftuħ għal DeepSeek Harness (DSH) li jkopri l-Iskakk, Xiangqi (skakks Ċiniż) u Gomoku. Ftuħ il-bar tal-ġenb tal-Board Club biex tilgħab kontra mudelli kkonfigurati tad-DSH, twaqqaf, terġa' tibda u titlob reviżjonijiet tal-logħba.

## Karatteristiċi

- Il-magna tar-regoli lokali tivvalida kull mossa u stat terminali; l-AI tagħżel biss minn mossi legali u qatt ma tkun is-sors tal-verità
- Jaqra l-katalgu attiv tal-fornitur/mudell, jippreferi l-isforz baxx tar-raġunament u japplika limitu ta' 90 sekonda għal kull sejħa; juri raġunijiet konċiżi għall-falliment
- Logħob bħala xi naħa, undo, jerġa ' jibda, iżommu l-notazzjoni miexja, irrevedi logħob u jiffranka sa 20 logħob lokalment fil-browser
- Referenza għall-ftuħ tax-xkejjer minn CC0 Lichess Masters Opening Explorer b'timeout ta '1 s, cache u fallback silenzjuż
- Ir-rota tal-ġurdien tiċċaqlaq il-paġna b'mod normali fuq il-bord; iżżum biss Ctrl / ⁇ + rota (75% ⁇ 150%). Xiangqi juża bord tal-injam u sprites tal-biċċiet aħmar/iswed inkorporati

## Bidu malajr

Installa minn npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Żviluppa mis-sors:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Verifiki: `pnpm typecheck && pnpm test`.

## Rekwiżiti

Desktop DeepSeek Harness b'mudell ikkonfigurat; Node.js u pnpm għall-iżvilupp.

## Noti

- L-AI tintuża biss biex tagħżel movimenti legali u tipproduċi spjegazzjonijiet ta' tagħlim; il-klijent jaqbel mal-lista tal-movimenti legali lokali qabel ma jilgħab.
- Logħob maħżun jaħżen biss it-tip ta 'logħba, jiċċaqlaq, naħa, riżultat u timestamp ⁇ l-ebda ċwievet jew snapshots tal-bord.

## Il-liċenzja u l-krediti

GPL-3.0-jew aktar tard. Magni tar-regoli: chess.js (BSD-2-Klawsola), elephantops (GPL-3.0 jew aktar tard), @johnmorrisdotca/narabe (MIT); ara THIRD-PARTY-NOTICES.md.

---

Għal aktar dettalji, skrinshots u dokumentazzjoni sħiħa, ara l- [QREDIJA KBISA Semplifikata taċ-Ċiniż](../../../README.md)

