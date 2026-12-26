[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · **繁體中文**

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

更多細節、螢幕截圖與完整說明請見 [完整簡體中文文件](README.md)

