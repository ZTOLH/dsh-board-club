[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH ka tɔnbolo jɛkulu

Dɔgɔtɔrɔso la, a ye sɛbɛn ɲɛ Tɛmɛni kɛli kɛli kɛcogo dɔ kan.

## Fɛɛrɛw

- Dugukolo ka sariyaw injin bɛ kow bɛɛ labato ani a ka jamana laban; AI bɛ sariya taabolow dɔrɔn de sugandi ani tiɲɛ bɔyɔrɔ tɛ yen abada
- A bɛ baara kɛ ni baarakɛla/modeli ye, a ka fisa ka miirili caman kɛ ani a bɛ 90 s. hakɛ dɔ sigi weleda kelen kan; a bɛ sababuw jira minnu na a ma se ka baara kɛ
- Kɛ i n'a fɔ fan fila, ka banba, ka segin kura, ka ɲɛtaa sɛbɛn mara, ka lajɛ ni ɲɔgɔndanw ye ani ka ɲɔgɔndan 20 ɲɔgɔn mara yɔrɔ bɛɛ la i ka barokɛ kɔnɔ
- CC0 Lichess Masters Opening Explorer ka ɲɛsin sεbεn kelen ma, min bɛ jεlεma ni jɔlen kɔ
- Mous roue scrolls the page normally over the board; Ctrl/ ⁇ +wheel zooms (75% ⁇ 150%). Xiangqi bɛ jiri labara ni jɛgɛ/finman ye minnu bɛ don a kɔnɔ

## Aw bɛ aw ka baara daminɛ joona

Fɛɛrɛ min bɛ sɔrɔ npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Fɛɛrɛ min bɛ sɔrɔ o yɔrɔ la:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
`pnpm typecheck && pnpm test`.

## Kanw ni kanw

DeepSeek Harness ka baarakɛyɔrɔ ni modɛli labɛnnen ye; Node.js ani pnpm yiriwali kama.

## Fɛɛrɛ min bɛ fɔ

- AI bɛ kɛ ka sariya siraw sugandi ani kalanni ɲɛfɔliw dilan; client bɛ bɛn ni sigida sariyaw ye sanni a ka se ka jɔ.
- Ɲɔgɔndanw bolokilen bɛ ɲɔgɔndan suguya dɔrɔn de mara, u ka ɲɛgɛnɛ, u kɛrɛfɛ, u ka laban ani u ka waati tagamasiyɛn ⁇ tɛgɛw wala sɛbɛnnifɛn minnu ye.

## Lisiɛnsi ni juruw

GPL-3.0 walima kɔfɛ. sariyasun injinw: chess.js (BSD-2-Clause), elephantops (GPL-3.0 wala kɔfɛ), @johnmorrisdotca/narabe (MIT); lajɛ THIRD-PARTY-NOTICES.md.

---

Walasa ka kunnafoni wɛrɛw sɔrɔ, screenshots ani sɛbɛn ɲɛ K'a lajɛ [Kɛnɛya kalancogo nɔgɔman](../../../README.md)

