[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Stjórnarsveitarfélag DSH

Opinn kildilborðsleikur æfingar viðbót fyrir DeepSeek Harness (DSH) sem nær yfir skák, Xiangqi (kínsk skák) og Gomoku. Opnaðu síðubanninn í Board Club til að spila gegn uppfærðum DSH-módelum, afnema, endurbyrja og óska eftir skoðunum á leiknum.

## Líkleikar

- Staðbundin reglur staðfesta hverja hreyfingu og stöðugleika. Gagnvélinn velur aðeins úr löglegum hreyfingum og er aldrei heimild sannleikanum
- Lesir virkan veitara/mönnunarkatalóg, velur lágan rökstörf og beitir 90 sek. af mörkum fyrir hringingu; sýnir samkvæmt ástæðum fyrir mislög
- Leika sem hvor hlið, afnema, endurbyrja, halda hreyfingarmerki, skoða leiki og vista allt að 20 leiki staðbundinn í vafra
- Sjásköpunarviðmið frá CC0 Lichess Masters Opening Explorer með 1s tímalausn, geymslu og þögnu fallback
- Hjól músar hræðir síðu yfir borðið venjulega; aðeins Ctrl/ ⁇ +hjól stækkar (75% ⁇ 150%). Xiangqi notar tréborð og innbyggðar rauð/svarta píkur sprites

## Hraða byrjun

Setja upp frá npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Útbygging frá uppspretta:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Sjónarmið: `pnpm typecheck && pnpm test`.

## Þörf

DeepSeek Harness skrifborð með módel sem er stillt; Node.js og pnpm til þróunar.

## Viðskiptablaði

- AI er aðeins notað til að velja réttar hreyfingar og framleiða kennslu útskýringar; viðskiptavinurinn samsvarar við staðbundna lög-beinlistann áður en hann spilar.
- Sparað leikur geyma aðeins leik tegund, hreyfingar, hlið, niðurstaða og tíma stempla ⁇ engin lyklar eða skyndir á borði.

## Leyfingar og lán

GPL-3.0 eða síðar. Regluvélar: chess.js (BSD-2-Clause), elephanttops (GPL-3.0- eða síðar), @johnmorrisdotca/narabe (MIT); sjá THIRD-PARTY-NOTICES.md.

---

Til að fá nánari upplýsingar, skjáskot og fullri heimildir sjá [Fullur einfaldur kínverski README](../../../README.md)

