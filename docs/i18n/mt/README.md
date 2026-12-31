[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Bord Club

Plugin tal-prattika tal-logħob tal-bord open-source għal DeepSeek Harness (DSH) li jkopri Chess, Xiangqi (ċess Ċiniż) u Gomoku. Iftaħ il-sidebar tal-Bord Club biex tilgħab kontra mudelli DSH konfigurati, ħoll, terġa 'tibda u titlob reviżjonijiet tal-logħob.

## Karatteristiċi

- Il-magna tar-regoli lokali tivvalida kull mossa u stat terminali; l-AI tagħżel biss minn mossi legali u qatt ma hija s-sors tal-verità
- Jaqra l-katalgu tal-fornitur/mudell attiv, jippreferi l-isforz baxx ta 'raġunament u japplika limitu ta' 90 s għal kull sejħa; juri raġunijiet konċiżi ta' falliment
- Ilgħab bħala kull naħa, ħoll, ibda mill-ġdid, żomm notazzjoni tal-moviment, irrevedi l-logħob u ssejvja sa 20 logħba lokalment fil-browser
- Referenza tal-ftuħ taċ-ċess mis-CC0 Lichess Masters Opening Explorer b'timeout ta' 1 s, caching u fallback sieket
- Ir-rota tal-ġurdien tiskrollja l-paġna normalment fuq il-bord; Ctrl/⌘+zoom tar-rota biss (75%–150%). Xiangqi juża bord ta 'l-injam u sprites biċċa aħmar/iswed inkorporati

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
Kontrolli: `pnpm typecheck && pnpm test`.

## Rekwiżiti

DeepSeek Harness desktop b'mudell konfigurat; Node.js u pnpm għall-iżvilupp.

## Noti

- L-AI tintuża biss biex tagħżel mossi legali u tipproduċi spjegazzjonijiet tat-tagħlim; il-klijent jaqbel mal-lista lokali ta' mossi legali qabel ma jilgħab.
- Il-logħob issejvjat jaħżen biss it-tip tal-logħob, il-movimenti, il-ġenb, ir-riżultat u t-timbru taż-żmien — l-ebda ċwievet jew snapshots tal-bord.

## Il-liċenzja u l-krediti

GPL-3.0-jew-aktar tard. Magni tar-regoli: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); ara AVVIŻI TA’ PARTI TERZI.md.

---

Għal aktar dettalji, skrinshots u dokumentazzjoni sħiħa, ara l- [QREDIJA KBISA Semplifikata taċ-Ċiniż](../../../README.md)

