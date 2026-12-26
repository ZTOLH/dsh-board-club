[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · **吳語** · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Board Club — 棋类俱乐部

拨 DeepSeek Harness（DSH）用个开源棋类练习插件：国际象棋、中国象棋搭五子棋。开 Board Club 侧栏，就可以同配好个 DSH 模型对弈、悔棋、重新开局，再请伊复盘。

## 主要特點

- 本地规则引擎校验每一步搭终局；AI 只勒合法着法里向选，勿是最终权威
- 读现用个提供者／模型清单，优先低 reasoning effort，每记调用限 90 秒；失败原因讲得简短
- 两边都可以下、悔棋、重开、留棋谱、复盘，勒浏览器本地顶多存 20 局
- 从 CC0 Lichess Masters Opening Explorer 拿国际象棋开局参考，1 秒超时、缓存搭静默兜底
- 鼠标滚轮勒棋盘上照常翻页；只有 Ctrl/⌘+滚轮才缩放（75%–150%）。中国象棋用木棋盘搭内嵌红黑棋子

## 快點開始

从 npm 装：
```sh
dsh plugin --profile desktop add dsh-board-club
```
从源程序开发：
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
检查：`pnpm typecheck && pnpm test`。

## 系統要求

配好模型个 DeepSeek Harness 桌面版；开发要 Node.js 搭 pnpm。

## 當心點

- AI 只用来选合法着法搭讲教学道理；客户端落子前会先同本地合法着法清单对过。
- 存下来个棋局只有棋类、着法、哪边、结果搭时间标记——呒密钥，也呒棋盘快照。

## 授權搭致謝

GPL-3.0-or-later。规则引擎：chess.js（BSD-2-Clause）、elephantops（GPL-3.0-or-later）、@johnmorrisdotca/narabe（MIT）；看 THIRD-PARTY-NOTICES.md。

---

再詳細點、截圖搭技術說明，請看 [完整個中文文檔](README.md)

