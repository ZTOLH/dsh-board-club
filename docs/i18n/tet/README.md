[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Plugin jogu-tabulu open source ba DeepSeek Harness (DSH) ne'ebé kobre xadrez, Xiangqi (xadrez Chinês) no Gomoku. Abre barra lateral Board Club atu joga hasoru modelu DSH konfiguradu, desfaze, reinisia no husu revizaun jogu nian.

## Karakterístika

- Motor regra lokal valida hotu-hotu jogu no estado terminal; AI soe husi jogadór legal sira deit no la'ós fonte ba verdade
- Lê katalogu provedor/modelo ativu, prefere esforsu razaun ki'ik no aplika 90 s por-chamada limita; hatudu razaun fraku koncisa
- Joga hanesan parte ida, desfa'e, re-inisia, mantein notasaun jogu nian, haree fila fali partida no salva to'o 20 partida lokál iha navegadór
- Referénsia abertura xadrez husi CC0 Lichess Masters Opening Explorer ho 1 s timeout, caching no fallback silensiu
- Roda mouse rolamentu normal iha tabela; de'it Ctrl/⌘+roda mak zoom (75%–150%). Xiangqi uza tabela madeis no sprites pedaçus metan/neon-matan ne'ebé enkoraja

## Inísiu Rápidu

Instala husi npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Desenvolve husi fonte:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Verifikasaun Emprezarial: `pnpm typecheck && pnpm test`.

## Requirements

DeepSeek Harness desktop ho modelu konfiguradu; Node.js no pnpm ba dezenvolvimentu.

## Nota

- AI uza de'it atu selesiona jogu legal no produs esplikasaun ensinu; kliente kompara ho lista jogadór lokal antes joga.
- Jogu sira ne'ebé salva sei la guarda tan tipo jogu, movimentu, parte, rezultadu no marka tempu — la iha tekles ka instantáneus tabuleiru.

## Lisensiamentu & Kreditu

GPL-3.0-ka liu tan. Motores regras: chess.js (BSD-2-Clause), elephantops (GPL- 3. 0- ka liu tan), @johnmorrisdotca/narabe (MIT); haree THIRD-PARTY-NOTICES.md

---

Para hetan de'it detalhes, screenshots no documentasaun kompletu, hare [Full Simplified Chinese README](../../../README.md)

