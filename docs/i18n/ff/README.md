[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Ɓaɓɓol jaangirde je ɗon foonda ngam DeepSeek Harness (DSH) je ɗon mari kujeji Chess, Xiangqi (chess Cayna'en) be Gomoku. Maɓɓu dabare ha ɓaawo to fijirde Board Club ngam fija dow DSH modelji je ɗon waɗa, itta, fuɗɗita be ɗaɓɓa bayaanuuji game.

## Feddeeji

- Moftal dookaaji je galle ɗon tabbitina kala yahde be darnde; AI footi suɓa daga yahde habaru tan nden wala fuɗɗoode goonga
- Njaɓata jaangirdeji je ɗon kuɗa, ɓuri yiɗugo dabareji je ɗon mari hakkiilo be ɗo huwida bee darnde 90 sekonɗe ha kala nodduki; holli daliilaji kalluɗum
- Play bana ko woni ha wakkere, backdo, restart, keep move notation, review games e save haa 20 games ha nder browser
- Fulaaki chess maɓɓitol CC0 Lichess Masters Opening Explorer be 1 s timeout, caching e silent fallback
- Mouse wheel ina ɓuuɓna hello ngoo no woorunoo e dow alluwal; ko Ctrl/⌘+ɓalndu tan (75%–150%). Xiangqi huutortoo ko alluwal leɗɗe e sprites pecce boɗeeje/ɓaleeje gonɗe e nder mum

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

DeepSeek Harness desktop be model je ɗon no hauti; Node.js e pnpm ngam jahol yeeso.

## Nootaaji

- AI naftoree tan ngam suɓugo lawolji be wurtinugo ekkitolji; jaɓɓoowo man ɗon hawta bee limtol lawol-lawol gal gal yeeso fijirde.
- Pijirlooji kisnaaɗi ina moofta tan sifaa pijirlooji, yahdu, bannge, njeñtudi e tammborde waktu — alaa kuutorɗe walla nate alluwal.

## License & Credits

GPL-3.0-ko ɓawo. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0 ko ɓaawo), @johnmorrisdotca/narabe (MIT); ndaaru THIRD-PARTY-NOTICES.md.

---

Ngam ɓeydiindi, fotooji e dokimintaaji fuu, ndaaruki [Fulfulde README Chinese Simplified](../../../README.md)

