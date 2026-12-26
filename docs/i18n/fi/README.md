[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Lautapeliklubi

Avoimen lähdekoodin lautapeliharjoitusliitännäinen DeepSeek Harnessille (DSH): shakki, xiangqi (kiinalainen shakki) ja gomoku. Avaa Lautapeliklubi-sivupaneeli pelataksesi määritettyjä DSH-malleja vastaan, peruuttaaksesi siirtoja, aloittaaksesi alusta ja pyytääksesi pelin analyysin.

## Pääominaisuudet

- Paikallinen sääntömoottori tarkistaa jokaisen siirron ja lopputilan; AI valitsee vain laillisia siirtoja eikä ole koskaan totuuden lähde
- Lukee aktiivisen palveluntarjoaja-/malliluettelon, suosii matalaa päättelytasoa ja käyttää 90 s rajoitusta kutsua kohden; näyttää lyhyet virheen syyt
- Pelaa kummalla puolella tahansa, peruuta, aloita uudelleen, säilytä siirtomerkinnät, analysoi pelejä ja tallenna enintään 20 peliä paikallisesti selaimessa
- Shakkiavausten viittaus CC0 Lichess Masters Opening Explorerista, 1 s aikakatkaisulla, välimuistilla ja hiljaisella vararatkaisulla
- Hiiren rulla vierittää sivua normaalisti laudan yllä; vain Ctrl/⌘+rulla zoomaa (75 %–150 %). Xiangqi käyttää puulautaa ja upotettuja punaisia/mustia nappuloita

## Pikakäynnistys

Asenna npm:stä:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Kehitä lähdekoodista:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Tarkistukset: `pnpm typecheck && pnpm test`.

## Järjestelmävaatimukset

DeepSeek Harness Desktop määritetyllä mallilla; Node.js ja pnpm kehitykseen.

## Huomautukset

- AI:ta käytetään vain laillisten siirtojen valintaan ja opettavaan selitykseen; asiakas tarkistaa siirron paikallista laillisten siirtojen listaa vasten.
- Tallennetut pelit sisältävät vain pelityypin, siirrot, puolen, tuloksen ja aikaleiman — ei avaimia tai lautatilannekuvia.

## Lisenssi ja kiitokset

GPL-3.0-or-later. Sääntömoottorit: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); katso THIRD-PARTY-NOTICES.md.

---

Kaikki yksityiskohdat, kuvakaappaukset ja tekniset muistiinpanot löytyvät tiedostosta [Täydellinen kiinankielinen dokumentaatio](../../../README.md)

