[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

An rakavhurika-tsime bhodhi mutambo tsika plugin nokuda DeepSeek Harness (DSH) kufukidza Chess, Xiangqi (Chinese chess) uye Gomoku. Vhura Board Club sidebar kutamba pamusoro configured DSH yokutevedzera, rokudzima, restart uye kukumbira mutambo wongororo.

## Zvinhu

- Local rules engine inoongorora kufamba kwose uye mamiriro ekupedzisira; AI inosarudza chete kubva kune zviri pamutemo uye haisi iyo inobva chokwadi
- Anoverenga vanoshingaira Provider / womuenzaniso katarogu, anofarira yakaderera kufunga nesimba uye anoshandisa 90 s paminiti kudanwa muganhu; anoratidza pfupi kukundikana zvikonzero
- Tamba seimwe divi, bvisa, tangazve, chengeta kufamba kunyorera, ongorora mitambo uye chengetedza kusvika kumitambo makumi maviri munharaunda mubrowser
- Chess kuvhura reference kubva kuCC0 Lichess Masters Opening Explorer ine 1 s timeout, caching uye yakanyarara fallback
- Mouse vhiri rinokwenya peji kazhinji pamusoro pebhodhi; chete Ctrl/⌘+gumbo zooms (75%–150%). Xiangqi anoshandisa bhodhi rehuni uye akaiswa dzvuku/dema chidimbu sprites

## Kutanga Nokukurumidza

Gadza kubva ku npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Kuvandudza kubva kunobva:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kuongorora: `pnpm typecheck && pnpm test`.

## Zvinodikanwa

DeepSeek Harness desktop ine modhi yakagadziriswa; Node.js uye pnpm yekusimudzira.

## Mashoko

- AI inoshandiswa chete kusarudza kufamba kwepamutemo uye kugadzira tsananguro dzekudzidzisa; mutengi anowirirana nemunharaunda yemutemo-famba runyorwa usati watamba.
- Mitambo yakachengetwa inongochengeta mhando yemutambo, mafambiro, divi, mhedzisiro uye chitambi chenguva - hapana makiyi kana zvidhori zvebhodhi.

## Zviremera & Credits

GPL-3.0-kana gare gare. Mutemo injini: chess.js (BSD-2-Chikamu), elephantops (GPL-3.0 kana gare gare), @johnmorrisdotca/narabe (MIT); ona THIRD-PARTY-NOTICES.md.

---

Kuti uwane mamwe mashoko, screenshots uye zvinyorwa zvizere, ona [Full Simplified Chinese README](../../../README.md)

