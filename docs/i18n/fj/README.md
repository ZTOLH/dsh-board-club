[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Na DSH Board Club

E dua na plugin ni vakatovotovo me baleta na qito ena mataveilawa ni DeepSeek Harness (DSH) e kovuta tiko na Chess, Xiangqi (chess vaka-Jaina) kei na Gomoku. Dolava na baravi ni mataveilawa me qito vata kei na ivakaraitaki ni DSH, undo, restart and request game reviews.

## iTuvatuva

- Na misini ni lawa ni vanua e vakadeitaka na toso yadua kei na ituvaki ni itinitini; na AI e digitaka ga mai na veilakoyaki vakalawa ka sega vakadua ni ivurevure ni dina
- Wilika na katokatoni ni dauveivakarautaki/ivakadewa bulabula, digitaka na sasaga lailai ni vakasama kei na kena vakayagataki e dua na iyalayala ni 90 s ena veikacivi yadua; vakaraitaka vakalekaleka na vuna ni druka
- Qito me vaka e dua na yasana, undo, restart, maroroya na notation ni toso, railesuva na qito ka maroroya cake ki na 20 na qito ena nomu barausa
- Na ivakamacala ni dolava na chess mai na CC0 Lichess Masters Opening Explorer vata kei na 1 s timeout, caching kei na malumu fallback
- Na qiqi ni mouse e sikova na draunipepa ena kena ivakarau taucoko; Ctrl/ ⁇ +qiqi ga na zooms (75% ⁇ 150%). Xiangqi vakayagataka e dua na papa kau kei na vakacurumi damudamu/kula tiki sprites

## Tekivu totolo

Vakacuruma mai na npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Yavutaki mai na:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Veitarogi: `pnpm typecheck && pnpm test`.

## Na ka e gadrevi

DeepSeek Harness desktop vata kei na dua na ivakaraitaki ni configured; Node.js kei na pnpm me baleta na veivakatorocaketaki.

## iVakamacala

- E dau vakayagataki ga na AI me digidigi kina na veiveisau vakalawa ka vakarautaka na ivakamacala ni veivakavulici; e veisemati na kasitama kei na lisi ni veitosoyaki vakalawa ni bera ni qito.
- Na qito maroroi maroroya walega na mataqali qito, toso, yasana, icavacava kei na gauna ⁇ sega ni dua na idola se mataveilawa.

## Laivani & iTaukei

GPL-3.0-se bera mai. na lawa ni idini: chess.js (BSD-2-Clause), elephantops (GPL-3.0 se bera mai), @johnmorrisdotca/narabe (MIT); raica na THIRD-PARTY-NOTICES.md.

---

Me ikuri ni ivakamacala, iyaloyalo kei na ivolatukutuku taucoko, raica na [WASE VAKARUA NI VOSA VAKAIVOLATABU](../../../README.md)

