[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Klub odbora DSH

Open-source plugin za prakso igre na tabeli za DeepSeek Harness (DSH) z naslovom Šah, Xiangqi (kinjski šah) in Gomoku. Odpri bočni bar odbora klub za igranje proti konfiguriranim modelih DSH, odpravi, ponovno zagni in zahteva pregledov iger.

## Značilnosti

- Lokalni pravilnik potrjuje vsak korak in terminalno stanje; AI izbere samo med pravnimi potezi in nikoli ni vir resnice
- Prebere aktivni katalog ponudnika/modela, raje zmanjša razumnost in uporablja 90 sekundno mejo na klic; prikazuje skrajne razloge za neuspeh
- Igrajte kot obe strani, preklicite, ponovno začnite, ohranite notiranje premika, preglejte igre in v brskalniku shranite do 20 iger lokalno
- Referenca za odprtje šahov iz CC0 Lichess Masters Opening Explorer z 1 sekundo časovno prekinitev, vnaprejšnjo zaprtjo in tiho povratno vožnjo
- Miška kolesa običajno prevrta stran čez ploščo; samo Ctrl/ ⁇ +kolesa povečujejo (75% ⁇ 150%). Xiangqi uporablja leseno ploščo in vgrajene rdeče/snežne šprite

## Hitro začetek

Vstavitev od npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Razvija se iz vira:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Čeki: `pnpm typecheck && pnpm test`.

## Zahteve

DeepSeek Harness namizni računalnik z konfiguriranim modelom; Node.js in pnpm za razvoj.

## Opombe

- AI se uporablja samo za izbiro pravnih potez in izdelavo poučevalnih pojasnil; stranka se pred igranjem ujema z lokalnim seznamom pravnih potezov.
- Prihranjene igre shranjujejo samo tip igre, poteze, stran, rezultat in časovni značek.

## Licenca in krediti

GPL-3.0 ali novejša. Pravilniki: chess.js (BSD-2-Clause), elephantops (GPL-3.0-ali novejša), @johnmorrisdotca/narabe (MIT); glej THIRD-PARTY-NOTICES.md.

---

Za več podrobnosti, zaslone in celotno dokumentacijo glejte [Celotna preprosta kitajska README](../../../README.md)

