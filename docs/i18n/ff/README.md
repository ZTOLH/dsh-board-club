[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Ɓaɓɓitol fijirde jaangirde ngam DeepSeek Harness (DSH) je ɗon laara Chess, Xiangqi (chess Cayna'en) be Gomoku. Maɓɓu dabare ha ɓaawo fijirde Board Club ngam waɗugo fijirle DSH je ɗum waɗi, itta, fuɗɗita e ɗaɓɓa bayaanuuji fijirle.

## Feddeeji

- Moftal dookaaji je wakkere ɗon tabbitina kala yahde be darnde keerol; AI footi suɓa daga yahde lawol tan nden wala fuɗɗoode goonga
- Njannginugo jaɓɓorgo kujeji/jaɓɓorgo misaalu je ɗon huuwa, ɓuri yiɗugo dabareji je mari daliilaji je lesdi be huwtinol dooka 90 sekonɗe; holli daliilaji kalluɗum
- Play bana ko'e ɗiɗi, ummina, fuɗɗita, aynugo nootasiyool yahde, laarugo fijirle be hisna fijirle 20 ha nder browser
- Ballal maɓɓitol chess diga CC0 Lichess Masters Opening Explorer be 1 s timeout, caching e silent fallback
- Mouse wheel scrolls the page normally over the board; only Ctrl/ ⁇ +wheel zooms (75% ⁇ 150%). Xiangqi ɗon naftirta wood board be embedded red/black piece sprites

## Fedde fuɗɗam

Wurtinugo diga npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Wurtinugo diga aslu:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Lartolji: `pnpm typecheck && pnpm test`.

## Kootol

DeepSeek Harness desktoop be model je ɗum waɗi; Node.js e pnpm ngam ɓamtaare.

## Nootaaji

- AI naftiree tan ngam suɓugo lawolji e' wurtinugo bayanu ekkitinki; jaɓɓoowo man hawti be limtol lawol-lawol gal gal yeeso fijirde.
- Fijirdeji je ɗum resani ɗon taska iri fijirde man tan, yahugo, dabare, jahol yeeso be wakkati ⁇ wala maɓɓol mala foto'en.

## License & Credits

GPL-3.0-ko ɓaawo. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0 ko ɓaawo), @johnmorrisdotca/narabe (MIT); ndaaru THIRD-PARTY-NOTICES.md.

---

Ngam ɓeydiindi, fotooji e dokimintaaji fuu, ndaaruki [Fulfulde README Chinese Simplified](../../../README.md)

