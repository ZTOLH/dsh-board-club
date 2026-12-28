[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Naadiga Golaha DSH

Plugin-ka tababarka ciyaarta ee furan ee DeepSeek Harness (DSH) oo daboolaya Chess, Xiangqi (Chess Chinese) iyo Gomoku. Fur bar-dhinac ah ee loo yaqaan 'Board Club' si aad ula ciyaarto moodooyinka DSH ee qaabeysan, dib u dhig, dib u bilow oo codsado dib u eegista ciyaarta.

## Muuqaalada

- Mashiinka xeerarka maxalliga ah wuxuu xaqiijiyaa dhaqdhaqaaq kasta iyo xaaladda kama dambaysta ah; AI kaliya waxay ka doorataa dhaqdhaqaaqa sharciga ah weligeedna ma aha isha runta
- Wuxuu aqriyaa liiska adeeg bixiyaha/qaab-dhismeedka, wuxuu doorbidayaa dadaal macquul ah oo hooseeya wuxuuna isticmaalaa 90 ilbiriqsi halkii wicitaan; wuxuu muujinayaa sababaha fashilka ee kooban
- Ku ciyaar labada dhinacba, dib u dhig, dib u bilow, sii wad calaamadeynta dhaqdhaqaaqa, dib u eegista ciyaaraha oo ku keydi ilaa 20 kulan si toos ah biraawsarka
- Tixraaca furitaanka Chess ka CC0 Lichess Masters Opening Explorer oo leh 1 s timeout, caching iyo silent fallback
- Mouse wheel ayaa bogga si caadi ah u dul wareegaya guddiga; kaliya Ctrl / ⁇ + giraanta zooms (75% ⁇ 150%). Xiangqi wuxuu adeegsadaa loox alwaax ah iyo jaantusyada qaybta casaanka / madow ee ku dhex jira

## Bilowga degdegga ah

Ku rakibida npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ka soo saarid:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Hubinta: `pnpm typecheck && pnpm test`.

## Shuruudaha

DeepSeek Harness desktop oo leh qaab qaabeysan; Node.js iyo pnpm horumarinta.

## Xogta

- AI waxaa loo isticmaalaa oo kaliya in lagu doorto dhaqaaqyada sharciga ah iyo soo saarista sharaxaadda barashada; macmiilku wuxuu la jaan qaadayaa liiska dhaqdhaqaaqa sharciga ah ee maxalliga ah ka hor inta uusan ciyaarin.
- Ciyaaraha la keydiyay kaliya waxay kaydiyaan nooca ciyaarta, dhaqaaqyada, dhinaca, natiijada iyo shaandhada waqtiga ⁇ ma jiraan furayaal ama sawirro guddiga.

## Liisanka & Lacagta

GPL-3.0-ama wixii ka dambeeya. Mashiinnada xeerarka: chess.js (BSD-2-Clause), elephanttops (GPL-3.0 ama wixii ka dambeeyay), @johnmorrisdotca/narabe (MIT); eeg THIRD-PARTY-NOTICES.md.

---

Wixii faahfaahin dheeraad ah, sawirada shaashadda iyo dukumiintiyada buuxa ka eeg [QAADDIIQKA Shiinaha oo Fududahay](../../../README.md)

