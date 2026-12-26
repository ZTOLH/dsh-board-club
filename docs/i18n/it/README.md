[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · **Italiano** · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club — circolo di giochi da tavolo

Plugin open source per DeepSeek Harness (DSH) con scacchi, xiangqi (scacchi cinesi) e gomoku. Dalla barra laterale puoi giocare contro i modelli configurati in DSH, annullare, ricominciare e chiedere l'analisi della partita.

## Funzionalità principali

- Motore di regole locale valida ogni mossa e la fine della partita; l'IA sceglie solo tra mosse legali
- Legge provider e modello attivi, preferisce un livello di ragionamento basso, limite di 90 s per chiamata e mostra la causa dell'errore
- Scegliere il lato, annullare, ricominciare, registrare le mosse, rivedere la partita e salvarne fino a 20 nel browser
- Riferimento aperture scacchi da Lichess Masters Opening Explorer (CC0) con timeout 1 s, cache e fallback silenzioso
- La rotella sulla scacchiera scorre la pagina; solo Ctrl/⌘+rotella modifica lo zoom (75%–150%). Xiangqi con tavola in legno e pezzi integrati

## Avvio rapido

Installazione npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Sviluppo dal sorgente:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<percorso assoluto del clone>"
```
Verifiche: `pnpm typecheck && pnpm test`.

## Requisiti

DeepSeek Harness Desktop con un modello configurato; Node.js e pnpm per lo sviluppo.

## Note

- L'IA serve solo a scegliere mosse legali e generare spiegazioni; il client esegue la mossa solo dopo corrispondenza esatta con l'elenco locale.
- I salvataggi contengono solo tipo di gioco, mosse, lato, risultato e data — nessuna chiave né istantanea della scacchiera.

## Licenza e crediti

GPL-3.0-or-later. Motori: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); vedi THIRD-PARTY-NOTICES.md.

---

Per dettagli completi, screenshot e note tecniche, consultare [Documentazione completa in cinese](../../../README.md)
