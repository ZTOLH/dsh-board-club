[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Na iSoqosoqo ni Veiliutaki ni Matabose e DSH

E dua na plugin ni qito ni baravi-ni-vula me baleta na DeepSeek Harness (DSH) e dau kovuta na Seka, Xiangqi (Saione na Seka) kei na Gomoku. Dolava na bara ni taba ni baravi ni baravi me qito vata kei na modela DSH sa vakarautaki tu, revure, restart ka kerea na railesu ni qito.

## iTuvatuva

- Na ivolanikalou e dau vakadodonutaka na veitosoyaki kece kei na ituvaki ni kena sa oti; e dau digitaka ga na AI na veika e dodonu me caka, qai sega vakadua ni vu mai na dina
- Wilika na ivolatukutuku ni dauvolitaki/modela, taleitaka na sasaga ni vakasama lailai ka vakayagataka e dua na i yalayala ni 90 na sekodi ena veitaratara; vakaraitaka na vuna me kua kina ni yaco na leqa
- Me qito ena dua na yasana, me bokoci, restart, maroroya na move notation, dikeva na qito ka maroroi me 20 na qito ena vanua ni veitarataravi
- Na ivakatakilakila ni dolava na qito mai na CC0 Lichess Masters Opening Explorer ena 1 s timeout, caching kei na cala fallback
- Na qiqi ni mouse e dau veitaratara na tabana ena dela ni teveli; na Ctrl/ ⁇ +wheel zooms ga (75% ⁇ 150%).

## Tekivu totolo

Vakarautaka na npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Me tekivu mai na ivurevure:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Na i vola e volai kina: `pnpm typecheck && pnpm test`.

## Na ka e gadrevi

DeepSeek Harness desktop kei na dua na ivakaraitaki ni vakacuruilavo; Node.js kei pnpm me baleta na veivakatorocaketaki.

## iVakamacala

- E vakayagataki ga na AI me digitaka na veitosoyaki ni lawa kei na kena vakarautaki na ivakamacala ni veivakavulici; e dau veisemati na kasitama kei na lisi ni veitosoyaki ena vanua ni bera ni qito.
- Na qito maroroi e maroroi ga na mataqali qito, toso, yasana, icavacava kei na gauna ni vakabulabulataki ⁇ sega ni dua na ki se board snapshots.

## Laivani & iTaukei

GPL-3.0 se qai muri. Na ivoli ni lawa: chess.js (BSD-2-Clause), elephantops (GPL-3.0-se qai muri), @johnmorrisdotca/narabe (MIT); raica na III-PARTY-NOTICES.md.

---

Me ikuri ni ivakamacala, iyaloyalo kei na ivolatukutuku taucoko, raica na [WASE VAKARUA NI VOSA VAKAIVOLATABU](../../../README.md)

