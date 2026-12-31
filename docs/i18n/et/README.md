[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH juhatuse klubi

Avatud lähtekoodiga lauamängu harjutusplugin DeepSeek Harness (DSH) jaoks, mis hõlmab malet, Xiangqi (Hiina malet) ja Gomoku. Avage laua klubi külgpalk, et mängida konfigureeritud DSH mudelite vastu, tühistada, taaskäivitada ja küsida mängu ülevaateid.

## Eesmärgid

- Kohalike reeglite mootor valideerib iga liigutust ja lõppseisundit; tehisintellekt valib ainult seaduslikest liigutustest ja ei ole kunagi tõe allikas
- Loeb aktiivset teenuseosutaja/mudeli kataloogi, eelistab väikest arutluskoormust ja kohaldab 90 sekundi piirangut kõnedele; näitab lühidalt ebaõnnestumise põhjuseid
- Mängida kui kumbki pool, tühistada, taaskäivitada, hoida liikuda märkimine, vaadata mängud ja salvestada kuni 20 mängu kohalikult brauseris
- Šahmastiku avamise viide CC0 Lichess Masters Opening Explorerist koos 1 s timeout'iga, vahemäluga ja vaikse tagasisidega
- Hiire ratas sirutab lehekülge tavapäraselt üle laua; ainult Ctrl / ⁇ + ratta zoomib (75% ⁇ 150%). Xiangqi kasutab puidust plaati ja sisestatud punase/musta tüki sprite'i

## Kiire algus

Installeerimine npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Arendada allikast:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kontrollid: `pnpm typecheck && pnpm test`.

## Nõuded

DeepSeek Harness töölaud koos konfigureeritud mudeliga; Node.js ja pnpm arendamiseks.

## Märkused

- Tehisintellekti kasutatakse ainult seaduslike liigutuste valimiseks ja õpetuslike selgituste väljatöötamiseks; klient sobitub enne mängu kohaliku seadusliku liikumise nimekirjaga.
- Salvestatud mängud salvestavad ainult mängu tüüpi, liigutusi, külge, tulemust ja ajamärki ⁇ ei võtmeid ega laua pilte.

## Litsents ja krediidid

GPL-3.0- või hilisem. Reeglite mootorid: chess.js (BSD-2-klausul), elephantops (GPL-3.0 või hilisem), @johnmorrisdotca/narabe (MIT); vt THIRD-PARTY-NOTICES.md.

---

Täiendava teabe, ekraanilõpe ja täieliku dokumentaatsiooni saamiseks [Kinnakeelne lihtsustatud lugemine](../../../README.md)

