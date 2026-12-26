[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Dabalataan loltoota fooyya'aa fuula-abboomaaf kan fayyadamu DeepSeek Harness (DSH) akka Chess, Xiangqi (chess Chinese) fi Gomoku. Fuulaa saayidii klubbii boordiif galchuu irratti DSH moodeeloota itti qopheessine, hin taanee, deebinee fi gammoojjiin walgahii gaafatuu

## Fakkii

- Injiinii qormaata naannoof galmeewwan hunda fi haala terminalii hundaa'ee; AIn kan filatu yoo ta'e, akka fuula duraatti
- Kanaafni kan itti gaafatamaa/modeemii hojiirra oolchaa, jaalala fooyya'iinsaa gadii fi fayyadamu 90 s yeroo-gaggeeffamuu; sababoota bu'aan gaggeeffamaa agarsiisa
- Poolee akka fuula tokkootti, hin taanee, deebi'i, galmee itti fufuu gad-qabsiisa, peelii eegga fi peeliii 20 gadii bakka tokkotti dabalataa baraagiraatti qusa
- Fuula cheesicha irraa kan ka'e Lichess Masters Opening Explorer CC0, yeroon itti fufuu 1 s, caching fi falback hin dhagahamne
- Jijjiirama maawaa galmee saalaa irratti akkanumatti dabala; Ctrl/⌘+jijjiirama malee hin zoome (75%–150%). Xiangqi jijjiruu qalloo fi fuula kubbaa/hidha itti fayyadama.

## Bituu Fuulaa

Sa'aa npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Fuula:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Fuula: `pnpm typecheck && pnpm test`.

## Filannoo

Deebii deetaa waliin mo'ellaa itti fayyadamaa; Node.js fi pnpm akka fooyya'u

## Xiqqaa

- AIn kan fayyadamu ta'ee akka socho'uu fi akka barsiisuu qofa; kliiintni ergaa-socho'iinsa naannoof walqabatee booda galchuu eegale.
- Lolawwan galmee keessaa kan akka, socho'insaa, fuula, guutumaa fi yerootti qofa - kiyyaa ykn saffisaa hin jiru.

## Liiziinii fi Bu'aawwan

GPL-3.0- ykn boodaa. Enjiinoota qaamolee: chess.js (BSD-2-Clause), elephantops (GPL- 3. 0- yookiin boodaa), @johnmorrisdotca/narabe (MIT); eega THIRD-PARTY-NOTICES.md

---

Akkasumas, akka fuula duraatti, [README dhaan](../../../README.md)

