[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Kluba Komîteya DSH

A plugin-servekirî board-game pratîk ji bo DeepSeek Harness (DSH) ku dihewîne Chess, Xiangqi (Chess Chinese) û Gomoku. vekirina Board Club barê aliyê ji bo lîstina li dijî modela DSH konfîgûr, betal, restart û daxwaza serûbîrên game.

## Taybetî

- Motorê rêgezên herêmî her tevger û dewleta terminal bipejirîne; AI tenê ji tevgerên yasayî hilbijêre û tu carî çavkaniya rastiyê nabe
- Xwendina kataloga karmend/modela çalak, bi pêşkêşkirina hewldana kêm ya ragihiştinê û bikaranîna sînoreke 90s ji bo her bangê; nîşan dide sedemên têkçûnê
- Play wek her du aliyan, betal bike, ji nû ve dest pê bike, note move biparêze, review games û xilas heta 20 lîstikên li herêmî di browser
- Referansê vekirina şahes ji CC0 Lichess Masters Opening Explorer bi 1 s timeout, cache û fallback bêdeng
- Girê Mouse rûpel bi awayekî normal li ser board scrolls; tenê Ctrl / ⁇ +girê zooms (75% ⁇ 150%). Xiangqi bikaranîna board dar û bêkûçî pirskî sor / reş spirt

## Destpêkirina Zû

Ji npm saz bike:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ji çavkaniyê ve pêşxistin:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Çek: `pnpm typecheck && pnpm test`.

## Pêdiviyên

DeepSeek Harness desktop bi modelê konfîgûr; Node.js û pnpm ji bo pêşketinê.

## Notên

- AI tenê ji bo hilbijartina tevgerên yasayî û hilberîna şîroveyên perwerdeyê tê bikaranîn; mişterî berî lîstikê li dijî lîsteya tevgera yasayî ya herêmî dihevdigere.
- Lîstikên xilas tenê type game, tevger, aliyê, encam û timestamp ⁇ tu key an board snapshots.

## License & Credits

GPL-3.0-an an paştir. motorên rêzê: chess.js (BSD-2-Clause), elephantops (GPL-3.0 -an paştir), @johnmorrisdotca/narabe (MIT); dibînin THIRD-PARTY-NOTICES.md.

---

Ji bo hûrgilîyên bêhtir, screenshots û belgeyên temam, li ser [README Çînî ya Bi Serûbî](../../../README.md)

