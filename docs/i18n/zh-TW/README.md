[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH 棋友會

面向 DeepSeek Harness（DSH）的開源棋類學習外掛，包含國際象棋、中國象棋與五子棋。側欄「棋友会」入口開啟練習面板，可與 DSH 已配置模型對弈、悔棋、重開並請求逐局覆盤。

## 核心功能

- 本地規則引擎驗證每一步與終局；AI 只能從當前合法著法中選擇，輸出不作為規則真值
- 讀取已啟用 provider 與模型，走子/覆盤請求低推理檔位並設 90 秒呼叫上限；失敗時顯示簡短原因
- 支援模型先手/後手、悔棋、重新開局、棋譜記錄、覆盤，以及本機瀏覽器存檔（最多 20 局）
- 國際象棋開局庫參考來自 CC0 的 Lichess Masters Opening Explorer，帶超時與快取，失敗靜默回退
- 棋盤滾輪正常滾動頁面，僅 Ctrl/⌘+滾輪縮放（75%–150%）；中國象棋使用木紋棋盤與紅黑棋子貼圖

## 快速開始

npm 安裝：
```sh
dsh plugin --profile desktop add dsh-board-club
```
從原始碼開發：
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
測試：`pnpm typecheck && pnpm test`。

## 系統需求

已安裝 DeepSeek Harness（DSH）桌面端及可用模型；開發需 Node.js 與 pnpm。

## 注意事項

- AI 僅用於選取合法著法和生成教學說明；客戶端精確匹配本地合法著法表後才落子。
- 存檔僅包含棋種、棋譜、執棋方、結果與時間，不儲存金鑰或棋盤快照。

## 授權與致謝

GPL-3.0-or-later；規則引擎依賴 chess.js（BSD-2-Clause）、elephantops（GPL-3.0-or-later）、@johnmorrisdotca/narabe（MIT），詳見 THIRD-PARTY-NOTICES.md。

---

更多細節、螢幕截圖與完整說明請見 [完整簡體中文文件](../../../README.md)

