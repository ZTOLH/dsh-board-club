[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Stjórnarfélag DSH

Opinn-uppruna borð-leikur æfa viðbót fyrir DeepSeek Harness (DSH) sem nær yfir skák, Xiangqi (Kínverska skák) og Gomoku. Opnaðu Borð Club hliðarlínuna til að spila gegn stilltu DSH módelum, afturkalla, endurræsa og óska eftir leikja endurskoðun.

## Líkleikar

- Staðbundin reglur vél staðfestir hvert hreyfingu og enda ástand; AI velur aðeins frá löglegum færslum og er aldrei uppspretta sannleikans
- Lesur virkan veitanda/módelskjal, kýs lágt rökhugsunarþörf og beitir 90 sekúndum á hvert símtal; sýnir nákvæmar ástæður fyrir bilun
- Spila sem hvorri hlið, afturkalla, endurræsa, halda flytja merkingu, endurskoða leiki og vista allt að 20 leikjum á staðnum í vafranum
- Miða við skákopnun frá CC0 Lichess Masters Opening Explorer með 1 s timeout, geymslu og hljóðlausum fallback
- Músshjólið rennur blaðsíðunni venjulega yfir brettið; aðeins Ctrl / ⁇ + hjól zoomar (75% ⁇ 150%). Xiangqi notar trébretti og innbyggðar rauðar/svartar stykki sprites

## Hraða byrjun

Setja frá npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Þróa frá uppsprettu:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Gæta: `pnpm typecheck && pnpm test`

## Þörf

DeepSeek Harness skrifborð með samstilltu módeli; Node.js og pnpm til þróunar.

## Viðskiptablaði

- AI er eingöngu notuð til að velja löglegar hreyfingar og framleiða kennslu útskýringar; viðskiptavinurinn passar við staðbundinn löglegan hreyfingarlista áður en hann spilar.
- Sparaðir leikir geyma aðeins tegund leiksins, hreyfingar, hlið, niðurstöðu og tímamörk ⁇ engin lyklar eða skyndimyndir.

## Leyfingar og lán

GPL-3.0-eða síðar. Reglumotorar: chess.js (BSD-2-grein), elephantops (GPL-3.0 eða síðar), @johnmorrisdotca/narabe (MIT); sjá THIRD-PARTY-NOTICES.md.

---

Til að fá nánari upplýsingar, skjáskot og fullri heimildir sjá [Fullur einfaldur kínverski README](../../../README.md)

