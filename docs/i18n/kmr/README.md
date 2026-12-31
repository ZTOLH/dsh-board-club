[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Plugin-a pratîkê ya lîstikên lîstika vekirî ya ji bo DeepSeek Harness (DSH) ku li ser Chess, Xiangqi (Chess Chinese) û Gomoku.

## Taybetî

- Motora rêzikên herêmî her tevger û rewşa termînal erê dike; AI tenê ji tevgerên qanûnî hilbijêre û tu carî çavkaniya rastiyê nîne
- Read catalog provider / model çalak, preferred hêza reasoning kêm û bi kar tîne 90 s per call limit; nîşan dide sedema têkçûnê kurt
- Play wek her aliyekî, paşve bikşîne, ji nû ve dest pê bike, biparêze notation move, lîstikên review û heta 20 lîstikê de herêmî li browser save
- Referansa vekirina şahî ya ji CC0 Lichess Masters Opening Explorer bi 1 s timeout, caching û paşguhkirina bêdeng
- Wheel mouse rûpelê bi awayekî asayî li ser tabloyê digire; tenê Ctrl / + zoomên wheel (75% 150%). Xiangqi tabloyek dar û sprites parçeyên sor / reş ên têkel bikar tîne

## Destpêkirina Zû

Ji npm saz bike:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ji çavkaniyê ve pêşve bibin:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kontrol: `pnpm typecheck && pnpm test`.

## Pêdiviyên

Desktopê DeepSeek Harness bi modela konfigûrkirî; Node.js û pnpm ji bo pêşveçûnê.

## Notên

- AI tenê ji bo hilbijartina tevgerên qanûnî û hilberîna şîroveyên perwerdeyê tê bikar anîn; muwekîl berî lîstikê li dijî lîsteya tevgera qanûnî ya herêmî digire.
- Lîstikên hatine tomarkirin tenê celeb lîstik, tevger, alî, encam û mohra demjimêrê diparêzin - bêyî kilît an dîmenên panelê.

## License & Credits

GPL-3.0-an paşî. Motoran rêzê: chess.js (BSD-2-Clause), elephantops (GPL-3.0 an paşî), @johnmorrisdotca/narabe (MIT); bibînin THIRD-PARTY-NOTICES.md.

---

Ji bo hûrgilîyên bêhtir, screenshots û belgeyên temam, li ser [README Çînî ya Bi Serûbî](../../../README.md)

