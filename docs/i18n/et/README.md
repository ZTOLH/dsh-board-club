[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH juhatusklubi

Avatud allikas laua-mäng praktika plugin DeepSeek Harness (DSH) katmiseks šah, Xiangqi (Hiinake šah) ja Gomoku.

## Eesmärgid

- Kohalikud reeglite mootor kinnitab iga liikumist ja lõppstaadi; AI valib ainult juriidilisi liikumisi ning pole kunagi tõe allikas
- Loeb aktiivset teenuseosutaja/mudelit kataloogi, eelistab väikest põhjendust ja kohaldab 90 sekundit kõne kohta piirangut; näitab lühidalt ebaõnnestumise põhjuseid
- Mängida mõlemas pool, tühistada, uuesti alustada, hoida liikumine notatsiooni, vaadata mänge ja salvestada kuni 20 mängu kohalikult brauseris
- CC0 Lichess Masters Opening Exploreris tehtud šahmide avamise viite 1 s'ga ajakoha, kaasistamine ja vaikne tagasilask
- Hiirelüri rullib lehekülge tavaliselt laud üle; ainult Ctrl/ ⁇ +röögi zoomid (75% ⁇ 150%). Xiangqi kasutab puitplaati ja sisestatud punast/must tükki sprite

## Kiire algus

Install npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Arendada allikalt:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Tsekid: `pnpm typecheck && pnpm test`.

## Nõuded

DeepSeek Harness töölaua konfiguratsiooniga mudel; Node.js ja pnpm arendamiseks.

## Märkused

- AI kasutatakse ainult õiguslike liikmete valimiseks ja õpetamise selgituste tootmiseks; kliend vastab enne mängimist kohalike seaduslike liikmelude nimekirjaga.
- Salvestatud mängud salvestatakse ainult mängu tüübi, liigutusi, külge, tulemust ja ajajälgi ⁇ puudub võtmed või lauda pildid.

## Litsents ja krediidid

GPL-3.0 või hiljem. reeglite mootorid: chess.js (BSD-2-Clause), elephantops (GPL-3.0- või hiljem), @johnmorrisdotca/narabe (MIT); vaata THIRD-PARTY-NOTICES.md.

---

Täiendava teabe, ekraanilõpe ja täieliku dokumentaatsiooni saamiseks [Kinnakeelne lihtsustatud lugemine](../../../README.md)

