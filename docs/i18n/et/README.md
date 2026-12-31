[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH juhatuse klubi

DeepSeek Harnessi (DSH) avatud lähtekoodiga lauamängude harjutuste pistikprogramm, mis hõlmab malet, Xiangqi (Hiina male) ja Gomoku. Avage Board Clubi külgriba, et mängida konfigureeritud DSH-mudelitega, võtta tagasi, taaskäivitada ja taotleda mängude arvustusi.

## Eesmärgid

- Kohalike reeglite mootor kontrollib iga liigutust ja terminali olekut; AI valib ainult seaduslike sammude hulgast ega ole kunagi tõe allikas
- Loeb aktiivse teenusepakkuja/mudeli kataloogi, eelistab madalat arutluskäiku ja rakendab 90 s kõne kohta piirangut; näitab lühidalt ebaõnnestumise põhjuseid
- Mängige mõlemal poolel, võtke tagasi, taaskäivitage, säilitage liigutuste märge, vaadake mänge üle ja salvestage brauseris kuni 20 mängu
- Male avaviide CC0 Lichess Masters Opening Explorerist 1-sekundilise ajalõpu, vahemällu salvestamise ja vaikse varuga
- Hiireratas kerib lehte tavapäraselt üle tahvli; ainult Ctrl/⌘ + ratta suumimine (75%–150%). Xiangqi kasutab puitplaati ja sisseehitatud punaseid/mustaid spraite

## Kiire algus

Install alates npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Arendage allikast:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kontrollid: `pnpm typecheck && pnpm test`.

## Nõuded

DeepSeek Harnessi töölaud konfigureeritud mudeliga; Node.js ja pnpm arendamiseks.

## Märkused

- Tehisintellekti kasutatakse ainult seaduslike käikude valimiseks ja õpetavate selgituste koostamiseks; klient sobitab enne mängimist kohaliku legaalsete liikumiste loendiga.
- Salvestatud mängud salvestavad ainult mängu tüübi, käigud, külje, tulemuse ja ajatempli – klahve ega laua hetktõmmiseid pole.

## Litsents ja krediidid

GPL-3.0 või uuem. Reeglimootorid: chess.js (BSD-2-Clause), elephantops (GPL-3.0 või uuem), @johnmorrisdotca/narabe (MIT); vt KOLMANDATE OSAPOOLTE MÄRKUSED.md.

---

Täiendava teabe, ekraanilõpe ja täieliku dokumentaatsiooni saamiseks [Kinnakeelne lihtsustatud lugemine](../../../README.md)

