[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Giuzgyamz Club

Plugin DSH gyawj giuz: sianggiz, giuz Vahgun caeuq hixngij. 「棋友会」 giz mbinz ndaej doekfag, ndaej caeuq model DSH dwk giuz, dazcawx, sijmoq caeuq camx gavaq.

## Sawfungz

- Gizcawx mbouj ndaej cingq, AI cij sienj giz ndei
- Cawx model gizgvangq, 90 miz gvenq; saed mbouj ndaej cingq
- Model sij gwnz roxneix laj, dazcawx, sijmoq, giuzgeiq, caeuq gizcwnj 20 giuz
- Sianggiz yungh Lichess Masters (CC0); giuz Vahgun miz buenz faenz

## Sijmiz Daegbied

Sawjyauz npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Sawjyauz ginfuenz:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Giemqsaed: `pnpm typecheck && pnpm test`.

## Sawjyauzgiuz

DSH Desktop caeuq model ndei; fawz Node.js caeuq pnpm.

## Cingjgeiz

- AI cij sienj giz ndei caeuq gangj, giz dwk giemq youq mbouj.
- Gizcwnj cij saeuq giuz, gizgvangq, result caeuq ngoenz, mbouj saeuq yinzmingz.

## Cingzsaep caeuq Gunghcienz

GPL-3.0-or-later; chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT).

---

Gyawj haeh saedsaeh, dozsiengz caeuq vwnzsaenq daegbied, yiemq [Vahcuengh Genzcienz README](../../../README.md)

