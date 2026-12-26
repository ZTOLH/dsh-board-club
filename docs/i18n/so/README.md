[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Kooxda Guddiga DSH

Codsi furan oo loogu talagalay barnaamijka DeepSeek Harness (DSH) ee daboolaya Chess, Xiangqi (Chinese chess) iyo Gomoku. Fur barta dhinaca ee Board Club si aad ula ciyaarto noocyada DSH ee loo qaabeeyay, dib u soo celiso, dib u bilaabato oo aad codsatid dib u eegista ciyaarta.

## Muuqaalada

- Mashiinka xeerarka maxalliga ah wuxuu xaqiijinayaa dhaqdhaqaaq kasta iyo xaaladda terminal; AI waxay doorataa kaliya dhaqdhaqaaqa sharciga ah mana aha ilo runta ah
- Akhri liiska bixiyaha / qaabka firfircoon, doorbid dadaalka fikirka yar iyo isticmaalka xadka 90 s halkii wicitaan; muujinta sababaha guuldarada gaaban
- U ciyaar labada dhinacba, ka saar, dib u bilow, hayso calaamadda dhaqdhaqaaqa, dib u eeg kulan oo ku badbaadi ilaa 20 kulan goobtaada
- Xogta furitaanka shakhsiga ah ee CC0 Lichess Masters Opening Explorer oo leh 1s timeout, caching iyo silsilad aan la helin
- Dhirta jiirka ayaa bogga si caadi ah ugu qulqulaya guddiga; kaliya Ctrl/ ⁇ +dhirta kor u qaadista (75% ⁇ 150%). Xiangqi wuxuu isticmaalaa guddiga alwaax iyo sprites-ka cas / madow ee lagu rakibay

## Bilowga degdegga ah

Ku rakib npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ka soo horjeeda isha:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Xaqiijinta: `pnpm typecheck && pnpm test`.

## Shuruudaha

DeepSeek Harness desktop oo leh qaab qaabeysan; Node.js iyo pnpm ee horumarinta.

## Xogta

- AI waxaa loo isticmaalaa oo kaliya in la doorto dhaqdhaqaaqyada sharciga ah iyo in la soo saaro sharaxaad waxbarasho; macmiilku wuxuu ku habboon yahay liiska dhaqdhaqaaqa sharciga ee maxalliga ah ka hor inta uusan ciyaarin.
- Ciyaaraha lagu keydiyay waxay kaydsanayaan kaliya nooca ciyaarta, dhaqdhaqaaqa, dhinaca, natiijada iyo waqtiga ⁇ ma jiraan furayaasha ama sawirrada guddiga.

## Liisanka & Lacagta

GPL-3.0 ama ka dambeeya. Mashiinnada xeerka: chess.js (BSD-2-Clause), elephanttops (GPL-3.0-ama ka dambeeya), @johnmorrisdotca/narabe (MIT); arag THIRD-PARTY-NOTICES.md.

---

Wixii faahfaahin dheeraad ah, sawirada shaashadda iyo dukumiintiyada buuxa ka eeg [QAADDIIQKA Shiinaha oo Fududahay](../../../README.md)

