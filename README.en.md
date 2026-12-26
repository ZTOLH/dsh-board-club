[简体中文](README.md) · **English** · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Board Club

An open-source board-game practice plugin for DeepSeek Harness (DSH) covering Chess, Xiangqi (Chinese chess) and Gomoku. Open the Board Club sidebar to play against configured DSH models, undo, restart and request game reviews.

## Key Features

- Local rules engine validates every move and terminal state; the AI only chooses from legal moves and is never the source of truth
- Reads the active provider/model catalog, prefers the low reasoning effort and applies a 90 s per-call limit; shows concise failure reasons
- Play as either side, undo, restart, keep move notation, review games and save up to 20 games locally in the browser
- Chess opening reference from the CC0 Lichess Masters Opening Explorer with 1 s timeout, caching and silent fallback
- Mouse wheel scrolls the page normally over the board; only Ctrl/⌘+wheel zooms (75%–150%). Xiangqi uses a wood board and embedded red/black piece sprites

## Quick Start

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

## Requirements

DeepSeek Harness desktop with a configured model; Node.js and pnpm for development.

## Notes

- AI is used only to select legal moves and produce teaching explanations; the client matches against the local legal-move list before playing.
- Saved games store only game type, moves, side, result and timestamp — no keys or board snapshots.

## License & Credits

GPL-3.0-or-later. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); see THIRD-PARTY-NOTICES.md.

---

For full details, screenshots and technical notes, see [Full Chinese documentation](README.md)
