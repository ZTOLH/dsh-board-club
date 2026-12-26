[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · **粵語** · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Board Club — 棋藝會

畀 DeepSeek Harness（DSH）用嘅開源棋類練習外掛：國際象棋、中國象棋同五子棋。開 Board Club 側欄就可以同設定好嘅 DSH 模型對弈、悔棋、重新開始同要求覆盤。

## 主要特色

- 本機規則引擎驗證每一步同終局；AI 只係由合法著法入面揀，唔係最終權威
- 讀取現用提供者／模型清單，優先較低 reasoning effort，每次呼叫限 90 s；顯示簡短失敗原因
- 可以執先執後、悔棋、重開、保留棋譜、覆盤，並喺瀏覽器本機存最多 20 局
- 由 CC0 Lichess Masters Opening Explorer 提供國際象棋開局參考，1 s 超時、快取同靜默後備
- 鼠標滾輪喺棋盤上正常捲頁；只有 Ctrl/⌘+滾輪先縮放（75%–150%）。中國象棋用木紋棋盤同內嵌紅黑棋子

## 快速開始

由 npm 安裝：
```sh
dsh plugin --profile desktop add dsh-board-club
```
由原始碼開發：
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
檢查：`pnpm typecheck && pnpm test`。

## 系統要求

已設定模型嘅 DeepSeek Harness 桌面版；開發需要 Node.js 同 pnpm。

## 注意事項

- AI 只係用来揀合法著法同俾教學講解；客戶端落子前會先同本機合法著法清單核對。
- 存低嘅棋局只包棋類、著法、執邊、結果同時間戳——冇密鑰，亦冇棋盤快照。

## 授權同致謝

GPL-3.0-or-later。規則引擎：chess.js（BSD-2-Clause）、elephantops（GPL-3.0-or-later）、@johnmorrisdotca/narabe（MIT）；見 THIRD-PARTY-NOTICES.md。

---

更多詳情、截圖同技術說明，請睇 [完整中文文件](README.md)

