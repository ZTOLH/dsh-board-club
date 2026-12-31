[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club Boird DSH

Breiseán cleachtais foinse oscailte cluiche boird do DeepSeek Harness (DSH) a chlúdaíonn Ficheall, Xiangqi (ficheall na Síne) agus Gomoku. Oscail barra taobh Chlub an Bhoird chun imirt i gcoinne samhlacha cumraithe DSH, cealaigh, atosú agus iarr léirmheasanna ar chluichí.

## Features

- Déanann inneall rialacha áitiúla gach gluaiseacht agus staid chríochfoirt a bhailíochtú; ní roghnaíonn an AI ach ó ghluaiseachtaí dlíthiúla agus ní foinse na fírinne é riamh
- Léann an soláthraí gníomhach/catalóg samhlacha, is fearr leis an iarracht réasúnaíochta íseal agus cuireann sé teorainn 90 s in aghaidh an ghlao i bhfeidhm; Léiríonn cúiseanna teip gonta
- Seinn mar cheachtar taobh, cealaigh, atosú, coinnigh nodaireacht bhog, athbhreithnigh cluichí agus sábháil suas le 20 cluiche go háitiúil sa bhrabhsálaí
- Tagairt oscailt fichille ón Taiscéalaí Oscailte Máistreachta Lichess CC0 le teorainn ama 1 s, taisce agus cúl-aischur ciúin
- Scrollaíonn roth na luiche an leathanach thar an gclár de ghnáth; súmáil rotha Ctrl/⌘+ amháin (75%–150%). Úsáideann Xiangqi bord adhmaid agus sprites píosa dearg/dubh leabaithe

## Tosaíocht Ceart

Suiteáil ó npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Forbair ón bhfoinse:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Seiceálacha: `pnpm typecheck && pnpm test`.

## Requirements

Deasc DeepSeek Harness le múnla cumraithe; Node.js agus pnpm le haghaidh forbartha.

## Nótaí

- Ní úsáidtear AI ach chun gluaiseachtaí dlíthiúla a roghnú agus chun mínithe teagaisc a tháirgeadh; meaitseálann an cliant leis an liosta bogadh dlíthiúil áitiúil roimh imirt.
- Ní stórálann cluichí sábháilte ach cineál cluiche, bogann, taobh, toradh agus stampa ama - gan aon eochracha ná pictiúir cláir.

## Ceadúnas & Creidtí

GPL-3.0-nó-níos déanaí. Innill riail: chess.js (BSD-2-Clause), elephantops (GPL-3.0-nó-níos déanaí), @johnmorrisdotca/narabe (MIT); féach TRÍÚ PÁIRTITHE-FÓGRAÍ.md.

---

Le haghaidh tuilleadh sonraí, grianghraifí scáileán agus doiciméadú iomlán, féach an [Cluiche Aistriúcháin Shínis Simplified README](../../../README.md)

