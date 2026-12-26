[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

A yakazaruka-kodhi bhodhi mutambo tsika plugin kuti DeepSeek Harness (DSH) kufukidza Chess, Xiangqi (Chinese chess) uye Gomoku. Vhura Board Club sidebar kutamba vakagadziriswa DSH mienzaniso, kubvisa, restart uye kukumbira mutambo wongororo.

## Zvinhu

- Injini yemitemo yomunharaunda inosimbisa kufamba kwose uye mamiriro ekupedzisira; AI inongosarudza kubva pane zvemitemo uye haimbove tsime rechokwadi
- Anoverenga actively Provider / muenzaniso katarogu, anofarira shoma kufunga nesimba uye anoshandisa 90s per call muganhu; anoratidza zvakapfupikiswa zvikonzero kukundikana
- Tamba semativi ese, bvisa, tangazve, chengeta kufamba kunyorwa, ongorora mitambo uye chengetedza kusvika pamitambo makumi maviri munzvimbo mu browser
- Chess kuvhura bhuku kubva CC0 Lichess Masters Opening Explorer pamwe 1 s timeout, caching uye akanyarara fallback
- Mouse vhiri rinotenderera peji kazhinji pamusoro pebhodhi; chete Ctrl / ⁇ +vhiri zooms (75% ⁇ 150%). Xiangqi anoshandisa huni bhodhi uye embedded tsvuku / dema chidimbu sprites

## Kutanga Nokukurumidza

Isa kubva npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Gadzira kubva panobva:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
ZVIMBO: `pnpm typecheck && pnpm test`.

## Zvinodikanwa

DeepSeek Harness desktop ine modhi yakagadzirirwa; Node.js uye pnpm yekusimudzira.

## Mashoko

- AI inoshandiswa chete kusarudza matanho epamutemo uye kugadzira tsananguro dzedzidzo; mutengi anoenderana nerondedzero yemitemo yemuno asati atamba.
- Mitambo yakachengetwa inochengetedza chete mhando yemutambo, kufamba, divi, mhedzisiro uye nguva yekunyora ⁇ hapana makiyi kana mapuranga emapurisa.

## Zviremera & Credits

GPL-3.0 kana gare gare. mitemo injini: chess.js (BSD-2-Clause), nzou tops (GPL-3.0-kana gare gare), @johnmorrisdotca/narabe (MIT); ona THIRD-PARTY-NOTICES.md.

---

Kuti uwane mamwe mashoko, screenshots uye zvinyorwa zvizere, ona [Full Simplified Chinese README](../../../README.md)

