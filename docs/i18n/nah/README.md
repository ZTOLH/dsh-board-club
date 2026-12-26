[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Tlaōlli Klub

DeepSeek Harness (DSH) tlapōhuiliztli tlaōlli mācehuiliztli source tlāzquiliztli: chess, Chīnamēca chess auh gomoku. Sidebar 「棋友会」 xictlāmaztlāli, tlamācehuiliztli panel tzintliztli, model tlātōlli tlālticpac tlapēhua, undo, occepa tlapēhua auh tlamatiliztli tlatlāculhuī.

## Tlālācictlōz

- Local engine mochi tlapatlāliztli auh tlamocuitlahuī; AI only tlālticpac tlāliztli tlapēhua
- Active provider/model tlāpōhua, tlālācictlōz tlahtlāz auh 90 segundos tlapīpitzaliztli; tlācopa tlāhtōlli tlamahzōtlāli
- AI achtoba tlahtlapcopa, undo, reset, notation, analysis auh local archive (20 tlaōlli ixquichca)
- Lichess Masters (CC0) chess tlapēhualiztli tlālācameliztli, timeout auh cache
- Mouse wheel tlapōhuiliztli tlapatlāli; only Ctrl/⌘+wheel tlapīpitzaliztli / tlapīpitzaliztli (75%–150%); Chīnamēca chess cuahuitl tlaōlli

## Tlapēhualiztli Tlahuīc

npm tlālticpac tlatlāliztli:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Source tlapōhuiliztli tlamachiliztli:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Tlachīcahuiliztli: `pnpm typecheck && pnpm test`.

## Tlanēquiliztli

DeepSeek Harness Desktop + model; source tlamachiliztli Node.js auh pnpm.

## Tlālācictlāliztli

- AI only tlālticpac tlapatlāliztli tlapēhua auh tlamahzōtlāli; client local list tlālticpac tlatlāzquiliztli.
- Archive only type, tlapatlāliztli, side, result auh tlācatlāliztli; ayac claves ba board tlapictli.

## Tlācēliliztli auh Tlāzcāliztli

GPL-3.0-or-later; chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT), THIRD-PARTY-NOTICES.md xictlachiya.

---

Tlāhuel tlamatiliztli, tlapictli auh mōztlapōhuiliztli, xictlachiya: [Mērōtlāca Chīnamēca README](../../../README.md)

