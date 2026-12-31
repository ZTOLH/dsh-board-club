[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

An rakavhurika-tsime bhodhi mutambo tsika plugin nokuda DeepSeek Harness (DSH) kufukidza Chess, Xiangqi (Chinese chess) uye Gomoku. Vhura Board Club sidebar kutamba pamusoro configured DSH yokutevedzera, rokudzorera, restart uye kukumbira mutambo wongororo.

## Zvinhu

- Local rules engine inosimbisa kufamba kwose uye mamiriro ekupedzisira; AI inongosarudza kubva pamitemo yepamutemo uye haisi iyo inobva muchokwadi
- Anoverenga vanoshingaira Provider / womuenzaniso katarogu, anofarira yakaderera kufunga nesimba uye anoshandisa 90 masekonzi paminiti kudanwa muganhu; anoratidza pfupi kukundikana zvikonzero
- Tamba semativi ose, bvisa, tangazve, chengeta kufamba kwekunyora, ongorora mitambo uye chengetedza kusvika kumitambo makumi maviri munharaunda mubrowser
- Chess kuvhura reference kubva kuCC0 Lichess Masters Opening Explorer ine 1 s timeout, caching uye yakanyarara fallback
- Mouse vhiri scrolls peji anowanzoita pamusoro bhodhi; chete Ctrl / ⁇ + vhiri zooms (75% ⁇ 150%). Xiangqi anoshandisa huni puranga uye midzi tsvuku / dema chidimbu sprites

## Kutanga Nokukurumidza

Gadza kubva ku npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Kuvandudza kubva panobva:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kuongorora: `pnpm typecheck && pnpm test`.

## Zvinodikanwa

DeepSeek Harness desktop ine modhi yakagadziriswa; Node.js uye pnpm yekusimudzira.

## Mashoko

- AI inoshandiswa chete kusarudza kufamba kwepamutemo uye kugadzira tsananguro dzekudzidzisa; mutengi anoenderana nerunyorwa rwemuno rwekufamba zviri pamutemo asati atamba.
- Mitambo yakachengetedzwa inochengeta chete mhando yemutambo, inofamba, divi, mhedzisiro uye timestamp ⁇ hapana makiyi kana bhodhi mapikicha.

## Zviremera & Credits

GPL-3.0-kana gare gare. Mutemo injini: chess.js (BSD-2-Chikamu), elephantops (GPL-3.0 kana gare gare), @johnmorrisdotca/narabe (MIT); ona THIRD-PARTY-NOTICES.md.

---

Kuti uwane mamwe mashoko, screenshots uye zvinyorwa zvizere, ona [Full Simplified Chinese README](../../../README.md)

