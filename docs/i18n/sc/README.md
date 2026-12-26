[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club de is consùrtos DSH

Unu plugin de pràtica de su giogu de praneta open-source pro DeepSeek Harness (DSH) chi copret is scacos, Xiangqi (scacos chinesos) e Gomoku. Abri sa barra laterale de su Club de pranetas pro partetzipare contra a modellos DSH configurados, annullare, torrare a cumintzare e pedire revisiones de giogu.

## Caraterìsticas

- Su motore de règulas locales validat ogni movimentu e istadu terminale; s'IA scetetet petzi dae movimentos legales e no est mai sa fonte de sa veridade
- Leghet su catàlu de prestadores/modèllu ativu, preferit s'isfortzu de ragionamentu bàsciu e aplicat unu lìmite de 90 segundos pro ogni telefonada; mostrat resones cuncìntas de fallimentu
- Gioghe comente a cada parte, annullare, torrare a cumintzare, mantènnere sa notatzione de movimentu, revìtere giogos e salvare finas a 20 giogos in logu in su navigadore
- Referèntzia de s'abertura de is scacs dae su CC0 Lichess Masters Opening Explorer cun 1 s timeout, caching e fallback silent
- Sa roda de su ratzu scrollant sa pàgina in manera normale subra de sa praneta; solu Ctrl/ ⁇ +wheel zooms (75% ⁇ 150%). Xiangqi impreat una praneta de linna e isprites de pitzinnia / ruju incassados

## Comintzu de s'isperimentu

Installada dae npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
S'isvilupu dae sa fonte:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Ischecos: `pnpm typecheck && pnpm test`.

## Requisitos

Pro isvilupare, DeepSeek Harness desktop cun unu modellu configuradu; Node.js e pnpm.

## Notas

- S'IA est impreada solu pro seletzione de movimentos legales e prodùere ispiegatziones de insegnamentu; su cliente si cumpartzit cun sa lista locale de movimentos Legales prima de giogare.
- Sos giogos salvados archivant solu su tipu de giogu, sos movimentos, sa làcana, su resurtadu e s'istampulu de tempus ⁇ sena tzifras o istampaos de is pranetas.

## Licèntzia e creditos

GPL-3.0 o prus a pustis. motores de règulas: chess.js (BSD-2-Clause), elephantops (GPL-3.0-o prus a pustis), @johnmorrisdotca/narabe (MIT); bìdere THIRD-PARTY-NOTICES.md.

---

Pro prus detàllios, iscranes e documentatzione cumpleta, agatare su [Completa Lìtera de su chinesu simplificadu](../../../README.md)

