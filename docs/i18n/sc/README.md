[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club (Club de su Cussìgiu de Diretzione)

Unu plugin de pràtica pro giogos de mesa pro DeepSeek Harness (DSH) chi abarrat is àreas de is iscacos, Xiangqi (scacos tzinesos) e Gomoku.

## Caraterìsticas

- Su motore de règulas locales validat ogni mossa e istadu terminale; s'IA isceti isseberat dae sas mossas legales e no est mai sa fonte de sa veridade
- Leghet su catàlogu ativu de su frunidore/modellu, preferit s'isfortzu de resonu bàsciu e aplicat unu lìmite de 90 segundos pro cada ammissione; mustrat in manera cuntzisa sos motivos de fallimentu
- Giogare comente a unu de sos duos, annullare, torrare a cumintzare, mantènnere sa notatzione de movimentu, revisione de giogos e sarvare finas 20 giogos in su navigadore
- Referèntzia de abertura de ischèrighe dae su Lichess Masters Opening Explorer CC0 cun 1 s de tempus de arresonu, memorizatzione in sa memòria cache e retzeta silentziosa
- Sa roda de su sòrighe iscrolllat sa pàgina normalmente in subra de sa tàula; petzi Ctrl/ ⁇ + zoom de sa roda (75% ⁇ 150%).

## Comintzu de s'isperimentu

Installare dae su npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Svilupare dae s'òrgine:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Controles: `pnpm typecheck && pnpm test`.

## Requisitos

DeepSeek Harness desktop cun unu modellu configuradu; Node.js e pnpm pro s'isvilupu.

## Notas

- S'IA est impreada petzi pro seberare movimentos legales e produire ispiegatziones de insegnamentu; su cliente currispondet a sa lista locale de movimentos legale in antis de giogare.
- Sas partidas sarvadas ammentant petzi su tipu de partida, sos movimentos, sa banda, su resurtadu e s'istampadura de tempus ⁇ no tastieras o istampas de su pannellu.

## Licèntzia e creditos

GPL-3.0-o prus a tardu. Motores de règulas: chess.js (BSD-2-Clause), elephantops (GPL-3.0 o prus a tardiu), @johnmorrisdotca/narabe (MIT); bidet THIRD-PARTY-NOTICES.md.

---

Pro prus detàllios, iscranes e documentatzione cumpleta, agatare su [Completa Lìtera de su chinesu simplificadu](../../../README.md)

