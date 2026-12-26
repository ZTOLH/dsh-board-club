[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · **Nigerian Pidgin** · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Board Club — Board Game Practice Plugin

One open-source board-game practice plugin for DeepSeek Harness (DSH) wey cover Chess, Xiangqi (Chinese chess) and Gomoku. Open di Board Club sidebar to play di DSH model wey you set, undo, restart and ask am to review di game.

## Di Main Thing Dem

- Local rules engine dey check every move and final state; AI only dey choose from legal moves and e no be di source of truth
- E dey read di active provider/model list, e dey prefer low reasoning effort and put 90 s limit per call; e dey show short reason when something fail
- Play any side, undo, restart, keep move notation, review games and save up to 20 games locally for your browser
- Chess opening reference from CC0 Lichess Masters Opening Explorer with 1 s timeout, caching and silent fallback
- Mouse wheel over di board dey scroll di page normally; only Ctrl/⌘+wheel dey zoom (75%–150%). Xiangqi get wood board and red/black piece sprites inside

## How to Start Am Quick

Install from npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Develop from source:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Checks: `pnpm typecheck && pnpm test`.

## Wetin You Need

DeepSeek Harness desktop with one model wey don set; Node.js and pnpm for development.

## Take Note

- AI only dey help choose legal move and give teaching explanation; di client dey match against local legal-move list before e play am.
- Saved games only get game type, moves, side, result and timestamp — no keys or board snapshots.

## License & Credit

GPL-3.0-or-later. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); check THIRD-PARTY-NOTICES.md.

---

For all di details, screenshots and technical notes, check [Full Chinese Doc](README.md)

