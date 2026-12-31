[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# ДШХ-н клуб

А open-source board-game practice plugin for DeepSeek Harness (DSH) covering Chess, Xiangqi (Chinese chess) and Gomoku. Open the Board Club sidebar to play against configured DSH models, undo, restart and request game reviews.

## Хоhн

- Локалн дүрммүдин механика ик зөөр болн терминал бәәдлиг батлна; AI-д зөвхөн зөв зөөрн күцәх кергтә, тегәд эннь хэзээч үнэнн эх сурвалж биш.
- җүжг-бүл:
- җүлн, кеҗәсн, тәвх, хадһллһнә нерд, үздг болн 20-гч тогломтын тускар келж чадна.
- Шахматн үүлдврин тускар келҗ өгсн CC0 Lichess Masters Opening Explorer with 1 s timeout, caching and silent fallback
- Моусн дөңснь нерн бәәдлтәиҗ харһна. Цtrl/⌘+дөгн зүсн (75%–150%) гиҗ тоолгдх. Xiangqi-д модн дөңсн болн һарт/сартн күүлкн дутаг бәәнә.

## Хоhн-хаҗа

Нэмҗллһнә нерв:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Схүлҗ авах:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Цутхлнг `pnpm typecheck && pnpm test`: 100.

## Нууцла

DeepSeek Harness desktop with a configured model; Node.js and pnpm for development (англ)

## Нууц

- AI-н бәәдлд эннь ик оньгдҗ, тер мет келж өгдг тайлбарт: Клиентн наадна болн местн лицензмүдиг харһна.
- Саксн җүжгмүд хадн лишнь җужигн төр, зөөр, тал, дүн болн цагин билг — кедүд гиҗ тасллһна зургуд бәәнә.

## Лицензь

GPL-3.0-or-later. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL- 3. 0- or later), @johnmorrisdotca/narabe (MIT); see THIRD-PARTY-NOTICES.md.

---

Хальмг улсин нерн болҗ, эннь хальмг келн-улсин гермүдин тускар келх. [Бүтэн Хялбаршуулсан Хятад README](../../../README.md)

