[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club di u Bordu

Un plugin di pratica apertu pi DeepSeek Harness (DSH) ca copre scacchi, Xiangqi (scacchi cinisi) e Gomoku. Apri la barra laterali Board Club pi jocari contra modelli DSH cunfigurati, annullàri, riavviari è chiàdari rivisioni dû ghjocu.

## Carattiristichi

- U muturi di règuli lucali cunvalida ogni mossa e statu terminali; l'IA scegli sulu tra i mussi ligali è nun hè mai a fonti dâ verità
- Leggi u catalogu attivatu di fornituri/mudeddi, preferisci lu sforzu bassu di raggiunamentu e applica un limiti di 90 s pi chiamata; mostra ragiuni cuncisi d'insuccessu
- Jòcca comu chiù partiti, annulla, ricomincia, mantini la nutazzioni dî muvimenti, rivisita i giochi e salva finu a 20 giochi localmenti ntô navigaturi
- Riferimentu di l'apertura scacchistica da u CC0 Lichess Masters Opening Explorer cu 1 s timeout, caching e fallback silenziosu
- A rotula dû mouse scrolla a pàggina normalmenti supra lu scagnu; sulu Ctrl/⌘+rotula fa u zoom (75% - 150%). Xiangqi usa un scagnu di lignu e spriti cu pezzi russi/niuri.

## Avviu rapidu

Installa da npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Sviluppà da u sorgenti:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Vedi: `pnpm typecheck && pnpm test`.

## Riquisiti

DeepSeek Harness desktop cù un mudellu cunfiguratu; Node.js e pnpm per u sviluppu.

## Note

- L'IA è usata sulu pi scègghiri li muvimenti legali e pruduciri spiegazioni d'insegnamentu; u clientu si cunfrunta cu la lista di muvimentu legali lucali prima di ghjucà.
- Li giochi salvati sarbanu sulu u tipu di partita, i muvimenti, lu latu, u risultatu e l'ora - nisun tastu o scattatura dâ scacchiera.

## Licenza e crediti

GPL-3.0 o cchiù tardu. Motori di règuli: chess.js (BSD-2-Clause), elephantops (GPL-4.0) @johnmorrisdotca/narabe (MIT); vidi THIRD-PARTY-NOTICES.md

---

Pi cchiù dettagghi, screenshots e documentazzioni cumpleta, vidi u situ web di [README Cinisi Simplificatu Completu](../../../README.md)

