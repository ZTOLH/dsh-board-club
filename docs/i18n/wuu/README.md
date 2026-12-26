[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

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

再詳細點、截圖搭技術說明，請看 [完整個中文文檔](../../../README.md)

