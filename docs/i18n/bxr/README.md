[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# ДХБ-эй сайт

Open source board-game practice plugin for DeepSeek Harness (DSH) covering Chess, Xiangqi (Chinese chess) and Gomoku. Хаажа Board Club sidebar тоглохо гэжэ DSH хэмжүүрүүдтэй наадаха, буусалха, дахин эхилхэ ба тоглоомой шүүмжэлэгшэдтэ хандаха.

## Түнхэнэй

- Локална хуулиин горимын түлэб баталгаажуулдаг алхам бүхэн болон терминал байдал; AI-гайн сонголтууд хуулбараар хэгдэжэ, үнэнэй эхе болохогүй.
- абажа уншана идэвхитэй хангагшадай/модель каталог, орёохоной логикын оролдолго һайшаана ба 90 с-ай дуудалгын хэмжээн хэрэглэнэ; харуулна ондоо шалтгаанууд
- Эгээл хоёр талаар наада, болилгогоо эхилхэ, дахин эхилээд, алхамнуудынь тэмдэглэгдэхэ, тоглоомнуудыг үзөөд, 20 болотороо хадгалжа абаха.
- Шахматые открытие от CC0 Lichess Masters Opening Explorer с 1 s timeout, caching и тихое восстановление
- Шуурхай үүлтэр хуудаһанынь дүрбэн талаһаань харуулна; Ctrl/⌘+үлтэрhэн үүлтэрэй ашаар (75%-150%) томорхо. Xiangqi модоной табли болон ороһон шарай/халта буузанууд дээрэ хүдэлнэ

## Шэнэхээн

НПМ-һаа заһабарилха:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Эхи сурвалжаһаа заһабарилха:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Тиимэ: `pnpm typecheck && pnpm test` 0-1.

## Бүтэгдэл

DeepSeek Harness desktop configurable model; Node.js and pnpm for development (англ.)

## Номууд

- AI-ни хуулиин алхамыг һайхахын тулада болон зааварчилгаа үгэхэ зорилгоор хэрэглэгддэг; клиентын харилсаан уласхоорондын хуульай алхамнуудай жагсаалтатай, наадаһанһаа урда.
- Сэгсэһэн нааданууд саг соогоо, гүйлгээ, тала, дүн болон үеын тэмдэгтэ бэшэ хадгална — түлбэринүүд гү, али таблигай зурагууд үгы.

## Лиценз ба шагналнууд

GPL-3.0-or-later. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL- 3. 0- or later), @johnmorrisdotca/narabe (MIT); үзээрэй THIRD-PARTY-NOTICES.md

---

Тоон баримтанууд, зурагууд болон бусад дэлгэрэнгы мэдээнүүдые харахада, үзэхэ хэрэгтэй [Түнхэн уянгаталан бэшэһэн хятад README](../../../README.md)

