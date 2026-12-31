[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Klub upravnega odbora DSH

Odprt vir ploščad-igre praksa vtičnik za DeepSeek Harness (DSH), ki zajema šah, Xiangqi (kitajski šah) in Gomoku. Odprite bočno vrstico Board Club za igranje proti konfiguriranim DSH modeli, razveljaviti, ponovno zagnati in zahtevati preglede igre.

## Značilnosti

- Lokalno pravilo motor potrjuje vsak korak in terminalno stanje; AI samo izbira od zakonitih potez in nikoli ni vir resnice
- Prebira katalog aktivnega ponudnika/modela, raje uporablja nizko količino razmišljanja in omejitev 90 sekund na klic; prikazuje kratko razloge za neuspeh
- Igrajte kot katera koli stran, razveljaviti, ponovno zagnati, obdržati premikanje notacijo, pregled igre in shranite do 20 iger lokalno v brskalniku
- Referenca za šahovske odprtine iz CC0 Lichess Masters Opening Explorer z 1 s timeoutom, predpomnilnikom in tihim rezervoarjem
- Kolesar z mišjem običajno pomika stran čez ploščo; samo Ctrl / ⁇ + zoom kolesa (75% ⁇ 150%). Xiangqi uporablja leseno ploščo in vgrajene rdeče/črne delce sprite

## Hitro začetek

Namestitev od npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Razvoj iz vira:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Preverjanje: `pnpm typecheck && pnpm test`.

## Zahteve

Namizna plošča DeepSeek Harness s konfiguriranim modelom; Node.js in pnpm za razvoj.

## Opombe

- AI se uporablja le za izbiro zakonitih potez in izdelavo poučnih razlag; stranka se pred igro ujema z lokalnim seznamom legalnih potez.
- Shranjene igre shranijo samo vrsto igre, poteze, stran, rezultat in časovni žig ⁇ brez ključev ali posnetkov plošče.

## Licenca in krediti

GPL-3.0-ali pozneje. Pravilniki: chess.js (BSD-2-Clause), elephantops (GPL-3.0 ali pozneje), @johnmorrisdotca/narabe (MIT); glej THIRD-PARTY-NOTICES.md.

---

Za več podrobnosti, zaslone in celotno dokumentacijo glejte [Celotna preprosta kitajska README](../../../README.md)

