[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

E dua na plugin ni vakatovotovo ni qito-tabaivola dola tu me baleta na DeepSeek Harness (DSH) e kovuta na Chess, Xiangqi (chess vaka-Jaina) kei Gomoku. Dolava na mataveilawa ni kalavo ni mataveilawa me qito ena kena ivakarau na ivakaraitaki DSH, undo, restart and request game reviews.

## iTuvatuva

- Na idini ni lawa e na vanua e vakadeitaka na toso yadua kei na ituvaki ni icavacava; na AI e digitaka ga mai na veisele vakalawa ka sega vakadua ni ivurevure ni dina
- Wilika na kabani ni veiqaravi/ivoli, e taleitaka me lailai na sasaga ni vakasama ka vakayagataka e dua na 90 s dua na veikacivi; vakaraitaka vakalekaleka na vuna ni druka
- Qito me vaka na yasana ruarua, undo, restart, maroroya na notation ni toso, railesuva na qito ka maroroya ki na 20 na qito ena nomu barausa
- Na ivakamacala ni dolava na chess mai na CC0 Lichess Masters Opening Explorer vata kei na 1 s timeout, caching kei na malumu ni fallback
- Na qiqi ni mouse e dau sikova na tabana ena kena ivakarau taucoko; Ctrl/ ⁇ +qele ga e zooms (75% ⁇ 150%). Xiangqi vakayagataka e dua na papa kau kei na vakacurumi damudamu/kula tiki sprites

## Tekivu totolo

Vakacuruma mai na npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Vakayagataka na ivurevure:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Vakamuria: `pnpm typecheck && pnpm test`.

## Na ka e gadrevi

DeepSeek Harness desktop vata kei na dua na ivakaraitaki ni configured; Node.js kei na pnpm me baleta na veivakatorocaketaki.

## iVakamacala

- E vakayagataki ga na AI me digitaka na veiveisau vakalawa ka vakarautaka na ivakamacala ni veivakavulici; e veisemati na kasitama kei na lisi ni veitosoyaki vakalawa ena vanua ni bera ni qito.
- Na qito maroroi maroroya ga na mataqali qito, toso, yasana, icavacava kei na gauna ⁇ sega ni dua na idola se mataveilawa.

## Laivani & iTaukei

GPL-3.0-se-ena gauna e muri. na lawa ni idini: chess.js (BSD-2-Clause), elephantops (GPL-3.0 se-ena gauna), @johnmorrisdotca/narabe (MIT); raica na THIRD-PARTY-NOTICES.md.

---

Me ikuri ni ivakamacala, iyaloyalo kei na ivolatukutuku taucoko, raica na [WASE VAKARUA NI VOSA VAKAIVOLATABU](../../../README.md)

