[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · **日本語** · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH 棋友会（ボードゲームクラブ）

DeepSeek Harness（DSH）向けのオープンソース棋類学習プラグインで、チェス・象棋（中国チェス）・五目並べに対応します。サイドバーから DSH 設定済みモデルと対局、着手取り消し、再開、棋譜レビューが行えます。

## 主な機能

- ローカルルールエンジンが全手と終局を検証。AI は合法手からのみ選択し、ルールの真実ではありません
- 有効な provider/モデル一覧を読み取り、低い推論等級を優先、1呼び出し90秒上限、失敗時は簡潔な理由を表示
- 先手/後手、待った、再開、棋譜記録、対局レビュー、ブラウザ内ローカル保存（最大20局）
- チェスのオープニング参考は CC0 の Lichess Masters Opening Explorer（1秒タイムアウト・キャッシュ・失敗時は黙ってフォールバック）
- 盤上のホイールは通常スクロール、Ctrl/⌘+ホイールのみ拡大縮小（75%–150%）。象棋は木目盤と埋め込み駒画像

## クイックスタート

npm インストール:
```sh
dsh plugin --profile desktop add dsh-board-club
```
ソースから開発:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<クローンの絶対パス>"
```
チェック: `pnpm typecheck && pnpm test`。

## 動作環境

モデル設定済みの DeepSeek Harness デスクトップ版。開発には Node.js と pnpm。

## 注意事項

- AI は合法手の選択と解説生成のみに使用し、クライアントがローカルの合法手一覧と一致した場合だけ着手します。
- 保存内容は棋種・棋譜・手番・結果・時刻のみで、鍵や盤面スナップショットは保存しません。

## ライセンス・クレジット

GPL-3.0-or-later。ルールエンジン: chess.js(BSD-2-Clause), elephantops(GPL-3.0-or-later), @johnmorrisdotca/narabe(MIT)。詳細は THIRD-PARTY-NOTICES.md。

---

詳細・スクリーンショット・技術情報は [完全な中国語ドキュメント](../../../README.md)
