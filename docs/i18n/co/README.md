[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Un plugin di pratica di ghjocu di tavola open-source per DeepSeek Harness (DSH) chì copre Chess, Xiangqi (scacchi cinese) è Gomoku. Apertura a barra laterale di Board Club per ghjucà contr'à mudelli DSH cunfigurati, annullà, riavvia è dumandà recensioni di ghjocu.

## Carattiristichi

- U mutore di regule lucali valida ogni muvimentu è statu terminal; l'AI sceglie solu da e mosse legali è ùn hè mai a fonte di a verità
- Leghjite u catalogu di u fornitore / mudellu attivu, preferisce u sforzu di ragiunamentu bassu è applica un limitu di 90 s per chjama; mostra ragioni di fallimentu concisu
- Ghjucate cum'è ogni latu, annullate, riavviate, mantene a notazione di muvimentu, rivedete i ghjochi è salvate finu à 20 ghjochi in u locu in u navigatore.
- Riferimentu di apertura di scacchi da CC0 Lichess Masters Opening Explorer cù timeout di 1 s, caching è fallback silenziosu
- A rota di u mouse scorre a pagina normalmente sopra u bordu; solu Ctrl/⌘+rota zooms (75%–150%). Xiangqi usa una tavola di legnu è sprites pezzi rossi / neri incrustati

## Avviu rapidu

Installa da npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Sviluppà da a fonte:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Cuntrolli: `pnpm typecheck && pnpm test`.

## Riquisiti

DeepSeek Harness desktop cù un mudellu cunfiguratu; Node.js è pnpm per u sviluppu.

## Note

- L'AI hè aduprata solu per selezziunà movimenti legali è pruduce spiegazioni d'insignamentu; u cliente scontri contr'à a lista lucale-muvimenti legale prima di ghjucà.
- I ghjochi salvati guardanu solu u tipu di ghjocu, i movimenti, u latu, u risultatu è u timestamp - senza chjave o snapshots di bordu.

## Licenza e crediti

GPL-3.0 o più tardi. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); vede THIRDS-PARTY-NOTICES.md.

---

Pi cchiù dettagghi, screenshots e documentazzioni cumpleta, vidi u situ web di [README Cinisi Simplificatu Completu](../../../README.md)

