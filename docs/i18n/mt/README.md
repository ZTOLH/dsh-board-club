[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club tal-Bord DSH

Plugin ta 'prattika tal-logħba ta' bord b'sorsi miftuħa għal DeepSeek Harness (DSH) li jkopri Xake, Xiangqi (Xake Ċiniż) u Gomoku. Ftaħ il-barre laterali tal-Board Club biex tilgħab kontra mudelli DSH ikkontestat, tneħħi, jerġa' tibda u titlob reviżjonijiet tal-logħob.

## Karatteristiċi

- Il-magna tar-regoli lokali tivvalida kull moviment u l-istat terminali; l-AI tagħżel biss minn movimenti legali u qatt ma hija s-sors tal-verità
- Jittella l-katalogu tal-fornitur/mudell attiv, jippreferi l-isforz baxx ta' raġunament u tapplika limitu ta' 90 sekonda għal kull sejħa; juri raġunijiet konċiżi ta' falliment
- Jgħin bħala kull naħa, jirtiraw, jerġgħu jibdew, iżommu notazzjoni tal-moviment, jirrevedi logħob u jiffrankaw sa 20 logħba lokalment fil-browser
- Referenza tal-ftuħ ta' xakk mill-Explorer tal-ftugħ CC0 Lichess Masters b'timeout ta' 1 s, cache u falback bla ħsieb
- Il-rota tal-għasafar tirrossa l-paġna normalment fuq il-bord; Ctrl/ ⁇ +wheel zooms biss (75% ⁇ 150%). Xiangqi juża pjanċa tal-injam u sprites ta' biċċiet ħomor/iswed imwaħħla

## Bidu malajr

Installazzjoni minn npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Żviluppa minn sors:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Żekk: `pnpm typecheck && pnpm test`.

## Rekwiżiti

DeepSeek Harness desktop b'mudell ikkontestat; Node.js u pnpm għall-iżvilupp.

## Noti

- L-AI tintuża biss biex tagħżel passi legali u tipproduċi spjegazzjonijiet tat-tagħlim; il-klijent jaqbel mal-lista lokali ta' passi legali qabel ma jilagħbu.
- Logħob imħassra jaħżen biss it-tip tal-logħba, il-movimenti, in-naħa, ir-riżultat u l-istamplu taż-żmien ⁇ ebda tfejjel jew snapshots tal-bord.

## Il-liċenzja u l-krediti

GPL-3.0 jew aktar tard. Motori tar-regoli: chess.js (BSD-2-Clause), elephantops (GPL-3.0-jew aktar tard), @johnmorrisdotca/narabe (MIT); ara THIRD-PARTY-NOTICES.md.

---

Għal aktar dettalji, skrinshots u dokumentazzjoni sħiħa, ara l- [QREDIJA KBISA Semplifikata taċ-Ċiniż](../../../README.md)

