[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Klubi i bordit të DSH

Një shtojcë e hapur për praktikën e lojërave të bordit për DeepSeek Harness (DSH) që mbulon Shake, Xiangqi (shake kinez) dhe Gomoku. Hapni barrën anësore të Klubit të Bordit për të luajtur kundër modeleve të konfiguruar DSH, anuloni, rifillojeni dhe kërkoni rishikime të lojës.

## Karakteristikat

- Motori i rregullave lokale vërteton çdo lëvizje dhe shtetin terminal; AI zgjedh vetëm nga lëvizjet ligjore dhe kurrë nuk është burimi i së vërtetës
- Lexon katalogun aktiv të ofruesit/modelet, preferon përpjekjen e ulët të arsyetimit dhe zbatojë një kufi 90 sekonda për thirrje; tregon arsye të shkurtra të dështimit
- Luaj si çdo anë, heq, rifillo, mbaje shënimin e lëvizjes, rishiko lojërat dhe ruaj deri në 20 lojëra lokalisht në shfletues
- Referenca e hapjes së shahut nga CC0 Lichess Masters Opening Explorer me 1 s timeout, cache dhe fallback të heshtur
- Rrota e miut scrolls faqen normalisht mbi bordin; vetëm Ctrl / ⁇ +rrota zooms (75% ⁇ 150%). Xiangqi përdor një bord prej druri dhe të mbështjellura të kuqe/të zeza copë sprites

## Filloni shpejt

Installasion nga npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Përdorimi nga burimi:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Çek: `pnpm typecheck && pnpm test`.

## Kërkesat

DeepSeek Harness desktop me një model të konfiguruar; Node.js dhe pnpm për zhvillim.

## Notat

- AI përdoret vetëm për të zgjedhur lëvizjet ligjore dhe prodhuar shpjegime mësimore; klienti përputhet me listën lokale të lëvizjeve ligjore para se të luajë.
- Lojërat e ruajta ruajnë vetëm llojin e lojës, lëvizjet, anën, rezultatin dhe stampilin e kohës ⁇ jo çelës apo pikmat e bordit.

## Licenca & Kredite

GPL-3.0 ose më vonë. Motot e rregullave: chess.js (BSD-2-Clause), elephanttops (GPL-3.0- ose më vonë), @johnmorrisdotca/narabe (MIT); shiko THIRD-PARTY-NOTICES.md.

---

Për më shumë detaje, fotografi të ekranit dhe dokumentim të plotë, shihni [README e plotë i Shqipërisë së Shqipshme](../../../README.md)

