[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · **Suomi** · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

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

Kaikki yksityiskohdat, kuvakaappaukset ja tekniset muistiinpanot löytyvät tiedostosta [Täydellinen kiinankielinen dokumentaatio](README.md)

