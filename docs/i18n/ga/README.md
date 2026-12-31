[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club Bord DSH

Plugin cleachtais cluiche boird foinse oscailte do DeepSeek Harness (DSH) a chlúdaíonn Chess, Xiangqi (chess na Síne) agus Gomoku. Oscail an barra taobh Club Boird chun imirt i gcoinne samhlacha DSH chumraithe, undo, atosaigh agus athbhreithnithe cluiche a iarraidh.

## Features

- Deimhníonn inneall rialacha áitiúla gach gluaiseacht agus staid chríochnaitheach; roghnaíonn an AI ach ó ghluaiseachtaí dlíthiúla agus ní foinse fírinne é riamh
- Léann sé an catalóg gníomhach soláthraí/múnla, is fearr leis an iarracht réasúnaithe íseal agus cuireann sé teorainn 90 soicind in aghaidh an ghlao i bhfeidhm; léiríonn cúiseanna teip chuimsitheacha
- Seinn mar aon taobh, undo, atosaigh, a choinneáil ar an notation bogadh, athbhreithniú cluichí agus a shábháil suas le 20 cluichí go háitiúil sa bhrabhsálaí
- Tuairisc oscailte sa cheim ó CC0 Lichess Masters Opening Explorer le 1 s am amach, caching agus fallback ciúin
- Scrollaíonn roth na luch an leathanach de ghnáth thar an mbord; ní dhéanann ach Ctrl / ⁇ + róda zooma (75% ⁇ 150%). Úsáideann Xiangqi bord adhmaid agus sprites píosa dearg / dubh leabaithe

## Tosaíocht Ceart

Suiteáil ó npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Forbairt ó fhoinse:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Seiceálacha: `pnpm typecheck && pnpm test`.

## Requirements

DeepSeek Harness deisce le samhail chumraithe; Node.js agus pnpm le haghaidh forbartha.

## Nótaí

- Ní úsáidtear AI ach chun gluaiseachtaí dlíthiúla a roghnú agus míniúcháin teagaisc a tháirgeadh; comhoiriúnaíonn an cliant i gcoinne an liosta gluaiseachta dlíthiúil áitiúil sula dtéann sé ag imirt.
- Ní stórálann cluichí a shábháil ach cineál cluiche, gluaiseachtaí, taobh, toradh agus stampa ama ⁇ gan eochair ná snapshots boird.

## Ceadúnas & Creidtí

GPL-3.0-nó níos déanaí. Innill rialacha: chess.js (BSD-2-Clausle), elephantops (GPL-3.0 nó níos déanaí), @johnmorrisdotca/narabe (MIT); féach THIRD-PARTY-NOTICES.md.

---

Le haghaidh tuilleadh sonraí, grianghraifí scáileán agus doiciméadú iomlán, féach an [Cluiche Aistriúcháin Shínis Simplified README](../../../README.md)

