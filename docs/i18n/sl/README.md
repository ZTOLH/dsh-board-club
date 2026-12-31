[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Odborni klub DSH

Odprtokodni vtičnik za vadbo družabnih iger za DeepSeek Harness (DSH), ki pokriva šah, Xiangqi (kitajski šah) in Gomoku. Odprite stransko vrstico Board Cluba, da igrate proti konfiguriranim modelom DSH, razveljavite, znova zaženete in zahtevate pregled igre.

## Značilnosti

- Mehanizem lokalnih pravil potrdi vsako potezo in stanje terminala; umetna inteligenca izbira le med zakonitimi potezami in nikoli ni vir resnice
- Bere katalog aktivnih ponudnikov/modelov, daje prednost nizkemu naporu sklepanja in uporablja omejitev 90 s na klic; prikazuje jedrnate razloge za neuspeh
- Igrajte kot katera koli stran, razveljavite, znova zaženite, ohranite zapis poteze, pregledajte igre in shranite do 20 iger lokalno v brskalnik
- Sklicevanje na otvoritev šaha iz CC0 Lichess Masters Opening Explorer z 1 s časovno omejitvijo, predpomnjenjem in tiho rezervno
- Kolešček miške se normalno pomika po strani po tabli; samo Ctrl/⌘ + kolesce poveča (75 %–150 %). Xiangqi uporablja leseno ploščo in vdelane rdeče/črne sprite

## Hitro začetek

Namestite iz npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Razviti iz vira:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Preveri: `pnpm typecheck && pnpm test`.

## Zahteve

Namizje DeepSeek Harness s konfiguriranim modelom; Node.js in pnpm za razvoj.

## Opombe

- AI se uporablja samo za izbiro pravilnih potez in pripravo učnih razlag; stranka se pred igranjem ujema z lokalnim seznamom zakonitih potez.
- Shranjene igre shranjujejo samo vrsto igre, poteze, stran, rezultat in časovni žig – brez ključev ali posnetkov plošče.

## Licenca in krediti

GPL-3.0 ali novejši. Motorji pravil: chess.js (BSD-2-Clause), elephantops (GPL-3.0-ali novejši), @johnmorrisdotca/narabe (MIT); glejte THIRD-PARTY-NOTICES.md.

---

Za več podrobnosti, zaslone in celotno dokumentacijo glejte [Celotna preprosta kitajska README](../../../README.md)

