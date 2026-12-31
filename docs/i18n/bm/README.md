[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

A ye forobaciyɛn dayɛlɛlen ye ka tabolo-dugukolo tulon kɛ DeepSeek Harness (DSH) kɔnɔ min bɛ Chess, Xiangqi (Chess Chine) ani Gomoku.

## Fɛɛrɛw

- Sariyaw motɛri bɛ jɔyɔrɔ don a ka tagaɲɛ bɛɛ la ani a laban cogo; AI bɛ sugandi sariya sira fɛ dɔrɔn, a tɛ tiɲɛ sɔrɔ yɔrɔ ye
- A bɛ baara kɛ ni fɛn min ye, o bɛ a yira ko a ka di a ye ka baara kɛ ni minɛn fitini ye ani k'a to a tɛ se ka kuma siɲɛ kelen dɔrɔn fo miniti 90
- I bé séka i yèrè bila, ka a kè ko kura, ka a to i ka donni la, ka a filè ni a bè ye ani ka a to a bè se ka 20 kisi
- Chess dayɛlɛli tagabɔ CC0 Lichess Masters Opening Explorer fɛ ni 1 s waati, ka a mara ani ka a bila
- Sosɛti wotoro bɛ ɲɛ in Lamaga cogo bɛnnen na tablo kan; dɔrɔn Ctrl/⌘+wotoro zoom (75%–150%). Xiangqi bɛ baara kɛ ni jiribolo ye ani sprite bilenman/nɛrɛma minnu bɛ don a kɔnɔ

## Aw bɛ aw ka baara daminɛ joona

K'a sigi ni npm ye:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ka bɔ kunnafoniw la:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Jɛkulu: `pnpm typecheck && pnpm test`.

## Kanw ni kanw

DeepSeek Harness baara kɛyɔrɔ ni modɛli labɛnnen; Node.js ani pnpm yiriwali kama.

## Fɛɛrɛ min bɛ fɔ

- AI bɛ labaara dɔrɔn ka sariya labatow sugandi ani ka kalan ɲɛfɔliw dilan; a tigilamɔgɔ bɛ bɛn ni sariya labatocogo sɛbɛn ye sani a ka tulon kɛ.
- Tulon minnu maralen don, olu bɛ tulon suguya, taamaw, kɛrɛfɛ, jaabi ani waati taamasiyɛn dɔrɔn de mara — kilisi walima tablo ja tɛ yen.

## Lisiɛnsi ni juruw

GPL-3.0-walima-koura. Sariya dilani: chess.js (BSD-2-Clause), elephantops (GPL-3.0 -koura), @johnmorrisdotca/narabe (MIT); a filɛ THIRD-PARTY-NOTICES.md.

---

Walasa ka kunnafoni wɛrɛw sɔrɔ, screenshots ani sɛbɛn ɲɛ K'a lajɛ [Kɛnɛya kalancogo nɔgɔman](../../../README.md)

