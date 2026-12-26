[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Cluib Bhord DSH

Plugin cleachtadh-imreoir bord foinse oscailte le haghaidh DeepSeek Harness (DSH) a chlúdaíonn Chess, Xiangqi (chach Síneach) agus Gomoku. Oscail an barra taobh Club Bord chun imirt i gcoinne modhanna DSH comhsheastaithe, athchúrsáil, aththosaigh agus athbhreithnithe cluiche a iarraidh.

## Features

- Déanann an inneall rialacha áitiúil gach gluaiseacht agus stát críochnaithe a cheadú; ní roghnaíonn an AI ach ó ghluaiseachtaí dlíthiúla agus níl sé riamh mar fhoinse fhírinne
- Léann sé an catálóg gníomhach soláthraí/mhodha, is fearr leis an iarracht réasúnaithe íseal agus feidhmíonn teorainn 90 s in aghaidh na glaonna; léiríonn cúiseanna míbhuntáiste gearr
- Cluich mar aon taobh, athshlánú, athghníomhú, a choinneáil nótaíocht gluaiseachta, athbhreithniú cluichí agus coimeád suas le 20 cluiche go háitiúil sa bhrabhsálaí
- Tuairisc oscailte scach ón CC0 Lichess Masters Opening Explorer le 1 s timeout, caching agus fallback síle
- Scrollaíonn rothair na maoch an leathanach go rialta thar an bhord; ní dhéanann ach Ctrl/ ⁇ +rothar zooms (75% ⁇ 150%). Úsáideann Xiangqi bord adhmaid agus sprites píosa dearg / dubh atá sa bhord

## Tosaíocht Ceart

Install ó npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Forbairt ó fhoinse:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Checks: `pnpm typecheck && pnpm test`.

## Requirements

DeepSeek Harness deascphobal le tsamhail saincheaptha; Node.js agus pnpm do fhorbairt.

## Nótaí

- Ní úsáidtear AI ach chun gluaiseachtaí dlíthiúla a roghnú agus míniúcháin teagaisc a tháirgeadh; coinníonn an cliant leis an liosta áitiúil gluaiseachtaí dlí sula gcluicheann sé.
- Ní stóráiltear cluichí a shábháil ach cineál cluiche, gluaiseachtaí, taobh, toradh agus seampall ama ⁇ gan eochair nó grianghraif bord.

## Ceadúnas & Creidtí

GPL-3.0 nó níos déanaí. Inneachtaí rialaithe: chess.js (BSD-2-Clause), elephanttops (GPL-3.0-nó níos déanaí), @johnmorrisdotca/narabe (MIT); féach THIRD-PARTY-NOTICES.md.

---

Le haghaidh tuilleadh sonraí, grianghraifí scáileán agus doiciméadú iomlán, féach an [Cluiche Aistriúcháin Shínis Simplified README](../../../README.md)

