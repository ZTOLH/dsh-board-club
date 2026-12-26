[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Klub Gier Planszowych

Otwarte oprogramowanie wtyczki do treningu gier planszowych dla DeepSeek Harness (DSH): szachy, xiangqi (chińskie szachy) i gomoku. Otwórz panel Klub Gier Planszowych, aby grać ze skonfigurowanymi modelami DSH, cofać ruchy, zaczynać od nowa i analizować partie.

## Główne funkcje

- Lokalny silnik reguł weryfikuje każdy ruch i stan końcowy; AI wybiera wyłącznie legalne ruchy i nigdy nie jest źródłem prawdy
- Odczytuje aktywny katalog dostawców/modeli, preferuje niski poziom rozumowania i stosuje limit 90 s na wywołanie; pokazuje zwięzłe powody błędów
- Gra po obu stronach, cofanie, restart, zapis notacji, analiza partii i lokalne zapisywanie do 20 partii w przeglądarce
- Odniesienie do debiutów szachowych z CC0 Lichess Masters Opening Explorer z limitem 1 s, pamięcią podręczną i cichym fallbackiem
- Kółko myszy normalnie przewija stronę nad planszą; tylko Ctrl/⌘+kółko przybliża (75%–150%). Xiangqi używa drewnianej planszy i wbudowanych grafik bierek czerwonych/czarnych

## Szybki start

Instalacja z npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Rozwój ze źródeł:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Sprawdzenia: `pnpm typecheck && pnpm test`.

## Wymagania systemowe

DeepSeek Harness Desktop ze skonfigurowanym modelem; Node.js i pnpm do rozwoju.

## Uwagi

- AI służy wyłącznie do wyboru legalnych ruchów i generowania wyjaśnień dydaktycznych; klient porównuje ruch z lokalną listą legalnych ruchów.
- Zapisane partie zawierają tylko typ gry, ruchy, stronę, wynik i znacznik czasu — bez kluczy ani migawek planszy.

## Licencja i autorstwo

GPL-3.0-or-later. Silniki reguł: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); zob. THIRD-PARTY-NOTICES.md.

---

Szczegóły, zrzuty ekranu i uwagi techniczne znajdziesz w [Pełna dokumentacja po chińsku](../../../README.md)

