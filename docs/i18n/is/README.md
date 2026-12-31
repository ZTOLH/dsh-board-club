[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Stjórnarklúbbur DSH

Opinn uppspretta æfingaviðbót fyrir borðspil fyrir DeepSeek Harness (DSH) sem nær yfir Chess, Xiangqi (kínversk skák) og Gomoku. Opnaðu hliðarstikuna Board Club til að spila á móti stilltum DSH líkönum, afturkalla, endurræsa og biðja um leikdóma.

## Líkleikar

- Staðbundnar reglur vél staðfestir hverja hreyfingu og endastöð; gervigreindin velur aðeins úr löglegum hreyfingum og er aldrei uppspretta sannleikans
- Les virka birgðalistann/fyrirmyndalistann, kýs frekar litla rökhugsun og beitir 90 sekúndum hámarki á símtal; sýnir hnitmiðaðar bilunarástæður
- Spilaðu sem hvoru megin sem er, afturkallaðu, endurræstu, haltu áfram að færa merkingu, skoðaðu leiki og vistaðu allt að 20 leiki á staðnum í vafranum
- Opnunartilvísun í skák frá CC0 Lichess Masters Opnunarkönnuðinum með 1 sek. tímamörkum, skyndiminni og hljóðlausri endurkomu
- Músarhjól flettir síðunni venjulega yfir borðið; aðeins Ctrl/⌘+aðdráttur á hjóli (75%–150%). Xiangqi notar viðarplötu og innbyggða rauða/svarta sprites

## Hraða byrjun

Settu upp frá npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Þróa frá uppruna:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Ávísanir: `pnpm typecheck && pnpm test`.

## Þörf

DeepSeek Harness skrifborð með stilltri gerð; Node.js og pnpm fyrir þróun.

## Viðskiptablaði

- Gervigreind er aðeins notuð til að velja löglegar hreyfingar og framleiða kennsluskýringar; skjólstæðingurinn spilar gegn staðbundnum lagalista áður en hann spilar.
- Vistaðir leikir geyma aðeins leikgerð, hreyfingar, hlið, niðurstöðu og tímastimpil - engir lyklar eða skyndimyndir af borði.

## Leyfingar og lán

GPL-3.0 eða síðar. Regluvélar: chess.js (BSD-2-Clause), elephantops (GPL-3.0-eða síðar), @johnmorrisdotca/narabe (MIT); sjá TILKYNNINGAR ÞRIÐJA aðila.md.

---

Til að fá nánari upplýsingar, skjáskot og fullri heimildir sjá [Fullur einfaldur kínverski README](../../../README.md)

