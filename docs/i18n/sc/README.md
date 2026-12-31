[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club (Club de su Cunsìgiu Diretivu)

Un'aplicatzione de pràtica pro giogos de mesa pro DeepSeek Harness (DSH) chi tratat de iscacos, xiangqi (scacu tzinesu) e gomoku.

## Caraterìsticas

- Su motore de règulas locales validat ogni mossa e istadu terminale; s'IA isceti isseberat dae sas mossas legales e no est mai sa fonte de sa veridade
- Leghet su catàlogu ativu de su frunidore/modellu, preferit s'isfortzu de resonu bàsciu e aplicat unu lìmite de 90 segundos pro cada crarida; ammustrat in manera cuntzisa sos motivos de fallimentu
- Giogare comente unu de sos duos, annullare, torrare a cumintzare, mantènnere sa notatzione de movimentu, revisione de giogos e sarvare finas 20 giogos in su navigadore
- Referèntzia a sas aberturas de iscacu dae su Lichess Masters Opening Explorer CC0 cun 1 s timeout, cache e fallback silentziosu
- Sa roda de su sòrighe iscrolllat sa pàgina in manera normale subra de sa tàula; petzi Ctrl/ ⁇ + zoom de sa roda (75% ⁇ 150%).

## Comintzu de s'isperimentu

Installare dae npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Isvilupare dae sa fonte:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Controles: `pnpm typecheck && pnpm test`.

## Requisitos

DeepSeek Harness desktop cun unu modellu cunfiguradu; Node.js e pnpm pro s'isvilupu.

## Notas

- S'IA est impreada petzi pro seberare mossas legales e prodùere ispiegatziones didàticas; su cliente currispondet a sa lista locale de mossas lezes in antis de giogare.
- Sas partidas sarvadas ammentant petzi su tipu de partida, sos movimentos, sa banda, su resurtadu e s'istampadura de tempus ⁇ no tastieras o instantàneas de sa tàula.

## Licèntzia e creditos

GPL-3.0-or-later. Rules engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0 -or-later), @johnmorrisdotca/narabe (MIT); see THIRD-PARTY-NOTICES.md.

---

Pro prus detàllios, iscranes e documentatzione cumpleta, agatare su [Completa Lìtera de su chinesu simplificadu](../../../README.md)

